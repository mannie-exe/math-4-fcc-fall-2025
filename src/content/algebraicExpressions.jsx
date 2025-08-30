import React from 'react';

export const algebraicExpressions = {
  id: 'algebraic-expressions',
  title: 'Algebraic Expressions',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>Objective 3:</strong> Perform operations on algebraic expressions and polynomials</li>
        </ul>
        <p><strong>By completing this module, you will:</strong></p>
        <ul>
          <li>Identify and classify terms in algebraic expressions</li>
          <li>Combine like terms accurately</li>
          <li>Use proper algebraic terminology</li>
          <li>Recognize patterns in algebraic structure</li>
          <li>Build foundation for polynomial operations</li>
        </ul>
      </div>

      <h3>Terminology Breakdown</h3>
      <dl>
        <dt><strong>Variable:</strong></dt>
        <dd>A letter representing an unknown number (x, y, z)</dd>

        <dt><strong>Coefficient:</strong></dt>
        <dd>The number in front of a variable (in 3x, the coefficient is 3)</dd>

        <dt><strong>Constant:</strong></dt>
        <dd>A number without a variable (5, -2, π)</dd>

        <dt><strong>Term:</strong></dt>
        <dd>A single mathematical expression (3x², -5y, 7)</dd>

        <dt><strong>Like Terms:</strong></dt>
        <dd>Terms with identical variable parts (3x² and -7x² are like terms)</dd>
      </dl>

      <h3>Combining Like Terms</h3>
      <p><strong>Strategy:</strong> Add/subtract coefficients, keep variable part the same</p>
      <h4>Examples:</h4>
      <ul>
        <li><code>3x + 5x = 8x</code></li>
        <li><code>4x² - 7x² + 2x² = -x²</code></li>
        <li><code>2xy + 3x² - 5xy + x² = 4x² - 3xy</code></li>
      </ul>

      <h3>Identification Tricks</h3>
      <p><strong>Cover the coefficients method:</strong></p>
      <ul>
        <li>In <code>5x³y</code> and <code>-2x³y</code>, cover the 5 and -2</li>
        <li>Both have <code>x³y</code>, so they're like terms</li>
        <li>Result: <code>5x³y - 2x³y = 3x³y</code></li>
      </ul>

      <div className="worked-example">
        <h4>Worked Example: Simplifying Complex Algebraic Expressions</h4>
        <p><strong>Simplify: 3x² - 5x + 2x² + 7x - 4 + x² - 3</strong></p>
        <div className="solution-steps">
          <p><strong>Step 1:</strong> Identify like terms by grouping similar variable parts</p>
          <p><strong>Step 2:</strong> <code>x²</code> terms: <code>3x²</code>, <code>2x²</code>, <code>x²</code></p>
          <p><strong>Step 3:</strong> <code>x</code> terms: <code>-5x</code>, <code>7x</code></p>
          <p><strong>Step 4:</strong> Constant terms: <code>-4</code>, <code>-3</code></p>
          <p><strong>Step 5:</strong> Combine: <code>(3+2+1)x² + (-5+7)x + (-4-3)</code></p>
          <p><strong>Answer:</strong> <code>6x² + 2x - 7</code></p>
        </div>
      </div>

      <div className="retrieval-practice">
        <h4>Retrieval Practice</h4>
        <p>Test your understanding without looking back at the material:</p>
        <ol>
          <li>Identify the coefficient in: <code>-7x³y</code></li>
          <li>Which terms are like terms: <code>3x²</code>, <code>5xy</code>, <code>-2x²</code>, <code>4y</code>?</li>
          <li>Simplify: <code>4a - 3b + 2a + 5b - 7</code></li>
        </ol>
        
        <details className="answer-key">
          <summary>Click to reveal answers</summary>
          <ol>
            <li>The coefficient is <code>-7</code></li>
            <li><code>3x²</code> and <code>-2x²</code> are like terms (same variable part: x²)</li>
            <li><code>4a - 3b + 2a + 5b - 7 = 6a + 2b - 7</code></li>
          </ol>
        </details>
      </div>

      <div className="quick-reference">
        <h4>Quick Reference</h4>
        <ul>
          <li><strong>Variable:</strong> Letter representing unknown number</li>
          <li><strong>Coefficient:</strong> Number in front of variable</li>
          <li><strong>Like Terms:</strong> Same variable part (including exponents)</li>
          <li><strong>Combining Rule:</strong> Add/subtract coefficients, keep variable part same</li>
        </ul>
      </div>

      <div className="study-tips">
        <h4>Study Tips</h4>
        <ul>
          <li><strong>Color Coding:</strong> Use different colors to highlight like terms</li>
          <li><strong>Cover Method:</strong> Cover coefficients to check if variable parts match</li>
          <li><strong>Organization:</strong> Group like terms before combining for fewer errors</li>
          <li><strong>Check:</strong> Substitute a number for variables to verify your simplification</li>
        </ul>
      </div>
    </div>
  )
};