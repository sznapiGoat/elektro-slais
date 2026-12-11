'use client';

import * as React from 'react';
import { Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

const sluzby = ['Revize', 'Elektroinstalace', 'Oprava', 'Údržba', 'Jiné'];
const zajem = ['Konzultaci', 'Cenovou nabídku'];

const fieldClass =
  'h-12 w-full rounded-[2px] border border-line-strong bg-transparent px-4 text-[16px] text-ink transition-colors duration-150 placeholder:text-ink-muted focus:border-ink';

export function ContactForm() {
  const [sluzba, setSluzba] = React.useState(sluzby[0]);
  const [interest, setInterest] = React.useState(zajem[0]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const jmeno = String(data.get('jmeno') ?? '');
    const email = String(data.get('email') ?? '');
    const zprava = String(data.get('zprava') ?? '');

    const body = [
      `Jméno a příjmení: ${jmeno}`,
      `E-mail: ${email}`,
      `Zvolená služba: ${sluzba}`,
      `Mám zájem o: ${interest}`,
      '',
      zprava,
    ].join('\n');

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Poptávka: ${sluzba}`,
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="jmeno" className="rail-label">
            Jméno a příjmení
          </label>
          <input
            id="jmeno"
            name="jmeno"
            required
            autoComplete="name"
            className={cn(fieldClass, 'mt-2.5')}
            placeholder="Jan Novák"
          />
        </div>
        <div>
          <label htmlFor="email" className="rail-label">
            E-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={cn(fieldClass, 'mt-2.5')}
            placeholder="jan@email.cz"
          />
        </div>
      </div>

      <fieldset>
        <legend className="rail-label">Zvolená služba</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {sluzby.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSluzba(s)}
              aria-pressed={sluzba === s}
              className={cn(
                'min-h-11 select-none border px-4 py-2.5 text-[14px] transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97]',
                sluzba === s
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line-strong text-ink-soft hover:border-ink hover:text-ink',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="rail-label">Mám zájem o</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {zajem.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setInterest(s)}
              aria-pressed={interest === s}
              className={cn(
                'min-h-11 select-none border px-4 py-2.5 text-[14px] transition-[background-color,border-color,color,transform] duration-150 ease-out active:scale-[0.97]',
                interest === s
                  ? 'border-ink bg-ink text-paper'
                  : 'border-line-strong text-ink-soft hover:border-ink hover:text-ink',
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="zprava" className="rail-label">
          Zpráva
        </label>
        <textarea
          id="zprava"
          name="zprava"
          rows={4}
          className={cn(fieldClass, 'mt-2.5 h-auto py-3.5 leading-relaxed')}
          placeholder="Co potřebujete udělat a kde."
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg">
          Objednat
          <Send className="h-4 w-4 transition-transform duration-150 ease-out group-hover/btn:translate-x-0.5" />
        </Button>
        <p className="max-w-[44ch] font-mono text-[12px] leading-relaxed text-ink-muted">
          Otevře se váš e-mail s vyplněnou zprávou. Když se nic nestane,
          napište přímo na{' '}
          <a
            href={`mailto:${site.email}`}
            className="break-all text-ink underline decoration-signal underline-offset-2"
          >
            {site.email}
          </a>
          .
        </p>
      </div>
    </form>
  );
}
