import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
    InfoBox,
} from "../components/pedagogical"

export const functionGraphing = {
    id: "function-graphing",
    title: "Function Graphing & Analysis",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 7,
                        description:
                            "Graph functions and relations in rectangular coordinates",
                    },
                    {
                        number: 8,
                        description:
                            "Synthesize results from graphs and equations of functions",
                    },
                ]}
                moduleObjectives={[
                    "Apply systematic graphing approaches for any function",
                    "Find and interpret key points (intercepts, vertices)",
                    "Analyze function behavior and characteristics",
                    "Recognize function family patterns",
                    "Connect algebraic and graphical representations",
                ]}
            />

            <h3>Graphing Strategy</h3>

            <h4>Systematic Graphing Approach</h4>
            <ol>
                <li>
                    <strong>Identify function type:</strong> Linear, quadratic, absolute
                    value, etc.
                </li>
                <li>
                    <strong>Find domain restrictions:</strong> What x-values are valid?
                </li>
                <li>
                    <strong>Find key points:</strong> Intercepts, vertex, special points
                </li>
                <li>
                    <strong>Determine behavior:</strong> Increasing/decreasing, end
                    behavior
                </li>
                <li>
                    <strong>Plot and connect:</strong> Graph key points and sketch curve
                </li>
            </ol>

            <h4>Finding Key Points</h4>
            <dl>
                <dt>
                    <strong>Y-intercept:</strong>
                </dt>
                <dd>Set x = 0, solve for y. Point: (0, f(0))</dd>

                <dt>
                    <strong>X-intercept(s):</strong>
                </dt>
                <dd>Set f(x) = 0, solve for x. Points: (x, 0) where f(x) = 0</dd>

                <dt>
                    <strong>Vertex (for parabolas):</strong>
                </dt>
                <dd>x = -b/(2a), then find f(-b/(2a))</dd>
            </dl>

            <h4>Function Behavior Analysis</h4>
            <ul>
                <li>
                    <strong>Increasing:</strong> As x increases, f(x) increases (going
                    up left to right)
                </li>
                <li>
                    <strong>Decreasing:</strong> As x increases, f(x) decreases (going
                    down left to right)
                </li>
                <li>
                    <strong>Constant:</strong> f(x) stays the same as x changes
                    (horizontal line)
                </li>
            </ul>

            <InfoBox variant="yellow" title="Pattern Recognition: Function Families">
                <p>Each function type has a characteristic "signature":</p>
                <ul>
                    <li>
                        <strong>Linear:</strong> Constant rate of change
                    </li>
                    <li>
                        <strong>Quadratic:</strong> Symmetric curve with single turning
                        point
                    </li>
                    <li>
                        <strong>Absolute value:</strong> V-shape with sharp corner
                    </li>
                    <li>
                        <strong>Square root:</strong> Curved growth that slows down
                    </li>
                </ul>
                <p>
                    Learning these patterns lets you quickly identify function behavior.
                </p>
            </InfoBox>

            <h3>Practical Function Examples</h3>

            <h4>Example 1: Linear Function</h4>
            <p>
                <strong>f(x) = 2x - 4</strong>
            </p>
            <ul>
                <li>
                    <strong>Type:</strong> Linear (degree 1)
                </li>
                <li>
                    <strong>Slope:</strong> m = 2 (rises 2 units for every 1 unit right)
                </li>
                <li>
                    <strong>Y-intercept:</strong> f(0) = -4, so point (0, -4)
                </li>
                <li>
                    <strong>X-intercept:</strong> Set f(x) = 0: 2x - 4 = 0 → x = 2, so
                    point (2, 0)
                </li>
                <li>
                    <strong>Domain:</strong> All real numbers
                </li>
                <li>
                    <strong>Range:</strong> All real numbers
                </li>
            </ul>

            <h4>Example 2: Quadratic Function</h4>
            <p>
                <strong>f(x) = x² - 4x + 3</strong>
            </p>
            <ul>
                <li>
                    <strong>Type:</strong> Quadratic (degree 2)
                </li>
                <li>
                    <strong>Opens:</strong> Up (a = 1 &gt; 0)
                </li>
                <li>
                    <strong>Vertex:</strong> x = -(-4)/(2·1) = 2, f(2) = -1, so point
                    (2, -1)
                </li>
                <li>
                    <strong>Y-intercept:</strong> f(0) = 3, so point (0, 3)
                </li>
                <li>
                    <strong>X-intercepts:</strong> x² - 4x + 3 = 0 → (x-1)(x-3) = 0 → x
                    = 1, 3
                </li>
                <li>
                    <strong>Domain:</strong> All real numbers
                </li>
                <li>
                    <strong>Range:</strong> y ≥ -1 (minimum value is -1)
                </li>
            </ul>

            <h4>Example 3: Absolute Value Function</h4>
            <p>
                <strong>f(x) = |x - 2| + 1</strong>
            </p>
            <ul>
                <li>
                    <strong>Type:</strong> Absolute value
                </li>
                <li>
                    <strong>Vertex:</strong> (2, 1) (where inside expression equals
                    zero)
                </li>
                <li>
                    <strong>Y-intercept:</strong> f(0) = |0-2| + 1 = 3, so point (0, 3)
                </li>
                <li>
                    <strong>Domain:</strong> All real numbers
                </li>
                <li>
                    <strong>Range:</strong> y ≥ 1
                </li>
            </ul>

            <WorkedExample
                title="Complete Graphing Process"
                problem="Graph: f(x) = -x² + 4x - 3"
                steps={[
                    "Identify type: Quadratic (opens down since a = -1 < 0)",
                    "Find vertex: x = -b/(2a) = -4/(2(-1)) = 2",
                    "Calculate vertex y-coordinate: f(2) = -4 + 8 - 3 = 1",
                    "Vertex is (2, 1)",
                    "Find y-intercept: f(0) = -3, so (0, -3)",
                    "Find x-intercepts: -x² + 4x - 3 = 0 → x = 1, 3",
                    "Result: Parabola opening down, vertex (2,1), x-intercepts (1,0) and (3,0)",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Find the vertex of f(x) = x² - 6x + 8",
                    "Find the y-intercept of f(x) = 2x - 7",
                    "What is the domain of f(x) = √(x + 3)?",
                    "Does f(x) = x³ increase or decrease as x increases?",
                ]}
                answers={[
                    "Vertex: x = 3, f(3) = -1, so (3, -1)",
                    "Y-intercept: (0, -7)",
                    "Domain: x ≥ -3",
                    "Increases",
                ]}
            />

            <QuickReference
                items={[
                    {
                        term: "Graphing Order",
                        definition: "Type → Domain → Key points → Behavior → Plot",
                    },
                    { term: "Quadratic Vertex", definition: "x = -b/(2a)" },
                    {
                        term: "Intercepts",
                        definition: "y-intercept: f(0); x-intercept: f(x) = 0",
                    },
                ]}
            />

            <StudyTips
                tips={[
                    { category: "Start Simple", advice: "Plot key points first." },
                    {
                        category: "Check Your Work",
                        advice: "Verify points satisfy the equation.",
                    },
                    {
                        category: "Pattern Recognition",
                        advice: "Learn function family shapes.",
                    },
                    { category: "Use Technology", advice: "Verify hand-drawn graphs." },
                ]}
            />
        </div>
    ),
}
