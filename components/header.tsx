'use client';

import * as React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { Wordmark } from '@/components/mark';
import { nav, site } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300',
        scrolled
          ? 'border-b border-line bg-paper/85 backdrop-blur-md'
          : 'border-b border-transparent',
      )}
    >
      <div className="shell flex h-[74px] items-center justify-between gap-6">
        <a
          href="#"
          aria-label={site.name}
          className={cn(
            'transition-colors duration-300',
            scrolled ? 'text-ink' : 'text-paper',
          )}
        >
          <Wordmark tone={scrolled ? 'ink' : 'paper'} />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Hlavní">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={cn(
                'group relative py-2 text-[13.5px] transition-colors duration-300',
                scrolled
                  ? 'text-ink-soft hover:text-ink'
                  : 'text-paper/75 hover:text-paper',
              )}
            >
              {item.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={`tel:${site.phoneHref}`}
            className={cn(
              'hidden items-center gap-2.5 border px-4 py-2.5 font-mono text-[13px] tracking-tight transition-colors duration-300 sm:inline-flex',
              scrolled
                ? 'border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-paper'
                : 'border-white/35 text-paper hover:bg-paper hover:text-ink',
            )}
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={2} />
            {site.phone}
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Otevřít menu"
            className={cn(
              'inline-flex h-11 w-11 items-center justify-center border transition-colors duration-300 lg:hidden',
              scrolled
                ? 'border-line-strong text-ink hover:border-ink'
                : 'border-white/35 text-paper',
            )}
          >
            <Menu className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-ink text-paper lg:hidden"
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="shell flex h-[74px] items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-rail text-paper/60">
                Menu
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Zavřít menu"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
            <nav className="shell mt-6 flex flex-col" aria-label="Mobilní">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={reduce ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.4,
                    delay: reduce ? 0 : 0.04 * i,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-b border-white/10 py-5 font-display text-3xl tracking-tightest"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
            <div className="shell mt-10">
              <a
                href={`tel:${site.phoneHref}`}
                className="flex items-center justify-center gap-3 bg-signal py-5 font-display text-2xl tracking-tightest text-white"
              >
                <Phone className="h-5 w-5" strokeWidth={2} />
                {site.phone}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
