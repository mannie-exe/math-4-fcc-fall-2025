import React from 'react';

// Module 7: Polynomial & Rational Functions
export const polynomialRationalFunctions = {
  id: 'polynomial-rational-functions',
  title: 'Polynomial & Rational Functions',
  content: (
    <div>
        <div>
          <h3>Polynomial Functions</h3>
          <h4>General Form: f(x) = aₙxⁿ + aₙ₋₁xⁿ⁻¹ + ... + a₁x + a₀</h4>
          <ul>
            <li><strong>Degree:</strong> Highest power of x</li>
            <li><strong>Leading coefficient:</strong> Coefficient of highest power term</li>
            <li><strong>End behavior:</strong> Determined by degree and leading coefficient</li>
          </ul>

          <h4>End Behavior Rules</h4>
          <table className="full-width-table">
            <thead><tr><th>Degree</th><th>Leading Coef</th><th>Left End</th><th>Right End</th></tr></thead>
            <tbody>
              <tr><td>Even</td><td>Positive</td><td>+∞</td><td>+∞</td></tr>
              <tr><td>Even</td><td>Negative</td><td>-∞</td><td>-∞</td></tr>
              <tr><td>Odd</td><td>Positive</td><td>-∞</td><td>+∞</td></tr>
              <tr><td>Odd</td><td>Negative</td><td>+∞</td><td>-∞</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3>Rational Functions</h3>
          <h4>Form: f(x) = P(x)/Q(x) where P, Q are polynomials</h4>
          <ul>
            <li><strong>Vertical asymptotes:</strong> Where Q(x) = 0 but P(x) ≠ 0</li>
            <li><strong>Horizontal asymptotes:</strong> Based on degrees of P and Q</li>
            <li><strong>Holes:</strong> Where both P(x) = 0 and Q(x) = 0</li>
          </ul>

          <h4>Horizontal Asymptote Rules</h4>
          <ul>
            <li><strong>degree(P) &lt; degree(Q):</strong> y = 0</li>
            <li><strong>degree(P) = degree(Q):</strong> y = leading coef of P / leading coef of Q</li>
            <li><strong>degree(P) &gt; degree(Q):</strong> No horizontal asymptote (oblique asymptote)</li>
          </ul>
        </div>
    </div>
  )
};

// Module 8: Exponential & Logarithmic Functions
export const exponentialLogarithmicFunctions = {
  id: 'exponential-logarithmic-functions',
  title: 'Exponential & Logarithmic Functions',
  content: (
    <div>
        <div>
          <h3>Exponential Functions</h3>
          <h4>Form: f(x) = abˣ where b &gt; 0, b ≠ 1</h4>
          <ul>
            <li><strong>Domain:</strong> All real numbers</li>
            <li><strong>Range:</strong> (0, ∞) if a &gt; 0</li>
            <li><strong>Horizontal asymptote:</strong> y = 0</li>
          </ul>

          <h4>Properties of Exponential Functions</h4>
          <ul>
            <li>bˣ · bʸ = bˣ⁺ʸ</li>
            <li>bˣ / bʸ = bˣ⁻ʸ</li>
            <li>(bˣ)ʸ = bˣʸ</li>
            <li>b⁰ = 1</li>
            <li>b⁻ˣ = 1/bˣ</li>
          </ul>

          <div className="info-box info-box-blue">
            <h5>Systems Connection: Exponential Scaling</h5>
            <p>Exponential functions model system scaling:</p>
            <ul>
              <li><strong>User growth:</strong> Network effect scaling</li>
              <li><strong>Data growth:</strong> Storage requirements over time</li>
              <li><strong>Performance decay:</strong> Cache hit rates</li>
            </ul>
          </div>
        </div>
        <div>
          <h3>Logarithmic Functions</h3>
          <h4>Form: f(x) = logᵦ(x) where b &gt; 0, b ≠ 1</h4>
          <p><strong>Definition:</strong> y = logᵦ(x) if and only if bʸ = x</p>

          <h4>Properties of Logarithms</h4>
          <ul>
            <li>logᵦ(xy) = logᵦ(x) + logᵦ(y)</li>
            <li>logᵦ(x/y) = logᵦ(x) - logᵦ(y)</li>
            <li>logᵦ(xⁿ) = n·logᵦ(x)</li>
            <li>logᵦ(b) = 1</li>
            <li>logᵦ(1) = 0</li>
          </ul>

          <h4>Change of Base Formula</h4>
          <p>logᵦ(x) = ln(x)/ln(b) = log(x)/log(b)</p>

          <h4>Solving Exponential Equations</h4>
          <p><strong>Strategy:</strong> Take logarithm of both sides</p>
          <p><strong>Example:</strong> 3ˣ = 27 → x·ln(3) = ln(27) → x = ln(27)/ln(3) = 3</p>
        </div>
    </div>
  )
};

