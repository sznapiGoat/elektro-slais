'use client';

import * as React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Na mobilu jsou animace o 30 % kratší (design/motion.md). */
function useDurationScale() {
  const [scale, setScale] = React.useState(1);
  React.useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setScale(mq.matches ? 0.7 : 1);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return scale;
}

const tags = {
  div: motion.div,
  section: motion.section,
  li: motion.li,
  article: motion.article,
  span: motion.span,
};

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: keyof typeof tags;
};

/** Fade + short lift on first entry. Reduced motion keeps the element visible from the start. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  as = 'div',
}: RevealProps) {
  const reduce = useReducedMotion();
  const k = useDurationScale();
  const Comp = tags[as];

  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px -8% 0px' }}
      transition={{ duration: 0.65 * k, ease: EASE, delay: delay * k }}
    >
      {children}
    </Comp>
  );
}

/** Wipes an image open from the bottom edge, the way a cover plate comes off. */
export function MaskReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const k = useDurationScale();

  return (
    <motion.div
      className={cn('overflow-hidden', className)}
      initial={
        reduce
          ? { clipPath: 'inset(0% 0% 0% 0%)' }
          : { clipPath: 'inset(0% 0% 100% 0%)' }
      }
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.65 * k, ease: EASE, delay: delay * k }}
    >
      {children}
    </motion.div>
  );
}

/** Staggers direct children through Reveal-like motion. */
export function RevealGroup({
  children,
  className,
  step = 0.08,
}: {
  children: React.ReactNode;
  className?: string;
  step?: number;
}) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: '-12% 0px' }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: reduce ? 0 : step } },
      }}
    >
      {children}
    </motion.div>
  );
}

export const revealItem = {
  hidden: { opacity: 0, y: 18 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export const revealItemStatic = {
  hidden: { opacity: 1, y: 0 },
  shown: { opacity: 1, y: 0 },
};

export function useItemVariants() {
  const reduce = useReducedMotion();
  return reduce ? revealItemStatic : revealItem;
}
