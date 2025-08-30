import React from 'react';

export const trigonometricGraphing = {
  id: 'trigonometric-graphing',
  title: 'Trigonometric Function Graphing',
  content: (
    <div>
      <div className='learning-objectives'>
        <h3>Learning Objectives</h3>
        <p>By the end of this module, you will be able to:</p>
        <ul>
          <li>Graph sine, cosine, and tangent functions and their transformations</li>
          <li>Identify amplitude, period, phase shift, and vertical shift from equations</li>
          <li>Write equations from graphs of trigonometric functions</li>
          <li>Apply graphing techniques to solve real-world periodic problems</li>
        </ul>
      </div>

      <h3>Basic Trigonometric Graphs</h3>
      
      <h4>Sine Function: f(x) = sin(x)</h4>
      <ul>
        <li><strong>Domain:</strong> All real numbers</li>
        <li><strong>Range:</strong> [-1, 1]</li>
        <li><strong>Period:</strong> 2π</li>
        <li><strong>Key points:</strong> (0,0), (π/2,1), (π,0), (3π/2,-1), (2π,0)</li>
        <li><strong>Symmetry:</strong> Odd function (sin(-x) = -sin(x))</li>
      </ul>

      <h4>Cosine Function: f(x) = cos(x)</h4>
      <ul>
        <li><strong>Domain:</strong> All real numbers</li>
        <li><strong>Range:</strong> [-1, 1]</li>
        <li><strong>Period:</strong> 2π</li>
        <li><strong>Key points:</strong> (0,1), (π/2,0), (π,-1), (3π/2,0), (2π,1)</li>
        <li><strong>Symmetry:</strong> Even function (cos(-x) = cos(x))</li>
      </ul>

      <h4>Tangent Function: f(x) = tan(x)</h4>
      <ul>
        <li><strong>Domain:</strong> All real numbers except x = π/2 + nπ</li>
        <li><strong>Range:</strong> All real numbers</li>
        <li><strong>Period:</strong> π</li>
        <li><strong>Vertical asymptotes:</strong> x = π/2 + nπ</li>
        <li><strong>Key points:</strong> (0,0), (π/4,1), (3π/4,-1)</li>
        <li><strong>Symmetry:</strong> Odd function (tan(-x) = -tan(x))</li>
      </ul>

      <div className='worked-example'>
        <h4>Worked Example: Graphing Transformations</h4>
        <p><strong>Graph f(x) = 2sin(3x - π/2) + 1</strong></p>
        
        <p><strong>Step 1: Identify transformations from f(x) = A sin(B(x - C)) + D</strong></p>
        <ul>
          <li>A = 2 (amplitude = 2)</li>
          <li>B = 3 (period = 2π/3)</li>
          <li>C = π/6 (phase shift right π/6)</li>
          <li>D = 1 (vertical shift up 1)</li>
        </ul>

        <p><strong>Step 2: Transform the basic sine graph</strong></p>
        <ol>
          <li>Start with y = sin(x)</li>
          <li>Stretch vertically by factor of 2: y = 2sin(x)</li>
          <li>Compress horizontally by factor of 1/3: y = 2sin(3x)</li>
          <li>Shift right π/6: y = 2sin(3(x - π/6))</li>
          <li>Shift up 1: y = 2sin(3(x - π/6)) + 1</li>
        </ol>

        <p><strong>Step 3: Find key points</strong></p>
        <p>New range: [-1, 3], New period: 2π/3</p>
        <p>Key points: (π/6, 1), (π/6 + π/6, 3), (π/6 + π/3, 1), (π/6 + π/2, -1), (π/6 + 2π/3, 1)</p>
      </div>

      <h3>Transformation Patterns</h3>
      
      <h4>General Form: f(x) = A sin(B(x - C)) + D</h4>
      <ul>
        <li><strong>Amplitude:</strong> |A| (vertical stretch/compression)</li>
        <li><strong>Period:</strong> 2π/|B| (horizontal stretch/compression)</li>
        <li><strong>Phase shift:</strong> C (horizontal translation)</li>
        <li><strong>Vertical shift:</strong> D (vertical translation)</li>
        <li><strong>Reflection:</strong> If A &lt; 0, reflect over x-axis</li>
      </ul>

      <div className='retrieval-practice'>
        <h4>Retrieval Practice</h4>
        <p><strong>Without looking back, answer:</strong></p>
        <ol>
          <li>What is the period of f(x) = sin(4x)?</li>
          <li>What is the amplitude of g(x) = -3cos(x)?</li>
          <li>How is h(x) = sin(x + π/3) shifted compared to sin(x)?</li>
          <li>What are the vertical asymptotes of tan(2x)?</li>
        </ol>
        <p><em>Answers: 1) π/2, 2) 3, 3) Left π/3, 4) x = π/4 + nπ/2</em></p>
      </div>

      <h3>Inverse Trigonometric Functions</h3>
      
      <h4>Arcsine: f(x) = arcsin(x) or sin⁻¹(x)</h4>
      <ul>
        <li><strong>Domain:</strong> [-1, 1]</li>
        <li><strong>Range:</strong> [-π/2, π/2]</li>
        <li><strong>Key property:</strong> sin(arcsin(x)) = x for x ∈ [-1, 1]</li>
      </ul>

      <h4>Arccosine: f(x) = arccos(x) or cos⁻¹(x)</h4>
      <ul>
        <li><strong>Domain:</strong> [-1, 1]</li>
        <li><strong>Range:</strong> [0, π]</li>
        <li><strong>Key property:</strong> cos(arccos(x)) = x for x ∈ [-1, 1]</li>
      </ul>

      <h4>Arctangent: f(x) = arctan(x) or tan⁻¹(x)</h4>
      <ul>
        <li><strong>Domain:</strong> All real numbers</li>
        <li><strong>Range:</strong> (-π/2, π/2)</li>
        <li><strong>Horizontal asymptotes:</strong> y = ±π/2</li>
        <li><strong>Key property:</strong> tan(arctan(x)) = x for all real x</li>
      </ul>

      <div className='quick-reference'>
        <h4>Transformation Quick Reference</h4>
        <table className="full-width-table">
          <tr>
            <th>Function Form</th>
            <th>Amplitude</th>
            <th>Period</th>
            <th>Phase Shift</th>
            <th>Vertical Shift</th>
          </tr>
          <tr>
            <td>A sin(Bx + C) + D</td>
            <td>|A|</td>
            <td>2π/|B|</td>
            <td>-C/B</td>
            <td>D</td>
          </tr>
          <tr>
            <td>A cos(Bx + C) + D</td>
            <td>|A|</td>
            <td>2π/|B|</td>
            <td>-C/B</td>
            <td>D</td>
          </tr>
          <tr>
            <td>A tan(Bx + C) + D</td>
            <td>N/A</td>
            <td>π/|B|</td>
            <td>-C/B</td>
            <td>D</td>
          </tr>
        </table>
      </div>

      <div className='study-tips'>
        <h4>Study Tips for Trigonometric Graphing</h4>
        <ul>
          <li><strong>Memorize basic graphs:</strong> Know sin, cos, tan graphs by heart</li>
          <li><strong>Use the unit circle:</strong> Connect graphs to unit circle positions</li>
          <li><strong>Start with transformations in order:</strong> Amplitude → Period → Phase → Vertical</li>
          <li><strong>Check key points:</strong> Verify your graph passes through expected points</li>
          <li><strong>Practice inverse functions:</strong> Understand restricted domains and ranges</li>
        </ul>
      </div>

      <div className="info-box info-box-yellow">
        <h4>Common Graphing Mistakes</h4>
        <ul>
          <li><strong>Period confusion:</strong> Remember period of tan(x) is π, not 2π</li>
          <li><strong>Phase shift direction:</strong> sin(x - c) shifts RIGHT by c units</li>
          <li><strong>Amplitude vs coefficient:</strong> Amplitude is |A|, always positive</li>
          <li><strong>Asymptote errors:</strong> Vertical asymptotes of tan occur where cos = 0</li>
        </ul>
      </div>
    </div>
  )
};