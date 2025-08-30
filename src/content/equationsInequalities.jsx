import React from 'react';

export const equationsInequalities = {
  id: 'equations-inequalities',
  title: 'Equations and Inequalities',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>Objective 5:</strong> Solve linear and quadratic equations and inequalities</li>
          <li><strong>Objective 6:</strong> Solve systems of linear equations and inequalities</li>
        </ul>
        <p><strong>By completing this module, you will:</strong></p>
        <ul>
          <li>Master systematic approaches to solving linear equations</li>
          <li>Apply all four methods for solving quadratic equations</li>
          <li>Handle inequalities with proper sign-flipping rules</li>
          <li>Solve absolute value equations and inequalities</li>
          <li>Choose the most efficient solution method for each problem type</li>
        </ul>
      </div>

      <div>
        <div>
          <h3>Solving Linear Equations</h3>
          <h4>General Strategy:</h4>
          <ol>
            <li>Clear fractions (multiply by LCD)</li>
            <li>Use distributive property</li>
            <li>Combine like terms on each side</li>
            <li>Get variables on one side, constants on other</li>
            <li>Divide by coefficient of variable</li>
          </ol>
          
          <h4>Worked Example:</h4>
          <p><code>3(x + 2) - 5 = 2x + 1</code></p>
          <ol>
            <li><code>3x + 6 - 5 = 2x + 1</code> (distribute)</li>
            <li><code>3x + 1 = 2x + 1</code> (combine like terms)</li>
            <li><code>3x - 2x = 1 - 1</code> (move terms)</li>
            <li><code>x = 0</code> (solution)</li>
          </ol>
        </div>
        
        <div>
          <h3>Inequalities</h3>
          <p><strong>Key Rule:</strong> When multiplying or dividing by a negative number, flip the inequality sign!</p>
          
          <h4>Example:</h4>
          <p><code>-2x + 3 &gt; 7</code></p>
          <ol>
            <li><code>-2x &gt; 4</code> (subtract 3)</li>
            <li><code>x &lt; -2</code> (divide by -2, flip sign)</li>
          </ol>
          
          <h4>Common Inequality Types:</h4>
          <ul>
            <li><code>&gt;</code> greater than</li>
            <li><code>&lt;</code> less than</li>
            <li><code>≥</code> greater than or equal</li>
            <li><code>≤</code> less than or equal</li>
          </ul>
        </div>
      </div>

      <div>
        <div>
          <h3>Quadratic Equations</h3>
          <p><strong>Standard Form:</strong> <code>ax² + bx + c = 0</code></p>
          
          <h4>Method 1: Square Root Method</h4>
          <p><strong>When:</strong> No middle term OR vertex form</p>
          
          <h5>Type A: <code>ax² = k</code></h5>
          <p><strong>Example:</strong> <code>4x² = 36</code></p>
          <ol>
            <li>Divide: <code>x² = 9</code></li>
            <li>Square root: <code>x = ±3</code></li>
          </ol>
          
          <h5>Type B: <code>a(x - h)² = k</code></h5>
          <p><strong>Example:</strong> <code>3(x - 2)² = 12</code></p>
          <ol>
            <li>Divide: <code>(x - 2)² = 4</code></li>
            <li>Square root: <code>x - 2 = ±2</code></li>
            <li>Solve: <code>x = 4</code> or <code>x = 0</code></li>
          </ol>
          
          <h5>Type C: Perfect Square Trinomial</h5>
          <p><strong>Example:</strong> <code>x² + 6x + 9 = 16</code></p>
          <ol>
            <li>Recognize: <code>(x + 3)² = 16</code></li>
            <li>Square root: <code>x + 3 = ±4</code></li>
            <li>Solve: <code>x = 1</code> or <code>x = -7</code></li>
          </ol>
        </div>
        
        <div>
          <h4>Method 2: Factoring</h4>
          <p><strong>When:</strong> Expression factors easily</p>
          <p><strong>Example:</strong> <code>x² - 5x + 6 = 0</code></p>
          <ol>
            <li>Factor: <code>(x - 2)(x - 3) = 0</code></li>
            <li>Set each factor = 0:</li>
            <li><code>x = 2</code> or <code>x = 3</code></li>
          </ol>
          
          <h4>Method 3: Quadratic Formula</h4>
          <p><strong>When:</strong> Factoring is difficult</p>
          <p><code>x = [-b ± √(b² - 4ac)] / (2a)</code></p>
          
          <h4>Method 4: Completing the Square</h4>
          <p><strong>When:</strong> Any quadratic, but especially useful for vertex form</p>
          <p><strong>Goal:</strong> Transform <code>ax² + bx + c = 0</code> into <code>(x + h)² = k</code></p>

          <h5>Step-by-Step Process:</h5>
          <p><strong>Example:</strong> <code>x² + 8x + 12 = 0</code></p>
          <ol>
            <li><strong>Move constant right:</strong> <code>x² + 8x = -12</code></li>
            <li><strong>Find (b/2)²:</strong> <code>(8/2)² = 16</code></li>
            <li><strong>Add to both sides:</strong> <code>x² + 8x + 16 = -12 + 16 = 4</code></li>
            <li><strong>Factor perfect square:</strong> <code>(x + 4)² = 4</code></li>
            <li><strong>Take square root:</strong> <code>x + 4 = ±2</code></li>
            <li><strong>Solve:</strong> <code>x = -4 ± 2 → x = -2</code> or <code>x = -6</code></li>
          </ol>

          <h5>Why Each Step Works:</h5>
          <ul>
            <li><strong>Step 2 explanation:</strong> We need <code>x² + bx + (b/2)²</code> to make a perfect square</li>
            <li><strong>Step 4 verification:</strong> <code>(x + 4)² = x² + 8x + 16</code> ✓</li>
            <li><strong>Step 5 reasoning:</strong> If <code>u² = 4</code>, then <code>u = ±2</code></li>
          </ul>

          <div className="info-box info-box-blue">
            <h5>Common Student Question: "Why do we add (b/2)² to both sides?"</h5>
            <p><strong>Answer:</strong> We're creating a perfect square trinomial on the left side. This is like completing a puzzle - we need exactly <code>(b/2)²</code> to make <code>x² + bx + (b/2)²</code> factor into <code>(x + b/2)²</code></p>
          </div>
          
          <h4>Quadratic Method Selection Guide:</h4>
          <ol>
            <li><strong>Square root:</strong> if no middle term or in vertex form</li>
            <li><strong>Factoring:</strong> if small integer coefficients</li>
            <li><strong>Completing square:</strong> when finding vertex or maximum/minimum</li>
            <li><strong>Formula:</strong> when others fail or for general solutions</li>
          </ol>

          <h5>Method Recognition Practice:</h5>
          <table className="full-width-table">
            <thead>
              <tr>
                <th>Equation</th>
                <th>Best Method</th>
                <th>Why</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><code>x² = 25</code></td>
                <td>Square Root</td>
                <td>No middle term</td>
              </tr>
              <tr>
                <td><code>x² + 5x + 6 = 0</code></td>
                <td>Factoring</td>
                <td>Small integers, factors easily</td>
              </tr>
              <tr>
                <td><code>2x² + 3x - 1 = 0</code></td>
                <td>Quadratic Formula</td>
                <td>Doesn't factor nicely</td>
              </tr>
              <tr>
                <td><code>x² + 6x + 5 = 0</code></td>
                <td>Completing Square OR Factoring</td>
                <td>Either works, depends on goal</td>
              </tr>
            </tbody>
          </table>
          
          <h4>The Discriminant: <code>b² - 4ac</code></h4>
          <ul>
            <li><strong>Positive:</strong> Two real solutions</li>
            <li><strong>Zero:</strong> One repeated solution</li>
            <li><strong>Negative:</strong> Two complex solutions</li>
          </ul>
        </div>
      </div>

      
      <h3>Absolute Value Equations and Inequalities</h3>
      <div>
        <div>
          <p><strong>Key insight:</strong> <code>|x| = a</code> means <code>x = a</code> or <code>x = -a</code></p>

          <h4>Absolute Value Equations</h4>
          <p><strong>Pattern:</strong> <code>|expression| = positive number</code></p>
          
          <h5>Example 1: <code>|x - 3| = 5</code></h5>
          <ol>
            <li>Set up two equations: <code>x - 3 = 5</code> or <code>x - 3 = -5</code></li>
            <li>Solve each: <code>x = 8</code> or <code>x = -2</code></li>
            <li>Check: <code>|8 - 3| = 5</code> ✓ and <code>|-2 - 3| = |-5| = 5</code> ✓</li>
          </ol>

          <h5>Example 2: <code>|2x + 1| = 7</code></h5>
          <ol>
            <li>Set up: <code>2x + 1 = 7</code> or <code>2x + 1 = -7</code></li>
            <li>Solve: <code>x = 3</code> or <code>x = -4</code></li>
          </ol>

          <div className="info-box info-box-blue">
            <h5>Why Two Solutions?</h5>
            <p>Absolute value measures distance from zero. If <code>|x - 3| = 5</code>, then x is 5 units away from 3. That happens at two points: 8 and -2.</p>
            <p><strong>Geometric thinking:</strong> Draw a number line and mark points 5 units from 3!</p>
          </div>
        </div>

        <div>
          <h4>Absolute Value Inequalities</h4>
          <p><strong>Two cases to consider based on inequality direction:</strong></p>

          <h5>Case 1: <code>|expression| &lt; number</code> (Distance less than)</h5>
          <p><strong>Becomes:</strong> <code>-number &lt; expression &lt; number</code></p>
          
          <p><strong>Example:</strong> <code>|2x + 1| &lt; 7</code></p>
          <ol>
            <li>Rewrite: <code>-7 &lt; 2x + 1 &lt; 7</code></li>
            <li>Subtract 1: <code>-8 &lt; 2x &lt; 6</code></li>
            <li>Divide by 2: <code>-4 &lt; x &lt; 3</code></li>
            <li>Solution: <code>(-4, 3)</code></li>
          </ol>

          <h5>Case 2: <code>|expression| &gt; number</code> (Distance greater than)</h5>
          <p><strong>Becomes:</strong> <code>expression &lt; -number</code> OR <code>expression &gt; number</code></p>
          
          <p><strong>Example:</strong> <code>|x - 2| &gt; 3</code></p>
          <ol>
            <li>Split: <code>x - 2 &lt; -3</code> OR <code>x - 2 &gt; 3</code></li>
            <li>Solve: <code>x &lt; -1</code> OR <code>x &gt; 5</code></li>
            <li>Solution: <code>(-∞, -1) ∪ (5, ∞)</code></li>
          </ol>

          <h5>Special Cases:</h5>
          <ul>
            <li><code>|x| = -2</code> has <strong>no solution</strong> (absolute value is never negative)</li>
            <li><code>|x| &gt; -1</code> is <strong>all real numbers</strong> (absolute value is always ≥ 0)</li>
            <li><code>|x| &lt; -3</code> has <strong>no solution</strong> (absolute value can't be less than negative)</li>
          </ul>

          <h5>Verification Strategy:</h5>
          <p>Pick test values from each region and substitute back into original inequality</p>
        </div>
      </div>

      <div className="worked-example">
        <h4>Worked Example: Quadratic Using Completing the Square</h4>
        <p><strong>Solve: x² - 6x + 3 = 0</strong></p>
        <div className="solution-steps">
          <p><strong>Step 1:</strong> Move constant right: <code>x² - 6x = -3</code></p>
          <p><strong>Step 2:</strong> Find (b/2)²: <code>(-6/2)² = 9</code></p>
          <p><strong>Step 3:</strong> Add to both sides: <code>x² - 6x + 9 = -3 + 9 = 6</code></p>
          <p><strong>Step 4:</strong> Factor perfect square: <code>(x - 3)² = 6</code></p>
          <p><strong>Step 5:</strong> Take square root: <code>x - 3 = ±√6</code></p>
          <p><strong>Answer:</strong> <code>x = 3 ± √6</code></p>
        </div>
      </div>

      <div className="retrieval-practice">
        <h4>Retrieval Practice</h4>
        <p>Test your understanding without looking back at the material:</p>
        <ol>
          <li>Solve: <code>3x - 7 = 2x + 5</code></li>
          <li>Solve: <code>-2x + 3 &gt; 11</code></li>
          <li>Solve: <code>x² = 16</code></li>
          <li>Solve: <code>|x - 4| = 6</code></li>
        </ol>
        
        <details className="answer-key">
          <summary>Click to reveal answers</summary>
          <ol>
            <li><code>x = 12</code> (linear equation)</li>
            <li><code>x &lt; -4</code> (inequality, flip sign when dividing by -2)</li>
            <li><code>x = ±4</code> (square root method)</li>
            <li><code>x = 10</code> or <code>x = -2</code> (absolute value equation)</li>
          </ol>
        </details>
      </div>

      <div className="quick-reference">
        <h4>Quick Reference</h4>
        <ul>
          <li><strong>Linear Equations:</strong> Isolate variable using inverse operations</li>
          <li><strong>Quadratic Methods:</strong> Square root → Factoring → Completing square → Formula</li>
          <li><strong>Inequality Rule:</strong> Flip sign when multiplying/dividing by negative</li>
          <li><strong>Absolute Value:</strong> |x| = a means x = a or x = -a</li>
          <li><strong>Discriminant:</strong> b² - 4ac tells you number and type of solutions</li>
        </ul>
      </div>

      <div className="study-tips">
        <h4>Study Tips</h4>
        <ul>
          <li><strong>Check Solutions:</strong> Always substitute back into original equation</li>
          <li><strong>Method Selection:</strong> Use the simplest method that applies to each problem</li>
          <li><strong>Show Work:</strong> Write each step clearly to avoid errors</li>
          <li><strong>Inequality Graphs:</strong> Draw number lines to visualize solutions</li>
        </ul>
      </div>
    </div>
  )
};