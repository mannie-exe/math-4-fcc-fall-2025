import React from 'react';

const InfoBox = ({ 
  variant = 'blue', // 'blue', 'yellow', 'green'
  title,
  children 
}) => {
  return (
    <div className={`info-box info-box-${variant}`}>
      {title && <h5>{title}</h5>}
      {children}
    </div>
  );
};

export default InfoBox;