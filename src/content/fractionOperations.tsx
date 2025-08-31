import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
} from "../components/pedagogical"

export const fractionOperations = {
    id: "fraction-operations",
    title: "Fraction Operations",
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
                    "Master all four basic fraction operations",
                    "Find common denominators using LCM methods",
                    "Simplify fractions using GCF",
                    "Convert between mixed numbers and improper fractions",
                    "Apply fraction skills to algebraic expressions",
                ]}
            />

            <div>
                <div>
                    <h3>Basic Fraction Operations</h3>
                    <dl>
                        <dt>
                            <strong>Addition:</strong>
                        </dt>
                        <dd>
                            <code>a/c + b/c = (a+b)/c</code>
                        </dd>
                        <dd>
                            Example:
                            <code>2/5 + 3/5 = 5/5 = 1</code>
                        </dd>

                        <dt>
                            <strong>Subtraction:</strong>
                        </dt>
                        <dd>
                            <code>a/c - b/c = (a-b)/c</code>
                        </dd>
                        <dd>
                            Example:
                            <code>7/8 - 3/8 = 4/8 = 1/2</code>
                        </dd>
                    </dl>
                </div>

                <div>
                    <dl>
                        <dt>
                            <strong>Multiplication:</strong>
                        </dt>
                        <dd>
                            <code>a/b × c/d = ac/bd</code>
                        </dd>
                        <dd>
                            Example:
                            <code>2/3 × 4/5 = 8/15</code>
                        </dd>

                        <dt>
                            <strong>Division:</strong>
                        </dt>
                        <dd>
                            <code>a/b ÷ c/d = a/b × d/c</code>
                        </dd>
                        <dd>
                            Example:
                            <code>2/3 ÷ 4/5 = 5/6</code>
                        </dd>
                    </dl>
                </div>
            </div>

            <div>
                <div>
                    <h3>Working with Different Denominators</h3>
                    <h4>Finding Common Denominators:</h4>
                    <p>
                        <strong>Method:</strong> Find the Least Common Multiple (LCM) of
                        denominators
                    </p>

                    <h5>
                        Example:
                        <code>1/4 + 1/6</code>
                    </h5>
                    <ol>
                        <li>
                            Find LCM of 4 and 6:
                            <code>LCM(4,6) = 12</code>
                        </li>
                        <li>
                            Convert fractions:
                            <code>1/4 = 3/12</code>,<code>1/6 = 2/12</code>
                        </li>
                        <li>
                            Add:
                            <code>3/12 + 2/12 = 5/12</code>
                        </li>
                    </ol>

                    <h4>Quick LCM Methods:</h4>
                    <ul>
                        <li>
                            <strong>Small numbers:</strong> List multiples until you
                            find common one
                        </li>
                        <li>
                            <strong>One divides other:</strong> LCM is the larger number
                        </li>
                        <li>
                            <strong>Coprime numbers:</strong> LCM is their product
                        </li>
                    </ul>
                </div>

                <div>
                    <h3>Simplifying Fractions</h3>
                    <h4>Greatest Common Factor (GCF) Method:</h4>
                    <p>
                        <strong>Goal:</strong> Divide both numerator and denominator by
                        their GCF
                    </p>

                    <h5>
                        Example:
                        <code>12/18</code>
                    </h5>
                    <ol>
                        <li>Find factors of 12: 1, 2, 3, 4, 6, 12</li>
                        <li>Find factors of 18: 1, 2, 3, 6, 9, 18</li>
                        <li>GCF = 6 (largest common factor)</li>
                        <li>
                            Simplify:
                            <code>12/18 = (12÷6)/(18÷6) = 2/3</code>
                        </li>
                    </ol>

                    <h4>Mixed Numbers and Improper Fractions:</h4>
                    <ul>
                        <li>
                            <strong>Mixed to improper:</strong>
                            <code>2⅓ = (2×3+1)/3 = 7/3</code>
                        </li>
                        <li>
                            <strong>Improper to mixed:</strong>
                            <code>7/3 = 2⅓</code> (divide: 7÷3 = 2 remainder 1)
                        </li>
                    </ul>

                    <h4>Why Simplify?</h4>
                    <ul>
                        <li>Easier to work with smaller numbers</li>
                        <li>Standard mathematical convention</li>
                        <li>Makes comparison easier</li>
                    </ul>
                </div>
            </div>

            <WorkedExample
                title="Complex Fraction Operations"
                problem="Simplify: (2/3 + 1/4) ÷ 5/6"
                steps={[
                    "Find common denominator for addition: LCM(3,4) = 12",
                    "Convert fractions: 2/3 = 8/12, 1/4 = 3/12",
                    "Add: 8/12 + 3/12 = 11/12",
                    "Divide by multiplying reciprocal: 11/12 ÷ 5/6 = 11/12 × 6/5",
                    "Multiply: (11 × 6)/(12 × 5) = 66/60",
                    "Simplify: GCF(66,60) = 6, so 66/60 = 11/10",
                    "Answer: 11/10 or 1 1/10",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Add: <code>3/8 + 1/6</code>",
                    "Multiply: <code>2/5 × 3/4</code>",
                    "Divide: <code>3/4 ÷ 2/3</code>",
                    "Simplify: <code>18/24</code>",
                ]}
                answers={[
                    "<code>3/8 + 1/6 = 9/24 + 4/24 = 13/24</code>",
                    "<code>2/5 × 3/4 = 6/20 = 3/10</code>",
                    "<code>3/4 ÷ 2/3 = 3/4 × 3/2 = 9/8 = 1 1/8</code>",
                    "<code>18/24 = 3/4</code> (GCF = 6)",
                ]}
            />

            <QuickReference
                items={[
                    {
                        term: "Addition/Subtraction",
                        definition: "Need common denominators",
                    },
                    {
                        term: "Multiplication",
                        definition: "Multiply numerators, multiply denominators",
                    },
                    {
                        term: "Division",
                        definition:
                            "Multiply by the reciprocal (flip the second fraction)",
                    },
                    {
                        term: "Simplify",
                        definition: "Divide both top and bottom by GCF",
                    },
                    {
                        term: "Mixed ↔ Improper",
                        definition: "Mixed: divide, Improper: multiply + add",
                    },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Visualize",
                        advice: "Draw pictures or use fraction strips to understand concepts",
                    },
                    {
                        category: "Check Simplification",
                        advice: "Always reduce to lowest terms as final step",
                    },
                    {
                        category: "Division Trick",
                        advice: 'Remember "Keep, Change, Flip" for division',
                    },
                    {
                        category: "Common Denominators",
                        advice: "List multiples systematically to find LCM",
                    },
                ]}
            />
        </div>
    ),
}
