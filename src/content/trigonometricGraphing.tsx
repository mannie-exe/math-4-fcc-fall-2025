import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
} from "../components/pedagogical"

export const trigonometricGraphing = {
    id: "trigonometric-graphing",
    title: "Trigonometric Graphing",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 13,
                        description:
                            "Graph the basic trigonometric functions and apply changes in period, phase and amplitude to generate new graphs",
                    },
                ]}
                moduleObjectives={[
                    "Understand the properties of the sine, cosine, and tangent graphs",
                    "Identify and apply amplitude, period, and phase shift transformations",
                    "Graph transformed trigonometric functions",
                    "Model periodic phenomena with trigonometric functions",
                ]}
            />

            <div>
                <h3>Graphing Sine and Cosine</h3>
                <p>
                    Sine and cosine functions are periodic, meaning they repeat their
                    values in a regular interval. The most basic forms are y = sin(x)
                    and y = cos(x).
                </p>

                <h4>Properties of Sine and Cosine Graphs</h4>
                <ul>
                    <li>
                        <strong>Period:</strong> The length of one full cycle. For
                        sin(x) and cos(x), the period is 2π.
                    </li>
                    <li>
                        <strong>Amplitude:</strong> The maximum distance from the
                        midline. For sin(x) and cos(x), the amplitude is 1.
                    </li>
                    <li>
                        <strong>Domain:</strong> All real numbers.
                    </li>
                    <li>
                        <strong>Range:</strong> [-1, 1].
                    </li>
                </ul>

                <h3>Graphing Tangent</h3>
                <p>
                    The tangent function, y = tan(x), has a different shape and
                    properties.
                </p>

                <h4>Properties of the Tangent Graph</h4>
                <ul>
                    <li>
                        <strong>Period:</strong> The period of tan(x) is π.
                    </li>
                    <li>
                        <strong>Asymptotes:</strong> The tangent function has vertical
                        asymptotes where the function is undefined. These occur at x =
                        π/2 + nπ, where n is an integer.
                    </li>
                    <li>
                        <strong>Domain:</strong> All real numbers except x = π/2 + nπ.
                    </li>
                    <li>
                        <strong>Range:</strong> All real numbers.
                    </li>
                </ul>
            </div>

            <div>
                <h3>Transformations of Trigonometric Functions</h3>
                <p>
                    The standard form for transformed sine and cosine functions is{" "}
                    <strong>y = A sin(B(x - C)) + D</strong> or{" "}
                    <strong>y = A cos(B(x - C)) + D</strong>.
                </p>

                <ul>
                    <li>
                        <strong>A: Amplitude</strong> - The vertical stretch or
                        compression. Amplitude = |A|.
                    </li>
                    <li>
                        <strong>B: Period</strong> - The horizontal stretch or
                        compression. Period = 2π/|B|.
                    </li>
                    <li>
                        <strong>C: Phase Shift</strong> - The horizontal shift.
                    </li>
                    <li>
                        <strong>D: Vertical Shift</strong> - The vertical shift, which
                        determines the midline of the function.
                    </li>
                </ul>
            </div>

            <WorkedExample
                title="Worked Example: Graphing a Transformed Sine Function"
                problem="Graph the function y = 2 sin(π/2(x - 1)) + 3"
                steps={[
                    "Identify the parameters: A = 2, B = π/2, C = 1, D = 3.",
                    "Amplitude: |A| = 2.",
                    "Period: 2π/|B| = 2π/(π/2) = 4.",
                    "Phase Shift: C = 1 (1 unit to the right).",
                    "Vertical Shift: D = 3 (midline is y = 3).",
                    "Starting point of one cycle: C = 1.",
                    "Ending point of one cycle: C + Period = 1 + 4 = 5.",
                    "Key points: Plot the start, end, midpoint, and quarter points of the cycle.",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "What is the period of y = cos(3x)?",
                    "What is the amplitude of y = -4sin(x)?",
                    "What is the phase shift of y = sin(x - π)?",
                ]}
                answers={[
                    "The period is 2π/3.",
                    "The amplitude is |-4| = 4.",
                    "The phase shift is π units to the right.",
                ]}
            />

            <QuickReference
                items={[
                    { term: "y = A sin(B(x - C)) + D", definition: "" },
                    { term: "Amplitude", definition: "|A|" },
                    { term: "Period", definition: "2π/|B| for sin/cos, π/|B| for tan" },
                    { term: "Phase Shift", definition: "C" },
                    { term: "Vertical Shift", definition: "D" },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Memorize the basic shapes",
                        advice: "of the sine, cosine, and tangent graphs.",
                    },
                    {
                        category: "Understand how each parameter",
                        advice: "(A, B, C, D) affects the graph.",
                    },
                    {
                        category: "Practice graphing by hand",
                        advice: "to build intuition.",
                    },
                    {
                        category: "Use a graphing calculator",
                        advice: "to check your work.",
                    },
                ]}
            />
        </div>
    ),
}
