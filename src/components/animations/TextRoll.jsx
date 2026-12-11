export function TextRoll({ text, className = '' }) {
  const letters = Array.from(text);

  return (
    <span className={`inline-flex overflow-hidden leading-[1.3] ${className}`}>
      {letters.map((char, index) => {
        const displayChar = char === ' ' ? '\u00A0' : char;
        const delay = `${index * 22}ms`;

        return (
          <span
            key={`${char}-${index}`}
            className="relative inline-block overflow-hidden h-[1.3em]"
          >
            {/* Primary resting glyph */}
            <span
              style={{ transitionDelay: delay }}
              className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full"
            >
              {displayChar}
            </span>

            {/* Incoming rolled platinum glyph */}
            <span
              aria-hidden="true"
              style={{ transitionDelay: delay }}
              className="block absolute left-0 top-0 text-[#FFFFFF] translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
            >
              {displayChar}
            </span>
          </span>
        );
      })}
    </span>
  );
}
