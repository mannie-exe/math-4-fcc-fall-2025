import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
    InfoBox,
} from "../components/pedagogical"

export const polynomialsFactoring = {
    id: "polynomials-factoring",
    title: "Polynomials and Factoring",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 3,
                        description:
                            "Perform operations on algebraic expressions and polynomials",
                    },
                    { number: 4, description: "Factor polynomials completely" },
                ]}
                moduleObjectives={[
                    "Classify polynomials by degree and number of terms",
                    "Master all major factoring techniques",
                    "Apply FOIL and polynomial multiplication",
                    "Simplify complex algebraic fractions",
                    "Recognize special factoring patterns",
                ]}
            />

            <div>
                <div>
                    <h3>Polynomial Classification by Number of Terms</h3>
                    <dl>
                        <dt>
                            <strong>Monomial (1 term):</strong>
                        </dt>
                        <dd>
                            <code>5x³</code>, <code>-7</code>, <code>2xy²</code>
                        </dd>

                        <dt>
                            <strong>Binomial (2 terms):</strong>
                        </dt>
                        <dd>
                            <code>x + 3</code>, <code>2x² - 5y</code>,{" "}
                            <code>3a - 4b</code>
                        </dd>

                        <dt>
                            <strong>Trinomial (3 terms):</strong>
                        </dt>
                        <dd>
                            <code>x² + 5x + 6</code>, <code>a² - 2ab + b²</code>
                        </dd>

                        <dt>
                            <strong>Polynomial (4+ terms):</strong>
                        </dt>
                        <dd>
                            <code>x³ + 2x² - 5x + 1</code>
                        </dd>
                    </dl>

                    <h3>Degree of Polynomials</h3>
                    <p>
                        <strong>Degree:</strong> Highest power of the variable
                    </p>
                    <ul>
                        <li>
                            <code>3x⁴ + 2x² - 1</code> → Degree 4
                        </li>
                        <li>
                            <code>5x²y³ + 3xy</code> → Degree 5 (2+3 from first term)
                        </li>
                    </ul>
                </div>

                <div>
                    <h3>Operations with Polynomials</h3>

                    <h4>Addition:</h4>
                    <p>Combine like terms</p>
                    <code>(2x² + 3x - 1) + (x² - 5x + 4) = 3x² - 2x + 3</code>

                    <h4>Subtraction:</h4>
                    <p>Distribute the negative, then combine like terms</p>
                    <code>(2x² + 3x - 1) - (x² - 5x + 4) = x² + 8x - 5</code>

                    <h4>Multiplication:</h4>
                    <h5>Monomial × Polynomial:</h5>
                    <code>3x(2x² + 5x - 1) = 6x³ + 15x² - 3x</code>

                    <h5>Binomial × Binomial (FOIL):</h5>
                    <code>(x + 3)(x + 5) = x² + 8x + 15</code>
                    <ul>
                        <li>
                            <strong>F</strong>irst: x × x = x²
                        </li>
                        <li>
                            <strong>O</strong>uter: x × 5 = 5x
                        </li>
                        <li>
                            <strong>I</strong>nner: 3 × x = 3x
                        </li>
                        <li>
                            <strong>L</strong>ast: 3 × 5 = 15
                        </li>
                    </ul>
                </div>
            </div>

            <div>
                <div>
                    <h3>Factoring Techniques</h3>

                    <h4>Greatest Common Factor (GCF)</h4>
                    <p>
                        <strong>Goal:</strong> Pull out the largest common factor
                    </p>

                    <h5>Step-by-Step Process:</h5>
                    <p>
                        <strong>Example:</strong> <code>15x²y + 10xy²</code>
                    </p>
                    <ol>
                        <li>Break down coefficients: 15 = 3×5, 10 = 2×5</li>
                        <li>Common coefficient: 5</li>
                        <li>Common variables: x¹, y¹ (lowest powers)</li>
                        <li>GCF = 5xy</li>
                        <li>
                            Factor: <code>5xy(3x + 2y)</code>
                        </li>
                        <li>Check: Expand to verify ✓</li>
                    </ol>

                    <h5>More Examples:</h5>
                    <ul>
                        <li>
                            <code>12x³ = 4x² · 3x</code>
                        </li>
                        <li>
                            <code>6x² + 9x = 3x(2x + 3)</code>
                        </li>
                        <li>
                            <code>4a²b - 8ab² = 4ab(a - 2b)</code>
                        </li>
                    </ul>

                    <InfoBox
                        variant="blue"
                        title='Common Student Question: "How do I find the GCF quickly?"'>
                        <p>
                            <strong>Answer:</strong> Look for the "biggest pieces" you
                            can factor out:
                        </p>
                        <ul>
                            <li>
                                <strong>Numbers:</strong> Find the largest number that
                                divides all coefficients
                            </li>
                            <li>
                                <strong>Variables:</strong> Take the{" "}
                                <em>lowest power</em> of each variable that appears in
                                ALL terms
                            </li>
                            <li>
                                <strong>Check:</strong> Whatever you factor out should
                                divide evenly into every term
                            </li>
                        </ul>
                    </InfoBox>
                </div>

                <div>
                    <h4>Special Factoring Patterns</h4>

                    <h5>Difference of Squares</h5>
                    <p>
                        <strong>Pattern:</strong> <code>a² - b² = (a + b)(a - b)</code>
                    </p>
                    <p>
                        <strong>Clues:</strong> Two terms, both perfect squares,
                        subtraction
                    </p>

                    <h6>Examples:</h6>
                    <ul>
                        <li>
                            <code>x² - 9 = (x + 3)(x - 3)</code>
                        </li>
                        <li>
                            <code>25x² - 16 = (5x + 4)(5x - 4)</code>
                        </li>
                        <li>
                            <code>4a² - 25b² = (2a + 5b)(2a - 5b)</code>
                        </li>
                    </ul>

                    <h5>Perfect Square Trinomial</h5>
                    <p>
                        <strong>Pattern:</strong> <code>a² ± 2ab + b² = (a ± b)²</code>
                    </p>
                    <p>
                        <strong>Test:</strong> Middle term = 2×√(first)×√(last)
                    </p>

                    <h6>Examples:</h6>
                    <ul>
                        <li>
                            <code>x² + 10x + 25 = (x + 5)²</code>
                        </li>
                        <li>
                            <code>4x² - 12x + 9 = (2x - 3)²</code>
                        </li>
                        <li>
                            <code>9y² + 30y + 25 = (3y + 5)²</code>
                        </li>
                    </ul>

                    <h5>Sum and Difference of Cubes</h5>
                    <p>
                        <strong>Sum of Cubes Pattern:</strong>{" "}
                        <code>a³ + b³ = (a + b)(a² - ab + b²)</code>
                    </p>
                    <p>
                        <strong>Difference of Cubes Pattern:</strong>{" "}
                        <code>a³ - b³ = (a - b)(a² + ab + b²)</code>
                    </p>

                    <p>
                        <strong>Memory Device:</strong> "Same, Opposite, Always
                        Positive"
                    </p>
                    <ul>
                        <li>
                            <strong>First factor:</strong> Same sign as between the
                            cubes
                        </li>
                        <li>
                            <strong>Second factor:</strong> First term same, middle
                            opposite, last always positive
                        </li>
                    </ul>

                    <h6>Examples:</h6>
                    <ul>
                        <li>
                            <code>x³ + 8 = x³ + 2³ = (x + 2)(x² - 2x + 4)</code>
                        </li>
                        <li>
                            <code>27x³ - 1 = (3x)³ - 1³ = (3x - 1)(9x² + 3x + 1)</code>
                        </li>
                        <li>
                            <code>
                                8y³ + 125 = (2y)³ + 5³ = (2y + 5)(4y² - 10y + 25)
                            </code>
                        </li>
                    </ul>

                    <InfoBox variant="blue" title="Why These Patterns Work">
                        <p>
                            <strong>Verification for Sum of Cubes:</strong>
                        </p>
                        <p>
                            <code>
                                (a + b)(a² - ab + b²) = a³ - a²b + ab² + a²b - ab² + b³
                                = a³ + b³
                            </code>
                        </p>
                        <p>Notice how the middle terms cancel out!</p>
                    </InfoBox>

                    <h6>Factoring by Grouping (4+ Terms)</h6>
                    <p>
                        <strong>Strategy:</strong> Group terms in pairs, factor each
                        group, then factor the common binomial
                    </p>

                    <p>
                        <strong>Example:</strong> <code>xy + 2y + 3x + 6</code>
                    </p>
                    <ol>
                        <li>
                            Group: <code>(xy + 2y) + (3x + 6)</code>
                        </li>
                        <li>
                            Factor each group: <code>y(x + 2) + 3(x + 2)</code>
                        </li>
                        <li>
                            Factor out common binomial: <code>(x + 2)(y + 3)</code>
                        </li>
                    </ol>

                    <p>
                        <strong>Another Example:</strong> <code>2x³ - 6x² + x - 3</code>
                    </p>
                    <ol>
                        <li>
                            Group: <code>(2x³ - 6x²) + (x - 3)</code>
                        </li>
                        <li>
                            Factor each group: <code>2x²(x - 3) + 1(x - 3)</code>
                        </li>
                        <li>
                            Factor out common binomial: <code>(x - 3)(2x² + 1)</code>
                        </li>
                    </ol>

                    <h5>General Trinomial Factoring</h5>
                    <p>
                        <strong>For:</strong> <code>ax² + bx + c</code>
                    </p>
                    <p>
                        <strong>When a = 1:</strong> Find two numbers that multiply to c
                        and add to b
                    </p>
                    <p>
                        <strong>Example:</strong>{" "}
                        <code>x² + 7x + 12 = (x + 3)(x + 4)</code>
                    </p>
                </div>
            </div>

            <div>
                <div>
                    <h3>Algebraic Fractions</h3>
                    <h4>Simplifying by Factoring and Canceling:</h4>
                    <ul>
                        <li>
                            <code>6x²/9x = 2x/3</code> (cancel common factors)
                        </li>
                        <li>
                            <code>(x² - 4)/(x + 2) = (x+2)(x-2)/(x+2) = x - 2</code>
                        </li>
                        <li>
                            <code>
                                (x² - 9)/(x² + 6x + 9) = (x-3)(x+3)/(x+3)² = (x-3)/(x+3)
                            </code>
                        </li>
                    </ul>

                    <h4>Key Rule:</h4>
                    <p>
                        You can only cancel <strong>factors</strong> (things being
                        multiplied), never <strong>terms</strong> (things being
                        added/subtracted).
                    </p>
                    <p>
                        <strong>Wrong:</strong> <code>(x+3)/(x+5) ≠ 3/5</code>
                    </p>
                </div>

                <div>
                    <h4>Adding Algebraic Fractions:</h4>
                    <p>
                        <strong>Same denominator:</strong> <code>3/x + 5/x = 8/x</code>
                    </p>

                    <p>
                        <strong>Different denominators:</strong>
                    </p>
                    <p>
                        <code>2/x + 3/(x+1) = ?</code>
                    </p>

                    <h5>Step-by-Step:</h5>
                    <ol>
                        <li>
                            Find LCD: <code>x(x+1)</code>
                        </li>
                        <li>
                            Convert: <code>2/x = 2(x+1)/[x(x+1)]</code>
                        </li>
                        <li>
                            Convert: <code>3/(x+1) = 3x/[x(x+1)]</code>
                        </li>
                        <li>
                            Add: <code>[2(x+1) + 3x]/[x(x+1)] = (5x+2)/[x(x+1)]</code>
                        </li>
                    </ol>

                    <h4>Multiplying/Dividing Algebraic Fractions:</h4>
                    <ul>
                        <li>
                            <strong>Multiply:</strong>{" "}
                            <code>(a/b) × (c/d) = ac/bd</code>
                        </li>
                        <li>
                            <strong>Divide:</strong>{" "}
                            <code>(a/b) ÷ (c/d) = (a/b) × (d/c)</code>
                        </li>
                    </ul>
                </div>
            </div>

            <WorkedExample
                title="Complete Factoring Process"
                problem="Factor completely: 12x³ - 48x"
                steps={[
                    "Look for GCF first: 12x(x² - 4)",
                    "Recognize difference of squares: x² - 4 = (x + 2)(x - 2)",
                    "Final Answer: 12x(x + 2)(x - 2)",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Factor: 6x² + 9x",
                    "Factor: x² - 25",
                    "Factor: x² + 10x + 25",
                    "Multiply: (2x + 3)(x - 4)",
                ]}
                answers={["3x(2x + 3)", "(x + 5)(x - 5)", "(x + 5)²", "2x² - 5x - 12"]}
            />

            <QuickReference
                items={[
                    {
                        term: "GCF First",
                        definition: "Always look for greatest common factor.",
                    },
                    {
                        term: "Difference of Squares",
                        definition: "a² - b² = (a + b)(a - b)",
                    },
                    {
                        term: "Perfect Square Trinomial",
                        definition: "a² ± 2ab + b² = (a ± b)²",
                    },
                    {
                        term: "Sum/Difference of Cubes",
                        definition: 'Use "SOAP" (Same, Opposite, Always Positive).',
                    },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Factor Strategy",
                        advice: "GCF → Special patterns → Trial and error.",
                    },
                    {
                        category: "Check Your Work",
                        advice: "Always expand your factored form to verify.",
                    },
                    {
                        category: "Pattern Recognition",
                        advice: "Memorize the key special factoring patterns.",
                    },
                    {
                        category: "Grouping",
                        advice: "For 4+ terms, try grouping in different ways.",
                    },
                ]}
            />
        </div>
    ),
}
