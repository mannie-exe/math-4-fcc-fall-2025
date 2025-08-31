import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
    InfoBox,
} from "../components/pedagogical"

export const complexNumbers = {
    id: "complex-numbers",
    title: "Complex Numbers",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 3,
                        description:
                            "Perform operations on complex numbers in standard form",
                    },
                    {
                        number: 2,
                        description:
                            "Understanding of radical expressions with negative values",
                    },
                    {
                        number: 16,
                        description: "Foundation for advanced algebraic concepts",
                    },
                ]}
                moduleObjectives={[
                    "Perform complex number operations",
                    "Understand conjugates",
                    "Simplify expressions involving i",
                ]}
            />

            <div>
                <div>
                    <h3>Foundation</h3>
                    <p>
                        <strong>Imaginary unit:</strong> <code>i = √(-1)</code>
                    </p>
                    <p>
                        <strong>Key property:</strong> <code>i² = -1</code>
                    </p>

                    <h3>Powers of i Pattern</h3>
                    <table className="full-width-table">
                        <thead>
                            <tr>
                                <th>Power</th>
                                <th>Value</th>
                                <th>Pattern</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>i¹</td>
                                <td>i</td>
                                <td rowSpan={4}>Repeats every 4</td>
                            </tr>
                            <tr>
                                <td>i²</td>
                                <td>-1</td>
                            </tr>
                            <tr>
                                <td>i³</td>
                                <td>-i</td>
                            </tr>
                            <tr>
                                <td>i⁴</td>
                                <td>1</td>
                            </tr>
                            <tr>
                                <td>i⁵</td>
                                <td>i</td>
                                <td>Same as i¹</td>
                            </tr>
                        </tbody>
                    </table>

                    <h3>Standard Form</h3>
                    <p>
                        <strong>Complex number:</strong> <code>a + bi</code>
                    </p>
                    <ul>
                        <li>
                            <strong>a</strong> = real part
                        </li>
                        <li>
                            <strong>bi</strong> = imaginary part
                        </li>
                        <li>
                            Examples: <code>3 + 2i</code>, <code>-1 + 4i</code>,{" "}
                            <code>5</code> (real), <code>3i</code> (pure imaginary)
                        </li>
                    </ul>
                </div>

                <div>
                    <h3>Operations with Complex Numbers</h3>

                    <h4>Addition/Subtraction:</h4>
                    <p>Combine real parts and imaginary parts separately</p>
                    <ul>
                        <li>
                            <code>(3 + 2i) + (1 + 4i) = (3+1) + (2i+4i) = 4 + 6i</code>
                        </li>
                        <li>
                            <code>(5 + 3i) - (2 + i) = (5-2) + (3i-i) = 3 + 2i</code>
                        </li>
                    </ul>

                    <h4>Multiplication (FOIL):</h4>
                    <p>
                        Use distributive property, remember <code>i² = -1</code>
                    </p>
                    <p>
                        <code>(2 + 3i)(1 + 4i)</code> step-by-step:
                    </p>
                    <ul>
                        <li>
                            <strong>F</strong>irst: <code>2 × 1 = 2</code>
                        </li>
                        <li>
                            <strong>O</strong>uter: <code>2 × 4i = 8i</code>
                        </li>
                        <li>
                            <strong>I</strong>nner: <code>3i × 1 = 3i</code>
                        </li>
                        <li>
                            <strong>L</strong>ast:{" "}
                            <code>3i × 4i = 12i² = 12(-1) = -12</code>
                        </li>
                        <li>
                            <strong>Combine:</strong>{" "}
                            <code>2 + 8i + 3i - 12 = -10 + 11i</code>
                        </li>
                    </ul>
                </div>
            </div>

            <div>
                <div>
                    <h4>Complex Conjugate:</h4>
                    <p>
                        For <code>a + bi</code>, the conjugate is <code>a - bi</code>
                    </p>
                    <p>
                        <strong>Property:</strong>{" "}
                        <code>(a + bi)(a - bi) = a² + b²</code> (always real!)
                    </p>
                    <p>
                        <strong>Example:</strong>{" "}
                        <code>
                            (3 + 2i)(3 - 2i) = 9 - 6i + 6i - 4i² = 9 - 4(-1) = 9 + 4 =
                            13
                        </code>
                    </p>

                    <h3>When Do Complex Numbers Appear?</h3>
                    <ul>
                        <li>
                            <strong>Quadratic equations:</strong> When{" "}
                            <code>b² - 4ac &lt; 0</code>
                        </li>
                        <li>
                            Example: <code>x² + 1 = 0 → x = ±i</code>
                        </li>
                        <li>
                            <strong>Electrical engineering:</strong> AC circuits
                        </li>
                        <li>
                            <strong>Physics:</strong> Wave functions, oscillations
                        </li>
                    </ul>

                    <InfoBox
                        variant="blue"
                        title='Common Student Question: "Are complex numbers real?"'>
                        <p>
                            <strong>Answer:</strong> Complex numbers are as "real" as
                            negative numbers! They're mathematical tools that:
                        </p>
                        <ul>
                            <li>Solve equations that have no real solutions</li>
                            <li>
                                Describe real physical phenomena (like AC electricity)
                            </li>
                            <li>
                                Follow all the same algebraic rules you already know
                            </li>
                            <li>
                                Just remember: <code>i² = -1</code> and treat{" "}
                                <code>i</code> like any variable!
                            </li>
                        </ul>
                    </InfoBox>
                </div>

                <div>
                    <h4>Division:</h4>
                    <p>
                        Multiply by conjugate of denominator to eliminate imaginary
                        parts from bottom
                    </p>
                    <p>
                        <code>(2 + i)/(1 + 2i)</code> step-by-step:
                    </p>
                    <ol>
                        <li>
                            Multiply by conjugate:{" "}
                            <code>(2 + i)/(1 + 2i) × (1 - 2i)/(1 - 2i)</code>
                        </li>
                        <li>
                            Numerator:{" "}
                            <code>
                                (2 + i)(1 - 2i) = 2 - 4i + i - 2i² = 2 - 3i + 2 = 4 - 3i
                            </code>
                        </li>
                        <li>
                            Denominator:{" "}
                            <code>(1 + 2i)(1 - 2i) = 1 - 4i² = 1 + 4 = 5</code>
                        </li>
                        <li>
                            Result: <code>(4 - 3i)/5 = 4/5 - 3i/5</code>
                        </li>
                    </ol>
                </div>
            </div>

            <div>
                <h3>Polar Form of Complex Numbers</h3>
                <p>
                    A complex number <strong>z = a + bi</strong> can also be represented
                    in polar form as <strong>z = r(cos(θ) + i sin(θ))</strong>.
                </p>
                <ul>
                    <li>
                        <strong>r:</strong> The modulus (distance from the origin). r =
                        √(a² + b²).
                    </li>
                    <li>
                        <strong>θ:</strong> The argument (angle with the positive real
                        axis). θ = arctan(b/a).
                    </li>
                </ul>

                <h4>Example: Convert 3 + 4i to polar form</h4>
                <ol>
                    <li>Find r: r = √(3² + 4²) = √25 = 5.</li>
                    <li>Find θ: θ = arctan(4/3) ≈ 53.1°.</li>
                    <li>Polar form: z ≈ 5(cos(53.1°) + i sin(53.1°)).</li>
                </ol>
            </div>

            <div>
                <h3>DeMoivre's Theorem</h3>
                <p>
                    DeMoivre's Theorem provides a formula for finding powers of complex
                    numbers in polar form.
                </p>
                <p>
                    <strong>[r(cos(θ) + i sin(θ))]ⁿ = rⁿ(cos(nθ) + i sin(nθ))</strong>
                </p>

                <h4>Example: Calculate (1 + i)⁴</h4>
                <ol>
                    <li>
                        Convert to polar form:
                        <ul>
                            <li>r = √(1² + 1²) = √2.</li>
                            <li>θ = arctan(1/1) = π/4.</li>
                            <li>Polar form: √2(cos(π/4) + i sin(π/4)).</li>
                        </ul>
                    </li>
                    <li>
                        Apply DeMoivre's Theorem:
                        <ul>
                            <li>(√2)⁴(cos(4 * π/4) + i sin(4 * π/4))</li>
                            <li>4(cos(π) + i sin(π))</li>
                            <li>4(-1 + 0i) = -4</li>
                        </ul>
                    </li>
                </ol>
            </div>

            <WorkedExample
                title="Worked Example: Complex Number Operations"
                problem="Simplify: (3 + 2i)(1 - i) - (2 - 3i)"
                steps={[
                    "Multiply the complex numbers using FOIL: (3 + 2i)(1 - i) = 3 - 3i + 2i - 2i² = 3 - i + 2 = 5 - i",
                    "Subtract the second complex number: (5 - i) - (2 - 3i) = 5 - i - 2 + 3i = 3 + 2i",
                    "Answer: 3 + 2i",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "What is i³?",
                    "Simplify: (2 + 3i) + (1 - 2i)",
                    "What is the conjugate of 4 - 5i?",
                    "Simplify: i⁸",
                ]}
                answers={["-i", "3 + i", "4 + 5i", "1"]}
            />

            <QuickReference
                items={[
                    { term: "Standard Form", definition: "a + bi" },
                    { term: "i² = -1", definition: "(fundamental property)" },
                    { term: "Powers of i cycle", definition: "i, -1, -i, 1" },
                    { term: "Conjugate", definition: "a + bi → a - bi" },
                    { term: "Addition/Subtraction", definition: "Combine like parts" },
                    { term: "Division", definition: "Multiply by conjugate" },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Master the i powers pattern",
                        advice: "It repeats every 4 powers",
                    },
                    {
                        category: "Treat i like a variable",
                        advice: "Use familiar algebraic rules",
                    },
                    {
                        category: "Remember i² = -1",
                        advice: "This is the key to all simplification",
                    },
                    {
                        category: "Use conjugates for division",
                        advice: "Eliminates imaginary denominators",
                    },
                    {
                        category: "Check your arithmetic",
                        advice: "FOIL carefully and combine like terms",
                    },
                ]}
            />
        </div>
    ),
}
