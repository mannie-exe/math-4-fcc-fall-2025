import { InfoBox } from "../components/pedagogical"

export const commonPitfalls = {
    id: "common-pitfalls",
    title: "Common Pitfalls and How to Avoid Them",
    content: (
        <div>
            <div>
                <div>
                    <h3>Fundamental Mathematical Errors</h3>

                    <h4>Radical and Exponent Mistakes</h4>
                    <table className="full-width-table">
                        <thead>
                            <tr>
                                <th>Wrong</th>
                                <th>Correct</th>
                                <th>Why Wrong?</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <code>√(a + b) = √a + √b</code>
                                </td>
                                <td>
                                    <code>√(a + b) ≠ √a + √b</code>
                                </td>
                                <td>Radicals don't distribute over addition</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>√16 + 9 = √16 + √9 = 7</code>
                                </td>
                                <td>
                                    <code>√16 + 9 = √25 = 5</code>
                                </td>
                                <td>Must add inside the radical first</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>(xy)² = xy²</code>
                                </td>
                                <td>
                                    <code>(xy)² = x²y²</code>
                                </td>
                                <td>Exponents apply to all factors</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>x^(a+b) = x^a + x^b</code>
                                </td>
                                <td>
                                    <code>x^(a+b) = x^a × x^b</code>
                                </td>
                                <td>Exponents multiply the base, don't add</td>
                            </tr>
                        </tbody>
                    </table>

                    <h4>Negative Sign Distribution Errors</h4>
                    <table className="full-width-table">
                        <thead>
                            <tr>
                                <th>Wrong</th>
                                <th>Correct</th>
                                <th>Explanation</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <code>-(x + 3) = -x + 3</code>
                                </td>
                                <td>
                                    <code>-(x + 3) = -x - 3</code>
                                </td>
                                <td>Negative distributes to ALL terms</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>-(2x - 5) = -2x - 5</code>
                                </td>
                                <td>
                                    <code>-(2x - 5) = -2x + 5</code>
                                </td>
                                <td>Negative of negative becomes positive</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>x - (y + 2) = x - y + 2</code>
                                </td>
                                <td>
                                    <code>x - (y + 2) = x - y - 2</code>
                                </td>
                                <td>Subtraction affects entire parentheses</td>
                            </tr>
                        </tbody>
                    </table>

                    <InfoBox variant="yellow" title="Critical Rule">
                        <p>
                            <strong>The Distributive Property:</strong>{" "}
                            <code>a(b + c) = ab + ac</code>
                        </p>
                        <p>
                            <strong>This means:</strong>{" "}
                            <code>-1(x + 3) = -1×x + (-1)×3 = -x - 3</code>
                        </p>
                        <p>
                            <strong>Not:</strong> <code>-x + 3</code>
                        </p>
                    </InfoBox>
                </div>

                <div>
                    <h3>Fraction and Division Mistakes</h3>

                    <h4>Fraction Simplification Errors</h4>
                    <table className="full-width-table">
                        <thead>
                            <tr>
                                <th>Wrong</th>
                                <th>Correct</th>
                                <th>Why Wrong?</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <code>(x + 3)/(x + 5) = 3/5</code>
                                </td>
                                <td>Cannot be simplified</td>
                                <td>Can only cancel factors, not terms</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>(x + 2)/x = 1 + 2</code>
                                </td>
                                <td>
                                    <code>(x + 2)/x = 1 + 2/x</code>
                                </td>
                                <td>Must split each term in numerator</td>
                            </tr>
                            <tr>
                                <td>
                                    <code>1/(a + b) = 1/a + 1/b</code>
                                </td>
                                <td>
                                    <code>1/(a + b) ≠ 1/a + 1/b</code>
                                </td>
                                <td>Division doesn't distribute over addition</td>
                            </tr>
                        </tbody>
                    </table>

                    <h4>The "Cancellation" Rule</h4>
                    <p>
                        <strong>
                            You can only cancel FACTORS (things being multiplied)
                        </strong>
                    </p>
                    <p>
                        <strong>
                            You CANNOT cancel TERMS (things being added/subtracted)
                        </strong>
                    </p>

                    <h5>Examples:</h5>
                    <ul>
                        <li>
                            CORRECT: <code>(x × 3)/(y × 3) = x/y</code> (3 is a factor
                            in both)
                        </li>
                        <li>
                            CORRECT: <code>(x + 3)(x - 2)/(x + 3) = x - 2</code> (x + 3
                            is a factor)
                        </li>
                        <li>
                            WRONG: <code>(x + 3)/(y + 3) ≠ x/y</code> (3 is a term, not
                            a factor)
                        </li>
                    </ul>

                    <h4>Complex Fraction Mistakes</h4>
                    <table className="full-width-table">
                        <thead>
                            <tr>
                                <th>Expression</th>
                                <th>Wrong Approach</th>
                                <th>Correct Approach</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <code>1/(1/x)</code>
                                </td>
                                <td>
                                    <code>1/x</code>
                                </td>
                                <td>
                                    <code>x</code> (flip and multiply)
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>(a/b)/(c/d)</code>
                                </td>
                                <td>
                                    <code>ac/bd</code>
                                </td>
                                <td>
                                    <code>ad/bc</code> (multiply by reciprocal)
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div>
                <div>
                    <h3>Equation Solving Pitfalls</h3>

                    <h4>Inequality Sign Errors</h4>
                    <p>
                        <strong>Critical Rule:</strong> When multiplying or dividing an
                        inequality by a negative number, FLIP the inequality sign!
                    </p>

                    <table className="full-width-table">
                        <thead>
                            <tr>
                                <th>Step</th>
                                <th>Wrong</th>
                                <th>Correct</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td>
                                    <code>-2x &gt; 6</code>
                                </td>
                                <td>
                                    <code>x &gt; -3</code>
                                </td>
                                <td>
                                    <code>x &lt; -3</code>
                                </td>
                            </tr>
                            <tr>
                                <td>
                                    <code>-x + 5 ≤ 8</code>
                                </td>
                                <td>
                                    <code>x ≤ 3</code>
                                </td>
                                <td>
                                    <code>x ≥ -3</code>
                                </td>
                            </tr>
                        </tbody>
                    </table>

                    <h4>Absolute Value Misconceptions</h4>
                    <ul>
                        <li>
                            WRONG: <code>|x| = -5</code> has solutions (NO! Absolute
                            value is never negative)
                        </li>
                        <li>
                            WRONG: <code>|x - 3| = 4</code> has one solution (NO! Has
                            two solutions: x = 7 and x = -1)
                        </li>
                        <li>
                            WRONG: <code>√(x²) = x</code> always (NO!{" "}
                            <code>√(x²) = |x|</code> to ensure positive result)
                        </li>
                    </ul>

                    <h4>Quadratic Formula Mistakes</h4>
                    <p>
                        <strong>Formula:</strong>{" "}
                        <code>x = [-b ± √(b² - 4ac)] / (2a)</code>
                    </p>

                    <h5>Common Errors:</h5>
                    <ul>
                        <li>
                            WRONG: Forgetting the ± sign (gives only one solution
                            instead of two)
                        </li>
                        <li>
                            WRONG: Using <code>-b</code> when b is already negative
                            (should be <code>-(-3) = +3</code>)
                        </li>
                        <li>
                            WRONG: Dividing only part by 2a:{" "}
                            <code>-b ± √(...) / 2a</code>
                        </li>
                        <li>
                            CORRECT: Dividing everything by 2a:{" "}
                            <code>[-b ± √(...)] / 2a</code>
                        </li>
                    </ul>
                </div>

                <div>
                    <h3>Pattern Recognition Failures</h3>

                    <h4>Factoring Mistakes</h4>
                    <ul>
                        <li>
                            WRONG: <code>x² - 16 = (x - 4)²</code> (Missing the
                            conjugate pair)
                        </li>
                        <li>
                            CORRECT: <code>x² - 16 = (x + 4)(x - 4)</code> (Difference
                            of squares)
                        </li>
                        <li>
                            WRONG: <code>x² + 16 = (x + 4)(x + 4)</code> (Sum of squares
                            doesn't factor over reals)
                        </li>
                        <li>
                            CORRECT: <code>x² + 16</code> cannot be factored using real
                            numbers
                        </li>
                    </ul>

                    <h4>FOIL Distribution Errors</h4>
                    <p>
                        <strong>When expanding:</strong> <code>(x + 3)(x + 5)</code>
                    </p>
                    <ul>
                        <li>
                            WRONG: <code>x² + 15</code> (Forgot middle terms)
                        </li>
                        <li>
                            WRONG: <code>x² + 3x + 5x + 15</code> but not simplified
                        </li>
                        <li>
                            CORRECT: <code>x² + 8x + 15</code> (Combined like terms: 3x
                            + 5x = 8x)
                        </li>
                    </ul>

                    <InfoBox variant="blue" title="Prevention Strategy">
                        <p>
                            <strong>Always check your work by:</strong>
                        </p>
                        <ol>
                            <li>
                                <strong>Substitution:</strong> Plug answers back into
                                original equation
                            </li>
                            <li>
                                <strong>Expansion:</strong> Multiply out factored forms
                                to verify
                            </li>
                            <li>
                                <strong>Reasonableness:</strong> Does the answer make
                                sense in context?
                            </li>
                            <li>
                                <strong>Units:</strong> Do the units work out correctly
                                in word problems?
                            </li>
                        </ol>
                    </InfoBox>

                    <h4>Study Habits That Prevent Mistakes</h4>
                    <ol>
                        <li>
                            <strong>Write clearly:</strong> Messy work leads to sign
                            errors
                        </li>
                        <li>
                            <strong>Work step-by-step:</strong> Don't skip steps to
                            avoid errors
                        </li>
                        <li>
                            <strong>Practice similar problems:</strong> Pattern
                            recognition prevents mistakes
                        </li>
                        <li>
                            <strong>Check with different methods:</strong> Verify
                            answers using alternative approaches
                        </li>
                        <li>
                            <strong>Understand WHY rules work:</strong> Memorization
                            alone leads to misapplication
                        </li>
                    </ol>

                    <h4>When You Make a Mistake</h4>
                    <ul>
                        <li>
                            <strong>Don't erase immediately!</strong> Figure out exactly
                            where you went wrong
                        </li>
                        <li>
                            <strong>Understand the error:</strong> Why did this step
                            fail?
                        </li>
                        <li>
                            <strong>Practice the correction:</strong> Do 2-3 similar
                            problems correctly
                        </li>
                        <li>
                            <strong>Add to your "watch out" list:</strong> Keep track of
                            your common errors
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    ),
}
