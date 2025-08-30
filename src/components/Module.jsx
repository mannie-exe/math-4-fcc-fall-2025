import React from 'react';

const Module = ({ index, color, title, children, id, pageBreak = true }) => {
  return (
    <section 
      id={id} 
      style={{
        marginBottom: '4.8rem',
        padding: '2.4rem',
        borderLeft: `0.4rem solid ${color}`,
        backgroundColor: `color-mix(in oklab, ${color} 8%, white)`,
        pageBreakAfter: pageBreak ? 'always' : 'auto',
        '--module-color': color,
        '--module-bg-light': `color-mix(in oklab, ${color} 4%, white)`,
        '--module-bg-medium': `color-mix(in oklab, ${color} 8%, white)`,
        '--module-bg-heavy': `color-mix(in oklab, ${color} 12%, white)`
      }}
    >
      <h2>{index}. {title}</h2>
      {children}
    </section>
  );
};

export default Module;