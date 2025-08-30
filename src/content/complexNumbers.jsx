import React from 'react';

export const complexNumbers = {
  id: 'complex-numbers',
  title: 'Complex Numbers',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>Objective 3:</strong> Perform operations on complex numbers in standard form</li>
          <li><strong>Objective 2:</strong> Understanding of radical expressions with negative values</li>
          <li><strong>Objective 16:</strong> Foundation for advanced algebraic concepts</li>
        </ul>
        <p><strong>Prerequisites:</strong> Exponents and radicals, basic algebraic operations, FOIL method</p>
        <p><strong>Success Criteria:</strong> Perform complex number operations, understand conjugates, simplify expressions</p>
      </div>

      <div>
        <div>
          <h3>Foundation</h3>
          <p><strong>Imaginary unit:</strong> <code>i = √(-1)</code></p>
          <p><strong>Key property:</strong> <code>i² = -1</code></p>

          <h3>Powers of i Pattern</h3>
          <table className="full-width-table">
            <thead>
              <tr>
                <th>Power</th>
                <th>Value</th>
                <th>Pattern</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>i¹</td>
                <td>i</td>
                <td rowspan="4">Repeats every 4</td>
              </tr>
              <tr>
                <td>i²</td>
                <td>-1</td>
              </tr>
              <tr>
                <td>i³</td>
                <td>-i</td>
              </tr>
              <tr>
                <td>i⁴</td>
                <td>1</td>
              </tr>
              <tr>
                <td>i⁵</td>
                <td>i</td>
                <td>Same as i¹</td>
              </tr>
            </tbody>
          </table>

          <h3>Standard Form</h3>
          <p><strong>Complex number:</strong> <code>a + bi</code></p>
          <ul>
            <li><strong>a</strong> = real part</li>
            <li><strong>bi</strong> = imaginary part</li>
            <li>Examples: <code>3 + 2i</code>, <code>-1 + 4i</code>, <code>5</code> (real), <code>3i</code> (pure imaginary)</li>
          </ul>
        </div>

        <div>
          <h3>Operations with Complex Numbers</h3>

          <h4>Addition/Subtraction:</h4>
          <p>Combine real parts and imaginary parts separately</p>
          <ul>
            <li><code>(3 + 2i) + (1 + 4i) = (3+1) + (2i+4i) = 4 + 6i</code></li>
            <li><code>(5 + 3i) - (2 + i) = (5-2) + (3i-i) = 3 + 2i</code></li>
          </ul>

          <h4>Multiplication (FOIL):</h4>
          <p>Use distributive property, remember <code>i² = -1</code></p>
          <p><code>(2 + 3i)(1 + 4i)</code> step-by-step:</p>
          <ul>
            <li><strong>F</strong>irst: <code>2 × 1 = 2</code></li>
            <li><strong>O</strong>uter: <code>2 × 4i = 8i</code></li>
            <li><strong>I</strong>nner: <code>3i × 1 = 3i</code></li>
            <li><strong>L</strong>ast: <code>3i × 4i = 12i² = 12(-1) = -12</code></li>
            <li><strong>Combine:</strong> <code>2 + 8i + 3i - 12 = -10 + 11i</code></li>
          </ul>
        </div>
      </div>

      <div>
        <div>
          <h4>Complex Conjugate:</h4>
          <p>For <code>a + bi</code>, the conjugate is <code>a - bi</code></p>
          <p><strong>Property:</strong> <code>(a + bi)(a - bi) = a² + b²</code> (always real!)</p>
          <p><strong>Example:</strong> <code>(3 + 2i)(3 - 2i) = 9 - 6i + 6i - 4i² = 9 - 4(-1) = 9 + 4 = 13</code></p>

          <h3>When Do Complex Numbers Appear?</h3>
          <ul>
            <li><strong>Quadratic equations:</strong> When <code>b² - 4ac &lt; 0</code></li>
            <li>Example: <code>x² + 1 = 0 → x = ±i</code></li>
            <li><strong>Electrical engineering:</strong> AC circuits</li>
            <li><strong>Physics:</strong> Wave functions, oscillations</li>
          </ul>

          <div className="info-box info-box-blue">
            <h5>Common Student Question: "Are complex numbers 'real'?"</h5>
            <p><strong>Answer:</strong> Complex numbers are as "real" as negative numbers! They're mathematical tools that:</p>
            <ul>
              <li>Solve equations that have no real solutions</li>
              <li>Describe real physical phenomena (like AC electricity)</li>
              <li>Follow all the same algebraic rules you already know</li>
              <li>Just remember: <code>i² = -1</code> and treat <code>i</code> like any variable!</li>
            </ul>
          </div>
        </div>

        <div>
          <h4>Division:</h4>
          <p>Multiply by conjugate of denominator to eliminate imaginary parts from bottom</p>
          <p><code>(2 + i)/(1 + 2i)</code> step-by-step:</p>
          <ol>
            <li>Multiply by conjugate: <code>(2 + i)/(1 + 2i) × (1 - 2i)/(1 - 2i)</code></li>
            <li>Numerator: <code>(2 + i)(1 - 2i) = 2 - 4i + i - 2i² = 2 - 3i + 2 = 4 - 3i</code></li>
            <li>Denominator: <code>(1 + 2i)(1 - 2i) = 1 - 4i² = 1 + 4 = 5</code></li>
            <li>Result: <code>(4 - 3i)/5 = 4/5 - 3i/5</code></li>
          </ol>
        </div>
      </div>

      <div className="worked-example">
        <h4>Worked Example: Complex Number Operations</h4>
        <p><strong>Simplify: (3 + 2i)(1 - i) - (2 - 3i)</strong></p>
        
        <p><strong>Step 1: Multiply the complex numbers using FOIL</strong></p>
        <p>(3 + 2i)(1 - i) = 3(1) + 3(-i) + 2i(1) + 2i(-i)</p>
        <p>= 3 - 3i + 2i - 2i²</p>
        <p>= 3 - 3i + 2i - 2(-1)</p>
        <p>= 3 - 3i + 2i + 2 = 5 - i</p>
        
        <p><strong>Step 2: Subtract the second complex number</strong></p>
        <p>(5 - i) - (2 - 3i) = 5 - i - 2 + 3i = 3 + 2i</p>
        
        <p><strong>Answer: 3 + 2i</strong></p>
      </div>

      <div className="retrieval-practice">
        <h4>Retrieval Practice: Complex Number Skills</h4>
        <p><strong>Without looking back, solve these:</strong></p>
        <ol>
          <li>What is i³?</li>
          <li>Simplify: (2 + 3i) + (1 - 2i)</li>
          <li>What is the conjugate of 4 - 5i?</li>
          <li>Simplify: i⁸</li>
        </ol>
        <p><em>Answers: 1) -i  2) 3 + i  3) 4 + 5i  4) 1</em></p>
      </div>

      <div className="quick-reference">
        <h4>Complex Number Essentials</h4>
        <ul>
          <li><strong>Standard Form:</strong> a + bi</li>
          <li><strong>i² = -1</strong> (fundamental property)</li>
          <li><strong>Powers of i cycle:</strong> i, -1, -i, 1</li>
          <li><strong>Conjugate:</strong> a + bi → a - bi</li>
          <li><strong>Addition/Subtraction:</strong> Combine like parts</li>
          <li><strong>Division:</strong> Multiply by conjugate</li>
        </ul>
      </div>

      <div className="study-tips">
        <h4>Study Tips for Complex Numbers</h4>
        <ol>
          <li><strong>Master the i powers pattern:</strong> It repeats every 4 powers</li>
          <li><strong>Treat i like a variable:</strong> Use familiar algebraic rules</li>
          <li><strong>Remember i² = -1:</strong> This is the key to all simplification</li>
          <li><strong>Use conjugates for division:</strong> Eliminates imaginary denominators</li>
          <li><strong>Check your arithmetic:</strong> FOIL carefully and combine like terms</li>
        </ol>
      </div>
    </div>
  )
};