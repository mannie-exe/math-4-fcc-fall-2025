import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
} from "../components/pedagogical"

export const trigonometricIdentities = {
    id: "trigonometric-identities",
    title: "Trigonometric Identities",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    { number: 8, description: "Prove trigonometric identities" },
                    {
                        number: 11,
                        description:
                            "Manipulate and simplify a trigonometric expression",
                    },
                ]}
                moduleObjectives={[
                    "Memorize and apply the fundamental trigonometric identities",
                    "Use identities to simplify complex trigonometric expressions",
                    "Develop strategies for proving trigonometric identities",
                    "Recognize when and how to apply different identities",
                ]}
            />

            <div>
                <h3>Fundamental Identities</h3>

                <h4>Reciprocal Identities</h4>
                <ul>
                    <li>csc(θ) = 1/sin(θ)</li>
                    <li>sec(θ) = 1/cos(θ)</li>
                    <li>cot(θ) = 1/tan(θ)</li>
                </ul>

                <h4>Quotient Identities</h4>
                <ul>
                    <li>tan(θ) = sin(θ)/cos(θ)</li>
                    <li>cot(θ) = cos(θ)/sin(θ)</li>
                </ul>

                <h4>Pythagorean Identities</h4>
                <ul>
                    <li>sin²(θ) + cos²(θ) = 1</li>
                    <li>1 + tan²(θ) = sec²(θ)</li>
                    <li>1 + cot²(θ) = csc²(θ)</li>
                </ul>
            </div>

            <div>
                <h3>Strategies for Proving Identities</h3>
                <ol>
                    <li>Start with the more complicated side of the equation.</li>
                    <li>Convert all terms to sine and cosine.</li>
                    <li>Look for opportunities to apply the fundamental identities.</li>
                    <li>
                        Use algebraic manipulation, such as factoring, finding a common
                        denominator, or multiplying by a conjugate.
                    </li>
                    <li>
                        Work on each side of the equation independently until they are
                        equal.
                    </li>
                </ol>
            </div>

            <WorkedExample
                title="Worked Example: Proving a Trigonometric Identity"
                problem="Prove the identity: csc(x) - sin(x) = cot(x)cos(x)"
                steps={[
                    "Start with the left side: csc(x) - sin(x)",
                    "Convert to sine and cosine: 1/sin(x) - sin(x)",
                    "Find a common denominator: (1 - sin²(x))/sin(x)",
                    "Apply the Pythagorean identity (sin²(x) + cos²(x) = 1  =>  1 - sin²(x) = cos²(x)): cos²(x)/sin(x)",
                    "Separate the terms: (cos(x)/sin(x)) * cos(x)",
                    "Apply the quotient identity (cot(x) = cos(x)/sin(x)): cot(x)cos(x)",
                    "The left side equals the right side. The identity is proven.",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Simplify the expression: tan(θ)cos(θ)",
                    "Rewrite the expression in terms of sine and cosine: sec(θ)/csc(θ)",
                    "Which Pythagorean identity involves tangent and secant?",
                ]}
                answers={[
                    "tan(θ)cos(θ) = (sin(θ)/cos(θ))cos(θ) = sin(θ)",
                    "sec(θ)/csc(θ) = (1/cos(θ))/(1/sin(θ)) = sin(θ)/cos(θ) = tan(θ)",
                    "1 + tan²(θ) = sec²(θ)",
                ]}
            />

            <QuickReference
                items={[
                    {
                        term: "Pythagorean Identity",
                        definition: "sin²(θ) + cos²(θ) = 1",
                    },
                    { term: "Quotient Identity", definition: "tan(θ) = sin(θ)/cos(θ)" },
                    {
                        term: "Strategy",
                        definition: "Convert to sin and cos, then simplify.",
                    },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Create flashcards",
                        advice: "for the fundamental identities.",
                    },
                    {
                        category: "Practice, practice, practice",
                        advice: "Proving identities is a skill that improves with experience.",
                    },
                    {
                        category: "Don't be afraid to try different approaches",
                        advice: "If one strategy doesn't work, try another.",
                    },
                    {
                        category: "Work on one side",
                        advice: "of the identity at a time.",
                    },
                ]}
            />
        </div>
    ),
}
