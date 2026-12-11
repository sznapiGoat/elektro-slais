import { Reveal } from '@/components/ui/reveal';
import { offer, site, surcharges } from '@/lib/site';

export function Offer() {
  return (
    <section
      id="sluzby"
      className="scroll-mt-20 border-t border-line py-20 lg:py-28"
    >
      <div className="shell grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <h2 className="max-w-[12ch] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.02] tracking-tightest text-balance">
                Co dělám a za kolik
              </h2>
              <p className="mt-6 max-w-[36ch] text-[16px] leading-relaxed text-ink-soft">
                U oprav platí hodinová sazba plus materiál. Větší práce
                naceňuji podle rozsahu, stačí zavolat a popsat, o co jde.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-10 border-t border-line pt-4">
                {surcharges.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 py-2"
                  >
                    <dt className="text-[14px] text-ink-soft">{row.label}</dt>
                    <dd className="shrink-0 font-mono text-[14px] text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <a
                href={`tel:${site.phoneHref}`}
                className="mt-8 inline-block font-mono text-[16px] text-ink underline decoration-signal decoration-2 underline-offset-[6px] transition-colors duration-150 hover:text-signal"
              >
                {site.phone}
              </a>
            </Reveal>
          </div>
        </div>

        <Reveal className="lg:col-span-8">
          <ul className="border-b border-line">
            {offer.map((item) => {
              const isNumber = /\d/.test(item.price);
              return (
                <li
                  key={item.title}
                  className="grid grid-cols-1 gap-3 border-t border-line py-7 sm:grid-cols-[1fr_auto] sm:gap-10"
                >
                  <div>
                    <h3 className="font-display text-[20px] font-bold leading-snug tracking-tightest text-balance lg:text-[24px]">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft">
                      {item.body}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <p
                      className={
                        isNumber
                          ? 'font-display text-[32px] font-bold leading-none tracking-tightest text-ink'
                          : 'font-mono text-[14px] text-ink-soft sm:pt-1.5'
                      }
                    >
                      {item.price}
                    </p>
                    {item.unit ? (
                      <p className="mt-2 text-[14px] text-ink-muted">
                        {item.unit}
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
