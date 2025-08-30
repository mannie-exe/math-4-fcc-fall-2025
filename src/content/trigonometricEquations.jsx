import React from 'react';

export const trigonometricEquations = {
  id: 'trigonometric-equations',
  title: 'Solving Trigonometric Equations',
  content: (
    <div>
      <div className='learning-objectives'>
        <h3>Learning Objectives</h3>
        <p>By the end of this module, you will be able to:</p>
        <ul>
          <li>Solve basic trigonometric equations using the unit circle</li>
          <li>Find all solutions to trigonometric equations in given intervals</li>
          <li>Use trigonometric identities to solve complex equations</li>
          <li>Apply inverse trigonometric functions to find specific solutions</li>
        </ul>
      </div>

      <h3>Basic Trigonometric Equations</h3>
      
      <h4>Standard Form Equations</h4>
      <p>The basic forms and their general solutions:</p>
      <ul>
        <li><strong>sin θ = k:</strong> θ = arcsin(k) + 2πn or θ = π - arcsin(k) + 2πn</li>
        <li><strong>cos θ = k:</strong> θ = ±arccos(k) + 2πn</li>
        <li><strong>tan θ = k:</strong> θ = arctan(k) + πn</li>
      </ul>

      <div className='worked-example'>
        <h4>Worked Example: Basic Sine Equation</h4>
        <p><strong>Solve sin θ = 1/2 for 0 ≤ θ &lt; 2π</strong></p>
        
        <p><strong>Step 1: Find reference angle</strong></p>
        <p>arcsin(1/2) = π/6</p>

        <p><strong>Step 2: Identify all angles with sine = 1/2</strong></p>
        <p>From the unit circle, sin θ = 1/2 when θ is in Quadrant I or II</p>
        <p>Quadrant I: θ = π/6</p>
        <p>Quadrant II: θ = π - π/6 = 5π/6</p>

        <p><strong>Step 3: Verify solutions</strong></p>
        <p>sin(π/6) = 1/2 ✓</p>
        <p>sin(5π/6) = 1/2 ✓</p>
        
        <p><strong>Answer: θ = π/6, 5π/6</strong></p>
      </div>

      <h3>Equations with Transformations</h3>
      
      <h4>Form: sin(Bθ + C) = k</h4>
      <p><strong>Strategy:</strong></p>
      <ol>
        <li>Isolate the trigonometric expression: Bθ + C = arcsin(k) + 2πn or π - arcsin(k) + 2πn</li>
        <li>Solve for θ: θ = [arcsin(k) + 2πn - C]/B or θ = [π - arcsin(k) + 2πn - C]/B</li>
        <li>Find solutions in the given interval</li>
      </ol>

      <div className='worked-example'>
        <h4>Worked Example: Transformed Equation</h4>
        <p><strong>Solve 2sin(3θ - π/4) = √2 for 0 ≤ θ &lt; 2π</strong></p>
        
        <p><strong>Step 1: Isolate sin expression</strong></p>
        <p>sin(3θ - π/4) = √2/2</p>

        <p><strong>Step 2: Find general solution</strong></p>
        <p>3θ - π/4 = π/4 + 2πn or 3θ - π/4 = 3π/4 + 2πn</p>

        <p><strong>Step 3: Solve for θ</strong></p>
        <p>First family: 3θ = π/2 + 2πn → θ = π/6 + 2πn/3</p>
        <p>Second family: 3θ = π + 2πn → θ = π/3 + 2πn/3</p>

        <p><strong>Step 4: Find solutions in [0, 2π)</strong></p>
        <p>First family: θ = π/6, π/6 + 2π/3, π/6 + 4π/3 = π/6, 5π/6, 3π/2</p>
        <p>Second family: θ = π/3, π/3 + 2π/3, π/3 + 4π/3 = π/3, π, 5π/3</p>
        
        <p><strong>Answer: θ = π/6, π/3, 5π/6, π, 3π/2, 5π/3</strong></p>
      </div>

      <h3>Quadratic-Type Trigonometric Equations</h3>
      
      <h4>Form: a(trig function)² + b(trig function) + c = 0</h4>
      <p><strong>Strategy:</strong></p>
      <ol>
        <li>Let u = trig function</li>
        <li>Solve au² + bu + c = 0 for u</li>
        <li>Substitute back and solve basic trigonometric equations</li>
      </ol>

      <div className='worked-example'>
        <h4>Worked Example: Quadratic in Sine</h4>
        <p><strong>Solve 2sin²θ - sin θ - 1 = 0 for 0 ≤ θ &lt; 2π</strong></p>
        
        <p><strong>Step 1: Factor or use quadratic formula</strong></p>
        <p>Let u = sin θ: 2u² - u - 1 = 0</p>
        <p>(2u + 1)(u - 1) = 0</p>

        <p><strong>Step 2: Solve for u</strong></p>
        <p>u = -1/2 or u = 1</p>
        <p>So sin θ = -1/2 or sin θ = 1</p>

        <p><strong>Step 3: Solve basic equations</strong></p>
        <p>sin θ = 1: θ = π/2</p>
        <p>sin θ = -1/2: θ = 7π/6, 11π/6 (Quadrants III and IV)</p>
        
        <p><strong>Answer: θ = π/2, 7π/6, 11π/6</strong></p>
      </div>

      <h3>Equations Requiring Identities</h3>
      
      <h4>Strategy for Complex Equations</h4>
      <ol>
        <li>Use identities to express equation in terms of one trigonometric function</li>
        <li>Convert to standard form</li>
        <li>Solve using previous methods</li>
      </ol>

      <div className='worked-example'>
        <h4>Worked Example: Using Pythagorean Identity</h4>
        <p><strong>Solve cos²θ + sin θ = 1 for 0 ≤ θ &lt; 2π</strong></p>
        
        <p><strong>Step 1: Use identity cos²θ = 1 - sin²θ</strong></p>
        <p>1 - sin²θ + sin θ = 1</p>

        <p><strong>Step 2: Simplify</strong></p>
        <p>-sin²θ + sin θ = 0</p>
        <p>sin θ(-sin θ + 1) = 0</p>
        <p>sin θ(1 - sin θ) = 0</p>

        <p><strong>Step 3: Solve factor equations</strong></p>
        <p>sin θ = 0: θ = 0, π</p>
        <p>sin θ = 1: θ = π/2</p>

        <p><strong>Step 4: Verify solutions</strong></p>
        <p>θ = 0: cos²(0) + sin(0) = 1 + 0 = 1 ✓</p>
        <p>θ = π/2: cos²(π/2) + sin(π/2) = 0 + 1 = 1 ✓</p>
        <p>θ = π: cos²(π) + sin(π) = 1 + 0 = 1 ✓</p>
        
        <p><strong>Answer: θ = 0, π/2, π</strong></p>
      </div>

      <div className='retrieval-practice'>
        <h4>Retrieval Practice</h4>
        <p><strong>Without looking back, solve:</strong></p>
        <ol>
          <li>cos θ = -√3/2 for 0 ≤ θ &lt; 2π</li>
          <li>tan θ = 1 for 0 ≤ θ &lt; 2π</li>
          <li>sin²θ - 3sin θ + 2 = 0 for 0 ≤ θ &lt; 2π</li>
        </ol>
        <p><em>Answers: 1) 5π/6, 7π/6  2) π/4, 5π/4  3) π/2</em></p>
      </div>

      <h3>Systems of Trigonometric Equations</h3>
      
      <p>For systems like:</p>
      <ul>
        <li>sin θ + cos θ = 1</li>
        <li>sin θ cos θ = 0</li>
      </ul>

      <h4>Strategy</h4>
      <ol>
        <li>Use substitution or elimination methods</li>
        <li>Apply trigonometric identities as needed</li>
        <li>Solve resulting equations</li>
        <li>Check solutions in both original equations</li>
      </ol>

      <div className='quick-reference'>
        <h4>Solution Strategy Quick Reference</h4>
        <table className="full-width-table">
          <tr>
            <th>Equation Type</th>
            <th>Strategy</th>
            <th>Example</th>
          </tr>
          <tr>
            <td>sin θ = k</td>
            <td>Use unit circle/reference angles</td>
            <td>sin θ = 1/2 → θ = π/6, 5π/6</td>
          </tr>
          <tr>
            <td>sin(Bθ + C) = k</td>
            <td>Isolate argument, then solve</td>
            <td>sin(2θ + π) = 0</td>
          </tr>
          <tr>
            <td>Quadratic type</td>
            <td>Substitute u = trig function</td>
            <td>2cos²θ - cos θ - 1 = 0</td>
          </tr>
          <tr>
            <td>Mixed functions</td>
            <td>Use identities to get one function</td>
            <td>sin²θ + cos θ = 1</td>
          </tr>
        </table>
      </div>

      <div className='study-tips'>
        <h4>Study Tips for Trigonometric Equations</h4>
        <ul>
          <li><strong>Master the unit circle:</strong> Know exact values and quadrant signs</li>
          <li><strong>Check your solutions:</strong> Always substitute back into original equation</li>
          <li><strong>Find ALL solutions:</strong> Don't forget about periodicity</li>
          <li><strong>Use identities strategically:</strong> Convert to single trigonometric function when possible</li>
          <li><strong>Draw diagrams:</strong> Visual aids help with reference angles and quadrants</li>
        </ul>
      </div>

      <div className="info-box info-box-yellow">
        <h4>Common Equation-Solving Mistakes</h4>
        <ul>
          <li><strong>Forgetting solutions:</strong> sin θ = 1/2 has TWO solutions in [0, 2π)</li>
          <li><strong>Sign errors:</strong> Check which quadrants give positive/negative values</li>
          <li><strong>Period confusion:</strong> tan has period π, sin and cos have period 2π</li>
          <li><strong>Extraneous solutions:</strong> Always verify solutions in original equation</li>
          <li><strong>Domain restrictions:</strong> Check if solutions are in specified interval</li>
        </ul>
      </div>
    </div>
  )
};