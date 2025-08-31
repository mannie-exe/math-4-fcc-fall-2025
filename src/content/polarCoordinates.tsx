import { InfoBox } from "../components/pedagogical"

export const polarCoordinates = {
    id: "polar-coordinates",
    title: "Polar Coordinates & Conversions",
    content: (
        <div>
            <div>
                <h3>Polar Coordinate System</h3>
                <h4>Polar Form: (r, θ)</h4>
                <ul>
                    <li>
                        <strong>r:</strong> Distance from origin (radius)
                    </li>
                    <li>
                        <strong>θ:</strong> Angle from positive x-axis
                    </li>
                </ul>

                <h4>Conversion Formulas</h4>
                <h5>Polar to Rectangular:</h5>
                <ul>
                    <li>x = r cos θ</li>
                    <li>y = r sin θ</li>
                </ul>

                <h5>Rectangular to Polar:</h5>
                <ul>
                    <li>r = √(x² + y²)</li>
                    <li>θ = arctan(y/x) (with quadrant consideration)</li>
                </ul>

                <h4>Common Polar Equations</h4>
                <ul>
                    <li>
                        <strong>Circle:</strong> r = a
                    </li>
                    <li>
                        <strong>Line through origin:</strong> θ = α
                    </li>
                    <li>
                        <strong>Horizontal line:</strong> r sin θ = k
                    </li>
                    <li>
                        <strong>Vertical line:</strong> r cos θ = k
                    </li>
                </ul>
            </div>
            <div>
                <h3>Graphing in Polar Coordinates</h3>
                <h4>Rose Curves: r = a sin(nθ) or r = a cos(nθ)</h4>
                <ul>
                    <li>
                        <strong>n odd:</strong> n petals
                    </li>
                    <li>
                        <strong>n even:</strong> 2n petals
                    </li>
                </ul>

                <h4>Limaçons: r = a ± b cos θ or r = a ± b sin θ</h4>
                <ul>
                    <li>
                        <strong>|a/b| &lt; 1:</strong> Inner loop
                    </li>
                    <li>
                        <strong>|a/b| = 1:</strong> Cardioid
                    </li>
                    <li>
                        <strong>1 &lt; |a/b| &lt; 2:</strong> Dimpled
                    </li>
                    <li>
                        <strong>|a/b| ≥ 2:</strong> Convex
                    </li>
                </ul>

                <InfoBox variant="blue" title="Systems Application: Coordinate Systems">
                    <p>Polar coordinates mirror system coordinate transformations:</p>
                    <ul>
                        <li>
                            <strong>GPS systems:</strong> Latitude/longitude to
                            rectangular
                        </li>
                        <li>
                            <strong>Graphics programming:</strong> Screen coordinates to
                            world coordinates
                        </li>
                        <li>
                            <strong>Robotics:</strong> Joint angles to end-effector
                            position
                        </li>
                    </ul>
                </InfoBox>
            </div>
        </div>
    ),
}
