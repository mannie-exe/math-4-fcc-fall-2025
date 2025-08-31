import { InfoBox } from "../components/pedagogical"

export const patternRecognition = {
    id: "pattern-recognition",
    title: "Pattern Recognition Guide",
    content: (
        <div>
            <div>
                <div className="wide">
                    <h3>Equation Types and Solution Methods</h3>
                    <dl>
                        <dt>
                            <strong>Linear:</strong> <code>ax + b = c</code>
                        </dt>
                        <dd>
                            Example: <code>3x + 5 = 14</code> → <strong>Method:</strong>{" "}
                            Isolate variable
                        </dd>

                        <dt>
                            <strong>Simple Quadratic:</strong> <code>ax² = c</code>
                        </dt>
                        <dd>
                            Example: <code>4x² = 36</code> → <strong>Method:</strong>{" "}
                            Square root method
                        </dd>

                        <dt>
                            <strong>Vertex Form:</strong> <code>a(x + h)² = k</code>
                        </dt>
                        <dd>
                            Example: <code>3(x - 2)² = 12</code> →{" "}
                            <strong>Method:</strong> Square root method
                        </dd>

                        <dt>
                            <strong>Factorable Quadratic:</strong>{" "}
                            <code>x² + bx + c = 0</code>
                        </dt>
                        <dd>
                            Example: <code>x² + 5x + 6 = 0</code> →{" "}
                            <strong>Method:</strong> Factor if possible
                        </dd>

                        <dt>
                            <strong>General Quadratic:</strong>{" "}
                            <code>ax² + bx + c = 0</code>
                        </dt>
                        <dd>
                            Example: <code>2x² + 3x - 1 = 0</code> →{" "}
                            <strong>Method:</strong> Quadratic formula
                        </dd>
                    </dl>
                </div>

                <div>
                    <h3>Factoring Pattern Recognition</h3>

                    <h4>The Factoring Decision Tree:</h4>

                    <h5>Step 1: Count the Terms</h5>
                    <dl>
                        <dt>
                            <strong>1 Term:</strong> <code>12x³</code>
                        </dt>
                        <dd>
                            Factor into pieces: <code>12x³ = 4x² · 3x</code>
                        </dd>

                        <dt>
                            <strong>2 Terms:</strong> <code>x² - 9</code>
                        </dt>
                        <dd>
                            Check if both are perfect squares → Difference of squares
                        </dd>
                        <dd>
                            Check if both are perfect cubes → Sum/difference of cubes
                        </dd>

                        <dt>
                            <strong>3 Terms:</strong> <code>x² + 5x + 6</code>
                        </dt>
                        <dd>First check: Is it a perfect square trinomial?</dd>
                        <dd>
                            If not: Find two numbers that multiply to <code>c</code> and
                            add to <code>b</code>
                        </dd>

                        <dt>
                            <strong>4+ Terms:</strong> <code>xy + 2y + 3x + 6</code>
                        </dt>
                        <dd>Group terms in pairs and factor each group</dd>
                    </dl>

                    <h4>Pattern Recognition Shortcuts:</h4>

                    <h5>Visual Clues:</h5>
                    <ul>
                        <li>
                            <strong>Perfect squares:</strong> 1, 4, 9, 16, 25, 36, 49,
                            64, 81, 100...
                        </li>
                        <li>
                            <strong>Perfect cubes:</strong> 1, 8, 27, 64, 125, 216...
                        </li>
                        <li>
                            <strong>Same coefficients?</strong>{" "}
                            <code>6x + 6y = 6(x + y)</code>
                        </li>
                        <li>
                            <strong>Opposite signs?</strong>{" "}
                            <code>x² - 4 = (x+2)(x-2)</code>
                        </li>
                    </ul>

                    <h5>The "Factor-First" Rule:</h5>
                    <p>
                        <strong>Always check for GCF first!</strong>
                    </p>
                    <ul>
                        <li>
                            <code>2x² - 8 = 2(x² - 4) = 2(x+2)(x-2)</code>
                        </li>
                        <li>
                            <code>3x² + 12x + 12 = 3(x² + 4x + 4) = 3(x + 2)²</code>
                        </li>
                    </ul>

                    <h4>Perfect Square Trinomial Recognition</h4>
                    <p>
                        <strong>Pattern:</strong> <code>a² ± 2ab + b² = (a ± b)²</code>
                    </p>

                    <h5>The "Middle Term Test":</h5>
                    <p>
                        For <code>x² + bx + c</code> to be a perfect square:
                    </p>
                    <ol>
                        <li>Take √(first term) and √(last term)</li>
                        <li>Multiply by 2: should equal middle coefficient</li>
                    </ol>

                    <p>
                        <strong>Example:</strong> <code>x² + 10x + 25</code>
                    </p>
                    <ul>
                        <li>√x² = x, √25 = 5</li>
                        <li>2 × x × 5 = 10x ✓ (matches middle term)</li>
                        <li>
                            So: <code>x² + 10x + 25 = (x + 5)²</code>
                        </li>
                    </ul>

                    <InfoBox
                        variant="blue"
                        title='Common Student Question: "How do I quickly spot perfect squares?"'>
                        <p>
                            <strong>Answer:</strong> Look for these patterns:
                        </p>
                        <ul>
                            <li>First and last terms are perfect squares</li>
                            <li>Middle term equals 2 × √(first) × √(last)</li>
                            <li>
                                If it "almost" matches, you can complete the square!
                            </li>
                        </ul>
                    </InfoBox>

                    <h5>Practice Recognition Table:</h5>
                    <table className="full-width-table">
                        <thead>
                            <tr>
                                <th>Expression</th>
                                <th>√(first)</th>
                                <th>√(last)</th>
                                <th>2×√×√</th>
                                <th>Perfect Square?</th>
                                <th>Factored Form</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <code>x² + 8x + 16</code>
                                </td>
                                <td>x</td>
                                <td>4</td>
                                <td>8x</td>
                                <td>Yes ✓</td>
                                <td>
                                    <code>(x + 4)²</code>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>x² + 5x + 6</code>
                                </td>
                                <td>x</td>
                                <td>√6</td>
                                <td>2x√6 ≠ 5x</td>
                                <td>No ✗</td>
                                <td>
                                    <code>(x + 2)(x + 3)</code>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>4x² - 20x + 25</code>
                                </td>
                                <td>2x</td>
                                <td>5</td>
                                <td>20x</td>
                                <td>Yes ✓</td>
                                <td>
                                    <code>(2x - 5)²</code>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <h3>Problem-Solving Strategy</h3>
                    <ol>
                        <li>
                            <strong>GCF first:</strong> Factor out common factors
                        </li>
                        <li>
                            <strong>Count terms:</strong> Use the decision tree above
                        </li>
                        <li>
                            <strong>Apply pattern:</strong> Use the matching method
                        </li>
                        <li>
                            <strong>Check by expanding:</strong> Multiply out to verify
                        </li>
                        <li>
                            <strong>Look for more factoring:</strong> Can you factor
                            further?
                        </li>
                    </ol>

                    <h4>Three-Term Factoring Strategies:</h4>

                    <h5>
                        When a = 1: <code>x² + bx + c</code>
                    </h5>
                    <p>
                        <strong>Find two numbers that:</strong>
                    </p>
                    <ul>
                        <li>
                            Multiply to give <code>c</code>
                        </li>
                        <li>
                            Add to give <code>b</code>
                        </li>
                    </ul>
                    <p>
                        <strong>Example:</strong> <code>x² + 7x + 12</code>
                    </p>
                    <p>Need: multiply to 12, add to 7 → 3 and 4</p>
                    <p>
                        <strong>Result:</strong> <code>(x + 3)(x + 4)</code>
                    </p>

                    <h5>
                        When a ≠ 1: <code>2x² + 7x + 3</code>
                    </h5>
                    <p>
                        <strong>Strategy:</strong> Trial and error with factor pairs
                    </p>
                    <ul>
                        <li>Factors of 2: (2x, x)</li>
                        <li>Factors of 3: (3, 1) or (-3, -1)</li>
                        <li>
                            Try: <code>(2x + 1)(x + 3)</code>
                        </li>
                        <li>
                            Check: <code>2x² + 6x + x + 3 = 2x² + 7x + 3</code> ✓
                        </li>
                    </ul>
                </div>
            </div>

            <div>
                <h3>Common Mistakes to Avoid</h3>
                <div>
                    <div>
                        <ul>
                            <li>
                                <strong>Sign errors:</strong>{" "}
                                <code>-(x - 3) = -x + 3</code>, not <code>-x - 3</code>
                            </li>
                            <li>
                                <strong>Exponent mistakes:</strong>{" "}
                                <code>(xy)² = x²y²</code>, not <code>xy²</code>
                            </li>
                            <li>
                                <strong>Radical errors:</strong>{" "}
                                <code>√(a + b) ≠ √a + √b</code>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <ul>
                            <li>
                                <strong>Division by zero:</strong> Always check that
                                denominators ≠ 0
                            </li>
                            <li>
                                <strong>Inequality flipping:</strong> Remember to flip
                                when multiplying/dividing by negatives
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    ),
}
