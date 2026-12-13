import React, { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';
import { usePrefersReducedMotion } from '../../lib/hooks';

/** Counts from 0 to `to` when scrolled into view. */
export const CountUp: React.FC<{ to: number; suffix?: string; className?: string; duration?: number }> = ({ to, suffix = '', className, duration = 1.6 }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduced) {
      el.textContent = `${to}${suffix}`;
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, to, suffix, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      0{suffix}
    </span>
  );
};
