import { Wordmark } from '@/components/mark';
import { nav, site } from '@/lib/site';

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper pb-[calc(4rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="shell grid grid-cols-1 gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <Wordmark />
          <p className="mt-6 max-w-[38ch] text-[14px] leading-relaxed text-ink-soft">
            Elektroinstalace, opravy, elektroměrové rozvaděče a revize
            vyhrazených elektrických zařízení v rozsahu E1A.
          </p>
        </div>

        <nav className="md:col-span-4" aria-label="Patička">
          <p className="rail-label">Obsah</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-6">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center text-[14px] text-ink-soft transition-colors duration-150 hover:text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <p className="rail-label">Spojení</p>
          <ul className="mt-2">
            <li>
              <a
                href={`tel:${site.phoneHref}`}
                className="inline-flex min-h-11 items-center font-mono text-[14px] text-ink transition-colors duration-150 hover:text-signal"
              >
                {site.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center break-all font-mono text-[13px] text-ink-soft transition-colors duration-150 hover:text-signal"
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[12px] text-ink-muted">
            © {new Date().getFullYear()} {site.name}
          </p>
          <p className="font-mono text-[12px] text-ink-muted">
            Revize E1A, bez omezení napětí
          </p>
        </div>
      </div>
    </footer>
  );
}
