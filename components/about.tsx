import Image from 'next/image';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';

export function About() {
  return (
    <section id="o-mne" className="scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Fotka drží celou levou polovinu až k okraji obrazovky. */}
        <div className="relative aspect-[4/5] w-full sm:aspect-[3/2] lg:aspect-auto lg:min-h-[760px]">
          <Image
            src="/fotky/pripojnice-hlavni-jistic.jpg"
            alt="Přípojnicový systém s hlavním jističem, měděnými pásovinami a nářadím při montáži"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/80 to-transparent p-5 pt-16">
            <p className="font-mono text-[11px] uppercase tracking-rail text-paper/75">
              Hlavní jistič na přípojnicovém systému
            </p>
          </div>
        </div>

        <div className="flex items-center bg-paper">
          <div className="w-full px-5 py-20 sm:px-8 lg:py-28 lg:pl-14 xl:pl-20 lg:pr-[max(2rem,calc((100vw-78rem)/2))]">
            <div className="max-w-[52ch]">
              <SectionHead
                label="O mně"
                title={
                  <>
                    Elektrikář, který si po sobě
                    <span className="text-steel"> udělá i revizi</span>
                  </>
                }
              />

              <div className="mt-8 space-y-5 text-[16.5px] leading-relaxed text-ink-soft text-pretty">
                <Reveal delay={0.06}>
                  <p>
                    Zabývám se montážemi, opravami a údržbou veškerých
                    elektroinstalačních zařízení a součástí s tím
                    souvisejících. Provádím komplexní revize elektroinstalace do
                    1000 V i revize spotřebičů.
                  </p>
                </Reveal>
                <Reveal delay={0.12}>
                  <p>
                    Kompletní elektroinstalace bytů, domů, průmyslových a
                    komerčních prostor, tedy obchodů, kanceláří, prodejen i
                    restaurací. Od drobných oprav, jako je výměna zásuvky nebo
                    montáž nového světla, až po kompletní elektroinstalace a
                    výměnu elektroměrových rozvaděčů.
                  </p>
                </Reveal>
                <Reveal delay={0.18}>
                  <p>
                    V oblasti vysokého napětí nabízím kompletní služby od
                    servisu, údržby a kontrol po dodávku VN a NN rozvoden.
                  </p>
                </Reveal>
              </div>

              <Reveal delay={0.24}>
                <figure className="mt-10 border-l-2 border-signal pl-6">
                  <blockquote className="font-display text-[23px] leading-snug tracking-tightest text-ink">
                    Dělám vše od přípojek ČEZ až po finální dokončení hotové
                    elektroinstalace.
                  </blockquote>
                  <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-rail text-ink-muted">
                    Pavel Šlais
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
