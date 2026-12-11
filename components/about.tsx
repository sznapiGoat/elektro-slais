import Image from 'next/image';
import { Reveal } from '@/components/ui/reveal';

export function About() {
  return (
    <section id="o-mne" className="scroll-mt-20">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Fotka drží celou levou polovinu až k okraji obrazovky. */}
        <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:min-h-[640px]">
          <Image
            src="/fotky/pripojnice-hlavni-jistic.jpg"
            alt="Přípojnicový systém s hlavním jističem, měděnými pásovinami a nářadím při montáži"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        <div className="flex items-center bg-paper">
          <div className="w-full px-5 py-16 sm:px-8 lg:py-24 lg:pl-14 lg:pr-[max(2rem,calc((100vw-78rem)/2))] xl:pl-20">
            <Reveal className="max-w-[46ch]">
              <h2 className="max-w-[16ch] font-display text-[clamp(2rem,4.4vw,3.4rem)] font-bold leading-[1.02] tracking-tightest text-balance">
                Pavel Šlais, elektrikář a revizní technik
              </h2>
              <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-ink-soft">
                <p>
                  Dělám elektroinstalace od přípojky ČEZ až po revizní zprávu.
                  Byty, domy, obchody, kanceláře i průmyslové prostory, od
                  výměny zásuvky po nový elektroměrový rozvaděč.
                </p>
                <p>
                  Mám oprávnění k revizím v rozsahu E1A bez omezení napětí, takže
                  revizi po sobě udělám sám. Starám se i o zařízení vysokého
                  napětí, od servisu po dodávku rozvoden.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
