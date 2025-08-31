// src/components/ResultPod.tsx
import React from "react"

interface ResultPodProps {
    title: string
    children: React.ReactNode
    latexResult?: string
    onUseAsInput?: (latex: string) => void
}

const ResultPod = ({ title, children, latexResult, onUseAsInput }: ResultPodProps) => {
    const handleUseAsInput = () => {
        if (onUseAsInput && latexResult) {
            onUseAsInput(latexResult)
        }
    }

    return (
        <div className="result-pod">
            <div className="pod-header">
                <h5 className="pod-title">{title}</h5>
                {onUseAsInput && latexResult && (
                    <button
                        className="pod-action-button"
                        onClick={handleUseAsInput}
                        title="Use this result as the next input">
                        ⤴ Use as Input
                    </button>
                )}
            </div>
            <div className="pod-content">{children}</div>
        </div>
    )
}

export default ResultPod
