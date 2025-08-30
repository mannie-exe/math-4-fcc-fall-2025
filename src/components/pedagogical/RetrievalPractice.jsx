import React from 'react';

const RetrievalPractice = ({ 
  questions = [], 
  answers = [],
  customInstructions = "Test your understanding without looking back at the material:" 
}) => {
  return (
    <div className="retrieval-practice">
      <h4>Retrieval Practice</h4>
      <p>{customInstructions}</p>
      
      {questions.length > 0 && (
        <ol>
          {questions.map((question, index) => (
            <li key={index}>{question}</li>
          ))}
        </ol>
      )}
      
      {answers.length > 0 && (
        <details className="answer-key">
          <summary>Click to reveal answers</summary>
          <ol>
            {answers.map((answer, index) => (
              <li key={index}>{answer}</li>
            ))}
          </ol>
        </details>
      )}
    </div>
  );
};

export default RetrievalPractice;