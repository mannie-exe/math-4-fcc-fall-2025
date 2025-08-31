// src/components/InteractiveMathCell.tsx
import 'katex/dist/katex.min.css';
import { useState, useEffect, useRef, useCallback } from 'react';
import katex from 'katex';
import { useComputeBroker } from '../hooks/useComputeBroker';
import type { ResultAtom } from '../types/compute';
import logger from '../utils/logger';
import MathQuillInput from './MathQuillInput';
import ResultPod from './ResultPod';

interface InteractiveMathCellProps {
  initialLatex: string;
  renderOnLoad?: boolean;
  hideInput?: boolean;
}

interface ComputationResult {
  result?: string;
  solutions?: string[];
  derivative?: string;
  integral?: string;
  error?: string;
}

function sanitizeLatex(latex: string): string {
  return latex.replace(/\\ /g, ' ');
}

function formatError(errorMessage: string): string {
    if (errorMessage.includes('LexerNoViableAltException') || errorMessage.includes('LaTeXParsingError')) {
        return "Error: Invalid or unsupported LaTeX expression. SymPy's parser is stricter than a visual editor and does not support all LaTeX commands, such as matrices or alignment environments.";
    }
    return errorMessage;
}

const InteractiveMathCell = ({
  initialLatex,
  renderOnLoad = false,
  hideInput = false,
}: InteractiveMathCellProps) => {
    const [latex, setLatex] = useState(initialLatex);
    const [pyResult, setPyResult] = useState<ComputationResult | null>(null);
    const { status, execute } = useComputeBroker();
    const hasRunOnLoad = useRef(false);

    const handleRun = useCallback(async () => {
        logger.info({ latex }, 'InteractiveMathCell: Running calculation.');
        setPyResult(null);

        const sanitizedLatex = sanitizeLatex(latex);

        const pythonCode = `
import json
from sympy import latex, simplify, solve, diff, integrate
from sympy.parsing.latex import parse_latex

latex_input = r'${sanitizedLatex}'
output = {}

try:
    expr = parse_latex(latex_input)
    
    evaluated_expr = expr.doit()
    simplified_expr = simplify(evaluated_expr)
    output['result'] = latex(simplified_expr)
    
    try:
        solutions = solve(expr)
        if solutions:
            output['solutions'] = [latex(s) for s in solutions]
    except Exception:
        pass

    try:
        derivative = diff(expr)
        output['derivative'] = latex(derivative)
    except Exception:
        pass

    try:
        integral = integrate(expr)
        output['integral'] = latex(integral)
    except Exception:
        pass

    print(json.dumps(output))

except Exception as e:
    print(json.dumps({"error": str(e)}))
`;

        try {
            const responseResults = await execute(pythonCode);
            if (responseResults && responseResults.length > 0) {
                const jsonResult = JSON.parse(responseResults[0].data);
                logger.trace({ jsonResult }, 'InteractiveMathCell: Received JSON result from broker.');
                setPyResult(jsonResult);
            }
        } catch (err: any) {
            const rawErrorMessage = err[0]?.data || 'An unknown error occurred.';
            logger.error({ error: err }, 'InteractiveMathCell: Received error from broker.');
            setPyResult({ error: formatError(rawErrorMessage) });
        }
    }, [latex, execute]);

    useEffect(() => {
        if (renderOnLoad && status.state === 'READY' && !hasRunOnLoad.current) {
            hasRunOnLoad.current = true;
            handleRun();
        }
    }, [status.state, renderOnLoad, handleRun]);

    const renderLatex = (str: string) => {
        try {
            return katex.renderToString(str, { throwOnError: false, displayMode: true });
        } catch (e) {
            return str;
        }
    };

    return (
        <div className={`interactive-cell ${hideInput ? 'input-hidden' : ''}`}>
            {!hideInput && (
                <>
                    <h4>Interactive LaTeX Evaluator</h4>
                    <p>Status: <span className={`status-${status.state.toLowerCase()}`}>{status.message}</span></p>
                    <MathQuillInput
                        latex={latex}
                        onChange={setLatex}
                    />
                    <button onClick={handleRun} disabled={status.state !== 'READY'}>
                        {status.state === 'BUSY' ? 'Calculating...' : 'Calculate'}
                    </button>
                </>
            )}
            <div className="output-area">
                {!hideInput && <h5>Result:</h5>}
                {pyResult?.error && (
                    <ResultPod title="Error">
                        <pre className="code-error">{pyResult.error}</pre>
                    </ResultPod>
                )}
                {pyResult?.result && (
                    <ResultPod title="Result">
                        <div dangerouslySetInnerHTML={{ __html: renderLatex(pyResult.result) }} />
                    </ResultPod>
                )}
                {pyResult?.solutions && pyResult.solutions.length > 0 && (
                    <ResultPod title="Solutions">
                        <div dangerouslySetInnerHTML={{ __html: renderLatex(pyResult.solutions.join(', ')) }} />
                    </ResultPod>
                )}
                {pyResult?.derivative && (
                    <ResultPod title="Derivative">
                        <div dangerouslySetInnerHTML={{ __html: renderLatex(pyResult.derivative) }} />
                    </ResultPod>
                )}
                {pyResult?.integral && (
                    <ResultPod title="Indefinite Integral">
                        <div dangerouslySetInnerHTML={{ __html: renderLatex(pyResult.integral) }} />
                    </ResultPod>
                )}
            </div>
        </div>
    );
};

export default InteractiveMathCell;
