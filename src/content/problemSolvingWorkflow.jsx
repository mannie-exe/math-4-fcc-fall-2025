import React from 'react';

export const problemSolvingWorkflow = {
  id: 'problem-solving-workflow',
  title: 'Step-by-Step Problem Solving Workflow',
  content: (
    <div>
      <div className="learning-objectives">
        <h3>Learning Objectives & Course Alignment</h3>
        <p><strong>Course Objectives Addressed:</strong></p>
        <ul>
          <li><strong>All Objectives:</strong> This systematic approach applies to every mathematical problem</li>
        </ul>
        <p><strong>By completing this module, you will:</strong></p>
        <ul>
          <li>Apply a systematic approach to any mathematical problem</li>
          <li>Identify problem types quickly and accurately</li>
          <li>Choose appropriate solution methods efficiently</li>
          <li>Check your work systematically to catch errors</li>
          <li>Build confidence through structured problem-solving</li>
        </ul>
      </div>

      <div>
        <div>
          <h3>The Universal Algebra Workflow</h3>
          <p><strong>Use this systematic approach for any algebraic problem:</strong></p>
          <ol>
            <li><strong>Read carefully:</strong> What are we solving for?</li>
            <li><strong>Identify the type:</strong> Linear? Quadratic? System?</li>
            <li><strong>Choose method:</strong> Use decision trees from previous sections</li>
            <li><strong>Execute systematically:</strong> One step at a time</li>
            <li><strong>Check your work:</strong> Substitute back into original</li>
            <li><strong>Verify reasonableness:</strong> Does the answer make sense?</li>
          </ol>

          <div className="info-box info-box-blue">
            <h4>Common Student Question: "Where do I even start?"</h4>
            <p><strong>Answer:</strong> Always start with Step 1 - identify what type of problem you have. Once you know the pattern, the method follows automatically from our decision trees!</p>
          </div>

          <h3>Problem Type Quick Identification</h3>
          <table className="full-width-table">
            <thead>
              <tr>
                <th>Look For</th>
                <th>Problem Type</th>
                <th>First Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Only x (no x²)</td>
                <td>Linear Equation</td>
                <td>Isolate variable</td>
              </tr>
              <tr>
                <td>x² but no x term</td>
                <td>Simple Quadratic</td>
                <td>Square root method</td>
              </tr>
              <tr>
                <td>x² + bx + c = 0</td>
                <td>General Quadratic</td>
                <td>Check factoring first</td>
              </tr>
              <tr>
                <td>Fraction = fraction</td>
                <td>Proportion</td>
                <td>Cross multiply</td>
              </tr>
              <tr>
                <td>√(expression)</td>
                <td>Radical Equation</td>
                <td>Isolate radical, square</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div>
          <h3>Step-by-Step Example: Mixed Problem</h3>
          <p><strong>Problem:</strong> Solve <code>2x² - 8 = 0</code></p>
          
          <h4>Step 1: Read carefully</h4>
          <p>We need to find the value(s) of x that make this equation true.</p>
          
          <h4>Step 2: Identify the type</h4>
          <p>I see x² but no middle term → Simple Quadratic</p>
          
          <h4>Step 3: Choose method</h4>
          <p>No middle term means Square Root Method</p>
          
          <h4>Step 4: Execute systematically</h4>
          <ol>
            <li><code>2x² - 8 = 0</code></li>
            <li><code>2x² = 8</code> (add 8 to both sides)</li>
            <li><code>x² = 4</code> (divide both sides by 2)</li>
            <li><code>x = ±2</code> (take square root of both sides)</li>
          </ol>
          
          <h4>Step 5: Check your work</h4>
          <p>Check x = 2: <code>2(2)² - 8 = 2(4) - 8 = 8 - 8 = 0</code> ✓</p>
          <p>Check x = -2: <code>2(-2)² - 8 = 2(4) - 8 = 8 - 8 = 0</code> ✓</p>
          
          <h4>Step 6: Verify reasonableness</h4>
          <p>Both positive and negative solutions make sense for a quadratic. Answer: x = 2 or x = -2</p>
        </div>
      </div>

      <div>
        <div>
          <h3>Common Mistake Prevention Checklist</h3>
          <p><strong>Before you submit your answer, check:</strong></p>
          <ul>
            <li>□ Did I move terms correctly when rearranging?</li>
            <li>□ Did I distribute negative signs properly?</li>
            <li>□ Did I check both solutions for quadratics?</li>
            <li>□ Did I simplify radicals completely?</li>
            <li>□ Did I flip inequality signs when dividing by negatives?</li>
            <li>□ Are my fractions reduced to lowest terms?</li>
            <li>□ Did I verify my answer makes sense in context?</li>
          </ul>

          <h3>When You Get Stuck</h3>
          <h4>Strategy 1: Back to Basics</h4>
          <ul>
            <li>What type of problem is this really?</li>
            <li>What's the simplest version of this problem type?</li>
            <li>How would I solve that simpler version?</li>
          </ul>

          <h4>Strategy 2: Change Perspective</h4>
          <ul>
            <li>Can I factor out anything first?</li>
            <li>Can I substitute to make it simpler?</li>
            <li>What happens if I multiply everything by something?</li>
          </ul>

          <h4>Strategy 3: Work Backwards</h4>
          <ul>
            <li>What would the answer probably look like?</li>
            <li>If x = 3, what would the original equation become?</li>
            <li>Can I guess and check to understand the pattern?</li>
          </ul>

          <div className="info-box info-box-yellow">
            <h4>Remember: Mistakes Are Learning Tools!</h4>
            <p>Every wrong answer teaches you something. When you make an error:</p>
            <ol>
              <li>Don't erase it immediately</li>
              <li>Figure out exactly where you went wrong</li>
              <li>Understand why that step was incorrect</li>
              <li>Practice the correct version</li>
            </ol>
          </div>
        </div>

        <div>
          <h3>Time Management Tips</h3>
          <h4>For Tests and Homework</h4>
          <ul>
            <li><strong>Easy problems first:</strong> Build confidence and momentum</li>
            <li><strong>Skip and return:</strong> Don't get stuck on one difficult problem</li>
            <li><strong>Show your work:</strong> Partial credit is valuable</li>
            <li><strong>Leave time to check:</strong> Verification catches most errors</li>
          </ul>

          <h4>Practice Session Structure</h4>
          <ol>
            <li><strong>Warm up (5 min):</strong> Review key formulas</li>
            <li><strong>Practice (20 min):</strong> Work through problems systematically</li>
            <li><strong>Review (5 min):</strong> Identify what you learned</li>
          </ol>

          <h3>Building Mathematical Confidence</h3>
          <p><strong>Growth Mindset Reminders:</strong></p>
          <ul>
            <li>"I don't understand this <em>yet</em>"</li>
            <li>"Mistakes help me learn better"</li>
            <li>"I can improve with practice and strategy"</li>
            <li>"Every expert was once a beginner"</li>
          </ul>

          <p><strong>Celebrate Progress:</strong></p>
          <ul>
            <li>Notice when problems become easier</li>
            <li>Track how many steps you can do without looking</li>
            <li>Appreciate when you catch your own mistakes</li>
            <li>Value understanding over just getting the right answer</li>
          </ul>
        </div>
      </div>

      <div className="retrieval-practice">
        <h4>Retrieval Practice</h4>
        <p>Test your understanding without looking back at the material:</p>
        <ol>
          <li>What are the 6 steps of the Universal Algebra Workflow?</li>
          <li>How do you identify a simple quadratic equation?</li>
          <li>What's the first action for a linear equation?</li>
          <li>Why is checking your work important?</li>
        </ol>
        
        <details className="answer-key">
          <summary>Click to reveal answers</summary>
          <ol>
            <li>Read, Identify, Choose method, Execute, Check, Verify reasonableness</li>
            <li>Look for x² but no middle x term</li>
            <li>Isolate the variable</li>
            <li>Catches calculation errors and confirms the solution is correct</li>
          </ol>
        </details>
      </div>

      <div className="quick-reference">
        <h4>Quick Reference</h4>
        <ul>
          <li><strong>Workflow:</strong> Read → Identify → Choose → Execute → Check → Verify</li>
          <li><strong>Problem ID:</strong> Look for highest power and special forms</li>
          <li><strong>When Stuck:</strong> Back to basics, change perspective, work backwards</li>
          <li><strong>Growth Mindset:</strong> "I don't understand this yet" + mistakes = learning</li>
        </ul>
      </div>

      <div className="study-tips">
        <h4>Study Tips</h4>
        <ul>
          <li><strong>Practice Identification:</strong> Spend time recognizing problem types</li>
          <li><strong>Show Work:</strong> Step-by-step solutions catch errors and get partial credit</li>
          <li><strong>Use Checklist:</strong> Review the mistake prevention list before submitting</li>
          <li><strong>Build Confidence:</strong> Start with easier problems to build momentum</li>
        </ul>
      </div>
    </div>
  )
};