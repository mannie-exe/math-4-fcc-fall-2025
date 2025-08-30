import React from 'react';

const QuickReference = ({ 
  title = "Quick Reference",
  items = [],
  children 
}) => {
  return (
    <div className="quick-reference">
      <h4>{title}</h4>
      
      {children ? (
        children
      ) : (
        items.length > 0 && (
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                {typeof item === 'string' ? (
                  <span dangerouslySetInnerHTML={{ __html: item }} />
                ) : (
                  <>
                    <strong>{item.term}:</strong> {item.definition}
                  </>
                )}
              </li>
            ))}
          </ul>
        )
      )}
    </div>
  );
};

export default QuickReference;