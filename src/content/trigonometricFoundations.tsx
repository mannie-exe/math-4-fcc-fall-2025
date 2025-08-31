import {
    LearningObjectives,
    WorkedExample,
    RetrievalPractice,
    QuickReference,
    StudyTips,
} from "../components/pedagogical"

export const trigonometricFoundations = {
    id: "trigonometric-foundations",
    title: "Trigonometric Foundations & Special Triangles",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 9,
                        description:
                            "Identify special triangles and their related angle and side measures",
                    },
                    {
                        number: 10,
                        description:
                            "Evaluate trigonometric functions at angles in degrees and radians",
                    },
                    {
                        number: 8,
                        description: "Foundation for proving trigonometric identities",
                    },
                ]}
                moduleObjectives={[
                    "Convert between degrees and radians",
                    "Use special triangles to find exact trig values",
                    "Evaluate trig functions for special angles",
                ]}
            />

            <div>
                <h3>Unit Circle & Angle Measurement</h3>
                <h4>Radian vs. Degree Conversion</h4>
                <ul>
                    <li>
                        <strong>π radians = 180°</strong>
                    </li>
                    <li>
                        <strong>To convert:</strong> degrees × π/180 = radians
                    </li>
                    <li>
                        <strong>To convert:</strong> radians × 180/π = degrees
                    </li>
                </ul>

                <h4>Special Angles (Degrees and Radians)</h4>
                <table className="full-width-table">
                    <thead>
                        <tr>
                            <th>Degrees</th>
                            <th>Radians</th>
                            <th>sin</th>
                            <th>cos</th>
                            <th>tan</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>0°</td>
                            <td>0</td>
                            <td>0</td>
                            <td>1</td>
                            <td>0</td>
                        </tr>
                        <tr>
                            <td>30°</td>
                            <td>π/6</td>
                            <td>1/2</td>
                            <td>√3/2</td>
                            <td>√3/3</td>
                        </tr>
                        <tr>
                            <td>45°</td>
                            <td>π/4</td>
                            <td>√2/2</td>
                            <td>√2/2</td>
                            <td>1</td>
                        </tr>
                        <tr>
                            <td>60°</td>
                            <td>π/3</td>
                            <td>√3/2</td>
                            <td>1/2</td>
                            <td>√3</td>
                        </tr>
                        <tr>
                            <td>90°</td>
                            <td>π/2</td>
                            <td>1</td>
                            <td>0</td>
                            <td>undefined</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div>
                <h3>Special Right Triangles</h3>
                <h4>45-45-90 Triangle</h4>
                <ul>
                    <li>
                        <strong>Sides:</strong> 1 : 1 : √2
                    </li>
                    <li>
                        <strong>If legs = s:</strong> hypotenuse = s√2
                    </li>
                </ul>

                <h4>30-60-90 Triangle</h4>
                <ul>
                    <li>
                        <strong>Sides:</strong> 1 : √3 : 2
                    </li>
                    <li>
                        <strong>Opposite 30°:</strong> s
                    </li>
                    <li>
                        <strong>Opposite 60°:</strong> s√3
                    </li>
                    <li>
                        <strong>Hypotenuse:</strong> 2s
                    </li>
                </ul>

                <WorkedExample
                    title="Memory Device for Special Triangles"
                    problem="Pattern: 0, 1, 2, 3, 4 under square roots, then divide by 2"
                    steps={[
                        "sin 0° = √0/2 = 0",
                        "sin 30° = √1/2 = 1/2",
                        "sin 45° = √2/2",
                        "sin 60° = √3/2",
                        "sin 90° = √4/2 = 1",
                    ]}
                />

                <RetrievalPractice
                    questions={[
                        "What is sin(45°) in exact form?",
                        "Convert π/3 radians to degrees",
                        "In a 30-60-90 triangle with hypotenuse 10, what is the length of the side opposite to 30°?",
                        "What is cos(π/6)?",
                    ]}
                    answers={["√2/2", "60°", "5", "√3/2"]}
                />
            </div>

            <div>
                <h3>Quick Reference Summary</h3>

                <QuickReference
                    title="Essential Conversions"
                    items={[
                        { term: "Degrees to Radians", definition: "× π/180" },
                        { term: "Radians to Degrees", definition: "× 180/π" },
                        { term: "Key Fact", definition: "π radians = 180°" },
                    ]}
                />

                <QuickReference
                    title="Special Triangle Ratios"
                    items={[
                        { term: "45-45-90", definition: "1 : 1 : √2" },
                        { term: "30-60-90", definition: "1 : √3 : 2" },
                        {
                            term: "Memory",
                            definition: "sin values: √0/2, √1/2, √2/2, √3/2, √4/2",
                        },
                    ]}
                />
            </div>

            <div>
                <h3>Module Connections</h3>

                <h4>Prerequisites Review</h4>
                <ul>
                    <li>
                        <strong>Right Triangle Geometry:</strong> Pythagorean theorem,
                        similar triangles
                    </li>
                    <li>
                        <strong>Square Root Operations:</strong> Simplifying radical
                        expressions
                    </li>
                    <li>
                        <strong>Fraction Operations:</strong> Working with exact
                        fractional values
                    </li>
                </ul>

                <h4>Prepares You For</h4>
                <ul>
                    <li>
                        <strong>Trigonometric Functions & Graphing:</strong> Sin, cos,
                        tan function behavior
                    </li>
                    <li>
                        <strong>Trigonometric Identities:</strong> Fundamental
                        relationships and proofs
                    </li>
                    <li>
                        <strong>Trigonometric Equations:</strong> Solving using exact
                        values
                    </li>
                </ul>

                <h4>Real-World Applications</h4>
                <ul>
                    <li>
                        <strong>Engineering:</strong> Force analysis, structural
                        calculations
                    </li>
                    <li>
                        <strong>Navigation:</strong> GPS, surveying, astronomy
                    </li>
                    <li>
                        <strong>Physics:</strong> Wave analysis, oscillations, circular
                        motion
                    </li>
                    <li>
                        <strong>Computer Graphics:</strong> Rotation, animation, 3D
                        modeling
                    </li>
                </ul>

                <StudyTips
                    tips={[
                        { category: "Memorize the special angle values", advice: "" },
                        { category: "Practice conversions both ways", advice: "" },
                        {
                            category: "Understand the triangle ratios",
                            advice: "don't just memorize.",
                        },
                        {
                            category: "Use the memory device for sine values",
                            advice: "",
                        },
                    ]}
                />
            </div>
        </div>
    ),
}
