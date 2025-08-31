// src/components/pedagogical/M.tsx
import React, { useState, useEffect } from "react"
import "katex/dist/katex.min.css"

// We will dynamically import KaTeX
type Katex = any

interface MProps {
    l: string // 'l' for LaTeX
    inline?: boolean
}

let katexPromise: Promise<Katex> | null = null

const M: React.FC<MProps> = ({ l, inline = false }) => {
    const [html, setHtml] = useState(l) // Default to raw LaTeX
    const [isLoaded, setIsLoaded] = useState(false)

    useEffect(() => {
        if (!katexPromise) {
            katexPromise = import("katex").then((mod) => mod.default)
        }

        if (katexPromise) {
            katexPromise.then((katex) => {
                const renderedHtml = katex.renderToString(l, {
                    throwOnError: false,
                    displayMode: !inline,
                })
                setHtml(renderedHtml)
                setIsLoaded(true)
            })
        }
    }, [l, inline])

    if (inline) {
        return (
            <span
                dangerouslySetInnerHTML={{ __html: html }}
                className={isLoaded ? "" : "katex-loading"}
            />
        )
    }

    return (
        <div
            dangerouslySetInnerHTML={{ __html: html }}
            className={isLoaded ? "" : "katex-loading"}
        />
    )
}

export default M
