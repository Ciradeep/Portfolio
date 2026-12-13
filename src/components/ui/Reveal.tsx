import React from 'react';
import { motion, type HTMLMotionProps, type Variants } from 'framer-motion';
import { fadeUp } from '../../animations/variants';

type Props = HTMLMotionProps<'div'> & { variants?: Variants; amount?: number };

/** Animates its children when scrolled into view (once). */
export const Reveal: React.FC<Props> = ({ variants = fadeUp, amount = 0.2, children, ...rest }) => (
  <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount }} variants={variants} {...rest}>
    {children}
  </motion.div>
);
