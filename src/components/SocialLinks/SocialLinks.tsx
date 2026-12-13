import React from 'react';
import { motion } from 'framer-motion';
import { activeSocials } from '../../data/socialLinks';
import { Icon } from '../Icons';
import { hrefFor } from '../../lib/router';

interface Props {
  className?: string;
  size?: 'sm' | 'md';
  delay?: number;
  /** Send the email icon to the Contact page form instead of opening a mail app. */
  emailToContact?: boolean;
}

/** Icon row of every social link that has a URL configured. */
export const SocialLinks: React.FC<Props> = ({ className = '', size = 'md', delay = 0, emailToContact = false }) => (
  <motion.ul
    className={`flex flex-wrap items-center gap-3 ${className}`}
    initial="hidden"
    animate="show"
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
  >
    {activeSocials().map((s) => (
      <motion.li key={s.id} variants={{ hidden: { opacity: 0, y: 12, scale: 0.8 }, show: { opacity: 1, y: 0, scale: 1 } }}>
        <motion.a
          href={s.id === 'email' && emailToContact ? hrefFor('contact', 'form') : s.url}
          target={s.id === 'email' ? undefined : '_blank'}
          rel="noopener noreferrer"
          aria-label={s.label}
          title={s.label}
          whileHover={{ y: -4, rotate: -6 }}
          whileTap={{ scale: 0.9 }}
          className={`grid place-items-center rounded-2xl glass text-muted transition-colors hover:text-fg hover:border-white/40 hover:shadow-[0_0_24px_-4px_rgb(255_255_255/0.27)] ${
            size === 'sm' ? 'h-10 w-10' : 'h-12 w-12'
          }`}
        >
          <Icon name={s.id} className={size === 'sm' ? 'h-4 w-4' : 'h-5 w-5'} />
        </motion.a>
      </motion.li>
    ))}
  </motion.ul>
);
