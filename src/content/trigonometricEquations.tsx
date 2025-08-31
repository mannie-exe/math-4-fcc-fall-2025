import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
} from "../components/pedagogical"

export const trigonometricEquations = {
    id: "trigonometric-equations",
    title: "Trigonometric Equations",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 12,
                        description:
                            "Solve trigonometric equations, triangles, and applications",
                    },
                ]}
                moduleObjectives={[
                    "Solve basic trigonometric equations using the unit circle",
                    "Use inverse trigonometric functions to find principal solutions",
                    "Find all solutions to a trigonometric equation",
                    "Solve trigonometric equations that require factoring or identities",
                ]}
            />

            <div>
                <h3>Solving Basic Trigonometric Equations</h3>
                <p>
                    The first step in solving a trigonometric equation is to isolate the
                    trigonometric function. Then, use the unit circle or inverse
                    trigonometric functions to find the angle(s) that satisfy the
                    equation.
                </p>

                <h4>Example: Solve sin(x) = 1/2 for 0 ≤ x &lt; 2π</h4>
                <ol>
                    <li>
                        <strong>Isolate the function:</strong> The function is already
                        isolated.
                    </li>
                    <li>
                        <strong>Use the unit circle:</strong> Find the angles where the
                        y-coordinate (sine) is 1/2. This occurs at x = π/6 and x = 5π/6.
                    </li>
                </ol>

                <h3>Finding All Solutions</h3>
                <p>
                    Since trigonometric functions are periodic, there are infinitely
                    many solutions to most trigonometric equations. To find all
                    solutions, add multiples of the period to the solutions found in one
                    cycle.
                </p>

                <ul>
                    <li>
                        For sine and cosine, the period is 2π. So, the general solution
                        is x = x₀ + 2nπ, where x₀ is a solution in [0, 2π) and n is an
                        integer.
                    </li>
                    <li>
                        For tangent, the period is π. So, the general solution is x = x₀
                        + nπ.
                    </li>
                </ul>

                <h4>Example: Find all solutions to sin(x) = 1/2</h4>
                <p>
                    The solutions in [0, 2π) are x = π/6 and x = 5π/6. The general
                    solutions are:
                </p>
                <ul>
                    <li>x = π/6 + 2nπ</li>
                    <li>x = 5π/6 + 2nπ</li>
                </ul>
            </div>

            <div>
                <h3>Solving More Complex Equations</h3>
                <p>
                    Some equations require algebraic techniques, such as factoring, or
                    the use of trigonometric identities.
                </p>

                <h4>Example: Solve 2cos²(x) - cos(x) - 1 = 0 for 0 ≤ x &lt; 2π</h4>
                <ol>
                    <li>
                        <strong>Factor the quadratic:</strong> (2cos(x) + 1)(cos(x) - 1)
                        = 0
                    </li>
                    <li>
                        <strong>Set each factor to zero:</strong> 2cos(x) + 1 = 0 or
                        cos(x) - 1 = 0
                    </li>
                    <li>
                        <strong>Solve for cos(x):</strong> cos(x) = -1/2 or cos(x) = 1
                    </li>
                    <li>
                        <strong>Find the angles:</strong>
                        <ul>
                            <li>cos(x) = -1/2 =&gt; x = 2π/3, 4π/3</li>
                            <li>cos(x) = 1 =&gt; x = 0</li>
                        </ul>
                    </li>
                </ol>
            </div>

            <WorkedExample
                title="Worked Example: Solving a Trigonometric Equation with an Identity"
                problem="Solve sin²(x) - cos²(x) = 0 for 0 ≤ x < 2π"
                steps={[
                    "Use the Pythagorean identity sin²(x) + cos²(x) = 1 to rewrite the equation in terms of one function. Let's use sin²(x) = 1 - cos²(x).",
                    "Substitute: (1 - cos²(x)) - cos²(x) = 0",
                    "Simplify: 1 - 2cos²(x) = 0",
                    "Solve for cos²(x): cos²(x) = 1/2",
                    "Solve for cos(x): cos(x) = ±√(1/2) = ±√2/2",
                    "Find the angles where cos(x) = √2/2: x = π/4, 7π/4",
                    "Find the angles where cos(x) = -√2/2: x = 3π/4, 5π/4",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Find all solutions to tan(x) = 1.",
                    "Solve cos(x) = -1 for 0 ≤ x < 2π.",
                    "How many solutions does the equation sin(x) = 2 have?",
                ]}
                answers={[
                    "The solution in [0, π) is x = π/4. The general solution is x = π/4 + nπ.",
                    "x = π",
                    "None. The range of sin(x) is [-1, 1].",
                ]}
            />

            <QuickReference
                items={[
                    {
                        term: "Isolate the function",
                        definition: "Get the trig function by itself.",
                    },
                    {
                        term: "Use the unit circle",
                        definition: "Find the angles in one cycle.",
                    },
                    {
                        term: "Add the period",
                        definition:
                            "Add 2nπ for sin/cos, nπ for tan to find all solutions.",
                    },
                    {
                        term: "Factor and use identities",
                        definition: "For more complex equations.",
                    },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Master the unit circle",
                        advice: "It is essential for solving trigonometric equations.",
                    },
                    {
                        category: "Pay attention to the interval",
                        advice: "for the solutions. Are you looking for solutions in [0, 2π) or all solutions?",
                    },
                    {
                        category: "Check your solutions",
                        advice: "by plugging them back into the original equation.",
                    },
                    {
                        category: "Practice factoring and applying identities",
                        advice: "",
                    },
                ]}
            />
        </div>
    ),
}
