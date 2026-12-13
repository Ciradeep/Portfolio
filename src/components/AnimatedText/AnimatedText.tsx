import React from 'react';
import { motion, type Variants } from 'framer-motion';
import { EASE } from '../../animations/variants';

interface Props {
  text: string;
  className?: string;
  /** Split by word (default) or by character. */
  by?: 'word' | 'char';
  delay?: number;
  stagger?: number;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  /** Animate when scrolled into view instead of on mount. */
  inView?: boolean;
  /** Class applied to each word, e.g. 'text-gradient'. */
  wordClassName?: (word: string, i: number) => string | undefined;
}

const piece: Variants = {
  hidden: { y: '110%', opacity: 0, rotateX: -60 },
  show: { y: '0%', opacity: 1, rotateX: 0, transition: { duration: 0.8, ease: EASE } },
};

/** Masked, staggered text reveal. Screen readers get the plain string. */
export const AnimatedText: React.FC<Props> = ({
  text,
  className,
  by = 'word',
  delay = 0,
  stagger = 0.06,
  as = 'span',
  inView = false,
  wordClassName,
}) => {
  const Tag = motion[as];
  const words = text.split(' ');
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.6 } }
    : { initial: 'hidden', animate: 'show' };

  return (
    <Tag
      className={className}
      aria-label={text}
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {words.map((word, wi) => (
        <span key={wi} aria-hidden="true" className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]" style={{ perspective: 600 }}>
          {by === 'word' ? (
            <motion.span variants={piece} className={`inline-block origin-bottom ${wordClassName?.(word, wi) ?? ''}`}>
              {word}
            </motion.span>
          ) : (
            [...word].map((ch, ci) => (
              <motion.span key={ci} variants={piece} className={`inline-block origin-bottom ${wordClassName?.(word, wi) ?? ''}`}>
                {ch}
              </motion.span>
            ))
          )}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </Tag>
  );
};
