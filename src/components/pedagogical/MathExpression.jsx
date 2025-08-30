import React from 'react';

const MathExpression = ({ children, inline = true }) => {
  const Tag = inline ? 'code' : 'div';
  
  // Helper function to safely encode mathematical expressions
  const encodeMathSymbols = (text) => {
    if (typeof text !== 'string') return text;
    
    return text
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/&(?!lt;|gt;|amp;|quot;|#)/g, '&amp;');
  };

  return (
    <Tag>
      {typeof children === 'string' ? (
        <span dangerouslySetInnerHTML={{ __html: encodeMathSymbols(children) }} />
      ) : (
        children
      )}
    </Tag>
  );
};

export default MathExpression;