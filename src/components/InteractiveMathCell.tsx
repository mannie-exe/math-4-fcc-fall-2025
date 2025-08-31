// src/components/InteractiveMathCell.tsx
import "katex/dist/katex.min.css"
import { useState, useEffect, useRef, useCallback } from "react"
import { useComputeBroker } from "../hooks/useComputeBroker"
import logger from "../utils/logger"
import MathQuillInput from "./MathQuillInput"
import ResultPod from "./ResultPod"
import { scripts } from "../workers/pythonScripts"
import { M } from "./pedagogical"

interface InteractiveMathCellProps {
    initialLatex: string
    renderOnLoad?: boolean
    hideInput?: boolean
}

interface ComputationResult {
    result?: string
    solutions?: string[]
    derivative?: string
    integral?: string
    error?: string
}

function sanitizeLatex(latex: string): string {
    return latex.replace(/\\ /g, " ")
}

function formatError(errorMessage: string): string {
    if (
        errorMessage.includes("LexerNoViableAltException") ||
        errorMessage.includes("LaTeXParsingError")
    ) {
        return "Error: Invalid or unsupported LaTeX expression. SymPy's parser is stricter than a visual editor and does not support all LaTeX commands, such as matrices or alignment environments."
    }
    return errorMessage
}

const InteractiveMathCell = ({
    initialLatex,
    renderOnLoad = false,
    hideInput = false,
}: InteractiveMathCellProps) => {
    const [latex, setLatex] = useState(initialLatex)
    const [pyResult, setPyResult] = useState<ComputationResult | null>(null)
    const { status, execute } = useComputeBroker()
    const hasRunOnLoad = useRef(false)

    const handleRun = useCallback(async () => {
        logger.info({ latex }, "InteractiveMathCell: Running calculation.")
        setPyResult(null)

        const sanitizedLatex = sanitizeLatex(latex)
        const pythonCode = scripts.EVALUATE_LATEX(sanitizedLatex)

        try {
            const responseResults = await execute(pythonCode)
            for (const atom of responseResults) {
                if (atom.type === "application/json") {
                    const jsonResult = JSON.parse(atom.data)
                    logger.trace(
                        { jsonResult },
                        "InteractiveMathCell: Received JSON result."
                    )
                    setPyResult(jsonResult)
                } else if (atom.type === "text/plain") {
                    logger.trace(
                        { stderr: atom.data },
                        "InteractiveMathCell: Received stderr."
                    )
                }
            }
        } catch (err: any) {
            const rawErrorMessage = err[0]?.data || "An unknown error occurred."
            logger.error(
                { error: err },
                "InteractiveMathCell: Received error from broker."
            )
            setPyResult({ error: formatError(rawErrorMessage) })
        }
    }, [latex, execute])

    useEffect(() => {
        if (renderOnLoad && status.state === "READY" && !hasRunOnLoad.current) {
            hasRunOnLoad.current = true
            handleRun()
        }
    }, [status.state, renderOnLoad, handleRun])

    const handleUseAsInput = (newLatex: string) => {
        setLatex(newLatex)
    }

    return (
        <div className={`interactive-cell ${hideInput ? "input-hidden" : ""}`}>
            {!hideInput && (
                <>
                    <h4>Interactive LaTeX Evaluator</h4>
                    <p>
                        Status:{" "}
                        <span className={`status-${status.state.toLowerCase()}`}>
                            {status.message}
                        </span>
                    </p>
                    <div className="input-row">
                        <MathQuillInput latex={latex} onChange={setLatex} />
                        <button onClick={handleRun} disabled={status.state !== "READY"}>
                            {status.state === "BUSY" ? "Calculating..." : "Calculate"}
                        </button>
                    </div>
                </>
            )}
            <div className="output-area">
                {pyResult?.error && (
                    <ResultPod title="Error">
                        <pre className="code-error">{pyResult.error}</pre>
                    </ResultPod>
                )}
                {pyResult?.result && (
                    <ResultPod
                        title="Result"
                        latexResult={pyResult.result}
                        onUseAsInput={handleUseAsInput}>
                        <M l={pyResult.result} />
                    </ResultPod>
                )}
                {pyResult?.solutions && pyResult.solutions.length > 0 && (
                    <ResultPod
                        title="Solutions"
                        latexResult={pyResult.solutions.join(", ")}
                        onUseAsInput={handleUseAsInput}>
                        <M l={pyResult.solutions.join(", ")} />
                    </ResultPod>
                )}
                {pyResult?.derivative && (
                    <ResultPod
                        title="Derivative"
                        latexResult={pyResult.derivative}
                        onUseAsInput={handleUseAsInput}>
                        <M l={pyResult.derivative} />
                    </ResultPod>
                )}
                {pyResult?.integral && (
                    <ResultPod
                        title="Indefinite Integral"
                        latexResult={pyResult.integral}
                        onUseAsInput={handleUseAsInput}>
                        <M l={pyResult.integral} />
                    </ResultPod>
                )}
            </div>
        </div>
    )
}

export default InteractiveMathCell
