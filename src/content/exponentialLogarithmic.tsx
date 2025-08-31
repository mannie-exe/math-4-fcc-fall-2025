import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
    InfoBox,
} from "../components/pedagogical"

export const exponentialLogarithmicFunctions = {
    id: "exponential-logarithmic-functions",
    title: "Exponential & Logarithmic Functions",
    content: (
        <div>
            <LearningObjectives
                moduleObjectives={[
                    "Graph exponential and logarithmic functions and their transformations",
                    "Solve exponential and logarithmic equations",
                    "Apply properties of exponents and logarithms to simplify expressions",
                    "Model real-world phenomena using exponential and logarithmic functions",
                ]}
            />

            <h3>Exponential Functions</h3>

            <h4>Definition and Basic Form</h4>
            <p>
                <strong>f(x) = abˣ where a ≠ 0, b &gt; 0, b ≠ 1</strong>
            </p>
            <ul>
                <li>
                    <strong>Domain:</strong> All real numbers
                </li>
                <li>
                    <strong>Range:</strong> (0, ∞) if a &gt; 0; (-∞, 0) if a &lt; 0
                </li>
                <li>
                    <strong>Horizontal asymptote:</strong> y = 0
                </li>
                <li>
                    <strong>y-intercept:</strong> (0, a)
                </li>
                <li>
                    <strong>Passes through:</strong> (1, ab)
                </li>
            </ul>

            <h4>Properties of Exponential Functions</h4>
            <ul>
                <li>
                    <strong>Product rule:</strong> bˣ · bʸ = bˣ⁺ʸ
                </li>
                <li>
                    <strong>Quotient rule:</strong> bˣ / bʸ = bˣ⁻ʸ
                </li>
                <li>
                    <strong>Power rule:</strong> (bˣ)ʸ = bˣʸ
                </li>
                <li>
                    <strong>Zero exponent:</strong> b⁰ = 1
                </li>
                <li>
                    <strong>Negative exponent:</strong> b⁻ˣ = 1/bˣ
                </li>
            </ul>

            <WorkedExample
                title="Exponential Growth"
                problem="A bacteria culture starts with 500 bacteria and doubles every 3 hours. Write an exponential function and find the population after 12 hours."
                steps={[
                    "Identify the exponential model: P(t) = P₀ · bᵗ/ᵈ",
                    "Write the function: P(t) = 500 · 2ᵗ/³",
                    "Calculate population after 12 hours: P(12) = 500 · 2¹²/³ = 500 · 2⁴ = 8,000",
                    "Answer: P(t) = 500 · 2ᵗ/³; Population = 8,000 bacteria",
                ]}
            />

            <h3>Natural Exponential Function</h3>

            <h4>The Number e ≈ 2.71828...</h4>
            <p>
                <strong>f(x) = eˣ</strong> is the natural exponential function
            </p>
            <ul>
                <li>Most important exponential function in calculus</li>
                <li>Appears in continuous growth/decay models</li>
                <li>Has the special property that its rate of change equals itself</li>
            </ul>

            <h4>Continuous Compound Interest</h4>
            <p>
                <strong>A = Peʳᵗ</strong>
            </p>
            <ul>
                <li>A = final amount</li>
                <li>P = principal</li>
                <li>r = interest rate (as decimal)</li>
                <li>t = time</li>
            </ul>

            <h3>Logarithmic Functions</h3>

            <h4>Definition</h4>
            <p>
                <strong>y = logᵦ(x)</strong> means <strong>bʸ = x</strong>
            </p>
            <p>The logarithm is the inverse of the exponential function</p>

            <h4>Properties of Logarithms</h4>
            <ul>
                <li>
                    <strong>Domain:</strong> (0, ∞)
                </li>
                <li>
                    <strong>Range:</strong> All real numbers
                </li>
                <li>
                    <strong>Vertical asymptote:</strong> x = 0
                </li>
                <li>
                    <strong>x-intercept:</strong> (1, 0)
                </li>
                <li>
                    <strong>Passes through:</strong> (b, 1)
                </li>
            </ul>

            <h4>Logarithmic Properties</h4>
            <ul>
                <li>
                    <strong>Product rule:</strong> logᵦ(xy) = logᵦ(x) + logᵦ(y)
                </li>
                <li>
                    <strong>Quotient rule:</strong> logᵦ(x/y) = logᵦ(x) - logᵦ(y)
                </li>
                <li>
                    <strong>Power rule:</strong> logᵦ(xᵖ) = p · logᵦ(x)
                </li>
                <li>
                    <strong>Change of base:</strong> logᵦ(x) = log(x)/log(b) =
                    ln(x)/ln(b)
                </li>
            </ul>

            <WorkedExample
                title="Logarithmic Properties"
                problem="Use logarithmic properties to expand: log₃(√(x²y)/z³)"
                steps={[
                    "Rewrite using exponent notation: log₃((x²y)^(1/2)/z³)",
                    "Apply quotient rule: log₃((x²y)^(1/2)) - log₃(z³)",
                    "Apply power rule: (1/2)log₃(x²y) - 3log₃(z)",
                    "Apply product rule: (1/2)[log₃(x²) + log₃(y)] - 3log₃(z)",
                    "Apply power rule again: log₃(x) + (1/2)log₃(y) - 3log₃(z)",
                ]}
            />

            <h3>Solving Exponential Equations</h3>

            <h4>Method 1: Same Base</h4>
            <p>If bˣ = bʸ, then x = y</p>

            <h4>Method 2: Taking Logarithms</h4>
            <p>If bˣ = c, then x = logᵦ(c)</p>

            <WorkedExample
                title="Exponential Equation"
                problem="Solve: 3^(2x+1) = 27^(x-2)"
                steps={[
                    "Express both sides with same base: 3^(2x+1) = (3³)^(x-2)",
                    "Set exponents equal: 2x + 1 = 3(x-2)",
                    "Solve for x: 2x + 1 = 3x - 6 => 7 = x",
                    "Verify: 3^(15) = 27⁵ ✓",
                    "Answer: x = 7",
                ]}
            />

            <h3>Solving Logarithmic Equations</h3>

            <h4>Method: Convert to Exponential Form</h4>
            <p>If logᵦ(x) = y, then bʸ = x</p>

            <WorkedExample
                title="Logarithmic Equation"
                problem="Solve: log₂(x + 3) + log₂(x - 1) = 3"
                steps={[
                    "Use product rule to combine logs: log₂[(x + 3)(x - 1)] = 3",
                    "Convert to exponential form: (x + 3)(x - 1) = 2³ = 8",
                    "Expand and solve: x² + 2x - 3 = 8 => x² + 2x - 11 = 0",
                    "Use quadratic formula: x = -1 ± 2√3",
                    "Check domain restrictions (x > 1): x = -1 + 2√3 ≈ 2.46 ✓",
                    "Answer: x = -1 + 2√3",
                ]}
            />

            <RetrievalPractice
                questions={[
                    "Simplify: 2³ · 2⁵",
                    "Expand: log(x²y³)",
                    "Solve: 5ˣ = 125",
                    "Solve: log₃(x) = 4",
                ]}
                answers={["2⁸ = 256", "2log(x) + 3log(y)", "x = 3", "x = 81"]}
            />

            <QuickReference
                items={[
                    { term: "Exponential Form", definition: "f(x) = abˣ" },
                    { term: "Logarithmic Form", definition: "f(x) = logᵦ(x)" },
                    {
                        term: "Inverse Relationship",
                        definition: "y = bˣ <=> x = logᵦ(y)",
                    },
                ]}
            />

            <StudyTips
                tips={[
                    { category: "Master the inverse relationship", advice: "" },
                    { category: "Memorize logarithm properties", advice: "" },
                    { category: "Check domains for logarithmic equations", advice: "" },
                    { category: "Use change of base for calculations", advice: "" },
                ]}
            />

            <InfoBox variant="blue" title="Real-World Applications">
                <ul>
                    <li>
                        <strong>Population growth:</strong> P(t) = P₀eʳᵗ
                    </li>
                    <li>
                        <strong>Radioactive decay:</strong> N(t) = N₀e^(-λt)
                    </li>
                    <li>
                        <strong>Compound interest:</strong> A = Pe^(rt)
                    </li>
                    <li>
                        <strong>Sound intensity (decibels):</strong> L = 10log(I/I₀)
                    </li>
                    <li>
                        <strong>pH scale:</strong> pH = -log[H⁺]
                    </li>
                </ul>
            </InfoBox>
        </div>
    ),
}
