import React from 'react';

const StudyTips = ({ 
  title = "Study Tips",
  tips = [],
  children 
}) => {
  return (
    <div className="study-tips">
      <h4>{title}</h4>
      
      {children ? (
        children
      ) : (
        tips.length > 0 && (
          <ul>
            {tips.map((tip, index) => (
              <li key={index}>
                {typeof tip === 'string' ? (
                  <span dangerouslySetInnerHTML={{ __html: tip }} />
                ) : (
                  <>
                    <strong>{tip.category}:</strong> {tip.advice}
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

export default StudyTips;