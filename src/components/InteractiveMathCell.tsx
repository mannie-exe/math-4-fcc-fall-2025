// src/components/InteractiveMathCell.tsx
import 'katex/dist/katex.min.css';
import './InteractiveMathCell.css';
import { useState } from 'react';
import { BlockMath } from 'react-katex';
import { useComputeBroker } from '../hooks/useComputeBroker';
import type { ResultAtom } from '../types/compute';

const InteractiveMathCell = () => {
    const [code, setCode] = useState('from sympy import symbols, integrate, latex\nx = symbols(\'x\')\nexpr = integrate(x**2 + x + 1, x)\nlatex(expr)');
    const [results, setResults] = useState<ResultAtom[]>([]);
    const [error, setError] = useState<ResultAtom[] | null>(null);
    const { status, execute } = useComputeBroker();

    const handleRun = async () => {
        setError(null);
        setResults([]);
        try {
            const responseResults = await execute(code);
            setResults(responseResults);
        } catch (err: any) {
            setError(err);
        }
    };

    const renderAtom = (atom: ResultAtom, index: number) => {
        switch (atom.type) {
            case 'text/latex':
                // KaTeX expects the raw LaTeX string without the surrounding '$' or '$$'
                return <BlockMath key={index} math={atom.data.replace(/^$$|$$/g, '')} />;
            case 'text/plain':
                return <pre key={index} className="code-output">{atom.data}</pre>;
            case 'error/traceback':
                return <pre key={index} className="code-error">{atom.data}</pre>;
            default:
                return <pre key={index}>Unsupported output type</pre>;
        }
    };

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
                {results.length > 0 && results.map(renderAtom)}
                {error && error.map(renderAtom)}
            </div>
        </div>
    );
};

export default InteractiveMathCell;