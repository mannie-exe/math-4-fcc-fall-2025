import React from 'react';

const WorkedExample = ({ 
  title, 
  problem, 
  steps = [], 
  children 
}) => {
  return (
    <div className="worked-example">
      <h4>{title}</h4>
      {problem && <p><strong>{problem}</strong></p>}
      
      {children ? (
        children
      ) : (
        steps.length > 0 && (
          <div className="solution-steps">
            {steps.map((step, index) => (
              <p key={index}>
                <strong>Step {index + 1}:</strong> {step}
              </p>
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default WorkedExample;