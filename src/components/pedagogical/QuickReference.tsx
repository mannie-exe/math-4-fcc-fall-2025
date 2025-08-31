import styles from "./QuickReference.module.css"

interface Definition {
    term: string
    definition: string
}

interface QuickReferenceProps {
    title?: string
    items?: (string | Definition)[]
    children?: React.ReactNode
}

const QuickReference = ({
    title = "Quick Reference",
    items = [],
    children,
}: QuickReferenceProps) => {
    return (
        <div className={styles.quickReference}>
            <h4>{title}</h4>

            {children
                ? children
                : items.length > 0 && (
                      <ul>
                          {items.map((item, index) => (
                              <li key={index}>
                                  {typeof item === "string" ? (
                                      <span
                                          dangerouslySetInnerHTML={{ __html: item }}
                                      />
                                  ) : (
                                      <>
                                          <strong>{item.term}:</strong>{" "}
                                          {item.definition}
                                      </>
                                  )}
                              </li>
                          ))}
                      </ul>
                  )}
        </div>
    )
}

export default QuickReference
