import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const VARIANTS = {
  primary:
    'bg-gradient-to-b from-[#F2F4F8] via-[#DCE0E8] to-[#BFC5D0] text-[#08090B] hover:from-[#FFFFFF] hover:to-[#D5DAE3] border border-[#E5E9F0]/80 shadow-[0_12px_38px_-14px_rgba(229,233,240,0.45)]',
  outline:
    'bg-transparent text-[#F5F3EF] border border-[#F5F3EF]/20 hover:border-[#C8CDD6] hover:text-[#FFFFFF] hover:bg-[#C8CDD6]/10',
  ghost:
    'bg-transparent text-[#F5F3EF]/80 hover:text-[#E5E9F0] border border-transparent',
  obsidian:
    'bg-[#15171B] text-[#F5F3EF] border border-[#F5F3EF]/12 hover:border-[#C8CDD6]/60 hover:bg-[#1B1E24]',
};

const SIZES = {
  sm: 'px-5 py-2.5 text-[11px] tracking-[0.2em]',
  md: 'px-7 py-3.5 text-xs tracking-[0.22em]',
  lg: 'px-9 py-4 text-xs tracking-[0.24em]',
};

export const LuxuryButton = forwardRef(function LuxuryButton(
  {
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    disabled = false,
    type = 'button',
    onClick,
    ...props
  },
  ref
) {
  return (
    <motion.button
      ref={ref}
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { scale: 1.015 }}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden uppercase font-medium transition-all duration-300 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C8CDD6] disabled:opacity-40 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="gold-sweep-line pointer-events-none absolute inset-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[150%]"
      />
      <span className="relative z-10 inline-flex items-center gap-3">{children}</span>
    </motion.button>
  );
});
