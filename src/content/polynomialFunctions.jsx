import React from 'react';

export const polynomialRationalFunctions = {
  id: 'polynomial-rational-functions',
  title: 'Polynomial & Rational Functions',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>Objective 11:</strong> Analyze polynomial and rational functions</li>
          <li><strong>Objective 12:</strong> Find zeros and asymptotes of functions</li>
        </ul>
        <p><strong>By completing this module, you will:</strong></p>
        <ul>
          <li>Analyze end behavior of polynomial functions</li>
          <li>Find zeros and their multiplicities</li>
          <li>Identify vertical, horizontal, and oblique asymptotes</li>
          <li>Graph polynomial and rational functions completely</li>
          <li>Apply these functions to real-world modeling</li>
        </ul>
      </div>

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

          <div className="worked-example">
            <h4>Worked Example: Rational Function Analysis</h4>
            <p><strong>Analyze: f(x) = (2x² - 8)/(x² - x - 6)</strong></p>
            <div className="solution-steps">
              <p><strong>Step 1:</strong> Factor numerator and denominator</p>
              <p>f(x) = 2(x² - 4)/[(x - 3)(x + 2)] = 2(x + 2)(x - 2)/[(x - 3)(x + 2)]</p>
              
              <p><strong>Step 2:</strong> Simplify and identify holes</p>
              <p>f(x) = 2(x - 2)/(x - 3), hole at x = -2</p>
              
              <p><strong>Step 3:</strong> Find vertical asymptotes</p>
              <p>x - 3 = 0 → x = 3 (vertical asymptote)</p>
              
              <p><strong>Step 4:</strong> Find horizontal asymptote</p>
              <p>Degrees equal: y = 2/1 = 2</p>
              
              <p><strong>Result:</strong> Hole at (-2, -4), vertical asymptote x = 3, horizontal asymptote y = 2</p>
            </div>
          </div>

          <div className="retrieval-practice">
            <h4>Retrieval Practice</h4>
            <p>Test your understanding without looking back at the material:</p>
            <ol>
              <li>What is the end behavior of f(x) = -2x³ + 5x - 1?</li>
              <li>Find vertical asymptotes of g(x) = (x + 1)/(x² - 4)</li>
              <li>What is the horizontal asymptote of h(x) = (3x² + 1)/(x² - 5)?</li>
              <li>How many zeros can a degree 4 polynomial have at most?</li>
            </ol>
            
            <details className="answer-key">
              <summary>Click to reveal answers</summary>
              <ol>
                <li>Left: +∞, Right: -∞ (odd degree, negative leading coefficient)</li>
                <li>x = 2 and x = -2 (denominators that don't cancel)</li>
                <li>y = 3 (degrees equal, ratio of leading coefficients)</li>
                <li>4 zeros (degree determines maximum number)</li>
              </ol>
            </details>
          </div>

          <div className="quick-reference">
            <h4>Quick Reference</h4>
            <ul>
              <li><strong>End Behavior:</strong> Determined by degree (even/odd) and leading coefficient (±)</li>
              <li><strong>Vertical Asymptotes:</strong> Zeros of denominator (after factoring/canceling)</li>
              <li><strong>Horizontal Asymptotes:</strong> Compare degrees of numerator and denominator</li>
              <li><strong>Holes:</strong> Common factors in numerator and denominator</li>
            </ul>
          </div>

          <div className="study-tips">
            <h4>Study Tips</h4>
            <ul>
              <li><strong>Factor First:</strong> Always factor completely before analyzing rational functions</li>
              <li><strong>Check Behavior:</strong> Test values near asymptotes to determine sign</li>
              <li><strong>Systematic Approach:</strong> Domain → Asymptotes → Intercepts → Graph</li>
              <li><strong>Verify Graphically:</strong> Use technology to confirm your analysis</li>
            </ul>
          </div>
        </div>
    </div>
  )
};