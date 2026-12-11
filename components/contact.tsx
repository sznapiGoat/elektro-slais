import Image from 'next/image';
import { Mail, Phone } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { ContactForm } from '@/components/contact-form';
import { site } from '@/lib/site';

export function Contact() {
  return (
    <section
      id="kontakt"
      className="scroll-mt-20 border-t border-line bg-paper-deep/40 py-20 lg:py-28"
    >
      <div className="shell">
        {/* Telefon je konverze, tak dostane celou šířku a největší stupeň písma na stránce. */}
        <Reveal>
          <div className="tone-dark relative overflow-hidden bg-ink text-paper">
            <Image
              src="/fotky/pilir-elektromerovy-osazeny.jpg"
              alt=""
              aria-hidden="true"
              fill
              sizes="100vw"
              className="object-cover opacity-[0.18] grayscale-[0.2]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-r from-ink via-ink/92 to-ink/70"
              aria-hidden="true"
            />
            <div
              className="pe-rule absolute inset-x-0 top-0 h-[3px]"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-10 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between lg:p-14">
              <div>
                <p className="max-w-[34ch] text-[16px] leading-relaxed text-paper/75">
                  Pro veškeré elektroinstalační práce jsem k dispozici na
                  telefonu. Zavolejte, řekněte, co potřebujete, a domluvíme
                  termín i cenu.
                </p>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="group mt-7 flex items-center gap-4 text-paper transition-colors duration-150 hover:text-signal sm:gap-5"
                >
                  <Phone
                    className="h-7 w-7 shrink-0 text-signal sm:h-8 sm:w-8 lg:h-10 lg:w-10"
                    strokeWidth={2}
                  />
                  <span className="whitespace-nowrap font-display text-[clamp(2.25rem,9vw,5.2rem)] font-bold leading-none tracking-tightest">
                    {site.phone}
                  </span>
                </a>
              </div>

              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-4 border border-white/15 p-5 transition-colors duration-150 hover:border-white/40 hover:bg-white/5 lg:mb-2"
              >
                <Mail className="h-5 w-5 shrink-0 text-signal" strokeWidth={2} />
                <span className="flex min-w-0 flex-col">
                  <span className="font-mono text-[12px] uppercase tracking-rail text-paper/65">
                    Nebo e-mailem
                  </span>
                  <span className="mt-1 break-all font-mono text-[14px] text-paper">
                    {site.email}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            id="poptavka"
            className="grid scroll-mt-24 grid-cols-1 border border-t-0 border-line bg-paper-card lg:grid-cols-12"
          >
            <div className="p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-line lg:p-10">
              <h2 className="font-display text-2xl font-bold tracking-tightest">
                Objednejte si mé služby
              </h2>
              <p className="mt-4 max-w-[36ch] text-[16px] leading-relaxed text-ink-soft">
                Když se vám nechce volat, vyplňte údaje a já se vám ozvu co
                nejdříve zpět.
              </p>
            </div>
            <div className="p-6 sm:p-8 lg:col-span-8 lg:p-10">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
