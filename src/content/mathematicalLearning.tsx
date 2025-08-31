import { InfoBox, LearningObjectives } from "../components/pedagogical"

export const mathematicalLearning = {
    id: "mathematical-learning",
    title: "How to Learn Mathematics Effectively",
    content: (
        <div>
            <LearningObjectives
                moduleObjectives={[
                    "Understand that mathematical ability is grown, not innate.",
                    "Apply evidence-based study techniques like retrieval practice and spaced repetition.",
                    "Adopt a systematic workflow for solving any mathematical problem.",
                    "Develop strategies for managing mathematical anxiety.",
                ]}
            />

            <div>
                <h3>The Growth Mindset Foundation</h3>

                <h4>Your Brain on Mathematics</h4>
                <p>
                    Mathematical understanding is built through creating and
                    strengthening neural pathways. Every time you struggle with a
                    concept and push through, you're literally building brain
                    connections.{" "}
                    <strong>
                        Difficulty is not a sign you can't do math—it's a sign your
                        brain is growing.
                    </strong>
                </p>

                <h4>The Learning Process</h4>
                <ol>
                    <li>
                        <strong>Encounter:</strong> First exposure to new concept (often
                        confusing)
                    </li>
                    <li>
                        <strong>Practice:</strong> Repeated engagement with examples and
                        problems
                    </li>
                    <li>
                        <strong>Connection:</strong> Linking to previous knowledge and
                        patterns
                    </li>
                    <li>
                        <strong>Mastery:</strong> Automatic recognition and application
                    </li>
                </ol>

                <div>
                    <h5>Essential Truth: Mistakes Are Learning</h5>
                    <p>
                        Research shows students learn more from mistakes than from
                        getting problems right immediately. When you make an error:
                    </p>
                    <ul>
                        <li>
                            <strong>Pause and analyze:</strong> What went wrong? Where
                            exactly?
                        </li>
                        <li>
                            <strong>Find the pattern:</strong> Is this a common type of
                            error?
                        </li>
                        <li>
                            <strong>Fix systematically:</strong> What's the correct
                            approach?
                        </li>
                        <li>
                            <strong>Practice the correction:</strong> Reinforce the
                            right pathway
                        </li>
                    </ul>
                </div>

                <h3>Evidence-Based Study Techniques</h3>

                <h4>1. Retrieval Practice (Most Powerful)</h4>
                <p>
                    <strong>What:</strong> Testing yourself on material without looking
                    at answers first.
                </p>
                <p>
                    <strong>How:</strong> After reading a concept, close the book and
                    explain it to yourself. Try problems before looking at solutions.
                </p>
                <p>
                    <strong>Why it works:</strong> Forces your brain to actively
                    construct knowledge rather than passively recognize it.
                </p>

                <h4>Example Retrieval Practice:</h4>
                <ol>
                    <li>Read about function domain</li>
                    <li>Close book, write definition from memory</li>
                    <li>Try to solve a domain problem without looking</li>
                    <li>Check your work, identify gaps</li>
                    <li>Study gaps, then test yourself again</li>
                </ol>

                <h4>2. Spaced Repetition (Long-term Retention)</h4>
                <p>
                    <strong>What:</strong> Reviewing material at increasing intervals
                    rather than cramming.
                </p>
                <p>
                    <strong>Suggested Schedule:</strong>
                </p>
                <ul>
                    <li>
                        <strong>1 day later:</strong> Quick review of main concepts
                    </li>
                    <li>
                        <strong>1 week later:</strong> Practice 2-3 problems
                    </li>
                    <li>
                        <strong>1 month later:</strong> Mixed practice with related
                        topics
                    </li>
                </ul>

                <h4>3. Interleaving (Transfer & Flexibility)</h4>
                <p>
                    <strong>What:</strong> Mixing different types of problems rather
                    than doing all problems of one type together.
                </p>
                <p>
                    <strong>Example:</strong> Instead of doing 10 quadratic graphing
                    problems in a row, mix quadratic, linear, and absolute value
                    graphing problems.
                </p>
                <p>
                    <strong>Why:</strong> Forces you to identify which technique to use,
                    building pattern recognition.
                </p>
            </div>

            <div>
                <h3>How to Use This Compendium</h3>

                <h4>For Active Learning (First Time Through)</h4>
                <ol>
                    <li>
                        <strong>Prerequisites Check:</strong> Each module lists what you
                        need to know first
                    </li>
                    <li>
                        <strong>Read Actively:</strong> Take notes, ask yourself
                        questions
                    </li>
                    <li>
                        <strong>Study Worked Examples:</strong> Cover the solution, try
                        it yourself first
                    </li>
                    <li>
                        <strong>Practice Immediately:</strong> Do "Check Your
                        Understanding" problems
                    </li>
                    <li>
                        <strong>Connect to Previous:</strong> How does this build on
                        earlier modules?
                    </li>
                    <li>
                        <strong>Test Yourself:</strong> End-of-module problems without
                        looking back
                    </li>
                </ol>

                <h4>For Reference Use (Later Review)</h4>
                <ul>
                    <li>
                        <strong>Quick Reference Summaries:</strong> End of each module
                    </li>
                    <li>
                        <strong>Formula Cards:</strong> Essential formulas highlighted
                    </li>
                    <li>
                        <strong>Cross-References:</strong> "See also" links to related
                        concepts
                    </li>
                    <li>
                        <strong>Course Objective Mapping:</strong> Find what you need
                        for specific syllabus topics
                    </li>
                </ul>

                <h3>Problem-Solving Workflow</h3>

                <h4>The UNDERSTAND Framework</h4>
                <dl>
                    <dt>
                        <strong>U</strong> - Understand the Problem
                    </dt>
                    <dd>What exactly is being asked? What information is given?</dd>

                    <dt>
                        <strong>N</strong> - Note What You Know
                    </dt>
                    <dd>
                        List given information, identify the mathematical concept
                        involved
                    </dd>

                    <dt>
                        <strong>D</strong> - Decide on Method
                    </dt>
                    <dd>
                        Which technique or formula applies? What type of problem is
                        this?
                    </dd>

                    <dt>
                        <strong>E</strong> - Execute the Solution
                    </dt>
                    <dd>Work step-by-step, show all work clearly</dd>

                    <dt>
                        <strong>R</strong> - Review Your Answer
                    </dt>
                    <dd>
                        Does the answer make sense? Check by substituting back if
                        possible
                    </dd>

                    <dt>
                        <strong>S</strong> - Study Any Mistakes
                    </dt>
                    <dd>If wrong, identify exactly where the error occurred</dd>

                    <dt>
                        <strong>T</strong> - Transfer the Learning
                    </dt>
                    <dd>
                        How does this connect to other problems? What pattern did you
                        learn?
                    </dd>

                    <dt>
                        <strong>A</strong> - Apply to Practice
                    </dt>
                    <dd>Do similar problems to reinforce the pattern</dd>

                    <dt>
                        <strong>N</strong> - Note for Future
                    </dt>
                    <dd>Add to your understanding, update mental model</dd>

                    <dt>
                        <strong>D</strong> - Develop Confidence
                    </dt>
                    <dd>Recognize this problem type for next time</dd>
                </dl>

                <InfoBox variant="blue" title="Building Mathematical Intuition">
                    <p>
                        Intuition isn't magic—it's pattern recognition from lots of
                        practice. As you work through modules:
                    </p>
                    <ul>
                        <li>
                            <strong>Look for patterns:</strong> "This looks like..." or
                            "This is similar to..."
                        </li>
                        <li>
                            <strong>Build mental models:</strong> Visualize what
                            functions "do"
                        </li>
                        <li>
                            <strong>Connect to reality:</strong> How does this apply to
                            real situations?
                        </li>
                        <li>
                            <strong>Predict before solving:</strong> What should the
                            answer look like?
                        </li>
                    </ul>
                </InfoBox>

                <h3>Managing Mathematical Anxiety</h3>

                <h4>Normal Feelings, Effective Responses</h4>
                <table className="full-width-table">
                    <thead>
                        <tr>
                            <th>When You Feel...</th>
                            <th>Remember...</th>
                            <th>Action to Take</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>"This is too hard"</td>
                            <td>Challenge means growth</td>
                            <td>Break problem into smaller steps</td>
                        </tr>
                        <tr>
                            <td>"I'm not a math person"</td>
                            <td>No such thing exists</td>
                            <td>Focus on one concept at a time</td>
                        </tr>
                        <tr>
                            <td>"I'll never get this"</td>
                            <td>Yet. You won't get this yet.</td>
                            <td>Review prerequisites, get help</td>
                        </tr>
                        <tr>
                            <td>"I'm making too many mistakes"</td>
                            <td>Mistakes are learning opportunities</td>
                            <td>Analyze errors systematically</td>
                        </tr>
                    </tbody>
                </table>

                <h4>Practical Stress Management</h4>
                <ul>
                    <li>
                        <strong>Take breaks:</strong> 25 minutes focused work, 5 minute
                        break
                    </li>
                    <li>
                        <strong>Get enough sleep:</strong> Your brain consolidates
                        learning during sleep
                    </li>
                    <li>
                        <strong>Stay physically active:</strong> Exercise improves
                        cognitive function
                    </li>
                    <li>
                        <strong>Ask for help:</strong> Collaboration enhances
                        understanding
                    </li>
                </ul>

                <h3>Your Learning Journey Map</h3>

                <h4>Module Progression Strategy</h4>
                <p>
                    This compendium builds systematically. Each phase prepares you for
                    the next:
                </p>

                <ul>
                    <li>
                        <strong>Phase 1:</strong> Computational foundations (the tools)
                    </li>
                    <li>
                        <strong>Phase 2:</strong> Functional thinking (the framework)
                    </li>
                    <li>
                        <strong>Phase 3:</strong> Trigonometric systems (periodic
                        patterns)
                    </li>
                    <li>
                        <strong>Phase 4:</strong> Multi-dimensional integration (complex
                        systems)
                    </li>
                    <li>
                        <strong>Phase 5:</strong> Real-world applications (putting it
                        all together)
                    </li>
                </ul>

                <p>
                    <strong>Trust the process.</strong> Even when a later concept seems
                    unrelated, the groundwork is being laid. Functions prepare you for
                    trigonometry, algebra prepares you for functions, arithmetic
                    prepares you for algebra.
                </p>

                <InfoBox variant="green" title="Your Success Commitment">
                    <p>
                        Mathematical success comes from consistent application of
                        effective strategies, not from innate talent. By using the
                        evidence-based techniques in this module, you're giving yourself
                        the best possible foundation for learning Pre-Calculus.
                    </p>
                    <p>
                        <strong>
                            You can do this. The research proves it. Now let's begin.
                        </strong>
                    </p>
                </InfoBox>
            </div>
        </div>
    ),
}
