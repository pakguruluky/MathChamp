import React from "react";

interface MathRendererProps {
  text: string;
  className?: string;
}

export default function MathRenderer({ text, className = "" }: MathRendererProps) {
  if (!text) return null;

  // Split the text by "$" to separate math notation from regular text
  const parts = text.split("$");

  return (
    <span className={`leading-relaxed text-slate-700 ${className}`}>
      {parts.map((part, index) => {
        const isMath = index % 2 === 1;

        if (isMath) {
          // Format basic LaTeX notation into clean HTML
          let formatted = part;

          // Replace operations and relations
          formatted = formatted.replace(/\\times/g, " × ");
          formatted = formatted.replace(/\\div/g, " ÷ ");
          formatted = formatted.replace(/\\neq/g, " ≠ ");
          formatted = formatted.replace(/\\le/g, " ≤ ");
          formatted = formatted.replace(/\\ge/g, " ≥ ");
          formatted = formatted.replace(/\\pm/g, " ± ");
          formatted = formatted.replace(/\\approx/g, " ≈ ");
          formatted = formatted.replace(/\\infty/g, " ∞ ");
          formatted = formatted.replace(/\\cdot/g, " · ");

          // Replace greek letters
          formatted = formatted.replace(/\\alpha/g, "α");
          formatted = formatted.replace(/\\beta/g, "β");
          formatted = formatted.replace(/\\gamma/g, "γ");
          formatted = formatted.replace(/\\theta/g, "θ");
          formatted = formatted.replace(/\\pi/g, "π");
          formatted = formatted.replace(/\\sigma/g, "σ");
          formatted = formatted.replace(/\\delta/g, "δ");
          formatted = formatted.replace(/\\Delta/g, "Δ");

          // Render exponents: e.g. x^2 -> x² or generic x^{y} -> x<sup>y</sup>
          formatted = formatted.replace(/\^([0-9a-zA-Z+-]+)/g, "<sup>$1</sup>");
          formatted = formatted.replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>");

          // Render subscripts: e.g. a_n -> a<sub>n</sub> or a_{n} -> a<sub>n</sub>
          formatted = formatted.replace(/_([0-9a-zA-Z+-]+)/g, "<sub>$1</sub>");
          formatted = formatted.replace(/_\{([^}]+)\}/g, "<sub>$1</sub>");

          // Render square root: e.g. \sqrt{x} -> <span class="border-t border-slate-800 font-sans">√x</span>
          formatted = formatted.replace(/\\sqrt\{([^}]+)\}/g, '<span class="font-sans">√</span><span class="border-t border-current px-0.5">$1</span>');
          formatted = formatted.replace(/\\sqrt\s*([0-9a-zA-Z]+)/g, '<span class="font-sans">√</span><span class="border-t border-current px-0.5">$1</span>');

          // Render fractions safely without infinite loop risk
          let fracLimit = 10;
          while (formatted.includes("\\frac{") && fracLimit > 0) {
            fracLimit--;
            const newFormatted = formatted.replace(
              /\\frac\{([^}]+)\}\{([^}]+)\}/g,
              '<span class="inline-flex flex-col text-center align-middle mx-1 text-[0.85em] leading-none"><span class="border-b border-current pb-0.5">$1</span><span class="pt-0.5">$2</span></span>'
            );
            if (newFormatted === formatted) {
              // If regex couldn't replace anything (e.g. malformed or incomplete \frac{), strip \frac{ to prevent stuck loop
              formatted = formatted.replace(/\\frac\{([^}]+)\}/g, '$1').replace(/\\frac/g, '');
              break;
            }
            formatted = newFormatted;
          }

          // Strip any remaining curly braces or unparsed LaTeX commands
          formatted = formatted.replace(/\\quad/g, "   ");
          formatted = formatted.replace(/\\qquad/g, "     ");
          formatted = formatted.replace(/\\{/g, "{").replace(/\\}/g, "}");

          return (
            <span
              key={index}
              className="inline-block font-serif italic text-amber-900 bg-amber-50/50 px-1 rounded font-semibold text-lg"
              dangerouslySetInnerHTML={{ __html: formatted }}
            />
          );
        } else {
          return <React.Fragment key={index}>{part}</React.Fragment>;
        }
      })}
    </span>
  );
}
