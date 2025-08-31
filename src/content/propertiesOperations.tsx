import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
} from "../components/pedagogical"

export const propertiesOperations = {
    id: "properties-operations",
    title: "Properties of Operations",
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
                    "Understand and apply the commutative property",
                    "Use the associative property for mental math",
                    "Master the distributive property for expansion and factoring",
                    "Apply properties strategically to simplify expressions",
                    "Build foundations for algebraic manipulation",
                ]}
            />

            <div>
                <div>
                    <h3>Commutative Property</h3>
                    <p>
                        <strong>Meaning:</strong> Order doesn't matter
                    </p>
                    <ul>
                        <li>
                            <strong>Addition:</strong> <code>a + b = b + a</code>
                        </li>
                        <li>
                            <strong>Multiplication:</strong> <code>a × b = b × a</code>
                        </li>
                        <li>
                            <strong>Note:</strong> Division and subtraction are NOT
                            commutative!
                        </li>
                    </ul>

                    <h4>Why This Matters:</h4>
                    <p>
                        This property lets you rearrange addition and multiplication
                        problems to make them easier to solve mentally.
                    </p>

                    <h3>Associative Property</h3>
                    <p>
                        <strong>Meaning:</strong> Grouping doesn't matter
                    </p>
                    <ul>
                        <li>
                            <strong>Addition:</strong>{" "}
                            <code>(a + b) + c = a + (b + c)</code>
                        </li>
                        <li>
                            <strong>Multiplication:</strong>{" "}
                            <code>(a × b) × c = a × (b × c)</code>
                        </li>
                    </ul>

                    <h4>Mental Math Trick:</h4>
                    <p>
                        For <code>25 × 4 × 7</code>, group as{" "}
                        <code>(25 × 4) × 7 = 100 × 7 = 700</code>
                    </p>
                </div>

                <div>
                    <h4>Real Examples:</h4>
                    <ul>
                        <li>
                            <code>3 + 5 = 5 + 3 = 8</code> ✓
                        </li>
                        <li>
                            <code>4 × 7 = 7 × 4 = 28</code> ✓
                        </li>
                        <li>
                            <code>8 - 3 ≠ 3 - 8</code> (5 ≠ -5) ✗
                        </li>
                        <li>
                            <code>12 ÷ 4 ≠ 4 ÷ 12</code> (3 ≠ 1/3) ✗
                        </li>
                    </ul>

                    <h4>Practical Examples:</h4>
                    <ul>
                        <li>
                            <code>(2 + 8) + 7 = 10 + 7 = 17</code>
                        </li>
                        <li>
                            <code>2 + (8 + 7) = 2 + 15 = 17</code> (same result!)
                        </li>
                        <li>
                            <code>(5 × 2) × 3 = 10 × 3 = 30</code>
                        </li>
                        <li>
                            <code>5 × (2 × 3) = 5 × 6 = 30</code> (same result!)
                        </li>
                    </ul>
                </div>
            </div>

            <div>
                <div>
                    <h3>Distributive Property</h3>
                    <p>
                        <strong>Meaning:</strong> Multiplication distributes over
                        addition/subtraction
                    </p>
                    <ul>
                        <li>
                            <code>a(b + c) = ab + ac</code>
                        </li>
                        <li>
                            <code>2(x + 3) = 2x + 6</code>
                        </li>
                        <li>
                            <strong>Reverse:</strong> <code>ab + ac = a(b + c)</code>{" "}
                            (factoring)
                        </li>
                    </ul>

                    <h4>Visual Understanding:</h4>
                    <p>
                        Think of <code>3(4 + 2)</code> as "3 groups of (4 + 2)" = "3
                        groups of 4" + "3 groups of 2"
                    </p>

                    <h4>Extended Distributive Examples:</h4>
                    <p>
                        <code>(x + 2)(y + 3) = xy + 3x + 2y + 6</code>
                    </p>
                    <p>
                        <strong>FOIL Method:</strong> First, Outer, Inner, Last terms
                    </p>
                </div>

                <div>
                    <h4>Step-by-Step Examples:</h4>
                    <ul>
                        <li>
                            <code>3(5 + 2) = 3(5) + 3(2) = 15 + 6 = 21</code>
                        </li>
                        <li>
                            <code>x(y + 4) = xy + 4x</code>
                        </li>
                        <li>
                            <code>-2(3x - 1) = -6x + 2</code> (watch the signs!)
                        </li>
                    </ul>

                    <h4>Common Factoring Examples:</h4>
                    <ul>
                        <li>
                            <code>6x + 9 = 3(2x + 3)</code>
                        </li>
                        <li>
                            <code>10y - 15 = 5(2y - 3)</code>
                        </li>
                    </ul>
                </div>
            </div>

            <WorkedExample
                title="Using All Three Properties"
                problem="Simplify: 5(2x + 8) + 3x"
                steps={[
                    "Apply distributive property: 5(2x + 8) = 10x + 40",
                    "Substitute back: 10x + 40 + 3x",
                    "Use commutative property to rearrange: 10x + 3x + 40",
                    "Use associative property to group: (10x + 3x) + 40",
                    "Answer: 13x + 40",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Rewrite using commutative property: 7 × 4",
                    "Rewrite using associative property: (3 + 9) + 5",
                    "Expand using distributive property: 6(x + 4)",
                    "Factor using distributive property: 15y + 10",
                ]}
                answers={["4 × 7", "3 + (9 + 5)", "6x + 24", "5(3y + 2)"]}
            />

            <QuickReference
                items={[
                    {
                        term: "Commutative",
                        definition: "Order doesn't matter (a+b=b+a)",
                    },
                    {
                        term: "Associative",
                        definition: "Grouping doesn't matter ((a+b)+c=a+(b+c))",
                    },
                    { term: "Distributive", definition: "a(b+c) = ab+ac" },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Remember exceptions",
                        advice: "Subtraction and division are NOT commutative or associative.",
                    },
                    {
                        category: "FOIL",
                        advice: "is just the distributive property twice.",
                    },
                    {
                        category: "Use properties",
                        advice: "for mental math shortcuts.",
                    },
                    {
                        category: "Factoring",
                        advice: "is the distributive property in reverse.",
                    },
                ]}
            />
        </div>
    ),
}
