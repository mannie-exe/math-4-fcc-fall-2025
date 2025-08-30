import React from 'react'

export const functionEvaluation = {
  id: 'function-evaluation',
  title: 'Function Evaluation & Types',
  content: (
    <div>
      <h3>Function Evaluation - Systematic Method</h3>

      <div className='worked-example'>
        <h5>Worked Example 1: Numerical Input</h5>
        <p>
          <strong>Given:</strong> <code>f(x) = x² - 3x + 2</code>, find{' '}
          <code>f(4)</code>
        </p>
        <p>
          <strong>Method:</strong>
        </p>
        <ol>
          <li>
            <strong>Identify the rule:</strong>{' '}
            <code>f(x) = x² - 3x + 2</code>
          </li>
          <li>
            <strong>Substitute the input:</strong> Replace every x with 4:{' '}
            <code>f(4) = (4)² - 3(4) + 2</code>
          </li>
          <li>
            <strong>Follow order of operations:</strong>{' '}
            <code>f(4) = 16 - 12 + 2</code>
          </li>
          <li>
            <strong>Calculate:</strong> <code>f(4) = 6</code>
          </li>
          <li>
            <strong>Verify:</strong> Does this make sense? ✓
          </li>
        </ol>
      </div>

      <div className='retrieval-practice'>
        <h5>Check Your Understanding</h5>
        <p>
          <strong>Practice:</strong> If <code>g(x) = 2x - 5</code>, find{' '}
          <code>g(3)</code>
        </p>
        <p>
          <em>
            Try it yourself first, then check: g(3) = 2(3) - 5 = 6 - 5 = 1
          </em>
        </p>
      </div>

      <div className='worked-example'>
        <h5>Worked Example 2: Algebraic Input</h5>
        <p>
          <strong>Given:</strong> <code>f(x) = x² - 3x + 2</code>, find{' '}
          <code>f(a+1)</code>
        </p>
        <p>
          <strong>Method:</strong>
        </p>
        <ol>
          <li>
            <strong>Identify what replaces x:</strong> The entire expression
            (a+1)
          </li>
          <li>
            <strong>Substitute carefully:</strong>{' '}
            <code>f(a+1) = (a+1)² - 3(a+1) + 2</code>
          </li>
          <li>
            <strong>Expand (a+1)²:</strong> <code>(a+1)² = a² + 2a + 1</code>
          </li>
          <li>
            <strong>Distribute -3:</strong> <code>-3(a+1) = -3a - 3</code>
          </li>
          <li>
            <strong>Combine:</strong>{' '}
            <code>f(a+1) = a² + 2a + 1 - 3a - 3 + 2</code>
          </li>
          <li>
            <strong>Simplify:</strong> <code>f(a+1) = a² - a</code>
          </li>
        </ol>
      </div>

      <h3>Basic Function Types</h3>

      <h4>Linear Functions: f(x) = mx + b</h4>
      <ul>
        <li>
          <strong>Graph:</strong> Straight line
        </li>
        <li>
          <strong>Slope (m):</strong> Rate of change
        </li>
        <li>
          <strong>Y-intercept (b):</strong> Where line crosses y-axis
        </li>
        <li>
          <strong>Domain:</strong> All real numbers
        </li>
        <li>
          <strong>Range:</strong> All real numbers
        </li>
      </ul>

      <h4>Quadratic Functions: f(x) = ax² + bx + c</h4>
      <ul>
        <li>
          <strong>Graph:</strong> Parabola (U-shaped or inverted U)
        </li>
        <li>
          <strong>Vertex:</strong> Highest or lowest point
        </li>
        <li>
          <strong>Axis of symmetry:</strong> x = -b/(2a)
        </li>
        <li>
          <strong>Domain:</strong> All real numbers
        </li>
        <li>
          <strong>Range:</strong> Depends on whether parabola opens up or down
        </li>
      </ul>

      <h4>Absolute Value Functions: f(x) = |x|</h4>
      <ul>
        <li>
          <strong>Graph:</strong> V-shaped
        </li>
        <li>
          <strong>Vertex:</strong> At origin (0,0) for basic form
        </li>
        <li>
          <strong>Domain:</strong> All real numbers
        </li>
        <li>
          <strong>Range:</strong> y ≥ 0
        </li>
      </ul>

      <h4>Square Root Functions: f(x) = √x</h4>
      <ul>
        <li>
          <strong>Graph:</strong> Half of a sideways parabola
        </li>
        <li>
          <strong>Starting point:</strong> (0,0) for basic form
        </li>
        <li>
          <strong>Domain:</strong> x ≥ 0
        </li>
        <li>
          <strong>Range:</strong> y ≥ 0
        </li>
      </ul>
    </div>
  ),
}