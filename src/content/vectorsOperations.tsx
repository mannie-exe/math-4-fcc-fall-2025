import { InfoBox } from "../components/pedagogical"

export const vectorsOperations = {
    id: "vectors-operations",
    title: "Vectors & Vector Operations",
    content: (
        <div>
            <div>
                <h3>Vector Representation</h3>
                <h4>Component Form: v = ⟨a, b⟩ = ai + bj</h4>
                <ul>
                    <li>
                        <strong>a:</strong> x-component (horizontal)
                    </li>
                    <li>
                        <strong>b:</strong> y-component (vertical)
                    </li>
                    <li>
                        <strong>i, j:</strong> Unit vectors in x, y directions
                    </li>
                </ul>

                <h4>Magnitude and Direction</h4>
                <ul>
                    <li>
                        <strong>Magnitude:</strong> |v| = √(a² + b²)
                    </li>
                    <li>
                        <strong>Direction angle:</strong> θ = arctan(b/a)
                    </li>
                </ul>

                <h4>Unit Vector</h4>
                <p>Unit vector in direction of v: û = v/|v|</p>
                <p>Has magnitude 1, same direction as v</p>

                <h4>Vector from Magnitude and Direction</h4>
                <p>If |v| = r and direction angle = θ:</p>
                <ul>
                    <li>v = ⟨r cos θ, r sin θ⟩</li>
                    <li>v = (r cos θ)i + (r sin θ)j</li>
                </ul>
            </div>
            <div>
                <h3>Vector Operations</h3>
                <h4>Vector Addition/Subtraction</h4>
                <ul>
                    <li>u + v = ⟨u₁ + v₁, u₂ + v₂⟩</li>
                    <li>u - v = ⟨u₁ - v₁, u₂ - v₂⟩</li>
                </ul>

                <h4>Scalar Multiplication</h4>
                <ul>
                    <li>ku = ⟨ku₁, ku₂⟩</li>
                    <li>
                        <strong>|k| &gt; 1:</strong> Stretches vector
                    </li>
                    <li>
                        <strong>|k| &lt; 1:</strong> Compresses vector
                    </li>
                    <li>
                        <strong>k &lt; 0:</strong> Reverses direction
                    </li>
                </ul>

                <h4>Dot Product</h4>
                <ul>
                    <li>u · v = u₁v₁ + u₂v₂</li>
                    <li>u · v = |u||v| cos θ</li>
                    <li>
                        <strong>If u · v = 0:</strong> Vectors are perpendicular
                    </li>
                </ul>

                <InfoBox variant="blue" title="Systems Engineering Connection">
                    <p>Vectors model directional quantities in systems:</p>
                    <ul>
                        <li>
                            <strong>Force analysis:</strong> Multiple forces on system
                            components
                        </li>
                        <li>
                            <strong>Velocity vectors:</strong> Speed and direction of
                            data flow
                        </li>
                        <li>
                            <strong>Electric fields:</strong> Direction and magnitude of
                            influences
                        </li>
                        <li>
                            <strong>Gradient vectors:</strong> Direction of steepest
                            increase
                        </li>
                    </ul>
                </InfoBox>
            </div>
        </div>
    ),
}
