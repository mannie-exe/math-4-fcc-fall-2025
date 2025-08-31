/// <reference lib="webworker" />

import { loadPyodide, type PyodideInterface } from 'pyodide';
import type { ComputeRequest, ResultAtom, WorkerStatus } from '../types/compute';
import pino from 'pino';

const logger = pino({ level: 'trace' });

// --- Caching ---
const MAX_CACHE_SIZE = 50;
const cache = new Map<string, ResultAtom[]>();

let pyodide: PyodideInterface | null = null;
const ports = new Set<MessagePort>();
let initializationStatus: WorkerStatus = { state: 'INITIALIZING', message: 'Compute service starting...' };

function broadcast(message: any) {
    logger.trace({ status: message.status?.state }, 'Broadcasting status update to all ports.');
    for (const port of ports) {
        port.postMessage(message);
    }
}

const pyodidePromise = (async () => {
    initializationStatus = { state: 'INITIALIZING', message: 'Loading Pyodide runtime...' };
    broadcast({ type: 'STATUS', status: initializationStatus });
    logger.info('Pyodide runtime loading...');

    pyodide = await loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.28.2/full/' });

    initializationStatus = { state: 'DOWNLOADING', message: 'Loading micropip...' };
    broadcast({ type: 'STATUS', status: initializationStatus });
    logger.info('Loading micropip...');
    await pyodide.loadPackage('micropip');
    const micropip = pyodide.pyimport('micropip');

    initializationStatus = { state: 'DOWNLOADING', message: 'Installing dependencies...' };
    broadcast({ type: 'STATUS', status: initializationStatus });
    logger.info('Installing SymPy and ANTLR v4.11 via micropip...');
    await micropip.install(['sympy', 'antlr4-python3-runtime==4.11']);
    
    logger.info('Initializing Python environment...');
    pyodide.runPython(`
        import sys
        import os
        import io
        from sympy import init_printing, latex, sympify
        from sympy.parsing.latex import parse_latex
        
        # Ensure the site-packages directory is in the Python path
        site_packages = os.path.join(sys.prefix, "lib", "python" + ".".join(map(str, sys.version_info[:2])), "site-packages")
        if site_packages not in sys.path:
            sys.path.append(site_packages)

        sys.stdout = io.StringIO()
        sys.stderr = io.StringIO()
        
        init_printing(use_latex='mathjax')
    `);
    micropip.destroy();

    initializationStatus = { state: 'READY', message: 'Compute engine is ready.' };
    broadcast({ type: 'STATUS', status: initializationStatus });
    logger.info('Compute engine is ready.');
})();

const swScope = self as unknown as SharedWorkerGlobalScope;

swScope.onconnect = (event: MessageEvent) => {
    const port = event.ports[0];
    ports.add(port);
    logger.info({ portCount: ports.size }, 'New port connected to compute worker.');

    // Immediately send the current status to the new port
    port.postMessage({ type: 'STATUS', status: initializationStatus });

    port.onmessage = async (e: MessageEvent<ComputeRequest>) => {
        const request = e.data;
        const code = request.payload.code || '';
        logger.trace({ requestId: request.id, action: 'HOOK_TO_COMPUTER' }, 'Compute worker received request.');

        // --- Check Cache ---
        if (cache.has(code)) {
            logger.info({ requestId: request.id }, 'Cache hit. Returning memoized result.');
            const cachedResults = cache.get(code)!;
            cache.delete(code); // Move to end to mark as recently used
            cache.set(code, cachedResults);
            port.postMessage({ id: request.id, status: 'SUCCESS', results: cachedResults });
            return;
        }

        logger.info({ requestId: request.id }, 'Cache miss. Executing Python code.');
        await pyodidePromise;
        if (!pyodide) {
            const errorMsg = 'Pyodide failed to initialize.';
            logger.error({ requestId: request.id }, errorMsg);
            port.postMessage({ id: request.id, status: 'ERROR', results: [{ type: 'error/traceback', data: errorMsg }] });
            return;
        }

        broadcast({ type: 'STATUS', status: { state: 'BUSY', message: 'Executing code...' } });
        
        const results: ResultAtom[] = [];
        try {
            pyodide.runPython("sys.stdout.truncate(0); sys.stdout.seek(0); sys.stderr.truncate(0); sys.stderr.seek(0)");

            const lastExpression = await pyodide.runPythonAsync(code);
            const stdout = pyodide.runPython("sys.stdout.getvalue()") as string;
            const stderr = pyodide.runPython("sys.stderr.getvalue()") as string;

            logger.trace({ requestId: request.id, stdout, stderr, lastExpression }, 'Raw execution results');

            if (stderr) {
                results.push({ type: 'text/plain', data: `[STDERR]\n${stderr}` });
            }
            
            if (lastExpression !== undefined && lastExpression !== null) {
                logger.debug({ requestId: request.id }, 'Processing last expression as text/latex.');
                results.push({ type: 'text/latex', data: String(lastExpression) });
            }
            
            if (stdout) {
                logger.debug({ requestId: request.id }, 'Detected content in stdout. Treating as text/plain.');
                results.push({ type: 'text/plain', data: stdout.trim() });
            }

            // --- Store in Cache on Success ---
            if (results.length > 0 && !results.some(r => r.type === 'error/traceback')) {
                if (cache.size >= MAX_CACHE_SIZE) {
                    const oldestKey = cache.keys().next().value;
                    cache.delete(oldestKey);
                    logger.trace({ evictedKey: oldestKey }, 'Cache full. Evicted least recently used entry.');
                }
                cache.set(code, results);
                logger.trace({ requestId: request.id }, 'Stored new result in cache.');
            }

            logger.trace({ requestId: request.id, results }, 'Execution successful. Sending response.');
            port.postMessage({ id: request.id, status: 'SUCCESS', results });

        } catch (error: any) {
            const stderr = pyodide.runPython("sys.stderr.getvalue()") as string;
            const errorMessage = stderr || error.message || 'An unknown error occurred.';
            logger.error({ requestId: request.id, error: errorMessage }, 'Execution failed with exception.');
            results.push({ type: 'error/traceback', data: errorMessage });
            port.postMessage({ id: request.id, status: 'ERROR', results });
        } finally {
            initializationStatus = { state: 'READY', message: 'Compute engine is ready.' };
            broadcast({ type: 'STATUS', status: initializationStatus });
        }
    };

    port.start();
};