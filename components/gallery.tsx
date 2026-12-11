'use client';

import * as React from 'react';
import Image from 'next/image';
import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Maximize2, Plus, X } from 'lucide-react';
import { Reveal } from '@/components/ui/reveal';
import { SectionHead } from '@/components/section';
import { photoGroups, photos, type PhotoGroup } from '@/lib/site';
import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1] as const;

const featureIndex = Math.max(
  0,
  photos.findIndex((p) => p.src.includes('pilir-pripojka')),
);

export function Gallery() {
  const [filter, setFilter] = React.useState<PhotoGroup | 'vse'>('vse');
  const [index, setIndex] = React.useState<number | null>(null);
  const reduce = useReducedMotion();
  const open = index !== null;

  const feature = photos[featureIndex];

  /** Lightbox listuje jen to, co je zrovna vyfiltrované. */
  const visible = React.useMemo(
    () => photos.filter((p) => filter === 'vse' || p.group === filter),
    [filter],
  );
  const mosaic = React.useMemo(
    () => visible.filter((p) => p.src !== feature.src),
    [visible, feature.src],
  );

  const go = React.useCallback(
    (dir: 1 | -1) =>
      setIndex((i) =>
        i === null ? i : (i + dir + visible.length) % visible.length,
      ),
    [visible.length],
  );

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, go]);

  const openPhoto = (src: string) => {
    const i = visible.findIndex((p) => p.src === src);
    if (i >= 0) setIndex(i);
  };

  const current = index === null ? null : visible[index];

  return (
    <section
      id="galerie"
      className="scroll-mt-20 border-t border-line bg-paper-deep/50 py-20 lg:py-28"
    >
      <div className="shell">
        <SectionHead
          title="Hotové zakázky"
          lead="Rozvaděče, elektroměrové pilíře, přípojky i revize. Kliknutím se fotka otevře na celou obrazovku."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {photoGroups.map((g) => {
            const count =
              g.id === 'vse'
                ? photos.length
                : photos.filter((p) => p.group === g.id).length;
            const active = filter === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setFilter(g.id);
                  setIndex(null);
                }}
                aria-pressed={active}
                className={cn(
                  'inline-flex min-h-11 select-none items-center gap-2.5 border px-4 py-2.5 text-[14px] transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97]',
                  active
                    ? 'border-ink bg-ink text-paper'
                    : 'border-line-strong text-ink-soft hover:border-ink hover:text-ink',
                )}
              >
                {g.label}
                <span
                  className={cn(
                    'font-mono text-[12px]',
                    active ? 'text-paper/70' : 'text-ink-muted',
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Úvodní záběr přes celou šířku, zbytek pak jako hustá mozaika. */}
      {(filter === 'vse' || feature.group === filter) && (
        <Reveal className="mt-10">
          <button
            type="button"
            onClick={() => openPhoto(feature.src)}
            aria-label={`Zvětšit fotku: ${feature.caption}`}
            className="group relative block h-[54svh] w-full overflow-hidden bg-ink lg:h-[72svh]"
          >
            <Image
              src={feature.src}
              alt={feature.alt}
              fill
              sizes="100vw"
              className="object-cover object-center brightness-95 transition-[filter] duration-200 ease-out group-hover:brightness-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0">
              <div className="shell flex items-end justify-between gap-6 pb-8">
                <p className="max-w-[20ch] font-display text-[clamp(1.6rem,3.4vw,2.8rem)] font-bold leading-[1.05] tracking-tightest text-paper">
                  {feature.caption}
                </p>
                <span className="mb-2 hidden h-12 w-12 shrink-0 items-center justify-center border border-white/40 text-paper transition-colors duration-150 group-hover:border-signal group-hover:bg-signal sm:flex">
                  <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </div>
          </button>
        </Reveal>
      )}

      <div className="mx-auto mt-4 w-full max-w-[104rem] px-4 sm:px-6">
        <motion.div
          key={filter}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: EASE }}
          className="columns-2 gap-4 lg:columns-3 [&>*]:mb-4"
        >
          {mosaic.map((p) => (
            <div key={p.src} className="break-inside-avoid">
              <button
                type="button"
                onClick={() => openPhoto(p.src)}
                className="group relative block w-full overflow-hidden bg-paper-deep text-left"
                aria-label={`Zvětšit fotku: ${p.caption}`}
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="h-auto w-full brightness-[0.97] transition-[filter] duration-200 ease-out group-hover:brightness-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent transition-opacity duration-200 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-3 transition-[opacity,transform] duration-200 ease-out sm:p-4 [@media(hover:hover)]:translate-y-1 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
                  <span className="font-mono text-[12px] leading-snug text-paper">
                    {p.caption}
                  </span>
                  <span className="hidden h-8 w-8 shrink-0 items-center justify-center border border-white/40 text-paper sm:flex">
                    <Plus className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </span>
              </button>
            </div>
          ))}
        </motion.div>
      </div>

      <Dialog.Root open={open} onOpenChange={(o) => !o && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/95 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in data-[state=closed]:fade-out" />
          <Dialog.Content className="tone-dark fixed inset-0 z-[70] flex flex-col outline-none">
            <Dialog.Title className="sr-only">Fotogalerie</Dialog.Title>
            <Dialog.Description className="sr-only">
              {current?.alt ?? ''}
            </Dialog.Description>

            <div className="flex items-center justify-between px-5 py-5 sm:px-8">
              <span className="font-mono text-[12px] tracking-tight text-paper/60">
                {index === null ? '' : String(index + 1).padStart(2, '0')}
                <span className="text-paper/50"> / {visible.length}</span>
              </span>
              <Dialog.Close
                aria-label="Zavřít"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-paper transition-colors duration-150 hover:bg-white/10"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </Dialog.Close>
            </div>

            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-16">
              <AnimatePresence mode="wait" initial={false}>
                {current && (
                  <motion.div
                    key={current.src}
                    initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.99 }}
                    transition={{ duration: 0.3, ease: EASE }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={current.src}
                      alt={current.alt}
                      fill
                      sizes="90vw"
                      className="object-contain"
                      priority
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Předchozí fotka"
                className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-paper transition-colors duration-150 hover:bg-white/10 sm:flex"
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Další fotka"
                className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-white/20 text-paper transition-colors duration-150 hover:bg-white/10 sm:flex"
              >
                <ArrowRight className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-5 sm:px-8">
              <p className="max-w-[60ch] font-mono text-[12px] leading-relaxed text-paper/70">
                {current?.caption}
              </p>
              <div className="flex gap-2 sm:hidden">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Předchozí fotka"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-paper transition-transform duration-150 active:scale-[0.95]"
                >
                  <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Další fotka"
                  className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-paper transition-transform duration-150 active:scale-[0.95]"
                >
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
