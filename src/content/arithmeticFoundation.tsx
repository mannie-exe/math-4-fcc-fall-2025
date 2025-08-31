import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
} from "../components/pedagogical"

export const arithmeticFoundation = {
    id: "arithmetic-foundation",
    title: "Arithmetic Foundation Review",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 1,
                        description:
                            "Apply order of operations and properties of real numbers",
                    },
                ]}
                moduleObjectives={[
                    "Master the correct order of operations (PEMDAS)",
                    "Apply sign rules for negative numbers",
                    "Recognize and avoid common arithmetic mistakes",
                    "Build confidence in foundational mathematical skills",
                ]}
            />

            <div>
                <div>
                    <h3>Order of Operations (PEMDAS)</h3>
                    <p>
                        <strong>Memory device:</strong> Please Excuse My Dear Aunt Sally
                    </p>
                    <ol>
                        <li>
                            <strong>P</strong>arentheses - Work inside parentheses first
                        </li>
                        <li>
                            <strong>E</strong>xponents - Handle powers and roots
                        </li>
                        <li>
                            <strong>M</strong>ultiplication and <strong>D</strong>
                            ivision - Left to right
                        </li>
                        <li>
                            <strong>A</strong>ddition and <strong>S</strong>ubtraction -
                            Left to right
                        </li>
                    </ol>

                    <h4>Why This Order Matters:</h4>
                    <p>
                        Without a consistent order, <code>2 + 3 × 4</code> could equal
                        either 14 or 20 depending on how you read it. PEMDAS ensures
                        everyone gets the same answer.
                    </p>
                </div>

                <div>
                    <h4>Common Mistakes:</h4>
                    <ul>
                        <li>
                            <strong>Wrong:</strong>{" "}
                            <code>2 + 3 × 4 = (2 + 3) × 4 = 5 × 4 = 20</code>
                        </li>
                        <li>
                            <strong>Right:</strong>{" "}
                            <code>2 + 3 × 4 = 2 + (3 × 4) = 2 + 12 = 14</code>
                        </li>
                    </ul>

                    <h4>Step-by-Step Examples:</h4>
                    <ul>
                        <li>
                            <code>2 + 3 × 4 = 2 + 12 = 14</code> (multiply first, then
                            add)
                        </li>
                        <li>
                            <code>2(3 + 4) = 2(7) = 14</code> (parentheses first, then
                            multiply)
                        </li>
                        <li>
                            <code>2³ + 4 × 3 = 8 + 12 = 20</code> (exponent first, then
                            multiply, then add)
                        </li>
                        <li>
                            <code>10 ÷ 2 × 5 = 5 × 5 = 25</code> (left to right for same
                            priority operations)
                        </li>
                    </ul>

                    <h4>Fraction Bar Acts Like Parentheses:</h4>
                    <p>
                        <code>(2 + 3) / (4 + 5) = 5/9</code>
                    </p>
                    <p>
                        Everything above and below the fraction bar is grouped together.
                    </p>
                </div>
            </div>

            <div>
                <div>
                    <h3>Negative Numbers</h3>
                    <h4>Key Rules:</h4>
                    <ul>
                        <li>
                            <strong>Adding negatives:</strong>{" "}
                            <code>5 + (-3) = 5 - 3 = 2</code>
                        </li>
                        <li>
                            <strong>Subtracting negatives:</strong>{" "}
                            <code>5 - (-3) = 5 + 3 = 8</code>
                        </li>
                    </ul>
                </div>

                <div>
                    <h4>Sign Multiplication:</h4>
                    <ul>
                        <li>
                            Same signs = positive: <code>(-2)(-3) = 6</code>
                        </li>
                        <li>
                            Different signs = negative: <code>(-2)(3) = -6</code>
                        </li>
                    </ul>
                </div>
            </div>

            <WorkedExample
                title="Worked Example: Complex Order of Operations"
                problem="Evaluate: 3 + 2(5 - 1)² ÷ 4"
                steps={[
                    "Parentheses first: 5 - 1 = 4",
                    "Exponents next: 4² = 16",
                    "Multiplication and Division (left to right): 2 × 16 = 32, then 32 ÷ 4 = 8",
                    "Addition last: 3 + 8 = 11",
                    "Answer: 11",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Evaluate: <code>4 + 3 × 2²</code>",
                    "Evaluate: <code>(-3)(-4) + (-2)</code>",
                    "Evaluate: <code>10 - 2(3 + 1)</code>",
                ]}
                answers={[
                    "<code>4 + 3 × 2² = 4 + 3 × 4 = 4 + 12 = 16</code>",
                    "<code>(-3)(-4) + (-2) = 12 + (-2) = 10</code>",
                    "<code>10 - 2(3 + 1) = 10 - 2(4) = 10 - 8 = 2</code>",
                ]}
            />

            <QuickReference
                items={[
                    {
                        term: "PEMDAS Order",
                        definition:
                            "Parentheses → Exponents → Multiplication/Division (left to right) → Addition/Subtraction (left to right)",
                    },
                    {
                        term: "Negative Sign Rules",
                        definition: "Same signs = positive, Different signs = negative",
                    },
                    {
                        term: "Fraction Bar",
                        definition:
                            "Acts like parentheses, group numerator and denominator separately",
                    },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Practice Order",
                        advice: "Work through problems step-by-step, writing each operation clearly",
                    },
                    {
                        category: "Check Your Work",
                        advice: "Use a calculator to verify final answers",
                    },
                    {
                        category: "Common Pitfall",
                        advice: "Don't rush - the most common errors happen when skipping steps",
                    },
                    {
                        category: "Memory Aid",
                        advice: 'Create your own memorable phrase for PEMDAS (like "Purple Elephants Make Daisies And Sunflowers")',
                    },
                ]}
            />
        </div>
    ),
}
