import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { pricing, site } from '@/lib/site';

export function Pricing() {
  return (
    <section id="cenik" className="scroll-mt-20 py-20 lg:py-28">
      <div className="shell">
        <SectionHead
          label="Ceník prací"
          align="between"
          title={
            <>
              Ceny, které <span className="text-steel">znáte předem</span>
            </>
          }
          lead="Hodinová sazba u oprav, u větších zakázek cena podle rozsahu. Nic se nedopočítává až na faktuře."
        />

        <div className="mt-14 border-t border-line-strong">
          {pricing.map((p, i) => (
            <Reveal key={p.title} delay={Math.min(i, 4) * 0.05}>
              <div className="group grid grid-cols-1 items-baseline gap-3 border-b border-line py-7 transition-colors duration-300 hover:bg-paper-card sm:grid-cols-12 sm:gap-6 sm:px-4">
                <h3 className="font-display text-xl font-bold tracking-tightest sm:col-span-4">
                  {p.title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-ink-soft sm:col-span-5">
                  {p.note}
                </p>
                <p className="font-mono text-[15px] text-ink sm:col-span-3 sm:text-right">
                  {p.price}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <p className="mt-8 max-w-[62ch] text-[15px] leading-relaxed text-ink-soft">
            Pro ostatní práce mě neváhejte kontaktovat a cenu si domluvíme podle
            velikosti a rozsahu zakázky, na čísle{' '}
            <a
              href={`tel:${site.phoneHref}`}
              className="font-mono text-ink underline decoration-signal decoration-2 underline-offset-4"
            >
              {site.phone}
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
