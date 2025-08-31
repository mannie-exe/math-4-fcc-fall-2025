import {
    LearningObjectives,
    QuickReference,
    RetrievalPractice,
    StudyTips,
    WorkedExample,
} from "../components/pedagogical"

export const algebraicExpressions = {
    id: "algebraic-expressions",
    title: "Algebraic Expressions",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 3,
                        description:
                            "Perform operations on algebraic expressions and polynomials",
                    },
                ]}
                moduleObjectives={[
                    "Identify and classify terms in algebraic expressions",
                    "Combine like terms accurately",
                    "Use proper algebraic terminology",
                    "Recognize patterns in algebraic structure",
                    "Build foundation for polynomial operations",
                ]}
            />

            <h3>Terminology Breakdown</h3>
            <dl>
                <dt>
                    <strong>Variable:</strong>
                </dt>
                <dd>A letter representing an unknown number (x, y, z)</dd>

                <dt>
                    <strong>Coefficient:</strong>
                </dt>
                <dd>The number in front of a variable (in 3x, the coefficient is 3)</dd>

                <dt>
                    <strong>Constant:</strong>
                </dt>
                <dd>A number without a variable (5, -2, π)</dd>

                <dt>
                    <strong>Term:</strong>
                </dt>
                <dd>A single mathematical expression (3x², -5y, 7)</dd>

                <dt>
                    <strong>Like Terms:</strong>
                </dt>
                <dd>
                    Terms with identical variable parts (3x² and -7x² are like terms)
                </dd>
            </dl>

            <h3>Combining Like Terms</h3>
            <p>
                <strong>Strategy:</strong> Add/subtract coefficients, keep variable part
                the same
            </p>
            <h4>Examples:</h4>
            <ul>
                <li>
                    <code>3x + 5x = 8x</code>
                </li>
                <li>
                    <code>4x² - 7x² + 2x² = -x²</code>
                </li>
                <li>
                    <code>2xy + 3x² - 5xy + x² = 4x² - 3xy</code>
                </li>
            </ul>

            <h3>Identification Tricks</h3>
            <p>
                <strong>Cover the coefficients method:</strong>
            </p>
            <ul>
                <li>
                    In <code>5x³y</code> and <code>-2x³y</code>, cover the 5 and -2
                </li>
                <li>
                    Both have <code>x³y</code>, so they're like terms
                </li>
                <li>
                    Result: <code>5x³y - 2x³y = 3x³y</code>
                </li>
            </ul>

            <WorkedExample
                title="Simplifying Complex Algebraic Expressions"
                problem="Simplify: 3x² - 5x + 2x² + 7x - 4 + x² - 3"
                steps={[
                    "Identify like terms by grouping similar variable parts",
                    "x² terms: 3x², 2x², x²",
                    "x terms: -5x, 7x",
                    "Constant terms: -4, -3",
                    "Combine: (3+2+1)x² + (-5+7)x + (-4-3)",
                    "Answer: 6x² + 2x - 7",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Identify the coefficient in: -7x³y",
                    "Which terms are like terms: 3x², 5xy, -2x², 4y?",
                    "Simplify: 4a - 3b + 2a + 5b - 7",
                ]}
                answers={[
                    "The coefficient is -7",
                    "3x² and -2x² are like terms (same variable part: x²)",
                    "4a - 3b + 2a + 5b - 7 = 6a + 2b - 7",
                ]}
            />

            <QuickReference
                items={[
                    {
                        term: "Variable",
                        definition: "Letter representing unknown number",
                    },
                    { term: "Coefficient", definition: "Number in front of variable" },
                    {
                        term: "Like Terms",
                        definition: "Same variable part (including exponents)",
                    },
                    {
                        term: "Combining Rule",
                        definition:
                            "Add/subtract coefficients, keep variable part same",
                    },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Color Coding",
                        advice: "Use different colors to highlight like terms",
                    },
                    {
                        category: "Cover Method",
                        advice: "Cover coefficients to check if variable parts match",
                    },
                    {
                        category: "Organization",
                        advice: "Group like terms before combining for fewer errors",
                    },
                    {
                        category: "Check",
                        advice: "Substitute a number for variables to verify your simplification",
                    },
                ]}
            />
        </div>
    ),
}
