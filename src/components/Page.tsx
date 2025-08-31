import Module from "./Module"

// Phase 0: Mathematical Learning Foundation
import { mathematicalLearning } from "../content/mathematicalLearning"

// Phase 1: Computational Foundations
import { algebraicExpressions } from "../content/algebraicExpressions"
import { arithmeticFoundation } from "../content/arithmeticFoundation"
import { complexNumbers } from "../content/complexNumbers"
import { equationsInequalities } from "../content/equationsInequalities"
import { exponentsRadicals } from "../content/exponentsRadicals"
import { fractionOperations } from "../content/fractionOperations"
import { polynomialsFactoring } from "../content/polynomialsFactoring"
import { propertiesOperations } from "../content/propertiesOperations"

// Phase 2: Functional Architecture
import { exponentialLogarithmicFunctions } from "../content/exponentialLogarithmic"
import { functionConcepts } from "../content/functionConcepts"
import { functionEvaluation } from "../content/functionEvaluation"
import { functionGraphing } from "../content/functionGraphing"
import { functionMistakes } from "../content/functionMistakes"
import { functionTransformations } from "../content/functionTransformations"
import { polynomialRationalFunctions } from "../content/polynomialFunctions"

// Phase 3: Trigonometric Systems
import { inverseTrigonometricFunctions } from "../content/inverseTrigonometricFunctions"
import { trigonometricEquations } from "../content/trigonometricEquations"
import { trigonometricFoundations } from "../content/trigonometricFoundations"
import { trigonometricGraphing } from "../content/trigonometricGraphing"
import { trigonometricIdentities } from "../content/trigonometricIdentities"

// Phase 4: Multi-Dimensional Mathematics
import { polarCoordinates } from "../content/polarCoordinates"
import { systemsEquationsInequalities } from "../content/systemsEquationsInequalities"
import { vectorsOperations } from "../content/vectorsOperations"

// Phase 5: Integration & Applications
import { commonPitfalls } from "../content/commonPitfalls"
import { patternRecognition } from "../content/patternRecognition"
import { problemSolvingWorkflow } from "../content/problemSolvingWorkflow"

