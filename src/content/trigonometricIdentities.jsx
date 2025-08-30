import React from 'react';

export const trigonometricIdentities = {
  id: 'trigonometric-identities',
  title: 'Trigonometric Identities',
  content: (
    <div>
      <div className='learning-objectives'>
        <h3>Learning Objectives</h3>
        <p>By the end of this module, you will be able to:</p>
        <ul>
          <li>Apply fundamental trigonometric identities to simplify expressions</li>
          <li>Use sum and difference formulas to evaluate trigonometric expressions</li>
          <li>Apply double-angle and half-angle formulas</li>
          <li>Verify trigonometric identities using algebraic manipulation</li>
        </ul>
      </div>

      <h3>Fundamental Identities</h3>
      
      <h4>Pythagorean Identities</h4>
      <ul>
        <li><strong>sin²θ + cos²θ = 1</strong> (most fundamental identity)</li>
        <li><strong>1 + tan²θ = sec²θ</strong> (divide first identity by cos²θ)</li>
        <li><strong>1 + cot²θ = csc²θ</strong> (divide first identity by sin²θ)</li>
      </ul>

      <h4>Reciprocal Identities</h4>
      <ul>
        <li><strong>csc θ = 1/sin θ</strong></li>
        <li><strong>sec θ = 1/cos θ</strong></li>
        <li><strong>cot θ = 1/tan θ</strong></li>
      </ul>

      <h4>Quotient Identities</h4>
      <ul>
        <li><strong>tan θ = sin θ/cos θ</strong></li>
        <li><strong>cot θ = cos θ/sin θ</strong></li>
      </ul>

      <div className='worked-example'>
        <h4>Worked Example: Simplifying Using Fundamental Identities</h4>
        <p><strong>Simplify: (sin²θ + cos²θ)/cos²θ + tan²θ</strong></p>
        
        <p><strong>Step 1: Apply Pythagorean identity</strong></p>
        <p>sin²θ + cos²θ = 1, so our expression becomes:</p>
        <p>1/cos²θ + tan²θ</p>

        <p><strong>Step 2: Recognize reciprocal identity</strong></p>
        <p>1/cos²θ = sec²θ, so we have:</p>
        <p>sec²θ + tan²θ</p>

        <p><strong>Step 3: Apply Pythagorean identity</strong></p>
        <p>Since 1 + tan²θ = sec²θ, we can write tan²θ = sec²θ - 1</p>
        <p>sec²θ + (sec²θ - 1) = 2sec²θ - 1</p>
        
        <p><strong>Answer: 2sec²θ - 1</strong></p>
      </div>

      <h3>Sum and Difference Formulas</h3>
      
      <h4>Sine Sum and Difference</h4>
      <ul>
        <li><strong>sin(A + B) = sin A cos B + cos A sin B</strong></li>
        <li><strong>sin(A - B) = sin A cos B - cos A sin B</strong></li>
      </ul>

      <h4>Cosine Sum and Difference</h4>
      <ul>
        <li><strong>cos(A + B) = cos A cos B - sin A sin B</strong></li>
        <li><strong>cos(A - B) = cos A cos B + sin A sin B</strong></li>
      </ul>

      <h4>Tangent Sum and Difference</h4>
      <ul>
        <li><strong>tan(A + B) = (tan A + tan B)/(1 - tan A tan B)</strong></li>
        <li><strong>tan(A - B) = (tan A - tan B)/(1 + tan A tan B)</strong></li>
      </ul>

      <div className='worked-example'>
        <h4>Worked Example: Using Sum Formulas</h4>
        <p><strong>Find the exact value of sin(75°)</strong></p>
        
        <p><strong>Step 1: Express as sum of known angles</strong></p>
        <p>75° = 45° + 30°</p>

        <p><strong>Step 2: Apply sine sum formula</strong></p>
        <p>sin(75°) = sin(45° + 30°) = sin(45°)cos(30°) + cos(45°)sin(30°)</p>

        <p><strong>Step 3: Substitute known values</strong></p>
        <p>= (√2/2)(√3/2) + (√2/2)(1/2)</p>
        <p>= √6/4 + √2/4</p>
        <p>= (√6 + √2)/4</p>
        
        <p><strong>Answer: (√6 + √2)/4</strong></p>
      </div>

      <h3>Double-Angle Formulas</h3>
      
      <h4>Sine Double-Angle</h4>
      <ul>
        <li><strong>sin(2θ) = 2sin θ cos θ</strong></li>
      </ul>

      <h4>Cosine Double-Angle (Three Forms)</h4>
      <ul>
        <li><strong>cos(2θ) = cos²θ - sin²θ</strong></li>
        <li><strong>cos(2θ) = 2cos²θ - 1</strong></li>
        <li><strong>cos(2θ) = 1 - 2sin²θ</strong></li>
      </ul>

      <h4>Tangent Double-Angle</h4>
      <ul>
        <li><strong>tan(2θ) = 2tan θ/(1 - tan²θ)</strong></li>
      </ul>

      <h3>Half-Angle Formulas</h3>
      
      <ul>
        <li><strong>sin(θ/2) = ±√[(1 - cos θ)/2]</strong></li>
        <li><strong>cos(θ/2) = ±√[(1 + cos θ)/2]</strong></li>
        <li><strong>tan(θ/2) = ±√[(1 - cos θ)/(1 + cos θ)]</strong></li>
        <li><strong>tan(θ/2) = sin θ/(1 + cos θ)</strong></li>
        <li><strong>tan(θ/2) = (1 - cos θ)/sin θ</strong></li>
      </ul>

      <div className='retrieval-practice'>
        <h4>Retrieval Practice</h4>
        <p><strong>Without looking back, write:</strong></p>
        <ol>
          <li>The Pythagorean identity involving sin and cos</li>
          <li>The cosine sum formula: cos(A + B) = ?</li>
          <li>The sine double-angle formula: sin(2θ) = ?</li>
          <li>One form of the cosine double-angle formula</li>
        </ol>
        <p><em>Check your answers against the formulas above</em></p>
      </div>

      <h3>Identity Verification Strategies</h3>
      
      <h4>General Approach</h4>
      <ol>
        <li><strong>Work with the more complex side</strong></li>
        <li><strong>Convert everything to sin and cos</strong></li>
        <li><strong>Use fundamental identities</strong></li>
        <li><strong>Factor when possible</strong></li>
        <li><strong>Look for opportunities to use formulas</strong></li>
      </ol>

      <div className='worked-example'>
        <h4>Worked Example: Identity Verification</h4>
        <p><strong>Verify: (1 + cos 2θ)/(sin 2θ) = cot θ</strong></p>
        
        <p><strong>Step 1: Work with left side using double-angle formulas</strong></p>
        <p>cos 2θ = 2cos²θ - 1, so 1 + cos 2θ = 1 + (2cos²θ - 1) = 2cos²θ</p>
        <p>sin 2θ = 2sin θ cos θ</p>

        <p><strong>Step 2: Substitute</strong></p>
        <p>(1 + cos 2θ)/(sin 2θ) = (2cos²θ)/(2sin θ cos θ)</p>

        <p><strong>Step 3: Simplify</strong></p>
        <p>= cos²θ/(sin θ cos θ) = cos θ/sin θ = cot θ</p>
        
        <p><strong>Identity verified!</strong></p>
      </div>

      <div className='quick-reference'>
        <h4>Essential Identity Summary</h4>
        <table className="full-width-table">
          <tr>
            <th>Category</th>
            <th>Key Identities</th>
          </tr>
          <tr>
            <td>Pythagorean</td>
            <td>sin²θ + cos²θ = 1<br/>1 + tan²θ = sec²θ</td>
          </tr>
          <tr>
            <td>Sum/Difference</td>
            <td>sin(A ± B) = sin A cos B ± cos A sin B<br/>cos(A ± B) = cos A cos B ∓ sin A sin B</td>
          </tr>
          <tr>
            <td>Double-Angle</td>
            <td>sin(2θ) = 2sin θ cos θ<br/>cos(2θ) = cos²θ - sin²θ</td>
          </tr>
          <tr>
            <td>Half-Angle</td>
            <td>sin²(θ/2) = (1 - cos θ)/2<br/>cos²(θ/2) = (1 + cos θ)/2</td>
          </tr>
        </table>
      </div>

      <div className='study-tips'>
        <h4>Study Tips for Trigonometric Identities</h4>
        <ul>
          <li><strong>Memorize fundamentals first:</strong> Master Pythagorean and reciprocal identities</li>
          <li><strong>Practice derivations:</strong> Understand how formulas are derived from basics</li>
          <li><strong>Work systematically:</strong> Don't jump around when verifying identities</li>
          <li><strong>Convert to sin/cos:</strong> When stuck, express everything in terms of sin and cos</li>
          <li><strong>Look for patterns:</strong> Many complex expressions have hidden structure</li>
        </ul>
      </div>

      <div className="info-box info-box-green">
        <h4>Identity Verification Tips</h4>
        <ul>
          <li><strong>Start with the complex side:</strong> Usually easier to simplify than to complicate</li>
          <li><strong>Don't work both sides simultaneously:</strong> Transform one side to match the other</li>
          <li><strong>Use substitution wisely:</strong> Sometimes substitute u = tan(θ/2) helps</li>
          <li><strong>Factor creatively:</strong> Look for common factors and grouping opportunities</li>
        </ul>
      </div>
    </div>
  )
};