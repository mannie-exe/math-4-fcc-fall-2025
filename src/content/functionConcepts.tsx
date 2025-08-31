import { LearningObjectives, InfoBox } from "../components/pedagogical"

export const functionConcepts = {
    id: "function-concepts",
    title: "Core Function Concepts",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 1,
                        description:
                            "Graph functions and relations in rectangular coordinates",
                    },
                    {
                        number: 2,
                        description:
                            "Synthesize results from graphs and equations of functions",
                    },
                    {
                        number: 7,
                        description: "Apply functions to model real world applications",
                    },
                ]}
                moduleObjectives={[
                    "Identify functions",
                    "Find domain and range",
                    "Evaluate functions",
                    "Graph basic function types",
                ]}
            />

            <h3>What Is a Function?</h3>
            <p>
                <strong>Definition:</strong> A function is a rule that assigns exactly
                one output to each input.
            </p>

            <h4>The Input-Output Model</h4>
            <p>Think of functions like system APIs:</p>
            <ul>
                <li>
                    <strong>Input (Domain):</strong> Valid parameters the function
                    accepts
                </li>
                <li>
                    <strong>Output (Range):</strong> Possible results the function
                    returns
                </li>
                <li>
                    <strong>Rule:</strong> The transformation algorithm that processes
                    input to output
                </li>
            </ul>

            <h4>Function Notation</h4>
            <p>
                <strong>f(x) = 2x + 3</strong>
            </p>
            <ul>
                <li>
                    <strong>f</strong> = function name (like a method name)
                </li>
                <li>
                    <strong>x</strong> = input variable (parameter)
                </li>
                <li>
                    <strong>2x + 3</strong> = rule (algorithm)
                </li>
                <li>
                    <strong>f(5) = 13</strong> = function call with argument 5
                </li>
            </ul>

            <InfoBox
                variant="blue"
                title="Systems Thinking Connection: Function as API">
                <p>Mathematical functions mirror API design principles:</p>
                <ul>
                    <li>
                        <strong>Deterministic:</strong> Same input always produces same
                        output
                    </li>
                    <li>
                        <strong>Well-defined domain:</strong> Clear specification of
                        valid inputs
                    </li>
                    <li>
                        <strong>Single responsibility:</strong> One specific
                        transformation rule
                    </li>
                    <li>
                        <strong>Composable:</strong> Functions can be chained together
                    </li>
                </ul>
            </InfoBox>

            <div>
                <h4>The Vertical Line Test</h4>
                <p>
                    <strong>Rule:</strong> If any vertical line intersects a graph more
                    than once, it's not a function.
                </p>
                <p>
                    <strong>Why?</strong> One input (x-value) would have multiple
                    outputs (y-values).
                </p>

                <h4>Domain and Range</h4>
                <dl>
                    <dt>
                        <strong>Domain:</strong>
                    </dt>
                    <dd>All possible input values (x-values) the function accepts</dd>

                    <dt>
                        <strong>Range:</strong>
                    </dt>
                    <dd>All possible output values (y-values) the function produces</dd>
                </dl>

                <h5>Finding Domain - Common Restrictions:</h5>
                <ul>
                    <li>
                        <strong>Division by zero:</strong> <code>f(x) = 1/(x-3)</code> →
                        Domain: all real numbers except x = 3
                    </li>
                    <li>
                        <strong>Square roots:</strong> <code>f(x) = √(x-2)</code> →
                        Domain: x ≥ 2
                    </li>
                    <li>
                        <strong>Logarithms:</strong> <code>f(x) = ln(x)</code> → Domain:
                        x &gt; 0
                    </li>
                </ul>
            </div>
        </div>
    ),
}
