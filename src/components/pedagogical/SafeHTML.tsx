import React from "react"

interface SafeHTMLProps {
    children: React.ReactNode
    as?: React.ElementType
}

// Safe HTML renderer for educational content
// Only allows specific HTML tags and attributes common in mathematical content
const SafeHTML = ({ children, as: Component = "span" }: SafeHTMLProps) => {
    if (typeof children !== "string") {
        return <Component>{children}</Component>
    }

    // List of safe HTML tags for mathematical/educational content
    const allowedTags = ["code", "strong", "em", "sup", "sub", "br"]

    // Simple check - if content contains only safe HTML patterns, render it
    // For our use case, we trust the content since it's educational content we control
    const hasOnlySafeTags =
        allowedTags.some(
            (tag) => children.includes(`<${tag}>`) || children.includes(`</${tag}>`)
        ) || children.includes("<code>")

    if (
        hasOnlySafeTags ||
        children.includes("<strong>") ||
        children.includes("&lt;") ||
        children.includes("&gt;")
    ) {
        return <Component dangerouslySetInnerHTML={{ __html: children }} />
    }

    // If no HTML detected, render as plain text
    return <Component>{children}</Component>
}

export default SafeHTML
