// src/components/MathQuillInput.tsx
import { useEffect, useRef } from 'react';
import 'mathquill/build/mathquill.css';

// MathQuill is loaded via a script tag in index.html, which attaches it to the window.
declare global {
  interface Window {
    MathQuill: any;
  }
}

interface MathQuillInputProps {
  latex: string;
  onChange: (latex: string) => void;
}

const MathQuillInput = ({ latex, onChange }: MathQuillInputProps) => {
  const mathFieldRef = useRef<HTMLSpanElement>(null);
  const mqInstanceRef = useRef<any>(null);

  // 1. Initialize the MathQuill field on component mount
  useEffect(() => {
    if (mathFieldRef.current && window.MathQuill) {
      const MQ = window.MathQuill.getInterface(2);
      const mqInstance = MQ.MathField(mathFieldRef.current, {
        // Recommended config for better navigation
        leftRightIntoCmdGoes: 'up',
        // Handler to update parent state
        handlers: {
          edit: () => {
            if (mqInstanceRef.current) {
              onChange(mqInstanceRef.current.latex());
            }
          },
        },
      });
      mqInstanceRef.current = mqInstance;
    }

    // Cleanup on unmount
    return () => {
        if (mqInstanceRef.current) {
            mqInstanceRef.current.revert();
            mqInstanceRef.current = null;
        }
    };
  }, [onChange]);

  // 2. Synchronize the field ONLY when the external prop changes
  useEffect(() => {
    if (mqInstanceRef.current && mqInstanceRef.current.latex() !== latex) {
        // This check prevents the re-render feedback loop.
        // It only updates the field if the change came from outside,
        // not from the user's own typing.
        mqInstanceRef.current.latex(latex);
    }
  }, [latex]);

  return (
    <span ref={mathFieldRef} className="mathquill-input-field"></span>
  );
};

export default MathQuillInput;
