import React from 'react';

export const propertiesOperations = {
  id: 'properties-operations',
  title: 'Properties of Operations',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>Objective 1:</strong> Apply order of operations and properties of real numbers</li>
        </ul>
        <p><strong>By completing this module, you will:</strong></p>
        <ul>
          <li>Understand and apply the commutative property</li>
          <li>Use the associative property for mental math</li>
          <li>Master the distributive property for expansion and factoring</li>
          <li>Apply properties strategically to simplify expressions</li>
          <li>Build foundations for algebraic manipulation</li>
        </ul>
      </div>

      <div>
        <div>
          <h3>Commutative Property</h3>
          <p><strong>Meaning:</strong> Order doesn't matter</p>
          <ul>
            <li><strong>Addition:</strong> <code>a + b = b + a</code></li>
            <li><strong>Multiplication:</strong> <code>a × b = b × a</code></li>
            <li><strong>Note:</strong> Division and subtraction are NOT commutative!</li>
          </ul>

          <h4>Why This Matters:</h4>
          <p>
            This property lets you rearrange addition and multiplication problems
            to make them easier to solve mentally.
          </p>

          <h3>Associative Property</h3>
          <p><strong>Meaning:</strong> Grouping doesn't matter</p>
          <ul>
            <li><strong>Addition:</strong> <code>(a + b) + c = a + (b + c)</code></li>
            <li><strong>Multiplication:</strong> <code>(a × b) × c = a × (b × c)</code></li>
          </ul>

          <h4>Mental Math Trick:</h4>
          <p>
            For <code>25 × 4 × 7</code>, group as <code>(25 × 4) × 7 = 100 × 7 = 700</code>
          </p>
        </div>

        <div>
          <h4>Real Examples:</h4>
          <ul>
            <li><code>3 + 5 = 5 + 3 = 8</code> ✓</li>
            <li><code>4 × 7 = 7 × 4 = 28</code> ✓</li>
            <li><code>8 - 3 ≠ 3 - 8</code> (5 ≠ -5) ✗</li>
            <li><code>12 ÷ 4 ≠ 4 ÷ 12</code> (3 ≠ 1/3) ✗</li>
          </ul>

          <h4>Practical Examples:</h4>
          <ul>
            <li><code>(2 + 8) + 7 = 10 + 7 = 17</code></li>
            <li><code>2 + (8 + 7) = 2 + 15 = 17</code> (same result!)</li>
            <li><code>(5 × 2) × 3 = 10 × 3 = 30</code></li>
            <li><code>5 × (2 × 3) = 5 × 6 = 30</code> (same result!)</li>
          </ul>
        </div>
      </div>

      <div>
        <div>
          <h3>Distributive Property</h3>
          <p><strong>Meaning:</strong> Multiplication distributes over addition/subtraction</p>
          <ul>
            <li><code>a(b + c) = ab + ac</code></li>
            <li><code>2(x + 3) = 2x + 6</code></li>
            <li><strong>Reverse:</strong> <code>ab + ac = a(b + c)</code> (factoring)</li>
          </ul>

          <h4>Visual Understanding:</h4>
          <p>
            Think of <code>3(4 + 2)</code> as "3 groups of (4 + 2)" = "3 groups of 4" + "3 groups of 2"
          </p>

          <h4>Extended Distributive Examples:</h4>
          <p><code>(x + 2)(y + 3) = xy + 3x + 2y + 6</code></p>
          <p><strong>FOIL Method:</strong> First, Outer, Inner, Last terms</p>
        </div>

        <div>
          <h4>Step-by-Step Examples:</h4>
          <ul>
            <li><code>3(5 + 2) = 3(5) + 3(2) = 15 + 6 = 21</code></li>
            <li><code>x(y + 4) = xy + 4x</code></li>
            <li><code>-2(3x - 1) = -6x + 2</code> (watch the signs!)</li>
          </ul>

          <h4>Common Factoring Examples:</h4>
          <ul>
            <li><code>6x + 9 = 3(2x + 3)</code></li>
            <li><code>10y - 15 = 5(2y - 3)</code></li>
          </ul>
        </div>
      </div>

      <div className="worked-example">
        <h4>Worked Example: Using All Three Properties</h4>
        <p><strong>Simplify: 5(2x + 8) + 3x</strong></p>
        <div className="solution-steps">
          <p><strong>Step 1:</strong> Apply distributive property: <code>5(2x + 8) = 10x + 40</code></p>
          <p><strong>Step 2:</strong> Substitute back: <code>10x + 40 + 3x</code></p>
          <p><strong>Step 3:</strong> Use commutative property to rearrange: <code>10x + 3x + 40</code></p>
          <p><strong>Step 4:</strong> Use associative property to group: <code>(10x + 3x) + 40</code></p>
          <p><strong>Answer:</strong> <code>13x + 40</code></p>
        </div>
      </div>

      <div className="retrieval-practice">
        <h4>Retrieval Practice</h4>
        <p>Test your understanding without looking back at the material:</p>
        <ol>
          <li>Rewrite using commutative property: <code>7 × 4</code></li>
          <li>Rewrite using associative property: <code>(3 + 9) + 5</code></li>
          <li>Expand using distributive property: <code>6(x + 4)</code></li>
          <li>Factor using distributive property: <code>15y + 10</code></li>
        </ol>
        
        <details className="answer-key">
          <summary>Click to reveal answers</summary>
          <ol>
            <li><code>4 × 7</code> (order switched)</li>
            <li><code>3 + (9 + 5)</code> (grouping changed)</li>
            <li><code>6x + 24</code> (distributed multiplication)</li>
            <li><code>5(3y + 2)</code> (factored out GCF of 5)</li>
          </ol>
        </details>
      </div>

      <div className="quick-reference">
        <h4>Quick Reference</h4>
        <ul>
          <li><strong>Commutative:</strong> Order doesn't matter (addition, multiplication only)</li>
          <li><strong>Associative:</strong> Grouping doesn't matter (addition, multiplication only)</li>
          <li><strong>Distributive:</strong> a(b + c) = ab + ac (works in both directions)</li>
          <li><strong>Identity:</strong> a + 0 = a, a × 1 = a</li>
        </ul>
      </div>

      <div className="study-tips">
        <h4>Study Tips</h4>
        <ul>
          <li><strong>Remember Exceptions:</strong> Subtraction and division are NOT commutative or associative</li>
          <li><strong>FOIL Connection:</strong> (a+b)(c+d) uses distributive property twice</li>
          <li><strong>Mental Math:</strong> Use properties to make calculations easier (like 25×4×7)</li>
          <li><strong>Factoring Foundation:</strong> Distributive property in reverse is factoring</li>
        </ul>
      </div>
    </div>
  )
};