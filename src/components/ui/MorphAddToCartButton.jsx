import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

export function MorphAddToCartButton({ onAdd }) {
  const [phase, setPhase] = useState('idle'); // 'idle' | 'loading' | 'approved'
  const timersRef = useRef([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => clearTimeout(id));
    };
  }, []);

  const handleClick = () => {
    if (phase !== 'idle') return;
    setPhase('loading');

    const t1 = setTimeout(() => {
      onAdd?.();
      setPhase('approved');
    }, 680);

    const t2 = setTimeout(() => {
      setPhase('idle');
    }, 2350);

    timersRef.current = [t1, t2];
  };

  const isGold = phase === 'loading' || phase === 'approved';
  const isCircle = phase === 'loading' || phase === 'approved';

  return (
    <div className="flex-1 flex items-center justify-center min-h-[52px]">
      <motion.button
        type="button"
        onClick={handleClick}
        aria-busy={phase === 'loading'}
        disabled={phase !== 'idle'}
        initial={false}
        animate={{
          width: isCircle ? 52 : '100%',
          scale: phase === 'approved' ? [1, 1.09, 1] : 1,
          borderRadius: 9999,
          background: isGold
            ? 'linear-gradient(135deg, #F6E4B0 0%, #D4AF6A 52%, #A67E38 100%)'
            : 'linear-gradient(180deg, #F2F4F8 0%, #DCE0E8 52%, #BFC5D0 100%)',
          borderColor: isGold
            ? 'rgba(246, 228, 176, 0.95)'
            : 'rgba(229, 233, 240, 0.85)',
          boxShadow: isGold
            ? '0 0 36px -4px rgba(212, 175, 106, 0.78)'
            : '0 10px 30px -14px rgba(229, 233, 240, 0.42)',
        }}
        whileHover={phase === 'idle' ? { scale: 1.015 } : undefined}
        whileTap={phase === 'idle' ? { scale: 0.98 } : undefined}
        transition={{
          width: { type: 'spring', stiffness: 320, damping: 28 },
          scale: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
          background: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
          borderColor: { duration: 0.4 },
          boxShadow: { duration: 0.4 },
        }}
        className="group relative h-[52px] flex items-center justify-center overflow-hidden border-2 text-[#08090B] uppercase font-medium tracking-[0.22em] text-xs focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF6A]"
      >
        {/* Subtle metallic shimmer sweep in idle */}
        {phase === 'idle' && (
          <span
            aria-hidden="true"
            className="gold-sweep-line pointer-events-none absolute inset-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent -translate-x-[150%]"
          />
        )}

        <AnimatePresence mode="wait" initial={false}>
          {phase === 'idle' && (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 inline-flex items-center gap-2.5 whitespace-nowrap px-6"
            >
              <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.7} />
              <span>Agregar al Carrito</span>
            </motion.span>
          )}

          {phase === 'loading' && (
            <motion.span
              key="loading"
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.55 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 flex items-center justify-center"
              aria-label="Agregando al carrito"
            >
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 0.72, repeat: Infinity, ease: 'linear' }}
                className="block h-5 w-5 rounded-full border-2 border-[#08090B]/25 border-t-[#08090B]"
              />
            </motion.span>
          )}

          {phase === 'approved' && (
            <motion.span
              key="approved"
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.65 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex items-center justify-center"
              aria-label="Agregado al carrito"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-6 w-6 text-[#08090B]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <motion.path
                  d="M5 12.5L9.8 17.2L19 7.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
