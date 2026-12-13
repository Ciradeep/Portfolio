import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NAV_ITEMS } from '../../data/navigation';
import { PERSONAL_INFO } from '../../data/personalInfo';
import { hrefFor, type PageId } from '../../lib/router';
import { EASE } from '../../animations/variants';
import { Icon } from '../Icons';
import { SocialLinks } from '../SocialLinks/SocialLinks';

interface Props {
  active: PageId;
}

/**
 * Floating glass navigation. Desktop: pill with a shared-layout active
 * indicator. Below xl: hamburger opening a full-screen animated menu with
 * focus trapping and Escape to close.
 */
export const Navbar: React.FC<Props> = ({ active }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<PageId | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the menu whenever the page changes (also covers browser back/forward).
  const [lastActive, setLastActive] = useState(active);
  if (lastActive !== active) {
    setLastActive(active);
    setOpen(false);
  }

  // Lock scroll, trap focus and support Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const first = menuRef.current?.querySelector<HTMLElement>('a,button');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
      if (e.key === 'Tab' && menuRef.current) {
        const items = [...menuRef.current.querySelectorAll<HTMLElement>('a,button')];
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-white focus:!text-black focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>

      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
        className="fixed inset-x-0 top-0 z-50 flex justify-center px-3 sm:px-5 pt-3 sm:pt-4 pointer-events-none"
      >
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex w-full max-w-7xl items-center justify-between gap-3 rounded-full border px-3 py-2 transition-all duration-500 ${
            scrolled || open ? 'glass border-white/10 shadow-[0_10px_40px_-15px_rgb(0_0_0/0.8)]' : 'border-transparent'
          }`}
        >
          <a href={hrefFor('home')} className="group flex items-center gap-2.5 rounded-full pl-1 pr-3 py-1" aria-label={`${PERSONAL_INFO.name} — home`}>
            <span className="relative grid h-9 w-9 place-items-center rounded-xl bg-white !text-black font-display text-sm font-bold text-white shadow-[0_0_24px_-4px_rgb(255_255_255/0.36)] transition-transform duration-500 group-hover:rotate-[360deg]">
              CU
            </span>
            <span className="hidden sm:block font-display font-semibold tracking-tight text-fg">
              {PERSONAL_INFO.firstName}
              <span className="text-fg">.</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden xl:flex items-center gap-0.5" onMouseLeave={() => setHovered(null)}>
            {NAV_ITEMS.filter((n) => n.id !== 'home').map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={hrefFor(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    onMouseEnter={() => setHovered(item.id)}
                    onFocus={() => setHovered(item.id)}
                    className={`relative z-10 block rounded-full px-3.5 py-2 text-[0.82rem] font-medium transition-colors duration-300 ${
                      isActive ? 'text-black' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {item.label}
                  </a>
                  {hovered === item.id && !isActive && (
                    <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-full bg-white/[0.06]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-full bg-white shadow-[0_0_24px_-6px_rgb(255_255_255/0.6)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={PERSONAL_INFO.resume.path}
              download={PERSONAL_INFO.resume.fileName}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[0.8rem] font-semibold text-fg transition-colors hover:border-white/40 hover:text-white"
            >
              <Icon name="Download" className="h-4 w-4" /> Resume
            </a>
            <button
              ref={toggleRef}
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
              className="xl:hidden relative grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-fg"
            >
              <span className="sr-only">Menu</span>
              <motion.span className="absolute h-[2px] w-5 rounded bg-current" animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }} />
              <motion.span className="absolute h-[2px] w-5 rounded bg-current" animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }} />
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile / tablet full-screen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-40 xl:hidden overflow-y-auto bg-ink/95 backdrop-blur-2xl"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="absolute -top-20 -right-20 h-80 w-80 rounded-full bg-white/[0.06] blur-[100px]" />
            <div className="absolute bottom-0 -left-20 h-80 w-80 rounded-full bg-white/[0.06] blur-[100px]" />
            <motion.ul
              className="relative mx-auto flex min-h-full max-w-lg flex-col justify-center gap-1 px-6 pt-24 pb-10"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } } }}
            >
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.id;
                return (
                  <motion.li key={item.id} variants={{ hidden: { opacity: 0, x: 40 }, show: { opacity: 1, x: 0, transition: { ease: EASE, duration: 0.5 } } }}>
                    <a
                      href={hrefFor(item.id)}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`group flex items-baseline gap-4 rounded-2xl px-4 py-2.5 transition-colors ${isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.04]'}`}
                    >
                      <span className="font-mono text-xs text-soft w-6">{item.index}</span>
                      <span className={`font-display text-3xl font-semibold tracking-tight ${isActive ? 'text-gradient' : 'text-fg'}`}>{item.label}</span>
                      {isActive && <span className="ml-auto h-2 w-2 self-center rounded-full bg-white shadow-[0_0_12px_rgb(255_255_255/0.45)]" />}
                    </a>
                  </motion.li>
                );
              })}
              <motion.li variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="mt-8 px-4 flex flex-col gap-5">
                <a
                  href={PERSONAL_INFO.resume.path}
                  download={PERSONAL_INFO.resume.fileName}
                  className="inline-flex w-fit items-center gap-2 rounded-full btn-primary px-5 py-3 text-sm font-semibold text-white"
                >
                  <Icon name="Download" className="h-4 w-4" /> Download Resume
                </a>
                <SocialLinks size="sm" delay={0.4} />
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
