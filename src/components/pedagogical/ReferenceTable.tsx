interface ReferenceTableProps {
    headers?: string[]
    rows?: (string | React.ReactNode)[][]
    className?: string
    caption?: string
}

const ReferenceTable = ({
    headers = [],
    rows = [],
    className = "full-width-table",
    caption,
}: ReferenceTableProps) => {
    return (
        <table className={className}>
            {caption && <caption>{caption}</caption>}
            {headers.length > 0 && (
                <thead>
                    <tr>
                        {headers.map((header, index) => (
                            <th key={index}>{header}</th>
                        ))}
                    </tr>
                </thead>
            )}
            <tbody>
                {rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                        {row.map((cell, cellIndex) => (
                            <td key={cellIndex}>
                                {typeof cell === "string" ? (
                                    <span dangerouslySetInnerHTML={{ __html: cell }} />
                                ) : (
                                    cell
                                )}
                            </td>
                        ))}
                    </tr>
                ))}
            </tbody>
        </table>
    )
}

export default ReferenceTable
