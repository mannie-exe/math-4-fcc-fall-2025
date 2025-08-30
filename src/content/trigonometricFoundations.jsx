import React from 'react';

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