import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

function ScrollWord({ word, range, progress, highlight }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  const y = useTransform(progress, range, [6, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className={`inline-block mr-[0.28em] will-change-transform ${
        highlight ? 'italic text-metallic-gradient pr-1.5' : ''
      }`}
    >
      {word}
    </motion.span>
  );
}

/**
 * Generates / illuminates text progressively word-by-word as the user scrolls
 * through the element's viewport range.
 */
export function ScrollRevealText({
  text,
  as: Component = 'p',
  className = '',
  highlightWords = [],
  offset = ['start 0.9', 'start 0.42'],
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  });

  const words = text.split(' ');
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <Component ref={ref} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = Math.min(1, start + 1 / Math.max(words.length * 0.55, 1));
        const cleanWord = word.replace(/[.,;:!?¿¡—-]/g, '').toLowerCase();

        return (
          <ScrollWord
            key={`${word}-${index}`}
            word={word}
            range={[start, end]}
            progress={scrollYProgress}
            highlight={highlightSet.has(cleanWord)}
          />
        );
      })}
    </Component>
  );
}
