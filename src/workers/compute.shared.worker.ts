/// <reference lib="webworker" />

import { loadPyodide, type PyodideInterface } from 'pyodide';
import type { ComputeRequest, ResultAtom } from '../types/compute';

// --- Pyodide Initialization ---
let pyodide: PyodideInterface | null = null;

const pyodidePromise = (async () => {
    self.postMessage({ type: 'STATUS', status: { state: 'INITIALIZING', message: 'Loading Pyodide runtime...' } });
    pyodide = await loadPyodide({
        indexURL: '/pyodide/',
    });

    self.postMessage({ type: 'STATUS', status: { state: 'DOWNLOADING', message: 'Loading SymPy from local packages...' } });
    await pyodide.loadPackage('sympy');

    pyodide.runPython(`
        import io
        import sys
        from sympy import init_printing, latex, sympify
        
        sys.stdout = io.StringIO()
        sys.stderr = io.StringIO()
        
        init_printing(use_latex='mathjax')
    `);

    self.postMessage({ type: 'STATUS', status: { state: 'READY', message: 'Compute engine is ready.' } });
})();


// --- Communication and Execution Logic ---
const ports = new Set<MessagePort>();

const swScope = self as unknown as SharedWorkerGlobalScope;

swScope.onconnect = (event: MessageEvent) => {
    const port = (event as any).ports[0] as MessagePort;
    ports.add(port);

    port.onmessage = async (e: MessageEvent<ComputeRequest>) => {
        const request = e.data;

        await pyodidePromise;
        if (!pyodide) {
            port.postMessage({
                id: request.id,
                status: 'ERROR',
                results: [{ type: 'error/traceback', data: 'Pyodide failed to initialize.' }]
            });
            return;
        }

        self.postMessage({ type: 'STATUS', status: { state: 'BUSY', message: 'Executing code...' } });

        const results: ResultAtom[] = [];
        try {
            pyodide.runPython("sys.stdout.truncate(0); sys.stdout.seek(0); sys.stderr.truncate(0); sys.stderr.seek(0)");

            const lastExpression = await pyodide.runPythonAsync(request.payload.code || '');

            const stdout = pyodide.runPython("sys.stdout.getvalue()") as string;
            if (stdout) {
                results.push({ type: 'text/plain', data: stdout });
            }
            
            const stderr = pyodide.runPython("sys.stderr.getvalue()") as string;
            if (stderr) {
                results.push({ type: 'error/traceback', data: stderr });
            }

            if (lastExpression !== undefined && lastExpression !== null) {
                try {
                    const latexResult = pyodide.runPython(`latex(sympify('${String(lastExpression).replace(/'/g, "'\''")}'))`);
                    results.push({ type: 'text/latex', data: latexResult });
                } catch (e) {
                    results.push({ type: 'text/plain', data: String(lastExpression) });
                }
            }

            port.postMessage({ id: request.id, status: 'SUCCESS', results });

        } catch (error: any) {
            const stderr = pyodide.runPython("sys.stderr.getvalue()") as string;
            const errorMessage = stderr || error.message || 'An unknown error occurred.';
            results.push({ type: 'error/traceback', data: errorMessage });
            port.postMessage({ id: request.id, status: 'ERROR', results });
        } finally {
            self.postMessage({ type: 'STATUS', status: { state: 'READY', message: 'Compute engine is ready.' } });
        }
    };

    port.start();
};