// Module 10: Trigonometric Foundations
export const trigonometricFoundations = {
  id: 'trigonometric-foundations',
  title: 'Trigonometric Foundations & Special Triangles',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>Objective 9:</strong> Identify special triangles and their related angle and side measures</li>
          <li><strong>Objective 10:</strong> Evaluate trigonometric functions at angles in degrees and radians</li>
          <li><strong>Objective 8:</strong> Foundation for proving trigonometric identities</li>
        </ul>
        <p><strong>Prerequisites:</strong> Right triangle geometry, basic angle concepts, square root operations</p>
        <p><strong>Success Criteria:</strong> Convert between degrees/radians, use special triangles, evaluate exact trig values</p>
      </div>

        <div>
          <h3>Unit Circle & Angle Measurement</h3>
          <h4>Radian vs. Degree Conversion</h4>
          <ul>
            <li><strong>π radians = 180°</strong></li>
            <li><strong>To convert:</strong> degrees × π/180 = radians</li>
            <li><strong>To convert:</strong> radians × 180/π = degrees</li>
          </ul>

          <h4>Special Angles (Degrees and Radians)</h4>
          <table className="full-width-table">
            <thead><tr><th>Degrees</th><th>Radians</th><th>sin</th><th>cos</th><th>tan</th></tr></thead>
            <tbody>
              <tr><td>0°</td><td>0</td><td>0</td><td>1</td><td>0</td></tr>
              <tr><td>30°</td><td>π/6</td><td>1/2</td><td>√3/2</td><td>√3/3</td></tr>
              <tr><td>45°</td><td>π/4</td><td>√2/2</td><td>√2/2</td><td>1</td></tr>
              <tr><td>60°</td><td>π/3</td><td>√3/2</td><td>1/2</td><td>√3</td></tr>
              <tr><td>90°</td><td>π/2</td><td>1</td><td>0</td><td>undefined</td></tr>
            </tbody>
          </table>
        </div>
        <div>
          <h3>Special Right Triangles</h3>
          <h4>45-45-90 Triangle</h4>
          <ul>
            <li><strong>Sides:</strong> 1 : 1 : √2</li>
            <li><strong>If legs = s:</strong> hypotenuse = s√2</li>
          </ul>

          <h4>30-60-90 Triangle</h4>
          <ul>
            <li><strong>Sides:</strong> 1 : √3 : 2</li>
            <li><strong>Opposite 30°:</strong> s</li>
            <li><strong>Opposite 60°:</strong> s√3</li>
            <li><strong>Hypotenuse:</strong> 2s</li>
          </ul>

          <div className="worked-example">
            <h5>Memory Device for Special Triangles</h5>
            <p><strong>Pattern:</strong> 0, 1, 2, 3, 4 under square roots, then divide by 2</p>
            <ul>
              <li>sin 0° = √0/2 = 0</li>
              <li>sin 30° = √1/2 = 1/2</li>
              <li>sin 45° = √2/2</li>
              <li>sin 60° = √3/2</li>
              <li>sin 90° = √4/2 = 1</li>
            </ul>
            <p>Cosine follows the same pattern in reverse!</p>
          </div>

          <div className="retrieval-practice">
            <h5>Retrieval Practice: Special Values</h5>
            <p><strong>Test yourself without looking at the table:</strong></p>
            <ol>
              <li>What is sin(45°) in exact form?</li>
              <li>Convert π/3 radians to degrees</li>
              <li>In a 30-60-90 triangle with hypotenuse 10, what is the length of the side opposite to 30°?</li>
              <li>What is cos(π/6)?</li>
            </ol>
            <p><em>Answers: 1) √2/2, 2) 60°, 3) 5, 4) √3/2</em></p>
          </div>
        </div>

        <div>
          <h3>Quick Reference Summary</h3>
          
          <div className="quick-reference">
            <h4>Essential Conversions</h4>
            <ul>
              <li><strong>Degrees to Radians:</strong> × π/180</li>
              <li><strong>Radians to Degrees:</strong> × 180/π</li>
              <li><strong>Key Fact:</strong> π radians = 180°</li>
            </ul>
          </div>

          <div className="quick-reference">
            <h4>Special Triangle Ratios</h4>
            <ul>
              <li><strong>45-45-90:</strong> 1 : 1 : √2</li>
              <li><strong>30-60-90:</strong> 1 : √3 : 2</li>
              <li><strong>Memory:</strong> sin values: √0/2, √1/2, √2/2, √3/2, √4/2</li>
            </ul>
          </div>

          <div className="quick-reference">
            <h4>Common Special Angles</h4>
            <ul>
              <li><strong>0°, 30°, 45°, 60°, 90°</strong> (degrees)</li>
              <li><strong>0, π/6, π/4, π/3, π/2</strong> (radians)</li>
            </ul>
          </div>
        </div>

        <div>
          <h3>Module Connections</h3>
          
          <h4>Prerequisites Review</h4>
          <ul>
            <li><strong>Right Triangle Geometry:</strong> Pythagorean theorem, similar triangles</li>
            <li><strong>Square Root Operations:</strong> Simplifying radical expressions</li>
            <li><strong>Fraction Operations:</strong> Working with exact fractional values</li>
          </ul>

          <h4>Prepares You For</h4>
          <ul>
            <li><strong>Trigonometric Functions & Graphing:</strong> Sin, cos, tan function behavior</li>
            <li><strong>Trigonometric Identities:</strong> Fundamental relationships and proofs</li>
            <li><strong>Trigonometric Equations:</strong> Solving using exact values</li>
          </ul>

          <h4>Real-World Applications</h4>
          <ul>
            <li><strong>Engineering:</strong> Force analysis, structural calculations</li>
            <li><strong>Navigation:</strong> GPS, surveying, astronomy</li>
            <li><strong>Physics:</strong> Wave analysis, oscillations, circular motion</li>
            <li><strong>Computer Graphics:</strong> Rotation, animation, 3D modeling</li>
          </ul>

          <div className="study-tips">
            <h5>Study Tips for This Module</h5>
            <ol>
              <li><strong>Memorize the special angle values:</strong> They appear constantly in trigonometry</li>
              <li><strong>Practice conversions both ways:</strong> degrees ↔ radians</li>
              <li><strong>Understand the triangle ratios:</strong> Don't just memorize, understand why</li>
              <li><strong>Use the memory device:</strong> √0/2, √1/2, √2/2, √3/2, √4/2 for sine</li>
            </ol>
          </div>
        </div>
    </div>
  )
};

