import Image from 'next/image';
import { MaskReveal, Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { Button } from '@/components/ui/button';
import { revizePoints, site } from '@/lib/site';

export function Revize() {
  return (
    <section id="revize" className="relative scroll-mt-20 bg-ink text-paper">
      <div className="pe-rule h-[3px] w-full" aria-hidden="true" />

      <div className="shell grid grid-cols-1 gap-14 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
        <div className="lg:col-span-6">
          <SectionHead
            tone="dark"
            label="Revize"
            title={
              <>
                Revizní zpráva
                <br />
                <span className="text-paper/55">bez omezení napětí</span>
              </>
            }
            lead="Provádím revize vyhrazených elektrických zařízení v rozsahu E1A, tedy včetně trafostanic a VN přípojů."
          />

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {revizePoints.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.07}>
                <div className="flex flex-col gap-2 py-6 sm:flex-row sm:gap-8">
                  <h3 className="font-display text-lg font-bold tracking-tightest sm:w-[46%]">
                    {p.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-paper/65 sm:flex-1">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" variant="signal">
                <a href={`tel:${site.phoneHref}`}>
                  <span className="font-mono tracking-tight">
                    Domluvit revizi
                  </span>
                </a>
              </Button>
              <p className="font-mono text-[12px] text-paper/50">
                Cena revize podle rozsahu, spotřebiče od 60 Kč za kus
              </p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-6 lg:pl-8">
          <MaskReveal className="relative aspect-[4/5] w-full bg-white/5">
            <Image
              src="/fotky/revize-mereni-zasuvky.jpg"
              alt="Revizní přístroj měřící impedanci zásuvkového okruhu, adaptér zapojený v zásuvce"
              fill
              sizes="(max-width: 1024px) 100vw, 48vw"
              className="object-cover"
            />
          </MaskReveal>
          <Reveal delay={0.1}>
            <div className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4">
              <p className="font-mono text-[11px] uppercase tracking-rail text-paper/45">
                Měření impedance smyčky
              </p>
              <p className="font-mono text-[12.5px] text-paper/80">
                Elektroinstalace, hromosvody, spotřebiče
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
