import styles from "./StudyTips.module.css"

interface Tip {
    category: string
    advice: string
}

interface StudyTipsProps {
    title?: string
    tips?: (string | Tip)[]
    children?: React.ReactNode
}

const StudyTips = ({ title = "Study Tips", tips = [], children }: StudyTipsProps) => {
    return (
        <div className={styles.studyTips}>
            <h4>{title}</h4>

            {children
                ? children
                : tips.length > 0 && (
                      <ul>
                          {tips.map((tip, index) => (
                              <li key={index}>
                                  {typeof tip === "string" ? (
                                      <span dangerouslySetInnerHTML={{ __html: tip }} />
                                  ) : (
                                      <>
                                          <strong>{tip.category}:</strong> {tip.advice}
                                      </>
                                  )}
                              </li>
                          ))}
                      </ul>
                  )}
        </div>
    )
}

export default StudyTips
