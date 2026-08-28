'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/** Celoplošný fotopás mezi sekcemi, obraz se posouvá pomaleji než stránka. */
export function Band() {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[62svh] items-end overflow-hidden bg-ink lg:min-h-[78svh]"
    >
      <motion.div
        style={reduce ? undefined : { y }}
        className="absolute inset-x-0 -inset-y-[10%]"
      >
        <Image
          src="/fotky/rozvadec-puvodni-pojistky.jpg"
          alt="Starší elektroměrový rozvaděč s pojistkovými odpojovači a pásovinami před výměnou"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/25" />

      <div className="shell relative w-full pb-14 pt-28 lg:pb-20">
        <motion.div
          initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[11px] uppercase tracking-rail text-paper/55">
            Výměna rozvaděče
          </p>
          <p className="mt-6 max-w-[22ch] font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.02] tracking-tightest text-paper text-balance">
            Staré pojistky měním za jističe a chrániče.
          </p>
          <p className="mt-6 max-w-[46ch] text-[16px] leading-relaxed text-paper/70">
            Kompletní výměna i montáž zcela nového elektroměrového rozvaděče,
            včetně navýšení hlavního jističe před elektroměrem.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
