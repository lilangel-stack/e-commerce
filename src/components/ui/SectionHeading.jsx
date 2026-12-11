import { Reveal } from '../animations/Reveal';

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
}) {
  const alignment =
    align === 'center' ? 'text-center items-center mx-auto max-w-3xl' : 'text-left items-start max-w-2xl';

  return (
    <Reveal className={`flex flex-col ${alignment} ${className}`}>
      {eyebrow && (
        <div className="flex items-center gap-3 mb-4">
          <span className="h-[1px] w-7 bg-[#C8CDD6]/70" />
          <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#C8CDD6]">
            {eyebrow}
          </span>
          {align === 'center' && <span className="h-[1px] w-7 bg-[#C8CDD6]/70" />}
        </div>
      )}
      <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-light text-[#F5F3EF] leading-[1.06] tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-sm sm:text-base font-light text-[#92949A] leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
