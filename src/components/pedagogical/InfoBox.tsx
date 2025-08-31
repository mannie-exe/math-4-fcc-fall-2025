import styles from "./InfoBox.module.css"

interface InfoBoxProps {
    variant?: "blue" | "yellow" | "green"
    title?: string
    children: React.ReactNode
}

const InfoBox = ({ variant = "blue", title, children }: InfoBoxProps) => {
    const variantClass = {
        blue: styles.infoBoxBlue,
        yellow: styles.infoBoxYellow,
        green: styles.infoBoxGreen,
    }[variant]

    return (
        <div className={`${styles.infoBox} ${variantClass}`}>
            {title && <h5>{title}</h5>}
            {children}
        </div>
    )
}

export default InfoBox
