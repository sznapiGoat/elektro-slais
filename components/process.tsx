'use client';

import * as React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { steps } from '@/lib/site';
import { cn } from '@/lib/utils';

export function Process() {
  const itemRefs = React.useRef<Array<HTMLLIElement | null>>([]);
  const [active, setActive] = React.useState(0);
  const reduce = useReducedMotion();

  /** Fotka ve sticky sloupci se přepíná podle toho, který krok je uprostřed obrazovky. */
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const i = itemRefs.current.indexOf(entry.target as HTMLLIElement);
          if (i >= 0) setActive(i);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );
    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="prace" className="scroll-mt-20 py-20 lg:py-28">
      <div className="shell">
        <SectionHead
          title="Celá zakázka v jedněch rukou"
          lead="Hrubá elektroinstalace, tahání kabelů, drážkování, uzemnění, vystrojení a usazení rozvaděče, elektroměrové rozvaděče a mnoho dalšího."
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Sticky fotosloupec, jen na velkých obrazovkách. */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-24">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink">
                {steps.map((s, i) => (
                  <motion.div
                    key={s.photo + i}
                    className="absolute inset-0"
                    initial={false}
                    animate={{ opacity: active === i ? 1 : 0 }}
                    transition={{
                      duration: reduce ? 0 : 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Image
                      src={s.photo}
                      alt={s.photoAlt}
                      fill
                      sizes="45vw"
                      className="object-cover"
                    />
                  </motion.div>
                ))}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <p className="font-mono text-[12px] uppercase tracking-rail text-paper/80">
                    {steps[active].label}
                  </p>
                  <p className="font-mono text-[12px] text-paper">
                    {String(active + 1).padStart(2, '0')}
                    <span className="text-paper/85"> / {steps.length}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-6">
            <div
              className="absolute bottom-0 left-[6px] top-2 hidden w-px bg-line lg:block"
              aria-hidden="true"
            />

            <ol className="space-y-14 lg:space-y-20">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  className="relative lg:pl-10"
                >
                  {/* Na mobilu jde fotka rovnou ke kroku. */}
                  <Reveal className="relative mb-6 block aspect-[4/3] w-full overflow-hidden bg-ink lg:hidden">
                    <Image
                      src={s.photo}
                      alt={s.photoAlt}
                      fill
                      sizes="100vw"
                      className="object-cover"
                    />
                  </Reveal>

                  <Reveal delay={0.04}>
                    <span
                      className={cn(
                        'absolute left-0 top-[9px] hidden h-[13px] w-[13px] border bg-paper transition-colors duration-150 lg:block',
                        active === i ? 'border-signal bg-signal' : 'border-ink',
                      )}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-[24px] font-bold leading-tight tracking-tightest lg:text-[32px]">
                      {s.title}
                    </h3>
                    <p className="mt-3 max-w-[46ch] text-[16px] leading-relaxed text-ink-soft text-pretty">
                      {s.body}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
