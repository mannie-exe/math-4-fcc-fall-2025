# Pedagogical Components - DRY Architecture for Educational Content

## Overview

This directory contains reusable React components that abstract common pedagogical patterns found throughout the MATH-4 content modules. These components implement single-source-of-truth principles to eliminate HTML/semantic markup repetition while maintaining consistent educational structure.

## Component Architecture

### Core Components

#### `LearningObjectives`

Standardizes course objective alignment and module learning outcomes.

```jsx
<LearningObjectives
    courseObjectives={[{ number: 1, description: "Apply order of operations..." }]}
    moduleObjectives={[
        "Master correct order of operations",
        "Apply sign rules for negative numbers",
    ]}
/>
```

#### `WorkedExample`

Provides structured step-by-step problem solutions.

```jsx
<WorkedExample
    title="Complex Order of Operations"
    problem="Evaluate: 3 + 2(5 - 1)² ÷ 4"
    steps={["Parentheses first: 5 - 1 = 4", "Exponents next: 4² = 16"]}
/>
```

#### `RetrievalPractice`

Implements evidence-based self-testing with hidden answer keys.

```jsx
<RetrievalPractice
    questions={["Evaluate: 4 + 3 × 2²"]}
    answers={["16"]}
    customInstructions="Custom instruction text"
/>
```

#### `QuickReference`

Creates consistent summary sections for formulas and key concepts.

```jsx
<QuickReference items={["<strong>Term:</strong> Definition", "Simple string item"]} />
```

#### `StudyTips`

Standardizes evidence-based learning strategy recommendations.

```jsx
<StudyTips
    tips={[
        "<strong>Category:</strong> Specific advice",
        "General tip without category",
    ]}
/>
```

#### `InfoBox`

Provides semantic highlighting for important insights and connections.

```jsx
<InfoBox variant="blue" title="Common Student Question">
    <p>Answer content...</p>
</InfoBox>
```

#### `ReferenceTable`

Standardizes table structure for comparison and reference data.

```jsx
<ReferenceTable
    headers={["Function", "Domain", "Range"]}
    rows={[
        ["f(x) = x²", "All reals", "y ≥ 0"],
        ["f(x) = √x", "x ≥ 0", "y ≥ 0"],
    ]}
/>
```

#### `MathExpression`

Safely handles mathematical expressions with proper HTML entity encoding.

```jsx
<MathExpression>x < 5</MathExpression>
```

## Benefits Achieved

### DRY Principles Implementation

- **Single Source of Truth**: All pedagogical patterns defined once
- **Semantic Consistency**: Uniform structure across all content modules
- **Maintenance Efficiency**: Changes to pedagogical structure require only component updates

### Performance Optimization

- **Reduced Bundle Size**: Eliminated redundant HTML/CSS patterns
- **Component Reuse**: React optimization through component memoization
- **Build Efficiency**: Consistent component structure enables better optimization

### Content Quality Improvements

- **Standardized Structure**: Every module follows proven pedagogical patterns
- **Type Safety**: Component props provide clear content structure
- **HTML Entity Safety**: Automatic encoding prevents JSX build errors

## Usage Patterns

### Standard Module Enhancement

```jsx
import {
  LearningObjectives,
  WorkedExample,
  RetrievalPractice,
  QuickReference,
  StudyTips
} from '../components/pedagogical';

export const moduleContent = {
  content: (
    <div>
      <LearningObjectives courseObjectives={...} moduleObjectives={...} />

      {/* Core content goes here */}

      <WorkedExample title="..." problem="..." steps={[...]} />
      <RetrievalPractice questions={[...]} answers={[...]} />
      <QuickReference items={[...]} />
      <StudyTips tips={[...]} />
    </div>
  )
};
```

### Advanced Integration

```jsx
// Complex worked example with custom content
<WorkedExample title="Advanced Problem">
  <div className="solution-steps">
    <p>Custom step format...</p>
    <MathExpression>x² + 2x < 5</MathExpression>
  </div>
</WorkedExample>

// Info box with mathematical content
<InfoBox variant="yellow" title="Important Connection">
  <p>Content with <MathExpression inline>a > b</MathExpression></p>
</InfoBox>
```

## Migration Strategy

The component system has been implemented with backward compatibility:

1. Original HTML structures remain functional
2. New components can be adopted incrementally
3. Build system supports both approaches during transition
4. Full migration provides maximum benefits

## Future Enhancements

- **Interactive Elements**: Add dynamic mathematical expressions
- **Accessibility**: Enhanced screen reader support for mathematical content
- **Theming**: Component-level styling customization
- **Analytics**: Learning engagement tracking through component interactions
