# compute.py
import sys
from sympy import sympify, latex
from sympy.parsing.latex import parse_latex

def main():
    latex_input = sys.argv[1]
    try:
        expr = parse_latex(latex_input)
        result = latex(expr)
        print(result)
    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        sys.exit(1)

if __name__ == "__main__":
    main()
