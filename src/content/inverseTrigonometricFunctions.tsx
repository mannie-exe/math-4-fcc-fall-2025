import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
} from "../components/pedagogical"

export const inverseTrigonometricFunctions = {
    id: "inverse-trigonometric-functions",
    title: "Inverse Trigonometric Functions",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 14,
                        description:
                            "Evaluate and graph inverse trigonometric functions",
                    },
                ]}
                moduleObjectives={[
                    "Understand the domain and range restrictions for inverse trigonometric functions",
                    "Evaluate inverse trigonometric functions",
                    "Understand the graphical relationship between a trigonometric function and its inverse",
                    "Simplify expressions involving inverse trigonometric functions",
                ]}
            />

            <div>
                <h3>Understanding Inverse Trigonometric Functions</h3>
                <p>
                    Because trigonometric functions are periodic, their domains must be
                    restricted to create inverse functions that are also functions.
                    These restricted domains are chosen to preserve the full range of
                    the original function.
                </p>

                <h4>Domain and Range of Inverse Trigonometric Functions</h4>
                <table className="full-width-table">
                    <thead>
                        <tr>
                            <th>Function</th>
                            <th>Domain</th>
                            <th>Range</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>y = arcsin(x)</td>
                            <td>[-1, 1]</td>
                            <td>[-π/2, π/2]</td>
                        </tr>
                        <tr>
                            <td>y = arccos(x)</td>
                            <td>[-1, 1]</td>
                            <td>[0, π]</td>
                        </tr>
                        <tr>
                            <td>y = arctan(x)</td>
                            <td>(-∞, ∞)</td>
                            <td>(-π/2, π/2)</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <div>
                <h3>Evaluating Inverse Trigonometric Functions</h3>
                <p>
                    When we evaluate an inverse trigonometric function, we are looking
                    for an angle. For example, arcsin(1/2) asks, "What angle has a sine
                    of 1/2?"
                </p>

                <h4>Example: Evaluate arccos(-√3/2)</h4>
                <ol>
                    <li>
                        <strong>Question:</strong> What angle in the interval [0, π] has
                        a cosine of -√3/2?
                    </li>
                    <li>
                        <strong>Answer:</strong> The angle is 5π/6.
                    </li>
                </ol>
            </div>

            <WorkedExample
                title="Worked Example: Simplifying an Expression"
                problem="Find the exact value of cos(arcsin(4/5))"
                steps={[
                    "Let θ = arcsin(4/5). This means sin(θ) = 4/5, and θ is in the interval [-π/2, π/2].",
                    "Since sin(θ) is positive, θ is in Quadrant I.",
                    "Draw a right triangle in Quadrant I with opposite side 4 and hypotenuse 5.",
                    "Use the Pythagorean theorem to find the adjacent side: a² + 4² = 5²  =>  a² = 9  =>  a = 3.",
                    "Now, find cos(θ). From the triangle, cos(θ) = adjacent/hypotenuse = 3/5.",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "What is the value of arcsin(-1)?",
                    "What is the domain of arccos(x)?",
                    "Evaluate tan(arctan(-5)).",
                ]}
                answers={["-π/2", "[-1, 1]", "-5"]}
            />

            <QuickReference
                items={[
                    { term: "arcsin(x)", definition: "Range is [-π/2, π/2]" },
                    { term: "arccos(x)", definition: "Range is [0, π]" },
                    { term: "arctan(x)", definition: "Range is (-π/2, π/2)" },
                    { term: "Inverse trig functions return angles.", definition: "" },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category:
                            "Memorize the domain and range for each inverse trigonometric function.",
                        advice: "",
                    },
                    {
                        category: "Use right triangles to help simplify expressions.",
                        advice: "",
                    },
                    {
                        category: "Pay close attention to the quadrant of the angle.",
                        advice: "",
                    },
                ]}
            />
        </div>
    ),
}
