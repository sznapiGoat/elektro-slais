import Image from 'next/image';
import {
  Cable,
  ClipboardCheck,
  Gauge,
  TowerControl,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { services, type Service } from '@/lib/site';
import { cn } from '@/lib/utils';

const icons: Record<string, LucideIcon> = {
  elektroinstalace: Cable,
  opravy: Wrench,
  rozvadece: Gauge,
  revize: ClipboardCheck,
  vn: TowerControl,
};

function Points({ points }: { points: string[] }) {
  return (
    <ul className="mt-5 space-y-2">
      {points.map((p) => (
        <li key={p} className="flex gap-3 text-[14px] leading-snug text-ink-soft">
          <span className="mt-[9px] h-px w-3 shrink-0 bg-line-strong" />
          {p}
        </li>
      ))}
    </ul>
  );
}

/**
 * Karta služby vede fotkou. Text sedí na tmavém spodku snímku, takže se karta
 * čte jako záběr z práce, ne jako box s ikonou.
 */
function ServiceCard({
  service,
  ratio,
  size = 'md',
}: {
  service: Service;
  ratio: string;
  size?: 'md' | 'lg';
}) {
  const Icon = icons[service.id] ?? Cable;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden bg-ink text-paper">
      <div className={cn('relative w-full', ratio)}>
        <Image
          src={service.photo}
          alt={service.photoAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover brightness-[0.92] saturate-[0.98] transition-[filter] duration-700 group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
        <span className="pointer-events-none absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-signal transition-transform duration-500 ease-out group-hover:scale-x-100" />

        <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-6 lg:p-8">
          <Icon className="h-[19px] w-[19px] shrink-0 text-signal" strokeWidth={1.9} />
          <h3
            className={cn(
              'font-display font-bold tracking-tightest',
              size === 'lg' ? 'text-[30px] lg:text-[38px]' : 'text-[24px]',
            )}
          >
            {service.title}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col bg-paper-card p-6 text-ink lg:p-8">
        <p
          className={cn(
            'leading-relaxed text-ink-soft',
            size === 'lg' ? 'text-[16px]' : 'text-[15px]',
          )}
        >
          {service.lead}
        </p>
        <Points points={service.points} />
      </div>
    </article>
  );
}

export function Services() {
  const [lead, second, ...rest] = services;

  return (
    <section
      id="sluzby"
      className="scroll-mt-20 border-t border-line bg-paper-deep/50 py-20 lg:py-28"
    >
      <div className="shell">
        <SectionHead
          label="Služby"
          align="between"
          title={
            <>
              Co u mě <span className="text-steel">objednáte</span>
            </>
          }
          lead="Od jedné zásuvky po rozvodnu. Rozsah prací domluvíme podle toho, co potřebujete, a cenu podle velikosti zakázky."
        />

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <ServiceCard service={lead} ratio="aspect-[16/11]" size="lg" />
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <ServiceCard service={second} ratio="aspect-[16/11]" />
          </Reveal>

          {rest.map((s, i) => (
            <Reveal key={s.id} delay={0.06 * i} className="lg:col-span-4">
              <ServiceCard service={s} ratio="aspect-[16/10]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
