import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { useUIStore } from '../../store/useUIStore';

export function CustomTextCursor() {
  const cursorLabel = useUIStore((state) => state.cursorLabel);
  const setCursorLabel = useUIStore((state) => state.setCursorLabel);
  const { pathname } = useLocation();
  const [enabled, setEnabled] = useState(false);

  const mouseX = useMotionValue(-120);
  const mouseY = useMotionValue(-120);

  const springX = useSpring(mouseX, { stiffness: 480, damping: 34, mass: 0.32 });
  const springY = useSpring(mouseY, { stiffness: 480, damping: 34, mass: 0.32 });

  useEffect(() => {
    setCursorLabel(null);
  }, [pathname, setCursorLabel]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => setEnabled(finePointer.matches);
    updateEnabled();
    finePointer.addEventListener('change', updateEnabled);

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      finePointer.removeEventListener('change', updateEnabled);
      window.removeEventListener('pointermove', onMove);
    };
  }, [mouseX, mouseY]);

  if (!enabled || typeof document === 'undefined') return null;

  return createPortal(
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[998] -translate-x-1/2 -translate-y-1/2 hidden md:block"
    >
      <AnimatePresence>
        {cursorLabel && (
          <motion.div
            key={cursorLabel}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-black border border-[#F5F3EF]/20 shadow-[0_10px_28px_rgba(0,0,0,0.85)]"
          >
            <span className="font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-[#F5F3EF] pl-[0.22em]">
              {cursorLabel}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>,
    document.body
  );
}
