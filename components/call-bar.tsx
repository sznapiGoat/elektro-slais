'use client';

import * as React from 'react';
import { Mail, Phone } from 'lucide-react';
import { site } from '@/lib/site';
import { cn } from '@/lib/utils';

/**
 * Stálá lišta na mobilu. Vyjede až za hero, kde už velké tlačítko s telefonem
 * není vidět, a zmizí u kontaktu, kde je telefon největší na stránce.
 */
export function CallBar() {
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const contact = document.getElementById('kontakt');
    const update = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const atContact = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 0.6
        : false;
      setShown(pastHero && !atContact);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      className={cn(
        'tone-dark fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink pb-[env(safe-area-inset-bottom)] transition-transform duration-200 ease-out motion-reduce:transition-none lg:hidden',
        shown ? 'translate-y-0' : 'translate-y-full',
      )}
      aria-hidden={!shown}
    >
      <div className="grid grid-cols-[1fr_auto]">
        <a
          href={`tel:${site.phoneHref}`}
          tabIndex={shown ? 0 : -1}
          className="flex h-16 select-none items-center justify-center gap-3 bg-signal text-white transition-[background-color,transform] duration-150 ease-out active:scale-[0.98] active:bg-signal-deep"
        >
          <Phone className="h-[18px] w-[18px]" strokeWidth={2.2} />
          <span className="text-[16px] font-medium">Zavolat</span>
          <span className="font-mono text-[16px] tracking-tight">
            {site.phone}
          </span>
        </a>
        <a
          href="#poptavka"
          tabIndex={shown ? 0 : -1}
          className="flex h-16 select-none items-center gap-2 px-5 text-[16px] text-paper transition-[background-color,transform] duration-150 ease-out active:scale-[0.98] active:bg-white/10"
        >
          <Mail className="h-[18px] w-[18px]" strokeWidth={2} />
          Napsat
        </a>
      </div>
    </div>
  );
}
