'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section className="tone-dark relative">
      <div className="relative flex min-h-[100svh] items-end overflow-hidden bg-ink lg:items-center">
        {/* Krátké dojetí měřítka fotky, jen jako nádech při načtení. */}
        <motion.div
          className="absolute inset-0"
          initial={reduce ? { scale: 1 } : { scale: 1.03 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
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
        <div className="absolute inset-0 bg-ink/70 lg:bg-transparent lg:bg-gradient-to-r lg:from-ink/90 lg:via-ink/65 lg:to-ink/20" />
        {/* Horní pruh drží čitelnou navigaci nad světlou částí fotky. */}
        <div className="absolute inset-x-0 top-0 hidden h-40 bg-gradient-to-b from-ink/60 to-transparent lg:block" />

        <div className="shell relative w-full pb-24 pt-[110px] lg:pb-32 lg:pt-[130px]">
          <div className="max-w-[46rem]">
            <motion.h1
              {...rise(0.05)}
              className="max-w-[14ch] font-display text-[clamp(2.75rem,7.4vw,5.8rem)] font-bold leading-[0.96] tracking-tightest text-paper text-balance"
            >
              Elektrikář a revize v Dešenicích
            </motion.h1>

            <motion.p
              {...rise(0.15)}
              className="mt-8 max-w-[40ch] text-[18px] leading-relaxed text-paper/80 text-pretty"
            >
              Od přípojky ČEZ po revizní zprávu. Byty, domy i průmysl, opravy
              včetně výjezdů po 18:00.
            </motion.p>

            <motion.div {...rise(0.25)} className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" variant="signal">
                <a href={`tel:${site.phoneHref}`}>
                  <Phone className="h-4 w-4" strokeWidth={2.2} />
                  <span className="font-mono tracking-tight">{site.phone}</span>
                </a>
              </Button>
              <Button asChild size="lg" variant="outline-dark">
                <a href="#galerie">Prohlédnout práce</a>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
