import React from 'react'

export const functionMistakes = {
  id: 'function-mistakes',
  title: 'Common Function Mistakes & Mastery',
  content: (
    <div>
      <h3>Common Function Mistakes</h3>

      <h4>Function Evaluation Errors</h4>
      <table className="full-width-table">
        <thead>
          <tr>
            <th>Wrong</th>
            <th>Correct</th>
            <th>Why Wrong?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>f(x+2) = f(x) + f(2)</code>
            </td>
            <td>
              <code>f(x+2) = substitute (x+2) for every x</code>
            </td>
            <td>Functions aren't distributive</td>
          </tr>
          <tr>
            <td>
              <code>f(2x) = 2f(x)</code>
            </td>
            <td>
              <code>f(2x) = substitute 2x for every x</code>
            </td>
            <td>Must substitute the entire expression</td>
          </tr>
        </tbody>
      </table>

      <h4>Domain Mistakes</h4>
      <ul>
        <li>
          <strong>Wrong:</strong> "Domain of f(x) = √x is all real numbers"
        </li>
        <li>
          <strong>Correct:</strong> "Domain is x ≥ 0 (can't square root
          negative numbers)"
        </li>
      </ul>

      <h4>Graphing Mistakes</h4>
      <ul>
        <li>
          <strong>Wrong:</strong> Connecting points with straight lines for
          curves
        </li>
        <li>
          <strong>Correct:</strong> Use smooth curves for continuous functions
        </li>
        <li>
          <strong>Wrong:</strong> Not checking if graph passes vertical line
          test
        </li>
        <li>
          <strong>Correct:</strong> Verify each x has only one y-value
        </li>
      </ul>

      <div className='retrieval-practice'>
        <h5>Retrieval Practice: Function Mistakes</h5>
        <p>
          <strong>
            Before reading the solutions, try to identify what's wrong:
          </strong>
        </p>
        <ol>
          <li>If f(x) = x², is f(2+3) = f(2) + f(3)? Why or why not?</li>
          <li>Can a function have the same output for different inputs?</li>
          <li>
            What's wrong with saying "the domain of √x is all real numbers"?
          </li>
        </ol>
        <p>
          <em>
            Answers: 1) No, f(5)=25 but f(2)+f(3)=4+9=13. Functions aren't
            distributive. 2) Yes, that's fine (many-to-one). 3) Can't square
            root negative numbers in real domain.
          </em>
        </p>
      </div>

      <h3>Building Function Intuition</h3>
      <p>
        <strong>Practice Pattern Recognition:</strong>
      </p>
      <ul>
        <li>Look at equation form before graphing</li>
        <li>Predict behavior based on function type</li>
        <li>Check predictions against actual calculations</li>
        <li>Build mental library of function "shapes"</li>
      </ul>

      <p>
        <strong>Connect to Real Applications:</strong>
      </p>
      <ul>
        <li>
          <strong>Linear:</strong> Constant rate processes (distance = speed ×
          time)
        </li>
        <li>
          <strong>Quadratic:</strong> Optimization problems (profit,
          projectile motion)
        </li>
        <li>
          <strong>Absolute value:</strong> Distance, error measurements
        </li>
        <li>
          <strong>Square root:</strong> Scaling relationships, signal
          processing
        </li>
      </ul>

      <h3>Quick Reference Summary</h3>

      <div className='quick-reference'>
        <h4>Essential Facts</h4>
        <ul>
          <li>
            <strong>Function Definition:</strong> One output for each input
          </li>
          <li>
            <strong>Notation:</strong> f(x) means "f of x" or "apply f to x"
          </li>
          <li>
            <strong>Vertical Line Test:</strong> If any vertical line hits graph
            twice, not a function
          </li>
          <li>
            <strong>Domain:</strong> All valid inputs (x-values)
          </li>
          <li>
            <strong>Range:</strong> All possible outputs (y-values)
          </li>
        </ul>
      </div>

      <div className='quick-reference'>
        <h4>Common Domain Restrictions</h4>
        <ul>
          <li>
            <strong>Division by zero:</strong> Denominator ≠ 0
          </li>
          <li>
            <strong>Square roots:</strong> Expression under √ ≥ 0
          </li>
          <li>
            <strong>Logarithms:</strong> Argument &gt; 0
          </li>
        </ul>
      </div>

      <div className='quick-reference'>
        <h4>Function Types & Signatures</h4>
        <ul>
          <li>
            <strong>Linear:</strong> f(x) = mx + b → Straight line
          </li>
          <li>
            <strong>Quadratic:</strong> f(x) = ax² + bx + c → Parabola (U-shape)
          </li>
          <li>
            <strong>Absolute Value:</strong> f(x) = |x| → V-shape
          </li>
          <li>
            <strong>Square Root:</strong> f(x) = √x → Curved, starts at origin
          </li>
        </ul>
      </div>

      <div>
        <h3>Module Connections</h3>

        <h4>Prerequisites Review</h4>
        <ul>
          <li>
            <strong>Algebraic Expressions:</strong> Need substitution skills
          </li>
          <li>
            <strong>Coordinate Plane:</strong> For graphing functions
          </li>
          <li>
            <strong>Order of Operations:</strong> For function evaluation
          </li>
        </ul>

        <h4>Prepares You For</h4>
        <ul>
          <li>
            <strong>Function Transformations:</strong> How functions change
            shape
          </li>
          <li>
            <strong>Polynomial Functions:</strong> More complex function
            behaviors
          </li>
          <li>
            <strong>Trigonometric Functions:</strong> Periodic function patterns
          </li>
        </ul>

        <h4>Real-World Applications</h4>
        <ul>
          <li>
            <strong>Linear Functions:</strong> Cost calculations, distance-time
            relationships
          </li>
          <li>
            <strong>Quadratic Functions:</strong> Projectile motion, profit
            optimization
          </li>
          <li>
            <strong>Function Modeling:</strong> Any input-output relationship in
            science, business, engineering
          </li>
        </ul>

        <div className='study-tips'>
          <h5>Study Tips for This Module</h5>
          <ol>
            <li>
              <strong>Master function evaluation first:</strong> It's used
              everywhere later
            </li>
            <li>
              <strong>Practice domain restrictions:</strong> They appear in
              every function type
            </li>
            <li>
              <strong>Memorize basic function shapes:</strong> Pattern
              recognition saves time
            </li>
            <li>
              <strong>Connect to previous algebra:</strong> Functions are just
              organized equations
            </li>
          </ol>
        </div>

        <div className='retrieval-practice'>
          <h5>End-of-Module Self-Check</h5>
          <p>
            <strong>Can you do these without looking back?</strong>
          </p>
          <ol>
            <li>If h(t) = t² - 4t + 3, find h(-2)</li>
            <li>Find the domain of g(x) = 1/(x-5)</li>
            <li>Is the relation {((1, 2), (2, 3), (1, 4))} a function? Why?</li>
            <li>What function type has a V-shaped graph?</li>
          </ol>
          <p>
            <em>
              If you struggled with any, review that section before moving on.
            </em>
          </p>
        </div>
      </div>
    </div>
  ),
}