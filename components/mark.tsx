import { cn } from '@/lib/utils';

/**
 * Značka: dvířka rozvaděče, tři fázové vodiče různé délky ukončené na liště.
 * Prostřední vodič nese signální barvu, ostatní jdou v currentColor.
 */
export function Mark({
  className,
  accent = '#C0342B',
}: {
  className?: string;
  accent?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn('h-8 w-8', className)}
    >
      <rect
        x="2.25"
        y="2.25"
        width="27.5"
        height="27.5"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M6 21.2h20" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10.4 11.5v9.7" stroke="currentColor" strokeWidth="2.6" />
      <path d="M16 7.6v13.6" stroke={accent} strokeWidth="2.6" />
      <path d="M21.6 14.4v6.8" stroke="currentColor" strokeWidth="2.6" />
      <path d="M6 25.4h20" stroke="currentColor" strokeWidth="1.6" opacity="0.35" />
    </svg>
  );
}

export function Wordmark({
  className,
  tone = 'ink',
}: {
  className?: string;
  tone?: 'ink' | 'paper';
}) {
  return (
    <span className={cn('flex items-center gap-3', className)}>
      <Mark className="h-8 w-8 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[15px] font-bold tracking-tightest">
          Pavel Šlais
        </span>
        <span
          className={cn(
            'mt-1 font-mono text-[11px] uppercase tracking-[0.14em]',
            tone === 'paper' ? 'text-paper/75' : 'text-ink-muted',
          )}
        >
          Elektroinstalace
        </span>
      </span>
    </span>
  );
}
