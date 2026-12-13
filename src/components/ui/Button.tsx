import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, type HTMLMotionProps } from 'framer-motion';
import { useIsCompact, usePrefersReducedMotion } from '../../lib/hooks';

type Variant = 'primary' | 'secondary' | 'ghost';

const styles: Record<Variant, string> = {
  primary: 'btn-primary',
  secondary: 'btn-outline backdrop-blur-md',
  ghost: 'text-muted hover:text-fg hover:bg-white/[0.05]',
};

type Props = HTMLMotionProps<'a'> & { variant?: Variant; magnetic?: boolean; size?: 'md' | 'lg' };

/** Anchor-based button with a subtle magnetic pull toward the cursor. */
export const ButtonLink: React.FC<Props> = ({ variant = 'primary', magnetic = true, size = 'md', className, children, ...rest }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const compact = useIsCompact();
  const reduced = usePrefersReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 250, damping: 18 });
  const active = magnetic && !compact && !reduced;

  return (
    <motion.a
      ref={ref}
      onPointerMove={(e) => {
        if (!active || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.22);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
      whileTap={{ scale: 0.96 }}
      style={{ x, y }}
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-[background-position,box-shadow,border-color,background-color,color] duration-500 select-none ${
        size === 'lg' ? 'px-7 py-3.5 text-[0.95rem] min-h-[52px]' : 'px-5 py-2.5 text-sm min-h-[44px]'
      } ${styles[variant]} ${className ?? ''}`}
      {...rest}
    >
      {children}
    </motion.a>
  );
};
