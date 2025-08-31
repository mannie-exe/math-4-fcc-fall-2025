import styles from "./RetrievalPractice.module.css"

interface RetrievalPracticeProps {
    questions?: string[]
    answers?: string[]
    customInstructions?: string
}

const RetrievalPractice = ({
    questions = [],
    answers = [],
    customInstructions = "Test your understanding without looking back at the material:",
}: RetrievalPracticeProps) => {
    return (
        <div className={styles.retrievalPractice}>
            <h4>Retrieval Practice</h4>
            <p>{customInstructions}</p>

            {questions.length > 0 && (
                <ol>
                    {questions.map((question, index) => (
                        <li key={index}>
                            <span dangerouslySetInnerHTML={{ __html: question }} />
                        </li>
                    ))}
                </ol>
            )}

            {answers.length > 0 && (
                <details className={styles.answerKey}>
                    <summary>Click to reveal answers</summary>
                    <ol>
                        {answers.map((answer, index) => (
                            <li key={index}>
                                <span dangerouslySetInnerHTML={{ __html: answer }} />
                            </li>
                        ))}
                    </ol>
                </details>
            )}
        </div>
    )
}

export default RetrievalPractice
