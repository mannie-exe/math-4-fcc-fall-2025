import React from 'react';

export const exponentsRadicals = {
  id: 'exponents-radicals',
  title: 'Exponents and Radicals',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>Objective 2:</strong> Simplify radical expressions and expressions with rational exponents</li>
          <li><strong>Objective 1:</strong> Foundation for algebraic manipulation skills</li>
          <li><strong>Objective 3:</strong> Preparation for complex number operations</li>
        </ul>
        <p><strong>Prerequisites:</strong> Basic arithmetic operations, integer operations, fraction concepts</p>
        <p><strong>Success Criteria:</strong> Apply exponent rules correctly, simplify radical expressions, rationalize denominators</p>
      </div>

      <div>
        <div>
          <h3>Basic Exponent Rules</h3>
          <table className="full-width-table">
            <thead>
              <tr>
                <th>Rule Name</th>
                <th>Formula</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Product Rule</td>
                <td><code>x^a × x^b = x^(a+b)</code></td>
                <td><code>x³ × x² = x⁵</code></td>
              </tr>
              <tr>
                <td>Quotient Rule</td>
                <td><code>x^a ÷ x^b = x^(a-b)</code></td>
                <td><code>x⁵ ÷ x² = x³</code></td>
              </tr>
              <tr>
                <td>Power Rule</td>
                <td><code>(x^a)^b = x^(ab)</code></td>
                <td><code>(x³)² = x⁶</code></td>
              </tr>
              <tr>
                <td>Zero Power</td>
                <td><code>x^0 = 1</code></td>
                <td><code>5^0 = 1</code></td>
              </tr>
              <tr>
                <td>Negative Power</td>
                <td><code>x^(-a) = 1/x^a</code></td>
                <td><code>x^(-2) = 1/x²</code></td>
              </tr>
              <tr>
                <td>Fractional Power</td>
                <td><code>x^(1/n) = ⁿ√x</code></td>
                <td><code>x^(1/2) = √x</code></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div>
          <h3>Radical Rules</h3>
          <p><strong>Key insight:</strong> Radicals are fractional exponents!</p>
          <ul>
            <li><code>√x = x^(1/2)</code></li>
            <li><code>∛x = x^(1/3)</code></li>
            <li><code>√(xy) = √x × √y</code></li>
            <li><code>√(x/y) = √x / √y</code></li>
            <li><code>√(x²) = |x|</code> (absolute value because we need positive result)</li>
          </ul>

          <h4>Simplifying Strategy:</h4>
          <ol>
            <li>Find perfect square factors</li>
            <li>Pull them out: <code>√(4 × 3) = 2√3</code></li>
            <li>Example: <code>√50 = 5√2</code></li>
          </ol>

          <h4>Perfect Square Recognition:</h4>
          <p>Common perfect squares: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144...</p>

          <h4>Why √(x²) = |x|:</h4>
          <p>
            If x = -3, then x² = 9, and √9 = 3 (not -3). So we need |x| to ensure positive output.
          </p>
        </div>
      </div>

      <div>
        <div>
          <h3>Rationalizing the Denominator</h3>
          <p><strong>Goal:</strong> Eliminate radicals from denominators</p>
          <p><strong>Why:</strong> Standard mathematical form avoids radicals in denominators</p>

          <h4>Type 1: Single Radical in Denominator</h4>
          <p><strong>Strategy:</strong> Multiply by the radical over itself</p>
          
          <h5>Example: <code>1/√2</code></h5>
          <ol>
            <li>Multiply by <code>√2/√2</code>: <code>(1/√2) × (√2/√2)</code></li>
            <li>Numerator: <code>1 × √2 = √2</code></li>
            <li>Denominator: <code>√2 × √2 = 2</code></li>
            <li>Result: <code>√2/2</code></li>
          </ol>

          <h5>More Examples:</h5>
          <ul>
            <li><code>3/√5 = 3√5/5</code></li>
            <li><code>2/√3 = 2√3/3</code></li>
            <li><code>1/(2√7) = √7/(2×7) = √7/14</code></li>
          </ul>

          <div className="info-box info-box-blue">
            <h5>Why Rationalize Denominators?</h5>
            <p><strong>Historical reason:</strong> Makes calculations easier when working by hand</p>
            <p><strong>Mathematical reason:</strong> Standard form for comparing and combining expressions</p>
            <p><strong>Practical reason:</strong> Required for many advanced math applications</p>
          </div>
        </div>

        <div>
          <h4>Type 2: Conjugate Method (Binomial Denominators)</h4>
          <p><strong>For denominators like:</strong> <code>a + √b</code> or <code>a - √b</code></p>
          <p><strong>Strategy:</strong> Multiply by the conjugate</p>
          
          <h5>Example: <code>2/(3 - √5)</code></h5>
          <ol>
            <li>Conjugate of <code>3 - √5</code> is <code>3 + √5</code></li>
            <li>Multiply: <code>(2/(3 - √5)) × ((3 + √5)/(3 + √5))</code></li>
            <li>Numerator: <code>2(3 + √5) = 6 + 2√5</code></li>
            <li>Denominator: <code>(3 - √5)(3 + √5) = 9 - 5 = 4</code></li>
            <li>Result: <code>(6 + 2√5)/4 = (3 + √5)/2</code></li>
          </ol>

          <h5>Key Pattern: Difference of Squares</h5>
          <p><code>(a - b)(a + b) = a² - b²</code></p>
          <p>This eliminates the radical: <code>(3 - √5)(3 + √5) = 9 - (√5)² = 9 - 5 = 4</code></p>

          <h5>More Examples:</h5>
          <ul>
            <li><code>1/(1 + √2) = (1 - √2)/((1)² - (√2)²) = (1 - √2)/(1 - 2) = (1 - √2)/(-1) = √2 - 1</code></li>
            <li><code>3/(2 + √3) = 3(2 - √3)/(4 - 3) = 3(2 - √3)/1 = 6 - 3√3</code></li>
          </ul>
        </div>
      </div>

      <div className="worked-example">
        <h4>Worked Example: Simplifying Complex Radical Expression</h4>
        <p><strong>Simplify and rationalize: (√18 + √8)/(√2)</strong></p>
        
        <p><strong>Step 1: Simplify the radicals in the numerator</strong></p>
        <p>√18 = √(9 × 2) = 3√2</p>
        <p>√8 = √(4 × 2) = 2√2</p>
        
        <p><strong>Step 2: Combine like terms</strong></p>
        <p>√18 + √8 = 3√2 + 2√2 = 5√2</p>
        
        <p><strong>Step 3: Simplify the fraction</strong></p>
        <p>(5√2)/(√2) = 5</p>
        
        <p><strong>Answer: 5</strong></p>
      </div>

      <div className="retrieval-practice">
        <h4>Retrieval Practice: Test Your Understanding</h4>
        <p><strong>Without looking back, solve these:</strong></p>
        <ol>
          <li>Simplify: x⁴ · x³</li>
          <li>Rationalize: 1/√3</li>
          <li>Simplify: √75</li>
          <li>Rationalize: 2/(1 + √5)</li>
        </ol>
        <p><em>Answers: 1) x⁷  2) √3/3  3) 5√3  4) (2 - 2√5)/(-4) = (√5 - 1)/2</em></p>
      </div>

      <div className="quick-reference">
        <h4>Essential Rules Summary</h4>
        <ul>
          <li><strong>Product Rule:</strong> x^a × x^b = x^(a+b)</li>
          <li><strong>Quotient Rule:</strong> x^a ÷ x^b = x^(a-b)</li>
          <li><strong>Power Rule:</strong> (x^a)^b = x^(ab)</li>
          <li><strong>Radical to Exponent:</strong> ⁿ√x = x^(1/n)</li>
          <li><strong>Rationalization:</strong> Multiply by conjugate</li>
        </ul>
      </div>

      <div className="study-tips">
        <h4>Study Tips for Exponents & Radicals</h4>
        <ol>
          <li><strong>Master the exponent rules:</strong> They're used constantly in algebra</li>
          <li><strong>Practice factoring perfect squares:</strong> Key to radical simplification</li>
          <li><strong>Remember rationalization purpose:</strong> Standard mathematical form</li>
          <li><strong>Check your work:</strong> Square both sides to verify radical solutions</li>
        </ol>
      </div>

      <h4>Additional Simplification Examples:</h4>
      <ul>
        <li><code>√50 = √(25 × 2) = 5√2</code></li>
        <li><code>√72 = √(36 × 2) = 6√2</code></li>
        <li><code>√12 = √(4 × 3) = 2√3</code></li>
        <li><code>√32 = √(16 × 2) = 4√2</code></li>
      </ul>
    </div>
  )
};