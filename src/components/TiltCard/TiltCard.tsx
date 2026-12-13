import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from 'framer-motion';
import { useIsCompact, usePrefersReducedMotion } from '../../lib/hooks';

interface Props extends HTMLMotionProps<'div'> {
  /** Max tilt in degrees. */
  max?: number;
  /** Show the cursor-following spotlight. */
  spotlight?: boolean;
  spotlightColor?: string;
  children: React.ReactNode;
}

/**
 * Card with real perspective tilt and a cursor-following spotlight.
 * Tilt is disabled on touch devices and for reduced-motion users.
 */
export const TiltCard: React.FC<Props> = ({
  max = 10,
  spotlight = true,
  spotlightColor = 'rgb(255 255 255 / 0.08)',
  className,
  style,
  children,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const compact = useIsCompact();
  const reduced = usePrefersReducedMotion();
  const enabled = !compact && !reduced;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, { stiffness: 200, damping: 20 });
  const sy = useSpring(py, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const mx = useTransform(px, (v) => `${v * 100}%`);
  const my = useTransform(py, (v) => `${v * 100}%`);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${mx} ${my}, ${spotlightColor}, transparent 65%)`;

  const onMove = (e: React.PointerEvent) => {
    if (!enabled || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`group relative ${className ?? ''}`}
      style={{
        ...(enabled ? { rotateX, rotateY, transformPerspective: 1000, transformStyle: 'preserve-3d' } : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
      {spotlight && enabled && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: bg }}
        />
      )}
    </motion.div>
  );
};
