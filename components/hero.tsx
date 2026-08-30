'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Cable,
  ClipboardCheck,
  Gauge,
  Phone,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';

const EASE = [0.22, 1, 0.36, 1] as const;

const cards: Array<{ icon: LucideIcon; title: string; body: string }> = [
  {
    icon: ClipboardCheck,
    title: 'Revize E1A',
    body: 'Vyhrazená elektrická zařízení bez omezení napětí.',
  },
  {
    icon: Wrench,
    title: 'Opravy do 1000 V',
    body: 'Střídavých i 1500 V stejnosměrných, výjezd i po 18:00.',
  },
  {
    icon: Gauge,
    title: 'Elektroměrové rozvaděče',
    body: 'Výměna, montáž i navýšení hlavního jističe.',
  },
  {
    icon: Cable,
    title: 'Přípojky ČEZ',
    body: 'Pilíř na hranici pozemku až po připojení do sítě.',
  },
];

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section className="relative pb-16 lg:pb-20">
      <div className="relative flex min-h-[100svh] items-center overflow-hidden bg-ink">
        {/* Fotka nese celý hero, pomalé dojetí měřítka jí dá pohyb bez posunu layoutu. */}
        <motion.div
          className="absolute inset-0"
          initial={reduce ? { scale: 1 } : { scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: EASE }}
        >
          <Image
            src="/fotky/rozvadec-bytovy-zapojeni.jpg"
            alt="Otevřený rozvaděč rodinného domu s jističi a proudovými chrániči, vodiče připravené k ukončení"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[62%_center]"
          />
        </motion.div>

        {/* Clona drží text čitelný a nechává fotku dýchat vpravo. */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/85 to-ink/92 lg:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-ink via-ink/72 to-ink/15 lg:block" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/40" />

        <div className="shell relative grid w-full grid-cols-1 items-end gap-12 pb-32 pt-[110px] lg:grid-cols-12 lg:pb-40 lg:pt-[130px]">
          <div className="lg:col-span-7">
            <motion.div
              {...rise(0.05)}
              className="flex items-center gap-3 text-paper/60"
            >
            <span className="flex items-end gap-[3px]" aria-hidden="true">
              <span className="block h-3 w-[3px] bg-paper/70" />
              <span className="block h-5 w-[3px] bg-signal" />
              <span className="block h-2 w-[3px] bg-paper/70" />
            </span>
            <span className="font-mono text-[11px] uppercase tracking-rail">
              Elektroinstalace a revize
            </span>
          </motion.div>

          <h1 className="mt-8 max-w-[16ch] font-display text-[clamp(2.9rem,7.4vw,5.8rem)] font-bold leading-[0.94] tracking-tightest text-paper">
            <motion.span className="block" {...rise(0.12)}>
              Od přípojky ČEZ
            </motion.span>
            <motion.span className="block" {...rise(0.2)}>
              po revizní{' '}
              <span className="relative whitespace-nowrap">
                zprávu
                <svg
                  className="absolute -bottom-1 left-0 h-[10px] w-full text-signal"
                  viewBox="0 0 200 10"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M1 7.5 C 46 2.5, 92 2, 199 5.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  />
                </svg>
              </span>
            </motion.span>
          </h1>

          <motion.p
            {...rise(0.3)}
            className="mt-9 max-w-[40ch] text-[17px] leading-relaxed text-paper/75 text-pretty"
          >
            Od jedné zásuvky po kompletní rozvaděč s revizní zprávou. Byty,
            domy i průmysl, opravy včetně výjezdů po 18:00.
          </motion.p>

          <motion.div {...rise(0.38)} className="mt-10 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="signal">
              <a href={`tel:${site.phoneHref}`}>
                <Phone className="h-4 w-4" strokeWidth={2.2} />
                <span className="font-mono tracking-tight">{site.phone}</span>
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              className="border border-white/35 bg-transparent text-paper hover:bg-paper hover:text-ink"
            >
              <a href="#galerie">Prohlédnout práce</a>
            </Button>
            </motion.div>
          </div>

          {/* Druhý záběr dá hero hloubku a rovnou ukáže, že sem patří i revize. */}
          <motion.figure
            initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: reduce ? 0 : 0.45, ease: EASE }}
            className="hidden lg:col-span-5 lg:block lg:justify-self-end"
          >
            <div className="w-[300px] border border-white/15 bg-ink/70 p-2 backdrop-blur-sm xl:w-[340px]">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <Image
                  src="/fotky/revize-mereni-zasuvky.jpg"
                  alt="Revizní přístroj měřící impedanci zásuvkového okruhu, adaptér zapojený v zásuvce"
                  fill
                  sizes="340px"
                  className="object-cover"
                />
              </div>
              <figcaption className="flex items-baseline justify-between gap-3 px-1 pb-1 pt-3">
                <span className="font-mono text-[10.5px] uppercase tracking-rail text-paper/55">
                  Revize
                </span>
                <span className="font-mono text-[11.5px] text-paper/80">
                  Měření impedance smyčky
                </span>
              </figcaption>
            </div>
          </motion.figure>
        </div>
      </div>

      {/* Karty vystupují nad spodní hranu fotky a přebírají štítkovou logiku webu. */}
      <div className="shell relative z-10 -mt-24 lg:-mt-28">
        <div className="grid grid-cols-1 gap-px bg-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.article
                key={card.title}
                initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.7,
                  delay: reduce ? 0 : 0.5 + i * 0.08,
                  ease: EASE,
                }}
                className="group relative bg-paper-card p-6 lg:p-7"
              >
                <span className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-signal transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <Icon className="h-5 w-5 text-steel" strokeWidth={1.75} />
                <h2 className="mt-5 font-display text-[19px] font-bold leading-tight tracking-tightest">
                  {card.title}
                </h2>
                <p className="mt-2.5 text-[14px] leading-relaxed text-ink-soft">
                  {card.body}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
