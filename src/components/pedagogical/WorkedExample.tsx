import styles from "./WorkedExample.module.css"

interface WorkedExampleProps {
    title: string
    problem?: string
    steps?: string[]
    children?: React.ReactNode
}

const WorkedExample = ({
    title,
    problem,
    steps = [],
    children,
}: WorkedExampleProps) => {
    return (
        <div className={styles.workedExample}>
            <h4>{title}</h4>
            {problem && (
                <p>
                    <strong>{problem}</strong>
                </p>
            )}

            {children
                ? children
                : steps.length > 0 && (
                      <div className={styles.solutionSteps}>
                          {steps.map((step, index) => (
                              <p key={index}>
                                  <strong>Step {index + 1}:</strong> {step}
                              </p>
                          ))}
                      </div>
                  )}
        </div>
    )
}

export default WorkedExample
