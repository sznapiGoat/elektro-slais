'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const pair = [
  {
    state: 'Původní stav',
    src: '/fotky/rozvadec-puvodni-pojistky.jpg',
    alt: 'Starší elektroměrový rozvaděč s pojistkovými odpojovači a pásovinami před výměnou',
    body: 'Pojistkové odpojovače, žádné proudové chrániče, popis okruhů nikde.',
  },
  {
    state: 'Po výměně',
    src: '/fotky/rozvadec-rady-jisticu.jpg',
    alt: 'Vystrojený rozvaděč s pěti řadami jističů a proudových chráničů',
    body: 'Jističe a proudové chrániče v řadách, okruhy popsané, vodiče ukončené.',
  },
];

export function BeforeAfter() {
  const reduce = useReducedMotion();

  return (
    <section className="tone-dark bg-ink py-20 text-paper lg:py-28">
      <div className="shell">
        <motion.div
          initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-15% 0px' }}
          transition={{ duration: 0.65, ease: EASE }}
          className="max-w-[46rem]"
        >
          <h2 className="font-display text-[clamp(2rem,4.6vw,3.6rem)] font-bold leading-[1.02] tracking-tightest text-balance">
            Staré pojistky měním za jističe a chrániče.
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {pair.map((item, i) => (
            <motion.figure
              key={item.state}
              initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.65, delay: reduce ? 0 : i * 0.08, ease: EASE }}
              className={cn(i === 1 && 'md:mt-14')}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-white/5">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 46vw"
                  className={cn(
                    'object-cover',
                    i === 0 && 'saturate-[0.55] brightness-90',
                  )}
                />
                <span
                  className={cn(
                    'absolute left-0 top-0 px-4 py-2.5 font-mono text-[12px] uppercase tracking-rail',
                    i === 0
                      ? 'bg-ink/85 text-paper/80'
                      : 'bg-signal text-white',
                  )}
                >
                  {item.state}
                </span>
              </div>
              <figcaption className="mt-4 max-w-[38ch] text-[16px] leading-relaxed text-paper/70">
                {item.body}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <motion.p
          initial={reduce ? { opacity: 1 } : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: EASE }}
          className="mt-12 max-w-[52ch] font-mono text-[12px] leading-relaxed text-paper/65"
        >
          Dvě různé zakázky, ne stejný rozvaděč před opravou a po ní. Kompletní
          výměna i montáž nového elektroměrového rozvaděče včetně navýšení
          hlavního jističe před elektroměrem.
        </motion.p>
      </div>
    </section>
  );
}
