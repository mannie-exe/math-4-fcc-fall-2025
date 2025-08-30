import React from 'react';

export const polynomialsFactoring = {
  id: 'polynomials-factoring',
  title: 'Polynomials and Factoring',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>Objective 3:</strong> Perform operations on algebraic expressions and polynomials</li>
          <li><strong>Objective 4:</strong> Factor polynomials completely</li>
        </ul>
        <p><strong>By completing this module, you will:</strong></p>
        <ul>
          <li>Classify polynomials by degree and number of terms</li>
          <li>Master all major factoring techniques</li>
          <li>Apply FOIL and polynomial multiplication</li>
          <li>Simplify complex algebraic fractions</li>
          <li>Recognize special factoring patterns</li>
        </ul>
      </div>

      <div>
        <div>
          <h3>Polynomial Classification by Number of Terms</h3>
          <dl>
            <dt><strong>Monomial (1 term):</strong></dt>
            <dd><code>5x³</code>, <code>-7</code>, <code>2xy²</code></dd>

            <dt><strong>Binomial (2 terms):</strong></dt>
            <dd><code>x + 3</code>, <code>2x² - 5y</code>, <code>3a - 4b</code></dd>

            <dt><strong>Trinomial (3 terms):</strong></dt>
            <dd><code>x² + 5x + 6</code>, <code>a² - 2ab + b²</code></dd>

            <dt><strong>Polynomial (4+ terms):</strong></dt>
            <dd><code>x³ + 2x² - 5x + 1</code></dd>
          </dl>

          <h3>Degree of Polynomials</h3>
          <p><strong>Degree:</strong> Highest power of the variable</p>
          <ul>
            <li><code>3x⁴ + 2x² - 1</code> → Degree 4</li>
            <li><code>5x²y³ + 3xy</code> → Degree 5 (2+3 from first term)</li>
          </ul>
        </div>

        <div>
          <h3>Operations with Polynomials</h3>

          <h4>Addition:</h4>
          <p>Combine like terms</p>
          <code>(2x² + 3x - 1) + (x² - 5x + 4) = 3x² - 2x + 3</code>

          <h4>Subtraction:</h4>
          <p>Distribute the negative, then combine like terms</p>
          <code>(2x² + 3x - 1) - (x² - 5x + 4) = x² + 8x - 5</code>

          <h4>Multiplication:</h4>
          <h5>Monomial × Polynomial:</h5>
          <code>3x(2x² + 5x - 1) = 6x³ + 15x² - 3x</code>

          <h5>Binomial × Binomial (FOIL):</h5>
          <code>(x + 3)(x + 5) = x² + 8x + 15</code>
          <ul>
            <li><strong>F</strong>irst: x × x = x²</li>
            <li><strong>O</strong>uter: x × 5 = 5x</li>
            <li><strong>I</strong>nner: 3 × x = 3x</li>
            <li><strong>L</strong>ast: 3 × 5 = 15</li>
          </ul>
        </div>
      </div>

      <div>
        <div>
          <h3>Factoring Techniques</h3>
          
          <h4>Greatest Common Factor (GCF)</h4>
          <p><strong>Goal:</strong> Pull out the largest common factor</p>
          
          <h5>Step-by-Step Process:</h5>
          <p><strong>Example:</strong> <code>15x²y + 10xy²</code></p>
          <ol>
            <li>Break down coefficients: 15 = 3×5, 10 = 2×5</li>
            <li>Common coefficient: 5</li>
            <li>Common variables: x¹, y¹ (lowest powers)</li>
            <li>GCF = 5xy</li>
            <li>Factor: <code>5xy(3x + 2y)</code></li>
            <li>Check: Expand to verify ✓</li>
          </ol>
          
          <h5>More Examples:</h5>
          <ul>
            <li><code>12x³ = 4x² · 3x</code></li>
            <li><code>6x² + 9x = 3x(2x + 3)</code></li>
            <li><code>4a²b - 8ab² = 4ab(a - 2b)</code></li>
          </ul>

          <div className="info-box info-box-blue">
            <h5>Common Student Question: "How do I find the GCF quickly?"</h5>
            <p><strong>Answer:</strong> Look for the "biggest pieces" you can factor out:</p>
            <ul>
              <li><strong>Numbers:</strong> Find the largest number that divides all coefficients</li>
              <li><strong>Variables:</strong> Take the <em>lowest power</em> of each variable that appears in ALL terms</li>
              <li><strong>Check:</strong> Whatever you factor out should divide evenly into every term</li>
            </ul>
          </div>
        </div>
        
        <div>
          <h4>Special Factoring Patterns</h4>
          
          <h5>Difference of Squares</h5>
          <p><strong>Pattern:</strong> <code>a² - b² = (a + b)(a - b)</code></p>
          <p><strong>Clues:</strong> Two terms, both perfect squares, subtraction</p>
          
          <h6>Examples:</h6>
          <ul>
            <li><code>x² - 9 = (x + 3)(x - 3)</code></li>
            <li><code>25x² - 16 = (5x + 4)(5x - 4)</code></li>
            <li><code>4a² - 25b² = (2a + 5b)(2a - 5b)</code></li>
          </ul>
          
          <h5>Perfect Square Trinomial</h5>
          <p><strong>Pattern:</strong> <code>a² ± 2ab + b² = (a ± b)²</code></p>
          <p><strong>Test:</strong> Middle term = 2×√(first)×√(last)</p>
          
          <h6>Examples:</h6>
          <ul>
            <li><code>x² + 10x + 25 = (x + 5)²</code></li>
            <li><code>4x² - 12x + 9 = (2x - 3)²</code></li>
            <li><code>9y² + 30y + 25 = (3y + 5)²</code></li>
          </ul>
          
          <h5>Sum and Difference of Cubes</h5>
          <p><strong>Sum of Cubes Pattern:</strong> <code>a³ + b³ = (a + b)(a² - ab + b²)</code></p>
          <p><strong>Difference of Cubes Pattern:</strong> <code>a³ - b³ = (a - b)(a² + ab + b²)</code></p>
          
          <p><strong>Memory Device:</strong> "Same, Opposite, Always Positive"</p>
          <ul>
            <li><strong>First factor:</strong> Same sign as between the cubes</li>
            <li><strong>Second factor:</strong> First term same, middle opposite, last always positive</li>
          </ul>

          <h6>Examples:</h6>
          <ul>
            <li><code>x³ + 8 = x³ + 2³ = (x + 2)(x² - 2x + 4)</code></li>
            <li><code>27x³ - 1 = (3x)³ - 1³ = (3x - 1)(9x² + 3x + 1)</code></li>
            <li><code>8y³ + 125 = (2y)³ + 5³ = (2y + 5)(4y² - 10y + 25)</code></li>
          </ul>

          <div className="info-box info-box-blue">
            <h5>Why These Patterns Work</h5>
            <p><strong>Verification for Sum of Cubes:</strong></p>
            <p><code>(a + b)(a² - ab + b²) = a³ - a²b + ab² + a²b - ab² + b³ = a³ + b³</code></p>
            <p>Notice how the middle terms cancel out!</p>
          </div>

          <h6>Factoring by Grouping (4+ Terms)</h6>
          <p><strong>Strategy:</strong> Group terms in pairs, factor each group, then factor the common binomial</p>
          
          <p><strong>Example:</strong> <code>xy + 2y + 3x + 6</code></p>
          <ol>
            <li>Group: <code>(xy + 2y) + (3x + 6)</code></li>
            <li>Factor each group: <code>y(x + 2) + 3(x + 2)</code></li>
            <li>Factor out common binomial: <code>(x + 2)(y + 3)</code></li>
          </ol>

          <p><strong>Another Example:</strong> <code>2x³ - 6x² + x - 3</code></p>
          <ol>
            <li>Group: <code>(2x³ - 6x²) + (x - 3)</code></li>
            <li>Factor each group: <code>2x²(x - 3) + 1(x - 3)</code></li>
            <li>Factor out common binomial: <code>(x - 3)(2x² + 1)</code></li>
          </ol>

          <h5>General Trinomial Factoring</h5>
          <p><strong>For:</strong> <code>ax² + bx + c</code></p>
          <p><strong>When a = 1:</strong> Find two numbers that multiply to c and add to b</p>
          <p><strong>Example:</strong> <code>x² + 7x + 12 = (x + 3)(x + 4)</code></p>
        </div>
      </div>

      <div>
        <div>
          <h3>Algebraic Fractions</h3>
          <h4>Simplifying by Factoring and Canceling:</h4>
          <ul>
            <li><code>6x²/9x = 2x/3</code> (cancel common factors)</li>
            <li><code>(x² - 4)/(x + 2) = (x+2)(x-2)/(x+2) = x - 2</code></li>
            <li><code>(x² - 9)/(x² + 6x + 9) = (x-3)(x+3)/(x+3)² = (x-3)/(x+3)</code></li>
          </ul>

          <h4>Key Rule:</h4>
          <p>You can only cancel <strong>factors</strong> (things being multiplied), never <strong>terms</strong> (things being added/subtracted).</p>
          <p><strong>Wrong:</strong> <code>(x+3)/(x+5) ≠ 3/5</code></p>
        </div>
        
        <div>
          <h4>Adding Algebraic Fractions:</h4>
          <p><strong>Same denominator:</strong> <code>3/x + 5/x = 8/x</code></p>
          
          <p><strong>Different denominators:</strong></p>
          <p><code>2/x + 3/(x+1) = ?</code></p>
          
          <h5>Step-by-Step:</h5>
          <ol>
            <li>Find LCD: <code>x(x+1)</code></li>
            <li>Convert: <code>2/x = 2(x+1)/[x(x+1)]</code></li>
            <li>Convert: <code>3/(x+1) = 3x/[x(x+1)]</code></li>
            <li>Add: <code>[2(x+1) + 3x]/[x(x+1)] = (5x+2)/[x(x+1)]</code></li>
          </ol>
          
          <h4>Multiplying/Dividing Algebraic Fractions:</h4>
          <ul>
            <li><strong>Multiply:</strong> <code>(a/b) × (c/d) = ac/bd</code></li>
            <li><strong>Divide:</strong> <code>(a/b) ÷ (c/d) = (a/b) × (d/c)</code></li>
          </ul>
        </div>
      </div>

      <div className="worked-example">
        <h4>Worked Example: Complete Factoring Process</h4>
        <p><strong>Factor completely: 12x³ - 48x</strong></p>
        <div className="solution-steps">
          <p><strong>Step 1:</strong> Look for GCF first: <code>12x³ - 48x = 12x(x² - 4)</code></p>
          <p><strong>Step 2:</strong> Recognize difference of squares: <code>x² - 4 = x² - 2²</code></p>
          <p><strong>Step 3:</strong> Apply pattern: <code>x² - 4 = (x + 2)(x - 2)</code></p>
          <p><strong>Answer:</strong> <code>12x(x + 2)(x - 2)</code></p>
          <p><strong>Check:</strong> Expand to verify: <code>12x(x + 2)(x - 2) = 12x(x² - 4) = 12x³ - 48x</code> ✓</p>
        </div>
      </div>

      <div className="retrieval-practice">
        <h4>Retrieval Practice</h4>
        <p>Test your understanding without looking back at the material:</p>
        <ol>
          <li>Factor: <code>6x² + 9x</code></li>
          <li>Factor: <code>x² - 25</code></li>
          <li>Factor: <code>x² + 10x + 25</code></li>
          <li>Multiply: <code>(2x + 3)(x - 4)</code></li>
        </ol>
        
        <details className="answer-key">
          <summary>Click to reveal answers</summary>
          <ol>
            <li><code>6x² + 9x = 3x(2x + 3)</code></li>
            <li><code>x² - 25 = (x + 5)(x - 5)</code> (difference of squares)</li>
            <li><code>x² + 10x + 25 = (x + 5)²</code> (perfect square trinomial)</li>
            <li><code>(2x + 3)(x - 4) = 2x² - 8x + 3x - 12 = 2x² - 5x - 12</code></li>
          </ol>
        </details>
      </div>

      <div className="quick-reference">
        <h4>Quick Reference</h4>
        <ul>
          <li><strong>GCF First:</strong> Always look for greatest common factor before other methods</li>
          <li><strong>Difference of Squares:</strong> <code>a² - b² = (a + b)(a - b)</code></li>
          <li><strong>Perfect Square Trinomial:</strong> <code>a² ± 2ab + b² = (a ± b)²</code></li>
          <li><strong>Sum/Difference of Cubes:</strong> Use "Same, Opposite, Always Positive" memory device</li>
          <li><strong>FOIL:</strong> First, Outer, Inner, Last for binomial multiplication</li>
        </ul>
      </div>

      <div className="study-tips">
        <h4>Study Tips</h4>
        <ul>
          <li><strong>Factor Strategy:</strong> GCF → Special patterns → Trial and error</li>
          <li><strong>Check Your Work:</strong> Always expand your factored form to verify</li>
          <li><strong>Pattern Recognition:</strong> Memorize the key special factoring patterns</li>
          <li><strong>Grouping:</strong> For 4+ terms, try grouping in different ways if first attempt fails</li>
        </ul>
      </div>
    </div>
  )
};