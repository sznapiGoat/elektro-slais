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
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden bg-ink p-8 text-paper lg:p-10">
              <Image
                src="/fotky/pilir-elektromerovy-osazeny.jpg"
                alt=""
                aria-hidden="true"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover opacity-[0.22] grayscale-[0.2]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/90 to-ink"
                aria-hidden="true"
              />
              <div
                className="pe-rule absolute inset-x-0 top-0 h-[3px]"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="font-mono text-[11px] uppercase tracking-rail text-paper/50">
                  Kontakt
                </p>
                <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-bold leading-[1.02] tracking-tightest">
                  Zavolejte
                  <br />
                  <span className="text-paper/55">a domluvíme se</span>
                </h2>
                <p className="mt-6 max-w-[38ch] text-[15.5px] leading-relaxed text-paper/70">
                  Pro veškeré elektroinstalační práce jsem k dispozici na
                  telefonu i e-mailu. Ozvěte se, řekněte, co potřebujete, a
                  domluvíme termín i cenu.
                </p>
              </div>

              <div className="relative mt-12 space-y-3">
                <a
                  href={`tel:${site.phoneHref}`}
                  className="group flex items-center gap-4 border border-white/15 p-5 transition-colors duration-300 hover:border-white/40 hover:bg-white/5"
                >
                  <Phone className="h-5 w-5 shrink-0 text-signal" strokeWidth={2} />
                  <span className="flex flex-col">
                    <span className="font-mono text-[10.5px] uppercase tracking-rail text-paper/45">
                      Telefon
                    </span>
                    <span className="mt-1 font-display text-2xl font-bold tracking-tightest">
                      {site.phone}
                    </span>
                  </span>
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="group flex items-center gap-4 border border-white/15 p-5 transition-colors duration-300 hover:border-white/40 hover:bg-white/5"
                >
                  <Mail className="h-5 w-5 shrink-0 text-signal" strokeWidth={2} />
                  <span className="flex min-w-0 flex-col">
                    <span className="font-mono text-[10.5px] uppercase tracking-rail text-paper/45">
                      E-mail
                    </span>
                    <span className="mt-1 truncate font-mono text-[13.5px] text-paper">
                      {site.email}
                    </span>
                  </span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="h-full border border-line bg-paper-card p-8 lg:border-l-0 lg:p-10">
              <h3 className="font-display text-2xl font-bold tracking-tightest">
                Objednejte si mé služby
              </h3>
              <p className="mt-3 max-w-[52ch] text-[15px] leading-relaxed text-ink-soft">
                Vyplňte všechny potřebné údaje a já se vám ozvu co nejdříve zpět.
              </p>
              <div className="mt-8">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
