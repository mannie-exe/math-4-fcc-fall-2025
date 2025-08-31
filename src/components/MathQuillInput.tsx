// src/components/MathQuillInput.tsx
import { useEffect, useRef } from "react"
import "mathquill/build/mathquill.css"

// MathQuill is loaded via a script tag and attaches to the window.
declare global {
    interface Window {
        MathQuill: any
    }
}

interface MathQuillInputProps {
    latex: string
    onChange: (latex: string) => void
}

const MathQuillInput = ({ latex, onChange }: MathQuillInputProps) => {
    const mathFieldRef = useRef<HTMLSpanElement>(null)
    const mqInstanceRef = useRef<any>(null)

    useEffect(() => {
        if (mathFieldRef.current && window.MathQuill) {
            const MQ = window.MathQuill.getInterface(2)
            const mqInstance = MQ.MathField(mathFieldRef.current, {
                leftRightIntoCmdGoes: "up",
                handlers: {
                    edit: () => {
                        if (mqInstanceRef.current) {
                            onChange(mqInstanceRef.current.latex())
                        }
                    },
                },
            })
            mqInstanceRef.current = mqInstance
        }

        return () => {
            if (mqInstanceRef.current) {
                mqInstanceRef.current.revert()
                mqInstanceRef.current = null
            }
        }
    }, [onChange])

    useEffect(() => {
        if (mqInstanceRef.current && mqInstanceRef.current.latex() !== latex) {
            mqInstanceRef.current.latex(latex)
        }
    }, [latex])

    return <span ref={mathFieldRef} className="mathquill-input-field"></span>
}

export default MathQuillInput
