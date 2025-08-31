// src/components/InteractiveMathCell.tsx
import 'katex/dist/katex.min.css';
import { useState, useEffect, useRef } from 'react';
import katex from 'katex';
import { useComputeBroker } from '../hooks/useComputeBroker';
import type { ResultAtom } from '../types/compute';
import logger from '../utils/logger';

const InteractiveMathCell = () => {
    const [code, setCode] = useState(`from sympy import symbols, integrate, latex
x = symbols('x')
expr = integrate(x**2 + x + 1, x)
latex(expr)`);
    const [results, setResults] = useState<ResultAtom[]>([]);
    const [error, setError] = useState<string | null>(null);
    const { status, execute } = useComputeBroker();
    const outputRef = useRef<HTMLDivElement>(null);

    const handleRun = async () => {
        logger.info('InteractiveMathCell: Run button clicked.');
        setError(null);
        setResults([]);
        try {
            const responseResults = await execute(code);
            logger.trace({ responseResults }, 'InteractiveMathCell: Received results from broker.');
            setResults(responseResults);
        } catch (err: any) {
            const errorMessage = err[0]?.data || 'An unknown error occurred.';
            logger.error({ error: err }, 'InteractiveMathCell: Received error from broker.');
            setError(errorMessage);
        }
    };

    // Effect to imperatively render content
    useEffect(() => {
        const container = outputRef.current;
        if (!container) return;

        logger.trace({ results, error }, 'InteractiveMathCell: useEffect triggered for rendering.');

        // Clear previous output
        container.innerHTML = '';

        if (error) {
            logger.debug('InteractiveMathCell: Rendering error state.');
            const pre = document.createElement('pre');
            pre.className = 'code-error';
            pre.textContent = error;
            container.appendChild(pre);
            return;
        }

        results.forEach(atom => {
            logger.debug({ atomType: atom.type }, 'InteractiveMathCell: Rendering result atom.');
            if (atom.type === 'text/latex') {
                const katexContainer = document.createElement('div');
                katexContainer.className = 'katex-container';
                container.appendChild(katexContainer);
                try {
                    katex.render(atom.data, katexContainer, {
                        throwOnError: false,
                        displayMode: true
                    });
                    logger.info('InteractiveMathCell: Successfully rendered KaTeX.');
                } catch (e: any) {
                    logger.error({ error: e }, 'InteractiveMathCell: KaTeX rendering failed.');
                    const errorPre = document.createElement('pre');
                    errorPre.className = 'code-error';
                    errorPre.textContent = e.message;
                    container.appendChild(errorPre);
                }
            } else if (atom.type === 'text/plain') {
                const pre = document.createElement('pre');
                pre.className = 'code-output';
                pre.textContent = atom.data;
                container.appendChild(pre);
            }
        });

    }, [results, error]);

    return (
        <div className="interactive-cell">
            <h4>Interactive Python (SymPy)</h4>
            <p>Status: <span className={`status-${status.state.toLowerCase()}`}>{status.message}</span></p>
            <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                rows={4}
                className="code-input"
                disabled={status.state !== 'READY'}
            />
            <button onClick={handleRun} disabled={status.state !== 'READY'}>
                {status.state === 'BUSY' ? 'Executing...' : 'Run Code'}
            </button>
            <div className="output-area">
                <h5>Output:</h5>
                {/* This single div is now the target for all rendering */}
                <div ref={outputRef}></div>
            </div>
        </div>
    );
};

export default InteractiveMathCell;
