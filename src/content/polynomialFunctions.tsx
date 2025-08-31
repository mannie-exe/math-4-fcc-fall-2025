import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
} from "../components/pedagogical"

export const polynomialRationalFunctions = {
    id: "polynomial-rational-functions",
    title: "Polynomial & Rational Functions",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 11,
                        description: "Analyze polynomial and rational functions",
                    },
                    {
                        number: 12,
                        description: "Find zeros and asymptotes of functions",
                    },
                ]}
                moduleObjectives={[
                    "Analyze end behavior of polynomial functions",
                    "Find zeros and their multiplicities",
                    "Identify vertical, horizontal, and oblique asymptotes",
                    "Graph polynomial and rational functions completely",
                    "Apply these functions to real-world modeling",
                ]}
            />

            <div>
                <h3>Polynomial Functions</h3>
                <h4>General Form: f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀</h4>
                <ul>
                    <li>
                        <strong>Degree:</strong> Highest power of x
                    </li>
                    <li>
                        <strong>Leading coefficient:</strong> Coefficient of highest
                        power term
                    </li>
                    <li>
                        <strong>End behavior:</strong> Determined by degree and leading
                        coefficient
                    </li>
                </ul>

                <h4>End Behavior Rules</h4>
                <table className="full-width-table">
                    <thead>
                        <tr>
                            <th>Degree</th>
                            <th>Leading Coef</th>
                            <th>Left End</th>
                            <th>Right End</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Even</td>
                            <td>Positive</td>
                            <td>+∞</td>
                            <td>+∞</td>
                        </tr>
                        <tr>
                            <td>Even</td>
                            <td>Negative</td>
                            <td>-∞</td>
                            <td>-∞</td>
                        </tr>
                        <tr>
                            <td>Odd</td>
                            <td>Positive</td>
                            <td>-∞</td>
                            <td>+∞</td>
                        </tr>
                        <tr>
                            <td>Odd</td>
                            <td>Negative</td>
                            <td>+∞</td>
                            <td>-∞</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div>
                <h3>Rational Functions</h3>
                <h4>Form: f(x) = P(x)/Q(x) where P, Q are polynomials</h4>
                <ul>
                    <li>
                        <strong>Vertical asymptotes:</strong> Where Q(x) = 0 but P(x) ≠
                        0
                    </li>
                    <li>
                        <strong>Horizontal asymptotes:</strong> Based on degrees of P
                        and Q
                    </li>
                    <li>
                        <strong>Holes:</strong> Where both P(x) = 0 and Q(x) = 0
                    </li>
                </ul>

                <h4>Horizontal Asymptote Rules</h4>
                <ul>
                    <li>
                        <strong>degree(P) &lt; degree(Q):</strong> y = 0
                    </li>
                    <li>
                        <strong>degree(P) = degree(Q):</strong> y = leading coef of P /
                        leading coef of Q
                    </li>
                    <li>
                        <strong>degree(P) &gt; degree(Q):</strong> No horizontal
                        asymptote (oblique asymptote)
                    </li>
                </ul>

                <WorkedExample
                    title="Rational Function Analysis"
                    problem="Analyze: f(x) = (2x² - 8)/(x² - x - 6)"
                    steps={[
                        "Factor numerator and denominator: f(x) = 2(x + 2)(x - 2)/[(x - 3)(x + 2)]",
                        "Simplify and identify holes: f(x) = 2(x - 2)/(x - 3), hole at x = -2",
                        "Find vertical asymptotes: x - 3 = 0 → x = 3",
                        "Find horizontal asymptote: Degrees are equal, so y = 2/1 = 2",
                        "Result: Hole at x = -2, VA at x = 3, HA at y = 2",
                    ]}
                />

                <RetrievalPractice
                    questions={[
                        "What is the end behavior of f(x) = -2x³ + 5x - 1?",
                        "Find vertical asymptotes of g(x) = (x + 1)/(x² - 4)",
                        "What is the horizontal asymptote of h(x) = (3x² + 1)/(x² - 5)?",
                        "How many zeros can a degree 4 polynomial have at most?",
                    ]}
                    answers={["Left: +∞, Right: -∞", "x = 2 and x = -2", "y = 3", "4"]}
                />

                <QuickReference
                    items={[
                        {
                            term: "End Behavior",
                            definition: "Determined by degree and leading coefficient.",
                        },
                        {
                            term: "Vertical Asymptotes",
                            definition: "Zeros of the denominator.",
                        },
                        {
                            term: "Horizontal Asymptotes",
                            definition: "Compare degrees of numerator and denominator.",
                        },
                        {
                            term: "Holes",
                            definition: "Common factors in numerator and denominator.",
                        },
                    ]}
                />

                <StudyTips
                    tips={[
                        {
                            category: "Factor first",
                            advice: "when analyzing rational functions.",
                        },
                        {
                            category: "Test values",
                            advice: "near asymptotes to determine graph behavior.",
                        },
                        {
                            category: "Follow a systematic approach",
                            advice: "Domain → Asymptotes → Intercepts → Graph.",
                        },
                        {
                            category: "Use a graphing calculator",
                            advice: "to verify your analysis.",
                        },
                    ]}
                />
            </div>
        </div>
    ),
}
