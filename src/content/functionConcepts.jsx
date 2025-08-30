import React from 'react'

export const functionConcepts = {
  id: 'function-concepts',
  title: 'Core Function Concepts',
  content: (
    <div>
      <div className='learning-objectives'>
        <h3>Learning Objectives & Course Alignment</h3>
        <p>
          <strong>Course Objectives Addressed:</strong>
        </p>
        <ul>
          <li>
            <strong>Objective 1:</strong> Graph functions and relations in
            rectangular coordinates
          </li>
          <li>
            <strong>Objective 2:</strong> Synthesize results from graphs and
            equations of functions
          </li>
          <li>
            <strong>Objective 7:</strong> Apply functions to model real world
            applications
          </li>
        </ul>
        <p>
          <strong>Prerequisites:</strong> Algebraic expressions, coordinate
          plane basics, equation solving
        </p>
        <p>
          <strong>Success Criteria:</strong> By the end, you'll identify
          functions, find domain/range, evaluate functions, and graph basic
          function types
        </p>
      </div>

      <h3>What Is a Function?</h3>
      <p>
        <strong>Definition:</strong> A function is a rule that assigns exactly
        one output to each input.
      </p>

      <h4>The Input-Output Model</h4>
      <p>Think of functions like system APIs:</p>
      <ul>
        <li>
          <strong>Input (Domain):</strong> Valid parameters the function accepts
        </li>
        <li>
          <strong>Output (Range):</strong> Possible results the function returns
        </li>
        <li>
          <strong>Rule:</strong> The transformation algorithm that processes
          input to output
        </li>
      </ul>

      <h4>Function Notation</h4>
      <p>
        <strong>f(x) = 2x + 3</strong>
      </p>
      <ul>
        <li>
          <strong>f</strong> = function name (like a method name)
        </li>
        <li>
          <strong>x</strong> = input variable (parameter)
        </li>
        <li>
          <strong>2x + 3</strong> = rule (algorithm)
        </li>
        <li>
          <strong>f(5) = 13</strong> = function call with argument 5
        </li>
      </ul>

      <div className="info-box info-box-blue">
        <h5>Systems Thinking Connection: Function as API</h5>
        <p>Mathematical functions mirror API design principles:</p>
        <ul>
          <li>
            <strong>Deterministic:</strong> Same input always produces same
            output
          </li>
          <li>
            <strong>Well-defined domain:</strong> Clear specification of valid
            inputs
          </li>
          <li>
            <strong>Single responsibility:</strong> One specific transformation
            rule
          </li>
          <li>
            <strong>Composable:</strong> Functions can be chained together
          </li>
        </ul>
      </div>

      <div>
        <h4>The Vertical Line Test</h4>
        <p>
          <strong>Rule:</strong> If any vertical line intersects a graph more
          than once, it's not a function.
        </p>
        <p>
          <strong>Why?</strong> One input (x-value) would have multiple outputs
          (y-values).
        </p>

        <h4>Domain and Range</h4>
        <dl>
          <dt>
            <strong>Domain:</strong>
          </dt>
          <dd>All possible input values (x-values) the function accepts</dd>

          <dt>
            <strong>Range:</strong>
          </dt>
          <dd>All possible output values (y-values) the function produces</dd>
        </dl>

        <h5>Finding Domain - Common Restrictions:</h5>
        <ul>
          <li>
            <strong>Division by zero:</strong> <code>f(x) = 1/(x-3)</code> →
            Domain: all real numbers except x = 3
          </li>
          <li>
            <strong>Square roots:</strong> <code>f(x) = √(x-2)</code> → Domain:
            x ≥ 2
          </li>
          <li>
            <strong>Logarithms:</strong> <code>f(x) = ln(x)</code> → Domain: x
            &gt; 0
          </li>
        </ul>
      </div>
    </div>
  ),
}