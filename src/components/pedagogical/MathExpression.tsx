interface MathExpressionProps {
    children: React.ReactNode
    inline?: boolean
}

const MathExpression = ({ children, inline = true }: MathExpressionProps) => {
    const Tag = inline ? "code" : "div"

    // Helper function to safely encode mathematical expressions
    const encodeMathSymbols = (text: string) => {
        if (typeof text !== "string") return text

        return text
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/&(?!lt;|gt;|amp;|quot;|#)/g, "&amp;")
    }

    return (
        <Tag>
            {typeof children === "string" ? (
                <span
                    dangerouslySetInnerHTML={{ __html: encodeMathSymbols(children) }}
                />
            ) : (
                children
            )}
        </Tag>
    )
}

export default MathExpression
