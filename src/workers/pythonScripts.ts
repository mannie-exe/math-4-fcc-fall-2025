// src/workers/pythonScripts.ts

export const scripts = {
    EVALUATE_LATEX: (latex: string) => `
import json
from sympy import latex, simplify, solve, diff, integrate
from sympy.parsing.latex import parse_latex

latex_input = r'${latex}'
output = {}

try:
    expr = parse_latex(latex_input)
    
    evaluated_expr = expr.doit()
    simplified_expr = simplify(evaluated_expr)
    output['result'] = latex(simplified_expr)
    
    try:
        solutions = solve(expr)
        if solutions:
            output['solutions'] = [latex(s) for s in solutions]
    except Exception:
        pass

    try:
        derivative = diff(expr)
        output['derivative'] = latex(derivative)
    except Exception:
        pass

    try:
        integral = integrate(expr)
        output['integral'] = latex(integral)
    except Exception:
        pass

    print(json.dumps(output))

except Exception as e:
    print(json.dumps({"error": str(e)}))
`,
}
