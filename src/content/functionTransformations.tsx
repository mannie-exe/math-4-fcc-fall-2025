import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
    InfoBox,
} from "../components/pedagogical"

export const functionTransformations = {
    id: "function-transformations",
    title: "Function Transformations & Composition",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 9,
                        description:
                            "Perform operations with functions including composition",
                    },
                    {
                        number: 10,
                        description: "Find inverse functions and verify relationships",
                    },
                ]}
                moduleObjectives={[
                    "Master all types of function transformations",
                    "Apply transformations in correct order",
                    "Perform function composition operations",
                    "Find and verify inverse functions",
                    "Connect transformation concepts to real-world applications",
                ]}
            />

            <div>
                <h3>Function Transformations Overview</h3>
                <p>
                    Function transformations modify the graph of a base function in
                    predictable ways. Understanding these patterns lets you quickly
                    graph complex functions.
                </p>

                <h4>The Parent Function Concept</h4>
                <p>
                    <strong>Parent functions</strong> are the simplest form of each
                    function family:
                </p>
                <ul>
                    <li>
                        <strong>Linear:</strong> f(x) = x
                    </li>
                    <li>
                        <strong>Quadratic:</strong> f(x) = x²
                    </li>
                    <li>
                        <strong>Absolute value:</strong> f(x) = |x|
                    </li>
                    <li>
                        <strong>Square root:</strong> f(x) = √x
                    </li>
                    <li>
                        <strong>Cubic:</strong> f(x) = x³
                    </li>
                </ul>

                <h4>Transformation Categories</h4>
                <dl>
                    <dt>
                        <strong>Vertical Shifts:</strong>
                    </dt>
                    <dd>f(x) + k moves graph up (k &gt; 0) or down (k &lt; 0)</dd>

                    <dt>
                        <strong>Horizontal Shifts:</strong>
                    </dt>
                    <dd>f(x - h) moves graph right (h &gt; 0) or left (h &lt; 0)</dd>

                    <dt>
                        <strong>Vertical Stretches/Compressions:</strong>
                    </dt>
                    <dd>a·f(x) stretches (|a| &gt; 1) or compresses (|a| &lt; 1)</dd>

                    <dt>
                        <strong>Horizontal Stretches/Compressions:</strong>
                    </dt>
                    <dd>f(bx) compresses (|b| &gt; 1) or stretches (|b| &lt; 1)</dd>

                    <dt>
                        <strong>Reflections:</strong>
                    </dt>
                    <dd>-f(x) reflects over x-axis, f(-x) reflects over y-axis</dd>
                </dl>

                <InfoBox
                    variant="blue"
                    title="Systems Thinking: Transformation Pipeline">
                    <p>Function transformations work like data processing pipelines:</p>
                    <ul>
                        <li>
                            <strong>Order matters:</strong> Sequence of transformations
                            affects final result
                        </li>
                        <li>
                            <strong>Composable:</strong> Multiple transformations can be
                            chained
                        </li>
                        <li>
                            <strong>Predictable:</strong> Each transformation has a
                            specific effect
                        </li>
                        <li>
                            <strong>Reversible:</strong> Transformations can be undone
                            with inverse operations
                        </li>
                    </ul>
                </InfoBox>
            </div>

            <div>
                <h3>Vertical Transformations</h3>

                <h4>Vertical Shifts: f(x) + k</h4>
                <ul>
                    <li>
                        <strong>f(x) + 3:</strong> Moves graph up 3 units
                    </li>
                    <li>
                        <strong>f(x) - 2:</strong> Moves graph down 2 units
                    </li>
                    <li>
                        <strong>Rule:</strong> Add k to every y-coordinate
                    </li>
                </ul>

                <h4>Vertical Stretches/Compressions: a·f(x)</h4>
                <ul>
                    <li>
                        <strong>2f(x):</strong> Stretches vertically by factor of 2
                        (doubles all y-values)
                    </li>
                    <li>
                        <strong>(1/2)f(x):</strong> Compresses vertically by factor of
                        1/2 (halves all y-values)
                    </li>
                    <li>
                        <strong>-f(x):</strong> Reflects over x-axis (negates all
                        y-values)
                    </li>
                </ul>

                <h5>Example: Transform f(x) = x²</h5>
                <ul>
                    <li>
                        <strong>g(x) = 2x² + 3:</strong> Stretch by 2, then shift up 3
                    </li>
                    <li>
                        <strong>Process:</strong> Take f(x) = x² → multiply by 2 → add 3
                    </li>
                    <li>
                        <strong>Point (2,4) becomes:</strong> (2, 2·4 + 3) = (2, 11)
                    </li>
                </ul>

                <h3>Horizontal Transformations</h3>

                <h4>Horizontal Shifts: f(x - h)</h4>
                <p>
                    <strong>Counter-intuitive rule:</strong> f(x - h) shifts RIGHT by h
                    units
                </p>
                <ul>
                    <li>
                        <strong>f(x - 3):</strong> Shifts right 3 units
                    </li>
                    <li>
                        <strong>f(x + 2):</strong> Shifts left 2 units (same as f(x -
                        (-2)))
                    </li>
                </ul>

                <h5>Why the Direction Seems Backwards</h5>
                <p>For f(x - 3) to equal f(0), we need x - 3 = 0, so x = 3.</p>
                <p>The point that was at x = 0 is now at x = 3 (moved right 3).</p>

                <h4>Horizontal Stretches/Compressions: f(bx)</h4>
                <ul>
                    <li>
                        <strong>f(2x):</strong> Compresses horizontally by factor of 1/2
                    </li>
                    <li>
                        <strong>f(x/2):</strong> Stretches horizontally by factor of 2
                    </li>
                    <li>
                        <strong>f(-x):</strong> Reflects over y-axis
                    </li>
                </ul>

                <h5>Example: f(x) = |x|</h5>
                <ul>
                    <li>
                        <strong>g(x) = |2x|:</strong> Compress horizontally by 1/2
                    </li>
                    <li>
                        <strong>Point (4,4) becomes:</strong> (2,4) because |2·2| = 4
                    </li>
                </ul>
            </div>

            <div>
                <h3>Combined Transformations</h3>

                <h4>General Form: y = a·f(b(x - h)) + k</h4>
                <ul>
                    <li>
                        <strong>h:</strong> Horizontal shift (right if positive)
                    </li>
                    <li>
                        <strong>k:</strong> Vertical shift (up if positive)
                    </li>
                    <li>
                        <strong>a:</strong> Vertical stretch/compression and reflection
                    </li>
                    <li>
                        <strong>b:</strong> Horizontal stretch/compression and
                        reflection
                    </li>
                </ul>

                <h4>Order of Operations for Transformations</h4>
                <ol>
                    <li>
                        <strong>Inside parentheses first:</strong> Horizontal shifts and
                        stretches (b and h)
                    </li>
                    <li>
                        <strong>Then outside:</strong> Vertical stretches and
                        reflections (a)
                    </li>
                    <li>
                        <strong>Finally:</strong> Vertical shifts (k)
                    </li>
                </ol>

                <h5>Example: g(x) = -2|x + 1| - 3</h5>
                <p>Starting with f(x) = |x|:</p>
                <ol>
                    <li>
                        <strong>x + 1:</strong> Shift left 1 unit
                    </li>
                    <li>
                        <strong>|x + 1|:</strong> Apply absolute value
                    </li>
                    <li>
                        <strong>-2|x + 1|:</strong> Stretch by 2, reflect over x-axis
                    </li>
                    <li>
                        <strong>-2|x + 1| - 3:</strong> Shift down 3 units
                    </li>
                </ol>
                <p>
                    <strong>Final result:</strong> V-shape, vertex at (-1, -3), opens
                    downward
                </p>

                <h4>Transformation Practice Strategy</h4>
                <ol>
                    <li>
                        <strong>Identify parent function</strong>
                    </li>
                    <li>
                        <strong>Find key points</strong> on parent function
                    </li>
                    <li>
                        <strong>Apply transformations in order</strong>
                    </li>
                    <li>
                        <strong>Plot transformed points</strong>
                    </li>
                    <li>
                        <strong>Connect with appropriate curve</strong>
                    </li>
                </ol>

                <InfoBox variant="yellow" title='Memory Aid: "HATS"'>
                    <ul>
                        <li>
                            <strong>H</strong>orizontal shift: f(x - h)
                        </li>
                        <li>
                            <strong>A</strong>mplitude/stretch: a·f(x)
                        </li>
                        <li>
                            <strong>T</strong>ranslation vertical: f(x) + k
                        </li>
                        <li>
                            <strong>S</strong>queeze horizontal: f(bx)
                        </li>
                    </ul>
                </InfoBox>
            </div>

            <div>
                <h3>Function Composition</h3>

                <h4>Composition Definition</h4>
                <p>
                    <strong>(f ∘ g)(x) = f(g(x))</strong>
                </p>
                <p>Read as: "f composed with g" or "f of g of x"</p>
                <p>
                    <strong>Process:</strong> Apply g first, then apply f to the result
                </p>

                <h4>Composition Examples</h4>
                <p>Given f(x) = 2x + 1 and g(x) = x²:</p>

                <h5>Find (f ∘ g)(x):</h5>
                <ol>
                    <li>
                        <code>(f ∘ g)(x) = f(g(x))</code>
                    </li>
                    <li>
                        <code>= f(x²)</code>
                    </li>
                    <li>
                        <code>= 2(x²) + 1</code>
                    </li>
                    <li>
                        <code>= 2x² + 1</code>
                    </li>
                </ol>

                <h5>Find (g ∘ f)(x):</h5>
                <ol>
                    <li>
                        <code>(g ∘ f)(x) = g(f(x))</code>
                    </li>
                    <li>
                        <code>= g(2x + 1)</code>
                    </li>
                    <li>
                        <code>= (2x + 1)²</code>
                    </li>
                    <li>
                        <code>= 4x² + 4x + 1</code>
                    </li>
                </ol>

                <p>
                    <strong>Important:</strong> f ∘ g ≠ g ∘ f (composition is not
                    commutative)
                </p>

                <h4>Domain of Composite Functions</h4>
                <p>For (f ∘ g)(x) to be defined:</p>
                <ul>
                    <li>x must be in the domain of g</li>
                    <li>g(x) must be in the domain of f</li>
                </ul>

                <h5>Example: Domain Restrictions</h5>
                <p>If f(x) = √x and g(x) = x - 3:</p>
                <ul>
                    <li>
                        <strong>(f ∘ g)(x) = f(g(x)) = f(x - 3) = √(x - 3)</strong>
                    </li>
                    <li>
                        <strong>Domain:</strong> Need x - 3 ≥ 0, so x ≥ 3
                    </li>
                </ul>

                <h4>Decomposing Functions</h4>
                <p>Sometimes we need to write a complex function as a composition.</p>

                <h5>Example: h(x) = (2x + 1)³</h5>
                <p>We can write this as h(x) = (f ∘ g)(x) where:</p>
                <ul>
                    <li>g(x) = 2x + 1 (inside function)</li>
                    <li>f(x) = x³ (outside function)</li>
                    <li>Then f(g(x)) = (2x + 1)³</li>
                </ul>

                <InfoBox variant="blue" title="Systems Architecture Parallel">
                    <p>Function composition mirrors middleware architecture:</p>
                    <ul>
                        <li>
                            <strong>Layered processing:</strong> Each function handles
                            one aspect
                        </li>
                        <li>
                            <strong>Order dependency:</strong> Sequence affects final
                            result
                        </li>
                        <li>
                            <strong>Domain validation:</strong> Each layer must validate
                            its inputs
                        </li>
                        <li>
                            <strong>Decomposition:</strong> Complex systems built from
                            simple components
                        </li>
                    </ul>
                </InfoBox>
            </div>

            <div>
                <h3>Inverse Functions</h3>

                <h4>What Are Inverse Functions?</h4>
                <p>If f(a) = b, then f⁻¹(b) = a</p>
                <p>
                    <strong>Inverse functions "undo" each other:</strong>
                </p>
                <ul>
                    <li>f(f⁻¹(x)) = x for all x in domain of f⁻¹</li>
                    <li>f⁻¹(f(x)) = x for all x in domain of f</li>
                </ul>

                <h4>Finding Inverse Functions Algebraically</h4>
                <ol>
                    <li>
                        <strong>Replace f(x) with y:</strong> y = f(x)
                    </li>
                    <li>
                        <strong>Swap x and y:</strong> x = f(y)
                    </li>
                    <li>
                        <strong>Solve for y:</strong> Express y in terms of x
                    </li>
                    <li>
                        <strong>Replace y with f⁻¹(x):</strong> This is your inverse
                    </li>
                </ol>

                <h5>Example: Find inverse of f(x) = 2x - 3</h5>
                <ol>
                    <li>y = 2x - 3</li>
                    <li>x = 2y - 3</li>
                    <li>x + 3 = 2y → y = (x + 3)/2</li>
                    <li>f⁻¹(x) = (x + 3)/2</li>
                </ol>

                <h5>Verification:</h5>
                <ul>
                    <li>
                        f(f⁻¹(x)) = f((x + 3)/2) = 2((x + 3)/2) - 3 = x + 3 - 3 = x ✓
                    </li>
                    <li>f⁻¹(f(x)) = f⁻¹(2x - 3) = ((2x - 3) + 3)/2 = 2x/2 = x ✓</li>
                </ul>

                <h4>Horizontal Line Test</h4>
                <p>
                    <strong>
                        A function has an inverse if and only if it passes the
                        horizontal line test.
                    </strong>
                </p>
                <p>Any horizontal line intersects the graph at most once.</p>
                <p>
                    <strong>This means:</strong> The function must be one-to-one (each
                    output comes from exactly one input).
                </p>
            </div>

            <div>
                <h4>Graphical Relationship</h4>
                <p>
                    The graphs of f and f⁻¹ are reflections of each other across the
                    line y = x.
                </p>

                <h5>Key Properties:</h5>
                <ul>
                    <li>
                        If (a, b) is on the graph of f, then (b, a) is on the graph of
                        f⁻¹
                    </li>
                    <li>Domain of f = Range of f⁻¹</li>
                    <li>Range of f = Domain of f⁻¹</li>
                </ul>

                <h4>Common Inverse Function Pairs</h4>
                <table className="full-width-table">
                    <thead>
                        <tr>
                            <th>Function f(x)</th>
                            <th>Inverse f⁻¹(x)</th>
                            <th>Notes</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>x + k</td>
                            <td>x - k</td>
                            <td>Addition/subtraction</td>
                        </tr>
                        <tr>
                            <td>kx (k ≠ 0)</td>
                            <td>x/k</td>
                            <td>Multiplication/division</td>
                        </tr>
                        <tr>
                            <td>x² (x ≥ 0)</td>
                            <td>√x (x ≥ 0)</td>
                            <td>Square/square root</td>
                        </tr>
                        <tr>
                            <td>x³</td>
                            <td>∛x</td>
                            <td>Cube/cube root</td>
                        </tr>
                    </tbody>
                </table>

                <h4>Restricted Domains</h4>
                <p>Some functions need domain restrictions to have inverses:</p>

                <h5>Example: f(x) = x² doesn't have an inverse</h5>
                <p>But f(x) = x² for x ≥ 0 has inverse f⁻¹(x) = √x</p>
                <p>
                    <strong>Why?</strong> We restrict domain to make function one-to-one
                </p>

                <InfoBox variant="yellow" title="Systems Design Connection">
                    <p>Inverse functions mirror reversible operations in systems:</p>
                    <ul>
                        <li>
                            <strong>Encryption/Decryption:</strong> Reversible data
                            transformation
                        </li>
                        <li>
                            <strong>Encode/Decode:</strong> Converting between data
                            formats
                        </li>
                        <li>
                            <strong>Serialize/Deserialize:</strong> Converting objects
                            to/from storage
                        </li>
                        <li>
                            <strong>Compress/Decompress:</strong> Reversible size
                            reduction
                        </li>
                    </ul>
                </InfoBox>

                <h3>Common Transformation Mistakes</h3>

                <h4>Horizontal Shift Confusion</h4>
                <ul>
                    <li>
                        <strong>Wrong:</strong> f(x + 2) shifts right 2
                    </li>
                    <li>
                        <strong>Correct:</strong> f(x + 2) shifts left 2
                    </li>
                </ul>

                <h4>Composition Order</h4>
                <ul>
                    <li>
                        <strong>Wrong:</strong> (f ∘ g)(x) = g(f(x))
                    </li>
                    <li>
                        <strong>Correct:</strong> (f ∘ g)(x) = f(g(x))
                    </li>
                </ul>

                <h4>Inverse Verification</h4>
                <ul>
                    <li>
                        <strong>Wrong:</strong> Only check f(f⁻¹(x)) = x
                    </li>
                    <li>
                        <strong>Correct:</strong> Check both f(f⁻¹(x)) = x AND f⁻¹(f(x))
                        = x
                    </li>
                </ul>

                <WorkedExample
                    title="Complete Transformation Analysis"
                    problem="Analyze: g(x) = -2|x + 3| - 1"
                    steps={[
                        "Identify parent function: f(x) = |x|",
                        "Apply transformations in order:",
                        "x + 3: Horizontal shift left 3 units",
                        "-2|x + 3|: Vertical stretch by 2, reflect over x-axis",
                        "-2|x + 3| - 1: Vertical shift down 1 unit",
                        "Result: V-shape, vertex (-3, -1), opens downward",
                    ]}
                />

                <RetrievalPractice
                    questions={[
                        "If f(x) = x² and g(x) = 2x + 1, find (f ∘ g)(x)",
                        "Find the inverse of f(x) = 3x - 7",
                        "How does f(x - 2) + 3 transform the parent function?",
                        "If f(2) = 5, what is f⁻¹(5)?",
                    ]}
                    answers={[
                        "(f ∘ g)(x) = (2x + 1)² = 4x² + 4x + 1",
                        "f⁻¹(x) = (x + 7)/3",
                        "Shifts right 2 units and up 3 units",
                        "f⁻¹(5) = 2",
                    ]}
                />

                <QuickReference
                    items={[
                        {
                            term: "Transformations",
                            definition:
                                "f(x-h)+k (right h, up k), a·f(bx) (stretch by a, compress by 1/b)",
                        },
                        {
                            term: "Composition",
                            definition: "(f ∘ g)(x) = f(g(x)) - apply g first, then f",
                        },
                        {
                            term: "Inverse Steps",
                            definition:
                                "y = f(x) → swap x,y → solve for y → replace with f⁻¹(x)",
                        },
                        {
                            term: "Inverse Test",
                            definition:
                                "Both f(f⁻¹(x)) = x and f⁻¹(f(x)) = x must be true",
                        },
                    ]}
                />

                <StudyTips
                    tips={[
                        {
                            category: "Transformation Order",
                            advice: "Inside parentheses first (horizontal), then outside (vertical)",
                        },
                        {
                            category: "Common Mistake",
                            advice: "Remember f(x-h) shifts RIGHT, not left",
                        },
                        {
                            category: "Composition Practice",
                            advice: "Work from inside out, substitute carefully",
                        },
                        {
                            category: "Inverse Verification",
                            advice: "Always check both directions of the inverse relationship",
                        },
                    ]}
                />
            </div>
        </div>
    ),
}
