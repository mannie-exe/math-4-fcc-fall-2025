import { RetrievalPractice, QuickReference, StudyTips } from "../components/pedagogical"

export const functionMistakes = {
    id: "function-mistakes",
    title: "Common Function Mistakes & Mastery",
    content: (
        <div>
            <h3>Common Function Mistakes</h3>

            <h4>Function Evaluation Errors</h4>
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
                            <code>f(x+2) = f(x) + f(2)</code>
                        </td>
                        <td>
                            <code>f(x+2) = substitute (x+2) for every x</code>
                        </td>
                        <td>Functions aren't distributive</td>
                    </tr>
                    <tr>
                        <td>
                            <code>f(2x) = 2f(x)</code>
                        </td>
                        <td>
                            <code>f(2x) = substitute 2x for every x</code>
                        </td>
                        <td>Must substitute the entire expression</td>
                    </tr>
                </tbody>
            </table>

            <h4>Domain Mistakes</h4>
            <ul>
                <li>
                    <strong>Wrong:</strong> "Domain of f(x) = √x is all real numbers"
                </li>
                <li>
                    <strong>Correct:</strong> "Domain is x ≥ 0 (can't square root
                    negative numbers)"
                </li>
            </ul>

            <h4>Graphing Mistakes</h4>
            <ul>
                <li>
                    <strong>Wrong:</strong> Connecting points with straight lines for
                    curves
                </li>
                <li>
                    <strong>Correct:</strong> Use smooth curves for continuous functions
                </li>
                <li>
                    <strong>Wrong:</strong> Not checking if graph passes vertical line
                    test
                </li>
                <li>
                    <strong>Correct:</strong> Verify each x has only one y-value
                </li>
            </ul>

            <RetrievalPractice
                questions={[
                    "If f(x) = x², is f(2+3) = f(2) + f(3)? Why or why not?",
                    "Can a function have the same output for different inputs?",
                    'What\'s wrong with saying "the domain of √x is all real numbers"?',
                ]}
                answers={[
                    "No, f(5)=25 but f(2)+f(3)=4+9=13. Functions aren't distributive.",
                    "Yes, that's fine (many-to-one).",
                    "Can't square root negative numbers in real domain.",
                ]}
            />

            <h3>Building Function Intuition</h3>
            <p>
                <strong>Practice Pattern Recognition:</strong>
            </p>
            <ul>
                <li>Look at equation form before graphing</li>
                <li>Predict behavior based on function type</li>
                <li>Check predictions against actual calculations</li>
                <li>Build mental library of function "shapes"</li>
            </ul>

            <p>
                <strong>Connect to Real Applications:</strong>
            </p>
            <ul>
                <li>
                    <strong>Linear:</strong> Constant rate processes (distance = speed ×
                    time)
                </li>
                <li>
                    <strong>Quadratic:</strong> Optimization problems (profit,
                    projectile motion)
                </li>
                <li>
                    <strong>Absolute value:</strong> Distance, error measurements
                </li>
                <li>
                    <strong>Square root:</strong> Scaling relationships, signal
                    processing
                </li>
            </ul>

            <QuickReference
                items={[
                    {
                        term: "Function Definition",
                        definition: "One output for each input",
                    },
                    { term: "Notation", definition: 'f(x) means "f of x"' },
                    {
                        term: "Vertical Line Test",
                        definition: "If it hits twice, not a function",
                    },
                    { term: "Domain", definition: "All valid inputs (x-values)" },
                    { term: "Range", definition: "All possible outputs (y-values)" },
                ]}
            />

            <StudyTips
                tips={[
                    { category: "Master function evaluation first", advice: "" },
                    { category: "Practice domain restrictions", advice: "" },
                    { category: "Memorize basic function shapes", advice: "" },
                    {
                        category: "Connect functions to previous algebra concepts",
                        advice: "",
                    },
                ]}
            />
        </div>
    ),
}
