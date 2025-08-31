# CSS Architecture - Semantic Modularization

## Overview

This directory implements a semantic CSS architecture that aligns styling with React component semantics, separating global/page-level styles from component-specific styling for better build-time and runtime performance.

## Architecture Philosophy

### Global vs Component Separation

- **Global styles**: Applied at page/document level, affect runtime behavior
- **Component styles**: Tied to specific React components, enable modular reuse
- **Atomic utilities**: Reusable design primitives for composition

## File Organization

### Foundation Layer

```
variables.css     → Design tokens, CSS custom properties
global.css        → Page-level document foundation & global typography
```

### Component Systems

```
layout-components.css       → Flexbox, grid, and layout composition
pedagogical-components.css  → Educational content components
borders.css                → Atomic border utilities
typography.css             → Text utility classes & math typography
```

### Execution Context

```
responsive.css    → Media queries and viewport adaptation
print.css        → Print-specific optimizations
```

### Legacy (Deprecated)

```
layout.css       → Migrated to layout-components.css
components.css   → Migrated to pedagogical-components.css
```

## Semantic Alignment

### React Component → CSS Class Mapping

**Pedagogical Components:**

- `LearningObjectives` → `.learning-objectives`
- `WorkedExample` → `.worked-example`
- `RetrievalPractice` → `.retrieval-practice`
- `QuickReference` → `.quick-reference`
- `StudyTips` → `.study-tips`
- `InfoBox` → `.info-box`, `.info-box-{variant}`
- `ReferenceTable` → `.full-width-table`

**Layout Components:**

- Flexbox utilities → `.col-1`, `.col-2`, `.col-3`, `.col-4`
- Layout modifiers → `.wide`, `.narrow`, `.dominant`
- Grid systems → `.auto-grid`
- Content grouping → `.concept-group`, `.example-cluster`, `.method-block`

## Build-Time Benefits

### Single Source of Truth

- Component styling centralized in semantically named files
- Global styles clearly separated from component styles
- No duplication between files

### Performance Optimization

- Smaller CSS bundles through eliminated duplication
- Better CSS tree-shaking potential
- Runtime-specific optimizations isolated

### Maintainability

- React component changes → corresponding CSS file updates
- Clear separation of concerns
- Predictable style location for any given component

## Runtime Benefits

### Semantic CSS Loading

```css
/* Foundation loads first */
@import "variables.css";
@import "global.css";

/* Component systems load in dependency order */
@import "layout-components.css";
@import "pedagogical-components.css";

/* Context optimizations load last */
@import "responsive.css";
@import "print.css";
```

### Component Alignment

Every React component has a corresponding CSS class with the same semantic meaning:

- `<LearningObjectives>` component uses `.learning-objectives` styles
- `<WorkedExample>` component uses `.worked-example` styles
- Component props can influence styling through CSS variables

## Migration Path

### Phase 1: Foundation (✅ Complete)

- Created global.css with page-level styles
- Extracted component styles to semantic files
- Updated import hierarchy

### Phase 2: Component Alignment (✅ Complete)

- Aligned CSS classes with React component names
- Moved pedagogical styles to pedagogical-components.css
- Moved layout styles to layout-components.css

### Phase 3: Legacy Cleanup (Next)

- Remove deprecated layout.css and components.css
- Consolidate any remaining utility classes
- Validate complete build/runtime functionality

## Usage Examples

### Global/Page-Level Styling

```css
/* In global.css - affects entire document */
body {
    font-family: var(--font-family-primary);
    color: var(--color-text);
}

h1,
h2,
h3 {
    /* Document-wide typography hierarchy */
}
```

### Component-Specific Styling

```css
/* In pedagogical-components.css - tied to React components */
.learning-objectives {
    padding: var(--spacing-md);
    background-color: var(--module-bg-light);
    /* Styles specifically for LearningObjectives component */
}
```

### Atomic Utilities

```css
/* In layout-components.css - composable layout primitives */
.col-2 {
    display: flex;
    flex-direction: row;
    /* Reusable layout pattern */
}
```

This architecture ensures that styling changes correspond directly to component modifications, creating a maintainable and semantically consistent system.
