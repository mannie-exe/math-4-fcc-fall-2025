import { WorkedExample, RetrievalPractice } from "../components/pedagogical"

export const functionEvaluation = {
    id: "function-evaluation",
    title: "Function Evaluation & Types",
    content: (
        <div>
            <h3>Function Evaluation - Systematic Method</h3>

            <WorkedExample
                title="Numerical Input"
                problem="Given: f(x) = x² - 3x + 2, find f(4)"
                steps={[
                    "Identify the rule: f(x) = x² - 3x + 2",
                    "Substitute the input: f(4) = (4)² - 3(4) + 2",
                    "Follow order of operations: f(4) = 16 - 12 + 2",
                    "Calculate: f(4) = 6",
                ]}
            />

            <RetrievalPractice
                questions={["If g(x) = 2x - 5, find g(3)"]}
                answers={["g(3) = 2(3) - 5 = 6 - 5 = 1"]}
            />

            <WorkedExample
                title="Algebraic Input"
                problem="Given: f(x) = x² - 3x + 2, find f(a+1)"
                steps={[
                    "Identify what replaces x: The entire expression (a+1)",
                    "Substitute carefully: f(a+1) = (a+1)² - 3(a+1) + 2",
                    "Expand (a+1)²: a² + 2a + 1",
                    "Distribute -3: -3a - 3",
                    "Combine: a² + 2a + 1 - 3a - 3 + 2",
                    "Simplify: a² - a",
                ]}
            />

            <h3>Basic Function Types</h3>

            <h4>Linear Functions: f(x) = mx + b</h4>
            <ul>
                <li>
                    <strong>Graph:</strong> Straight line
                </li>
                <li>
                    <strong>Slope (m):</strong> Rate of change
                </li>
                <li>
                    <strong>Y-intercept (b):</strong> Where line crosses y-axis
                </li>
                <li>
                    <strong>Domain:</strong> All real numbers
                </li>
                <li>
                    <strong>Range:</strong> All real numbers
                </li>
            </ul>

            <h4>Quadratic Functions: f(x) = ax² + bx + c</h4>
            <ul>
                <li>
                    <strong>Graph:</strong> Parabola (U-shaped or inverted U)
                </li>
                <li>
                    <strong>Vertex:</strong> Highest or lowest point
                </li>
                <li>
                    <strong>Axis of symmetry:</strong> x = -b/(2a)
                </li>
                <li>
                    <strong>Domain:</strong> All real numbers
                </li>
                <li>
                    <strong>Range:</strong> Depends on whether parabola opens up or down
                </li>
            </ul>

            <h4>Absolute Value Functions: f(x) = |x|</h4>
            <ul>
                <li>
                    <strong>Graph:</strong> V-shaped
                </li>
                <li>
                    <strong>Vertex:</strong> At origin (0,0) for basic form
                </li>
                <li>
                    <strong>Domain:</strong> All real numbers
                </li>
                <li>
                    <strong>Range:</strong> y ≥ 0
                </li>
            </ul>

            <h4>Square Root Functions: f(x) = √x</h4>
            <ul>
                <li>
                    <strong>Graph:</strong> Half of a sideways parabola
                </li>
                <li>
                    <strong>Starting point:</strong> (0,0) for basic form
                </li>
                <li>
                    <strong>Domain:</strong> x ≥ 0
                </li>
                <li>
                    <strong>Range:</strong> y ≥ 0
                </li>
            </ul>
        </div>
    ),
}
