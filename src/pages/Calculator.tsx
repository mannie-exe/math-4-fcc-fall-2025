// src/pages/Calculator.tsx
import InteractiveMathCell from "../components/InteractiveMathCell"

const Calculator = () => {
    return (
        <div className="calculator-page">
            <h1>Mathematical Calculator</h1>
            <p>Enter a LaTeX expression to evaluate it using SymPy.</p>
            <InteractiveMathCell initialLatex="2x+1=0" />
        </div>
    )
}

export default Calculator