// Module 14: Systems of Equations & Inequalities
export const systemsEquationsInequalities = {
  id: 'systems-equations-inequalities',
  title: 'Systems of Equations & Inequalities',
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

          <div className="info-box info-box-blue">
            <h5>Systems Architecture Parallel</h5>
            <p>Systems of equations model constraint satisfaction:</p>
            <ul>
              <li><strong>Resource allocation:</strong> Multiple constraints, single solution</li>
              <li><strong>Load balancing:</strong> Distribute traffic across servers</li>
              <li><strong>Optimization problems:</strong> Minimize cost, maximize performance</li>
            </ul>
          </div>
        </div>
        <div>
          <h3>System Classifications</h3>
          <ul>
            <li><strong>Consistent Independent:</strong> Exactly one solution (lines intersect)</li>
            <li><strong>Consistent Dependent:</strong> Infinite solutions (same line)</li>
            <li><strong>Inconsistent:</strong> No solution (parallel lines)</li>
          </ul>

          <h3>Nonlinear Systems</h3>
          <p>At least one equation is not linear (contains x², xy, etc.)</p>
          <h4>Solution Strategies:</h4>
          <ul>
            <li><strong>Substitution:</strong> Usually best method</li>
            <li><strong>Elimination:</strong> When terms can be eliminated</li>
            <li><strong>Graphing:</strong> To visualize intersection points</li>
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
            <li><strong>Solid lines:</strong> ≤ or ≥ (boundary included)</li>
            <li><strong>Dashed lines:</strong> &lt; or &gt; (boundary excluded)</li>
            <li><strong>Test points:</strong> Verify shading direction</li>
          </ul>
        </div>
    </div>
  )
};

