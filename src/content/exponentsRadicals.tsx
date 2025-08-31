import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
    InfoBox,
} from "../components/pedagogical"

export const exponentsRadicals = {
    id: "exponents-radicals",
    title: "Exponents and Radicals",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 2,
                        description:
                            "Simplify radical expressions and expressions with rational exponents",
                    },
                    {
                        number: 1,
                        description: "Foundation for algebraic manipulation skills",
                    },
                    {
                        number: 3,
                        description: "Preparation for complex number operations",
                    },
                ]}
                moduleObjectives={[
                    "Apply exponent rules correctly",
                    "Simplify radical expressions",
                    "Rationalize denominators",
                ]}
            />

            <div>
                <div>
                    <h3>Basic Exponent Rules</h3>
                    <table className="full-width-table">
                        <thead>
                            <tr>
                                <th>Rule Name</th>
                                <th>Formula</th>
                                <th>Example</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>Product Rule</td>
                                <td>
                                    <code>x^a × x^b = x^(a+b)</code>
                                </td>
                                <td>
                                    <code>x³ × x² = x⁵</code>
                                </td>
                            </tr>
                            <tr>
                                <td>Quotient Rule</td>
                                <td>
                                    <code>x^a ÷ x^b = x^(a-b)</code>
                                </td>
                                <td>
                                    <code>x⁵ ÷ x² = x³</code>
                                </td>
                            </tr>
                            <tr>
                                <td>Power Rule</td>
                                <td>
                                    <code>(x^a)^b = x^(ab)</code>
                                </td>
                                <td>
                                    <code>(x³)² = x⁶</code>
                                </td>
                            </tr>
                            <tr>
                                <td>Zero Power</td>
                                <td>
                                    <code>x^0 = 1</code>
                                </td>
                                <td>
                                    <code>5^0 = 1</code>
                                </td>
                            </tr>
                            <tr>
                                <td>Negative Power</td>
                                <td>
                                    <code>x^(-a) = 1/x^a</code>
                                </td>
                                <td>
                                    <code>x^(-2) = 1/x²</code>
                                </td>
                            </tr>
                            <tr>
                                <td>Fractional Power</td>
                                <td>
                                    <code>x^(1/n) = ⁿ√x</code>
                                </td>
                                <td>
                                    <code>x^(1/2) = √x</code>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <div>
                    <h3>Radical Rules</h3>
                    <p>
                        <strong>Key insight:</strong> Radicals are fractional exponents!
                    </p>
                    <ul>
                        <li>
                            <code>√x = x^(1/2)</code>
                        </li>
                        <li>
                            <code>∛x = x^(1/3)</code>
                        </li>
                        <li>
                            <code>√(xy) = √x × √y</code>
                        </li>
                        <li>
                            <code>√(x/y) = √x / √y</code>
                        </li>
                        <li>
                            <code>√(x²) = |x|</code> (absolute value because we need
                            positive result)
                        </li>
                    </ul>

                    <h4>Simplifying Strategy:</h4>
                    <ol>
                        <li>Find perfect square factors</li>
                        <li>
                            Pull them out: <code>√(4 × 3) = 2√3</code>
                        </li>
                        <li>
                            Example: <code>√50 = 5√2</code>
                        </li>
                    </ol>

                    <h4>Perfect Square Recognition:</h4>
                    <p>
                        Common perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100,
                        121, 144...
                    </p>

                    <h4>Why √(x²) = |x|:</h4>
                    <p>
                        If x = -3, then x² = 9, and √9 = 3 (not -3). So we need |x| to
                        ensure positive output.
                    </p>
                </div>
            </div>

            <div>
                <div>
                    <h3>Rationalizing the Denominator</h3>
                    <p>
                        <strong>Goal:</strong> Eliminate radicals from denominators
                    </p>
                    <p>
                        <strong>Why:</strong> Standard mathematical form avoids radicals
                        in denominators
                    </p>

                    <h4>Type 1: Single Radical in Denominator</h4>
                    <p>
                        <strong>Strategy:</strong> Multiply by the radical over itself
                    </p>

                    <h5>
                        Example: <code>1/√2</code>
                    </h5>
                    <ol>
                        <li>
                            Multiply by <code>√2/√2</code>:{" "}
                            <code>(1/√2) × (√2/√2)</code>
                        </li>
                        <li>
                            Numerator: <code>1 × √2 = √2</code>
                        </li>
                        <li>
                            Denominator: <code>√2 × √2 = 2</code>
                        </li>
                        <li>
                            Result: <code>√2/2</code>
                        </li>
                    </ol>

                    <h5>More Examples:</h5>
                    <ul>
                        <li>
                            <code>3/√5 = 3√5/5</code>
                        </li>
                        <li>
                            <code>2/√3 = 2√3/3</code>
                        </li>
                        <li>
                            <code>1/(2√7) = √7/(2×7) = √7/14</code>
                        </li>
                    </ul>

                    <InfoBox variant="blue" title="Why Rationalize Denominators?">
                        <p>
                            <strong>Historical reason:</strong> Makes calculations
                            easier when working by hand
                        </p>
                        <p>
                            <strong>Mathematical reason:</strong> Standard form for
                            comparing and combining expressions
                        </p>
                        <p>
                            <strong>Practical reason:</strong> Required for many
                            advanced math applications
                        </p>
                    </InfoBox>
                </div>

                <div>
                    <h4>Type 2: Conjugate Method (Binomial Denominators)</h4>
                    <p>
                        <strong>For denominators like:</strong> <code>a + √b</code> or{" "}
                        <code>a - √b</code>
                    </p>
                    <p>
                        <strong>Strategy:</strong> Multiply by the conjugate
                    </p>

                    <h5>
                        Example: <code>2/(3 - √5)</code>
                    </h5>
                    <ol>
                        <li>
                            Conjugate of <code>3 - √5</code> is <code>3 + √5</code>
                        </li>
                        <li>
                            Multiply: <code>(2/(3 - √5)) × ((3 + √5)/(3 + √5))</code>
                        </li>
                        <li>
                            Numerator: <code>2(3 + √5) = 6 + 2√5</code>
                        </li>
                        <li>
                            Denominator: <code>(3 - √5)(3 + √5) = 9 - 5 = 4</code>
                        </li>
                        <li>
                            Result: <code>(6 + 2√5)/4 = (3 + √5)/2</code>
                        </li>
                    </ol>

                    <h5>Key Pattern: Difference of Squares</h5>
                    <p>
                        <code>(a - b)(a + b) = a² - b²</code>
                    </p>
                    <p>
                        This eliminates the radical:{" "}
                        <code>(3 - √5)(3 + √5) = 9 - (√5)² = 9 - 5 = 4</code>
                    </p>

                    <h5>More Examples:</h5>
                    <ul>
                        <li>
                            <code>
                                1/(1 + √2) = (1 - √2)/((1)² - (√2)²) = (1 - √2)/(1 - 2)
                                = (1 - √2)/(-1) = √2 - 1
                            </code>
                        </li>
                        <li>
                            <code>
                                3/(2 + √3) = 3(2 - √3)/(4 - 3) = 3(2 - √3)/1 = 6 - 3√3
                            </code>
                        </li>
                    </ul>
                </div>
            </div>

            <WorkedExample
                title="Simplifying Complex Radical Expression"
                problem="Simplify and rationalize: (√18 + √8)/(√2)"
                steps={[
                    "Simplify the radicals in the numerator: √18 = 3√2, √8 = 2√2",
                    "Combine like terms: 3√2 + 2√2 = 5√2",
                    "Simplify the fraction: (5√2)/(√2) = 5",
                    "Answer: 5",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Simplify: x⁴ · x³",
                    "Rationalize: 1/√3",
                    "Simplify: √75",
                    "Rationalize: 2/(1 + √5)",
                ]}
                answers={["x⁷", "√3/3", "5√3", "(√5 - 1)/2"]}
            />

            <QuickReference
                items={[
                    { term: "Product Rule", definition: "x^a × x^b = x^(a+b)" },
                    { term: "Quotient Rule", definition: "x^a ÷ x^b = x^(a-b)" },
                    { term: "Power Rule", definition: "(x^a)^b = x^(ab)" },
                    { term: "Radical to Exponent", definition: "ⁿ√x = x^(1/n)" },
                    { term: "Rationalization", definition: "Multiply by conjugate" },
                ]}
            />

            <StudyTips
                tips={[
                    { category: "Master the exponent rules", advice: "" },
                    { category: "Practice factoring perfect squares", advice: "" },
                    {
                        category: "Remember rationalization purpose",
                        advice: "standard form",
                    },
                    { category: "Check your work by squaring both sides", advice: "" },
                ]}
            />
        </div>
    ),
}
