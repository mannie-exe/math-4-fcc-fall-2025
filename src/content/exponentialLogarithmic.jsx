import React from 'react';

export const exponentialLogarithmicFunctions = {
  id: 'exponential-logarithmic-functions',
  title: 'Exponential & Logarithmic Functions',
  content: (
    <div>
      <div className='learning-objectives'>
        <h3>Learning Objectives</h3>
        <p>By the end of this module, you will be able to:</p>
        <ul>
          <li>Graph exponential and logarithmic functions and their transformations</li>
          <li>Solve exponential and logarithmic equations</li>
          <li>Apply properties of exponents and logarithms to simplify expressions</li>
          <li>Model real-world phenomena using exponential and logarithmic functions</li>
        </ul>
      </div>

      <h3>Exponential Functions</h3>
      
      <h4>Definition and Basic Form</h4>
      <p><strong>f(x) = abˣ where a ≠ 0, b &gt; 0, b ≠ 1</strong></p>
      <ul>
        <li><strong>Domain:</strong> All real numbers</li>
        <li><strong>Range:</strong> (0, ∞) if a &gt; 0; (-∞, 0) if a &lt; 0</li>
        <li><strong>Horizontal asymptote:</strong> y = 0</li>
        <li><strong>y-intercept:</strong> (0, a)</li>
        <li><strong>Passes through:</strong> (1, ab)</li>
      </ul>

      <h4>Properties of Exponential Functions</h4>
      <ul>
        <li><strong>Product rule:</strong> bˣ · bʸ = bˣ⁺ʸ</li>
        <li><strong>Quotient rule:</strong> bˣ / bʸ = bˣ⁻ʸ</li>
        <li><strong>Power rule:</strong> (bˣ)ʸ = bˣʸ</li>
        <li><strong>Zero exponent:</strong> b⁰ = 1</li>
        <li><strong>Negative exponent:</strong> b⁻ˣ = 1/bˣ</li>
      </ul>

      <div className='worked-example'>
        <h4>Worked Example: Exponential Growth</h4>
        <p><strong>A bacteria culture starts with 500 bacteria and doubles every 3 hours. Write an exponential function and find the population after 12 hours.</strong></p>
        
        <p><strong>Step 1: Identify the exponential model</strong></p>
        <p>General form: P(t) = P₀ · bᵗ/ᵈ</p>
        <p>Where P₀ = initial amount, b = growth factor, d = doubling time</p>

        <p><strong>Step 2: Write the function</strong></p>
        <p>P(t) = 500 · 2ᵗ/³ (doubles every 3 hours)</p>

        <p><strong>Step 3: Calculate population after 12 hours</strong></p>
        <p>P(12) = 500 · 2¹²/³ = 500 · 2⁴ = 500 · 16 = 8,000 bacteria</p>
        
        <p><strong>Answer: P(t) = 500 · 2ᵗ/³; Population = 8,000 bacteria</strong></p>
      </div>

      <h3>Natural Exponential Function</h3>
      
      <h4>The Number e ≈ 2.71828...</h4>
      <p><strong>f(x) = eˣ</strong> is the natural exponential function</p>
      <ul>
        <li>Most important exponential function in calculus</li>
        <li>Appears in continuous growth/decay models</li>
        <li>Has the special property that its rate of change equals itself</li>
      </ul>

      <h4>Continuous Compound Interest</h4>
      <p><strong>A = Peʳᵗ</strong></p>
      <ul>
        <li>A = final amount</li>
        <li>P = principal</li>
        <li>r = interest rate (as decimal)</li>
        <li>t = time</li>
      </ul>

      <h3>Logarithmic Functions</h3>
      
      <h4>Definition</h4>
      <p><strong>y = logᵦ(x)</strong> means <strong>bʸ = x</strong></p>
      <p>The logarithm is the inverse of the exponential function</p>

      <h4>Properties of Logarithms</h4>
      <ul>
        <li><strong>Domain:</strong> (0, ∞)</li>
        <li><strong>Range:</strong> All real numbers</li>
        <li><strong>Vertical asymptote:</strong> x = 0</li>
        <li><strong>x-intercept:</strong> (1, 0)</li>
        <li><strong>Passes through:</strong> (b, 1)</li>
      </ul>

      <h4>Logarithmic Properties</h4>
      <ul>
        <li><strong>Product rule:</strong> logᵦ(xy) = logᵦ(x) + logᵦ(y)</li>
        <li><strong>Quotient rule:</strong> logᵦ(x/y) = logᵦ(x) - logᵦ(y)</li>
        <li><strong>Power rule:</strong> logᵦ(xᵖ) = p · logᵦ(x)</li>
        <li><strong>Change of base:</strong> logᵦ(x) = log(x)/log(b) = ln(x)/ln(b)</li>
      </ul>

      <div className='worked-example'>
        <h4>Worked Example: Logarithmic Properties</h4>
        <p><strong>Use logarithmic properties to expand: log₃(√(x²y)/z³)</strong></p>
        
        <p><strong>Step 1: Rewrite using exponent notation</strong></p>
        <p>log₃(√(x²y)/z³) = log₃((x²y)^(1/2)/z³)</p>

        <p><strong>Step 2: Apply quotient rule</strong></p>
        <p>= log₃((x²y)^(1/2)) - log₃(z³)</p>

        <p><strong>Step 3: Apply power rule</strong></p>
        <p>= (1/2)log₃(x²y) - 3log₃(z)</p>

        <p><strong>Step 4: Apply product rule to first term</strong></p>
        <p>= (1/2)[log₃(x²) + log₃(y)] - 3log₃(z)</p>

        <p><strong>Step 5: Apply power rule again</strong></p>
        <p>= (1/2)[2log₃(x) + log₃(y)] - 3log₃(z)</p>
        <p>= log₃(x) + (1/2)log₃(y) - 3log₃(z)</p>
        
        <p><strong>Answer: log₃(x) + (1/2)log₃(y) - 3log₃(z)</strong></p>
      </div>

      <h3>Solving Exponential Equations</h3>
      
      <h4>Method 1: Same Base</h4>
      <p>If bˣ = bʸ, then x = y</p>

      <h4>Method 2: Taking Logarithms</h4>
      <p>If bˣ = c, then x = logᵦ(c)</p>

      <div className='worked-example'>
        <h4>Worked Example: Exponential Equation</h4>
        <p><strong>Solve: 3^(2x+1) = 27^(x-2)</strong></p>
        
        <p><strong>Step 1: Express both sides with same base</strong></p>
        <p>3^(2x+1) = (3³)^(x-2)</p>
        <p>3^(2x+1) = 3^(3(x-2))</p>
        <p>3^(2x+1) = 3^(3x-6)</p>

        <p><strong>Step 2: Set exponents equal</strong></p>
        <p>2x + 1 = 3x - 6</p>

        <p><strong>Step 3: Solve for x</strong></p>
        <p>1 + 6 = 3x - 2x</p>
        <p>7 = x</p>

        <p><strong>Step 4: Verify</strong></p>
        <p>3^(2(7)+1) = 3^15 and 27^(7-2) = (3³)^5 = 3^15 ✓</p>
        
        <p><strong>Answer: x = 7</strong></p>
      </div>

      <h3>Solving Logarithmic Equations</h3>
      
      <h4>Method: Convert to Exponential Form</h4>
      <p>If logᵦ(x) = y, then bʸ = x</p>

      <div className='worked-example'>
        <h4>Worked Example: Logarithmic Equation</h4>
        <p><strong>Solve: log₂(x + 3) + log₂(x - 1) = 3</strong></p>
        
        <p><strong>Step 1: Use product rule to combine logs</strong></p>
        <p>log₂[(x + 3)(x - 1)] = 3</p>

        <p><strong>Step 2: Convert to exponential form</strong></p>
        <p>(x + 3)(x - 1) = 2³ = 8</p>

        <p><strong>Step 3: Expand and solve</strong></p>
        <p>x² + 2x - 3 = 8</p>
        <p>x² + 2x - 11 = 0</p>

        <p><strong>Step 4: Use quadratic formula</strong></p>
        <p>x = (-2 ± √(4 + 44))/2 = (-2 ± √48)/2 = (-2 ± 4√3)/2 = -1 ± 2√3</p>

        <p><strong>Step 5: Check domain restrictions</strong></p>
        <p>Need x + 3 &gt; 0 and x - 1 &gt; 0, so x &gt; 1</p>
        <p>x = -1 + 2√3 ≈ 2.46 ✓ (valid)</p>
        <p>x = -1 - 2√3 ≈ -4.46 ✗ (invalid - outside domain)</p>
        
        <p><strong>Answer: x = -1 + 2√3</strong></p>
      </div>

      <div className='retrieval-practice'>
        <h4>Retrieval Practice</h4>
        <p><strong>Without looking back, solve:</strong></p>
        <ol>
          <li>Simplify: 2³ · 2⁵</li>
          <li>Expand: log(x²y³)</li>
          <li>Solve: 5ˣ = 125</li>
          <li>Solve: log₃(x) = 4</li>
        </ol>
        <p><em>Answers: 1) 2⁸ = 256  2) 2log(x) + 3log(y)  3) x = 3  4) x = 81</em></p>
      </div>

      <div className='quick-reference'>
        <h4>Key Formulas Summary</h4>
        <table className="full-width-table">
          <tr>
            <th>Function Type</th>
            <th>General Form</th>
            <th>Key Properties</th>
          </tr>
          <tr>
            <td>Exponential</td>
            <td>f(x) = abˣ</td>
            <td>Domain: ℝ, Range: (0,∞), Asymptote: y = 0</td>
          </tr>
          <tr>
            <td>Natural Exponential</td>
            <td>f(x) = aeˣ</td>
            <td>Base e ≈ 2.718, Continuous growth model</td>
          </tr>
          <tr>
            <td>Logarithmic</td>
            <td>f(x) = logᵦ(x)</td>
            <td>Domain: (0,∞), Range: ℝ, Asymptote: x = 0</td>
          </tr>
          <tr>
            <td>Natural Logarithm</td>
            <td>f(x) = ln(x)</td>
            <td>Base e, Inverse of eˣ</td>
          </tr>
        </table>
      </div>

      <div className='study-tips'>
        <h4>Study Tips for Exponential & Logarithmic Functions</h4>
        <ul>
          <li><strong>Master the inverse relationship:</strong> If y = bˣ, then x = logᵦ(y)</li>
          <li><strong>Memorize properties:</strong> Logarithm properties are key to solving equations</li>
          <li><strong>Check domains:</strong> Logarithms are only defined for positive arguments</li>
          <li><strong>Use change of base:</strong> Convert to common or natural logs for calculation</li>
          <li><strong>Practice both directions:</strong> Converting between exponential and logarithmic form</li>
        </ul>
      </div>

      <div className="info-box info-box-blue">
        <h4>Real-World Applications</h4>
        <ul>
          <li><strong>Population growth:</strong> P(t) = P₀eʳᵗ (exponential growth)</li>
          <li><strong>Radioactive decay:</strong> N(t) = N₀e^(-λt) (exponential decay)</li>
          <li><strong>Compound interest:</strong> A = Pe^(rt) (continuous compounding)</li>
          <li><strong>Sound intensity:</strong> L = 10log(I/I₀) (decibel scale)</li>
          <li><strong>pH scale:</strong> pH = -log[H⁺] (acid/base concentration)</li>
        </ul>
      </div>
    </div>
  )
};