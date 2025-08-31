import styles from "./LearningObjectives.module.css"

interface Objective {
    number: number
    description: string
}

interface LearningObjectivesProps {
    courseObjectives?: Objective[]
    moduleObjectives?: string[]
    additionalContent?: React.ReactNode
}

const LearningObjectives = ({
    courseObjectives = [],
    moduleObjectives = [],
    additionalContent = null,
}: LearningObjectivesProps) => {
    return (
        <div className={styles.learningObjectives}>
            <h3>Learning Objectives & Course Alignment</h3>

            {courseObjectives.length > 0 && (
                <>
                    <p>
                        <strong>Course Objectives Addressed:</strong>
                    </p>
                    <ul>
                        {courseObjectives.map((objective, index) => (
                            <li key={index}>
                                <strong>Objective {objective.number}:</strong>{" "}
                                {objective.description}
                            </li>
                        ))}
                    </ul>
                </>
            )}

            {moduleObjectives.length > 0 && (
                <>
                    <p>
                        <strong>By completing this module, you will:</strong>
                    </p>
                    <ul>
                        {moduleObjectives.map((objective, index) => (
                            <li key={index}>{objective}</li>
                        ))}
                    </ul>
                </>
            )}

            {additionalContent}
        </div>
    )
}

export default LearningObjectives
