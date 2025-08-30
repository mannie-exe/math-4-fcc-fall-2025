import React from 'react'

export const functionGraphing = {
  id: 'function-graphing',
  title: 'Function Graphing & Analysis',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>Objective 7:</strong> Graph functions and relations in rectangular coordinates</li>
          <li><strong>Objective 8:</strong> Synthesize results from graphs and equations of functions</li>
        </ul>
        <p><strong>By completing this module, you will:</strong></p>
        <ul>
          <li>Apply systematic graphing approaches for any function</li>
          <li>Find and interpret key points (intercepts, vertices)</li>
          <li>Analyze function behavior and characteristics</li>
          <li>Recognize function family patterns</li>
          <li>Connect algebraic and graphical representations</li>
        </ul>
      </div>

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

      <div className="info-box info-box-yellow">
        <h5>Pattern Recognition: Function Families</h5>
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
      </div>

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
          <strong>Vertex:</strong> x = -(-4)/(2·1) = 2, f(2) = -1, so point (2,
          -1)
        </li>
        <li>
          <strong>Y-intercept:</strong> f(0) = 3, so point (0, 3)
        </li>
        <li>
          <strong>X-intercepts:</strong> x² - 4x + 3 = 0 → (x-1)(x-3) = 0 → x =
          1, 3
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
          <strong>Vertex:</strong> (2, 1) (where inside expression equals zero)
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

      <div className="worked-example">
        <h4>Worked Example: Complete Graphing Process</h4>
        <p><strong>Graph: f(x) = -x² + 4x - 3</strong></p>
        <div className="solution-steps">
          <p><strong>Step 1:</strong> Identify type: Quadratic (opens down since a = -1 &lt; 0)</p>
          <p><strong>Step 2:</strong> Find vertex: x = -b/(2a) = -4/(2(-1)) = 2</p>
          <p><strong>Step 3:</strong> Calculate vertex y-coordinate: f(2) = -4 + 8 - 3 = 1</p>
          <p><strong>Step 4:</strong> Vertex is (2, 1)</p>
          <p><strong>Step 5:</strong> Find y-intercept: f(0) = -3, so (0, -3)</p>
          <p><strong>Step 6:</strong> Find x-intercepts: -x² + 4x - 3 = 0 → x = 1, 3</p>
          <p><strong>Result:</strong> Parabola opening down, vertex (2,1), x-intercepts (1,0) and (3,0)</p>
        </div>
      </div>

      <div className="retrieval-practice">
        <h4>Retrieval Practice</h4>
        <p>Test your understanding without looking back at the material:</p>
        <ol>
          <li>Find the vertex of f(x) = x² - 6x + 8</li>
          <li>Find the y-intercept of f(x) = 2x - 7</li>
          <li>What is the domain of f(x) = √(x + 3)?</li>
          <li>Does f(x) = x³ increase or decrease as x increases?</li>
        </ol>
        
        <details className="answer-key">
          <summary>Click to reveal answers</summary>
          <ol>
            <li>Vertex: x = 6/2 = 3, f(3) = 9 - 18 + 8 = -1, so (3, -1)</li>
            <li>Y-intercept: f(0) = -7, so (0, -7)</li>
            <li>Domain: x + 3 ≥ 0, so x ≥ -3</li>
            <li>Increases (cubic with positive leading coefficient)</li>
          </ol>
        </details>
      </div>

      <div className="quick-reference">
        <h4>Quick Reference</h4>
        <ul>
          <li><strong>Graphing Order:</strong> Type → Domain → Key points → Behavior → Plot</li>
          <li><strong>Quadratic Vertex:</strong> x = -b/(2a), then find y-coordinate</li>
          <li><strong>Intercepts:</strong> y-intercept: f(0); x-intercept: solve f(x) = 0</li>
          <li><strong>Function Families:</strong> Linear (line), Quadratic (parabola), Absolute (V), Root (curve)</li>
        </ul>
      </div>

      <div className="study-tips">
        <h4>Study Tips</h4>
        <ul>
          <li><strong>Start Simple:</strong> Plot key points first, then connect with appropriate curve</li>
          <li><strong>Check Your Work:</strong> Verify that key points satisfy the equation</li>
          <li><strong>Pattern Recognition:</strong> Learn to identify function families quickly</li>
          <li><strong>Graphing Technology:</strong> Use calculators to verify your hand-drawn graphs</li>
        </ul>
      </div>
    </div>
  ),
}