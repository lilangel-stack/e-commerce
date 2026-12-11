import { useState, useEffect, useRef } from 'react';

export function useScrollPosition(threshold = 32) {
  const [state, setState] = useState({ scrolled: false, hidden: false });
  const lastYRef = useRef(0);

  useEffect(() => {
    let ticking = false;
    lastYRef.current = window.scrollY;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = Math.max(0, window.scrollY);
          const delta = currentY - lastYRef.current;
          const scrolled = currentY > threshold;

          setState((prev) => {
            if (currentY < 72) {
              return prev.scrolled === scrolled && !prev.hidden
                ? prev
                : { scrolled, hidden: false };
            }
            if (delta > 10 && !prev.hidden) {
              return { scrolled, hidden: true };
            }
            if (delta < -8 && prev.hidden) {
              return { scrolled, hidden: false };
            }
            if (prev.scrolled !== scrolled) {
              return { ...prev, scrolled };
            }
            return prev;
          });

          if (Math.abs(delta) > 6) {
            lastYRef.current = currentY;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  return state;
}
