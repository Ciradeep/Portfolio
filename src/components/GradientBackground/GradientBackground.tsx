import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '../../lib/hooks';

interface Props {
  /** Page index: shifts where the light falls so each page feels distinct. */
  variant: number;
}

/** Soft white light pools that drift slowly. */
const LIGHTS = [
  { size: 'w-[70vw] h-[70vw] max-w-[900px] max-h-[900px]', alpha: 0.09, path: { x: [0, 60, -30, 0], y: [0, 30, 70, 0] }, dur: 28 },
  { size: 'w-[55vw] h-[55vw] max-w-[760px] max-h-[760px]', alpha: 0.06, path: { x: [0, -70, -10, 0], y: [0, -50, 30, 0] }, dur: 34 },
  { size: 'w-[45vw] h-[45vw] max-w-[640px] max-h-[640px]', alpha: 0.045, path: { x: [0, 50, -60, 0], y: [0, -40, -10, 0] }, dur: 40 },
];

/** Where each light sits, per page variant (left, top). */
const ANCHORS: [string, string][][] = [
  [['-15%', '-25%'], ['60%', '25%'], ['20%', '70%']],
  [['55%', '-20%'], ['-20%', '35%'], ['60%', '75%']],
  [['20%', '-30%'], ['70%', '45%'], ['-10%', '65%']],
];

/**
 * Fixed monochrome ambient layer: deep black, a soft overhead white light,
 * slowly drifting grey light pools, a masked grid, a cursor spotlight and a
 * vignette. The noise texture comes from the `.noise` class on the app root.
 */
export const GradientBackground: React.FC<Props> = ({ variant }) => {
  const reduced = usePrefersReducedMotion();
  const spot = useRef<HTMLDivElement>(null);
  const anchors = ANCHORS[variant % ANCHORS.length];

  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return;
    let raf = 0;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 3;
    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!raf) {
        raf = requestAnimationFrame(() => {
          raf = 0;
          spot.current?.style.setProperty('--mx', `${x}px`);
          spot.current?.style.setProperty('--my', `${y}px`);
        });
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-ink">
      {/* subtle vertical grey falloff */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0d0d0d_0%,#050505_45%,#080808_100%)]" />
      {/* overhead key light */}
      <div className="absolute left-1/2 top-[-30vh] h-[70vh] w-[110vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_center,rgb(255_255_255/0.09),transparent_65%)]" />

      {LIGHTS.map((l, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${l.size}`}
          initial={false}
          animate={{ left: anchors[i][0], top: anchors[i][1], ...(reduced ? {} : l.path) }}
          transition={{
            left: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
            top: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
            x: { duration: l.dur, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: l.dur * 1.1, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{ background: `radial-gradient(circle, rgb(255 255 255 / ${l.alpha}), transparent 68%)`, willChange: 'transform' }}
        />
      ))}

      <div className="absolute inset-0 grid-lines" />
      <div
        ref={spot}
        className="absolute inset-0 hidden md:block"
        style={{ background: 'radial-gradient(480px circle at var(--mx, 50%) var(--my, 30%), rgb(255 255 255 / 0.045), transparent 60%)' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(0_0_0/0.75)_100%)]" />
    </div>
  );
};