// Module 15: Polar Coordinates & Conversions  
export const polarCoordinates = {
  id: 'polar-coordinates',
  title: 'Polar Coordinates & Conversions',
  content: (
    <div>
        <div>
          <h3>Polar Coordinate System</h3>
          <h4>Polar Form: (r, θ)</h4>
          <ul>
            <li><strong>r:</strong> Distance from origin (radius)</li>
            <li><strong>θ:</strong> Angle from positive x-axis</li>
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
            <li><strong>Circle:</strong> r = a</li>
            <li><strong>Line through origin:</strong> θ = α</li>
            <li><strong>Horizontal line:</strong> r sin θ = k</li>
            <li><strong>Vertical line:</strong> r cos θ = k</li>
          </ul>
        </div>
        <div>
          <h3>Graphing in Polar Coordinates</h3>
          <h4>Rose Curves: r = a sin(nθ) or r = a cos(nθ)</h4>
          <ul>
            <li><strong>n odd:</strong> n petals</li>
            <li><strong>n even:</strong> 2n petals</li>
          </ul>

          <h4>Limaçons: r = a ± b cos θ or r = a ± b sin θ</h4>
          <ul>
            <li><strong>|a/b| &lt; 1:</strong> Inner loop</li>
            <li><strong>|a/b| = 1:</strong> Cardioid</li>
            <li><strong>1 &lt; |a/b| &lt; 2:</strong> Dimpled</li>
            <li><strong>|a/b| ≥ 2:</strong> Convex</li>
          </ul>

          <div className="info-box info-box-blue">
            <h5>Systems Application: Coordinate Systems</h5>
            <p>Polar coordinates mirror system coordinate transformations:</p>
            <ul>
              <li><strong>GPS systems:</strong> Latitude/longitude to rectangular</li>
              <li><strong>Graphics programming:</strong> Screen coordinates to world coordinates</li>
              <li><strong>Robotics:</strong> Joint angles to end-effector position</li>
            </ul>
          </div>
        </div>
    </div>
  )
};

// Module 16: Vectors & Vector Operations
export const vectorsOperations = {
  id: 'vectors-operations',
  title: 'Vectors & Vector Operations',
  content: (
    <div>
        <div>
          <h3>Vector Representation</h3>
          <h4>Component Form: v = ⟨a, b⟩ = ai + bj</h4>
          <ul>
            <li><strong>a:</strong> x-component (horizontal)</li>
            <li><strong>b:</strong> y-component (vertical)</li>
            <li><strong>i, j:</strong> Unit vectors in x, y directions</li>
          </ul>

          <h4>Magnitude and Direction</h4>
          <ul>
            <li><strong>Magnitude:</strong> |v| = √(a² + b²)</li>
            <li><strong>Direction angle:</strong> θ = arctan(b/a)</li>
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
            <li><strong>|k| &gt; 1:</strong> Stretches vector</li>
            <li><strong>|k| &lt; 1:</strong> Compresses vector</li>
            <li><strong>k &lt; 0:</strong> Reverses direction</li>
          </ul>

          <h4>Dot Product</h4>
          <ul>
            <li>u · v = u₁v₁ + u₂v₂</li>
            <li>u · v = |u||v| cos θ</li>
            <li><strong>If u · v = 0:</strong> Vectors are perpendicular</li>
          </ul>

          <div className="info-box info-box-blue">
            <h5>Systems Engineering Connection</h5>
            <p>Vectors model directional quantities in systems:</p>
            <ul>
              <li><strong>Force analysis:</strong> Multiple forces on system components</li>
              <li><strong>Velocity vectors:</strong> Speed and direction of data flow</li>
              <li><strong>Electric fields:</strong> Direction and magnitude of influences</li>
              <li><strong>Gradient vectors:</strong> Direction of steepest increase</li>
            </ul>
          </div>
        </div>
    </div>
  )
};