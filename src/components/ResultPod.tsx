// src/components/ResultPod.tsx
import React from 'react';

interface ResultPodProps {
  title: string;
  children: React.ReactNode;
}

const ResultPod = ({ title, children }: ResultPodProps) => {
  return (
    <div className="result-pod">
      <h6 className="pod-title">{title}</h6>
      <div className="pod-content">
        {children}
      </div>
    </div>
  );
};

export default ResultPod;
