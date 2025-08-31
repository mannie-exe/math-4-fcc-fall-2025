import { InfoBox } from "../components/pedagogical"

export const systemsEquationsInequalities = {
    id: "systems-equations-inequalities",
    title: "Systems of Equations & Inequalities",
    content: (
        <div>
            <div>
                <h3>Linear Systems</h3>
                <h4>Three Solution Methods</h4>

                <h5>1. Substitution Method</h5>
                <ol>
                    <li>Solve one equation for one variable</li>
                    <li>Substitute into the other equation</li>
                    <li>Solve for the remaining variable</li>
                    <li>Back-substitute to find the first variable</li>
                </ol>

                <h5>2. Elimination Method</h5>
                <ol>
                    <li>Multiply equations to make coefficients opposites</li>
                    <li>Add equations to eliminate one variable</li>
                    <li>Solve for the remaining variable</li>
                    <li>Back-substitute</li>
                </ol>

                <h5>3. Graphing Method</h5>
                <p>Solution is the intersection point of the lines</p>

                <InfoBox variant="blue" title="Systems Architecture Parallel">
                    <p>Systems of equations model constraint satisfaction:</p>
                    <ul>
                        <li>
                            <strong>Resource allocation:</strong> Multiple constraints,
                            single solution
                        </li>
                        <li>
                            <strong>Load balancing:</strong> Distribute traffic across
                            servers
                        </li>
                        <li>
                            <strong>Optimization problems:</strong> Minimize cost,
                            maximize performance
                        </li>
                    </ul>
                </InfoBox>
            </div>
            <div>
                <h3>System Classifications</h3>
                <ul>
                    <li>
                        <strong>Consistent Independent:</strong> Exactly one solution
                        (lines intersect)
                    </li>
                    <li>
                        <strong>Consistent Dependent:</strong> Infinite solutions (same
                        line)
                    </li>
                    <li>
                        <strong>Inconsistent:</strong> No solution (parallel lines)
                    </li>
                </ul>

                <h3>Nonlinear Systems</h3>
                <p>At least one equation is not linear (contains x², xy, etc.)</p>
                <h4>Solution Strategies:</h4>
                <ul>
                    <li>
                        <strong>Substitution:</strong> Usually best method
                    </li>
                    <li>
                        <strong>Elimination:</strong> When terms can be eliminated
                    </li>
                    <li>
                        <strong>Graphing:</strong> To visualize intersection points
                    </li>
                </ul>

                <h3>Systems of Inequalities</h3>
                <h4>Graphical Solution Method:</h4>
                <ol>
                    <li>Graph each inequality as a half-plane</li>
                    <li>Find intersection region (feasible region)</li>
                    <li>Solution set is the overlapping area</li>
                </ol>

                <h4>Key Points:</h4>
                <ul>
                    <li>
                        <strong>Solid lines:</strong> ≤ or ≥ (boundary included)
                    </li>
                    <li>
                        <strong>Dashed lines:</strong> &lt; or &gt; (boundary excluded)
                    </li>
                    <li>
                        <strong>Test points:</strong> Verify shading direction
                    </li>
                </ul>
            </div>
        </div>
    ),
}
