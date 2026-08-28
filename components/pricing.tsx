import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { priceGroups, site } from '@/lib/site';

export function Pricing() {
  return (
    <section id="cenik" className="scroll-mt-20 py-20 lg:py-28">
      <div className="shell">
        <SectionHead
          title={
            <>
              Ceny, které <span className="text-steel">znáte předem</span>
            </>
          }
          lead="Hodinová sazba u oprav, u větších zakázek cena podle rozsahu. Nic se nedopočítává až na faktuře."
        />

        <div className="mt-14 grid grid-cols-1 gap-px bg-line-strong lg:grid-cols-3">
          {priceGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08}>
              <div className="flex h-full flex-col bg-paper p-7 lg:p-9">
                <h3 className="font-mono text-[11px] uppercase tracking-rail text-ink-muted">
                  {g.title}
                </h3>

                <p className="mt-7 text-[15px] leading-snug text-ink">
                  {g.lead.label}
                </p>
                <p className="mt-3 font-display text-[clamp(2.2rem,3.4vw,3rem)] font-bold leading-none tracking-tightest text-ink">
                  {g.lead.price}
                </p>
                <p className="mt-3 font-mono text-[12px] text-ink-muted">
                  {g.lead.unit}
                </p>

                <dl className="mt-8 border-t border-line pt-5">
                  {g.rows.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-4 py-2"
                    >
                      <dt className="text-[14.5px] leading-snug text-ink-soft">
                        {row.label}
                      </dt>
                      <dd className="shrink-0 font-mono text-[13.5px] text-ink">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <p className="mt-6 text-[13.5px] leading-relaxed text-ink-muted">
                  {g.note}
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