const Page = () => {
    const generateOklabColors = (count: number) => {
        const colors = []
        const lightness = 0.6
        const chroma = 0.15

        for (let i = 0; i < count; i++) {
            const hue = (i / count) * 360
            colors.push(`oklch(${lightness} ${chroma} ${hue}deg)`)
        }
        return colors
    }

    // Six-Phase Systematic Curriculum Structure
    const phases = [
        {
            name: "Phase 0: Learning Foundation",
            modules: [mathematicalLearning],
        },
        {
            name: "Phase 1: Computational Foundations",
            modules: [
                arithmeticFoundation,
                propertiesOperations,
                algebraicExpressions,
                polynomialsFactoring,
                fractionOperations,
                exponentsRadicals,
                complexNumbers,
                equationsInequalities,
            ],
        },
        {
            name: "Phase 2: Functional Architecture",
            modules: [
                functionConcepts,
                functionEvaluation,
                functionGraphing,
                functionMistakes,
                functionTransformations,
                polynomialRationalFunctions,
                exponentialLogarithmicFunctions,
            ],
        },
        {
            name: "Phase 3: Trigonometric Systems",
            modules: [
                trigonometricFoundations,
                trigonometricGraphing,
                trigonometricIdentities,
                trigonometricEquations,
                inverseTrigonometricFunctions,
            ],
        },
        {
            name: "Phase 4: Multi-Dimensional Mathematics",
            modules: [
                systemsEquationsInequalities,
                polarCoordinates,
                vectorsOperations,
            ],
        },
        {
            name: "Phase 5: Integration & Applications",
            modules: [problemSolvingWorkflow, commonPitfalls, patternRecognition],
        },
    ]

    const allModules = phases.flatMap((phase) => phase.modules)

    const moduleColors = generateOklabColors(allModules.length)
    const phaseColors = generateOklabColors(phases.length)

    return (
        <div>
            <header>
                <h1>Systematic Pre-Calculus Study Guide</h1>
                <h2>
                    Evidence-Based Learning Architecture: From Learning Foundation to
                    Applications
                </h2>
                <p>
                    <em>
                        Pedagogically optimized for both active learning and reference
                        use, integrating systems thinking with mathematical
                        understanding
                    </em>
                </p>

                <nav>
                    <h3>Curriculum Architecture</h3>
                    {phases.map((phase, phaseIndex) => (
                        <div
                            key={phaseIndex}
                            className="phase-nav-item"
                            style={{
                                borderLeftColor: phaseColors[phaseIndex],
                                backgroundColor: `color-mix(in oklab, ${phaseColors[phaseIndex]} 8%, white)`,
                            }}>
                            <h4>{phase.name}</h4>
                            <ol>
                                {phase.modules.map((module) => (
                                    <li key={module.id}>
                                        <a href={`#${module.id}`}>{module.title}</a>
                                    </li>
                                ))}
                            </ol>
                        </div>
                    ))}
                </nav>
            </header>

            <main>
                {phases.map((phase, phaseIndex) => (
                    <div key={phaseIndex}>
                        <div
                            className="phase-section-header"
                            style={{
                                borderLeftColor: phaseColors[phaseIndex],
                                backgroundColor: `color-mix(in oklab, ${phaseColors[phaseIndex]} 12%, white)`,
                            }}>
                            <h2
                                className="phase-header"
                                style={{ color: phaseColors[phaseIndex] }}>
                                {phase.name}
                            </h2>
                        </div>
                        {phase.modules.map((module, moduleIndex) => {
                            const globalIndex =
                                phases
                                    .slice(0, phaseIndex)
                                    .reduce((sum, p) => sum + p.modules.length, 0) +
                                moduleIndex
                            return (
                                <Module
                                    key={module.id}
                                    index={globalIndex + 1}
                                    color={moduleColors[globalIndex]}
                                    title={module.title}
                                    id={module.id}>
                                    {module.content}
                                </Module>
                            )
                        })}
                    </div>
                ))}
            </main>

            <footer>
                <h2>Quick Reference Summary</h2>
                <h3>Essential Formulas & Concepts:</h3>
                <div className="auto-grid">
                    <div>
                        <h4>Algebraic</h4>
                        <ul>
                            <li>
                                <strong>Quadratic Formula:</strong>{" "}
                                <code>x = [-b ± √(b² - 4ac)] / (2a)</code>
                            </li>
                            <li>
                                <strong>Distance Formula:</strong>{" "}
                                <code>d = √[(x₂-x₁)² + (y₂-y₁)²]</code>
                            </li>
                            <li>
                                <strong>Slope:</strong> <code>m = (y₂-y₁)/(x₂-x₁)</code>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4>Trigonometric</h4>
                        <ul>
                            <li>
                                <strong>Degree-Radian:</strong>{" "}
                                <code>π radians = 180°</code>
                            </li>
                            <li>
                                <strong>Unit Circle:</strong>{" "}
                                <code>sin²θ + cos²θ = 1</code>
                            </li>
                            <li>
                                <strong>Special Angles:</strong> 30°, 45°, 60° triangles
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4>Functions & Systems</h4>
                        <ul>
                            <li>
                                <strong>Function Composition:</strong>{" "}
                                <code>(f ∘ g)(x) = f(g(x))</code>
                            </li>
                            <li>
                                <strong>Polar-Rectangular:</strong>{" "}
                                <code>x = r cos θ, y = r sin θ</code>
                            </li>
                            <li>
                                <strong>Vector Magnitude:</strong>{" "}
                                <code>|v| = √(a² + b²)</code>
                            </li>
                        </ul>
                    </div>
                </div>

                <h3>Systems Thinking Integration:</h3>
                <ul>
                    <li>
                        <strong>Systematic Investigation:</strong> "Nono, first, we
                        research!" - understand the pattern before applying
                    </li>
                    <li>
                        <strong>Constraint-Driven Elegance:</strong> Let limitations
                        force innovative, efficient solutions
                    </li>
                    <li>
                        <strong>Bio-Computational Patterns:</strong> Mathematics mirrors
                        successful evolutionary optimization
                    </li>
                    <li>
                        <strong>Implementation Verification:</strong> Always test
                        mathematical solutions like system deployments
                    </li>
                    <li>
                        <strong>Beyond Survival:</strong> Build foundational
                        understanding that enables advanced applications
                    </li>
                </ul>
            </footer>
        </div>
    )
}

export default Page
