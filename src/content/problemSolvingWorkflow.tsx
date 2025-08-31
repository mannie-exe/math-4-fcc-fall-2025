import {
    LearningObjectives,
    RetrievalPractice,
    QuickReference,
    StudyTips,
    InfoBox,
} from "../components/pedagogical"

export const problemSolvingWorkflow = {
    id: "problem-solving-workflow",
    title: "Step-by-Step Problem Solving Workflow",
    content: (
        <div>
            <LearningObjectives
                courseObjectives={[
                    {
                        number: 0,
                        description:
                            "This systematic approach applies to every mathematical problem",
                    },
                ]}
                moduleObjectives={[
                    "Apply a systematic approach to any mathematical problem",
                    "Identify problem types quickly and accurately",
                    "Choose appropriate solution methods efficiently",
                    "Check your work systematically to catch errors",
                    "Build confidence through structured problem-solving",
                ]}
            />

            <div>
                <div>
                    <h3>The Universal Algebra Workflow</h3>
                    <p>
                        <strong>
                            Use this systematic approach for any algebraic problem:
                        </strong>
                    </p>
                    <ol>
                        <li>
                            <strong>Read carefully:</strong> What are we solving for?
                        </li>
                        <li>
                            <strong>Identify the type:</strong> Linear? Quadratic?
                            System?
                        </li>
                        <li>
                            <strong>Choose method:</strong> Use decision trees from
                            previous sections
                        </li>
                        <li>
                            <strong>Execute systematically:</strong> One step at a time
                        </li>
                        <li>
                            <strong>Check your work:</strong> Substitute back into
                            original
                        </li>
                        <li>
                            <strong>Verify reasonableness:</strong> Does the answer make
                            sense?
                        </li>
                    </ol>

                    <InfoBox
                        variant="blue"
                        title='Common Student Question: "Where do I even start?"'>
                        <p>
                            <strong>Answer:</strong> Always start with Step 1 - identify
                            what type of problem you have. Once you know the pattern,
                            the method follows automatically from our decision trees!
                        </p>
                    </InfoBox>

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
                    <p>
                        <strong>Problem:</strong> Solve <code>2x² - 8 = 0</code>
                    </p>

                    <h4>Step 1: Read carefully</h4>
                    <p>
                        We need to find the value(s) of x that make this equation true.
                    </p>

                    <h4>Step 2: Identify the type</h4>
                    <p>I see x² but no middle term → Simple Quadratic</p>

                    <h4>Step 3: Choose method</h4>
                    <p>No middle term means Square Root Method</p>

                    <h4>Step 4: Execute systematically</h4>
                    <ol>
                        <li>
                            <code>2x² - 8 = 0</code>
                        </li>
                        <li>
                            <code>2x² = 8</code> (add 8 to both sides)
                        </li>
                        <li>
                            <code>x² = 4</code> (divide both sides by 2)
                        </li>
                        <li>
                            <code>x = ±2</code> (take square root of both sides)
                        </li>
                    </ol>

                    <h4>Step 5: Check your work</h4>
                    <p>
                        Check x = 2: <code>2(2)² - 8 = 2(4) - 8 = 8 - 8 = 0</code> ✓
                    </p>
                    <p>
                        Check x = -2: <code>2(-2)² - 8 = 2(4) - 8 = 8 - 8 = 0</code> ✓
                    </p>

                    <h4>Step 6: Verify reasonableness</h4>
                    <p>
                        Both positive and negative solutions make sense for a quadratic.
                        Answer: x = 2 or x = -2
                    </p>
                </div>
            </div>

            <div>
                <div>
                    <h3>Common Mistake Prevention Checklist</h3>
                    <p>
                        <strong>Before you submit your answer, check:</strong>
                    </p>
                    <ul>
                        <li>□ Did I move terms correctly when rearranging?</li>
                        <li>□ Did I distribute negative signs properly?</li>
                        <li>□ Did I check both solutions for quadratics?</li>
                        <li>□ Did I simplify radicals completely?</li>
                        <li>
                            □ Did I flip inequality signs when dividing by negatives?
                        </li>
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

                    <InfoBox
                        variant="yellow"
                        title="Remember: Mistakes Are Learning Tools!">
                        <p>
                            Every wrong answer teaches you something. When you make an
                            error:
                        </p>
                        <ol>
                            <li>Don't erase it immediately</li>
                            <li>Figure out exactly where you went wrong</li>
                            <li>Understand why that step was incorrect</li>
                            <li>Practice the correct version</li>
                        </ol>
                    </InfoBox>
                </div>

                <div>
                    <h3>Time Management Tips</h3>
                    <h4>For Tests and Homework</h4>
                    <ul>
                        <li>
                            <strong>Easy problems first:</strong> Build confidence and
                            momentum
                        </li>
                        <li>
                            <strong>Skip and return:</strong> Don't get stuck on one
                            difficult problem
                        </li>
                        <li>
                            <strong>Show your work:</strong> Partial credit is valuable
                        </li>
                        <li>
                            <strong>Leave time to check:</strong> Verification catches
                            most errors
                        </li>
                    </ul>

                    <h4>Practice Session Structure</h4>
                    <ol>
                        <li>
                            <strong>Warm up (5 min):</strong> Review key formulas
                        </li>
                        <li>
                            <strong>Practice (20 min):</strong> Work through problems
                            systematically
                        </li>
                        <li>
                            <strong>Review (5 min):</strong> Identify what you learned
                        </li>
                    </ol>

                    <h3>Building Mathematical Confidence</h3>
                    <p>
                        <strong>Growth Mindset Reminders:</strong>
                    </p>
                    <ul>
                        <li>
                            "I don't understand this <em>yet</em>"
                        </li>
                        <li>"Mistakes help me learn better"</li>
                        <li>"I can improve with practice and strategy"</li>
                        <li>"Every expert was once a beginner"</li>
                    </ul>

                    <p>
                        <strong>Celebrate Progress:</strong>
                    </p>
                    <ul>
                        <li>Notice when problems become easier</li>
                        <li>Track how many steps you can do without looking</li>
                        <li>Appreciate when you catch your own mistakes</li>
                        <li>Value understanding over just getting the right answer</li>
                    </ul>
                </div>
            </div>

            <RetrievalPractice
                questions={[
                    "What are the 6 steps of the Universal Algebra Workflow?",
                    "How do you identify a simple quadratic equation?",
                    "What's the first action for a linear equation?",
                    "Why is checking your work important?",
                ]}
                answers={[
                    "Read, Identify, Choose method, Execute, Check, Verify reasonableness",
                    "Look for x² but no middle x term",
                    "Isolate the variable",
                    "Catches calculation errors and confirms the solution is correct",
                ]}
            />

            <QuickReference
                items={[
                    {
                        term: "Workflow",
                        definition:
                            "Read → Identify → Choose → Execute → Check → Verify",
                    },
                    {
                        term: "Problem ID",
                        definition: "Look for highest power and special forms",
                    },
                    {
                        term: "When Stuck",
                        definition:
                            "Back to basics, change perspective, work backwards",
                    },
                    {
                        term: "Growth Mindset",
                        definition:
                            '"I don\'t understand this yet" + mistakes = learning',
                    },
                ]}
            />

            <StudyTips
                tips={[
                    {
                        category: "Practice Identification",
                        advice: "Spend time recognizing problem types",
                    },
                    {
                        category: "Show Work",
                        advice: "Step-by-step solutions catch errors and get partial credit",
                    },
                    {
                        category: "Use Checklist",
                        advice: "Review the mistake prevention list before submitting",
                    },
                    {
                        category: "Build Confidence",
                        advice: "Start with easier problems to build momentum",
                    },
                ]}
            />
        </div>
    ),
}
