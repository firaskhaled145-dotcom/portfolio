import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { site, type Lang } from '../content';
import { usePrefs, useTheme } from '../lib/prefs';
import { cx, Mark } from './ui';

const ids = ['profil', 'projekt', 'praxis', 'labor', 'kenntnisse', 'ausbildung', 'kontakt'] as const;

function useActiveSection(on: boolean) {
  const [active, setActive] = useState('');
  useEffect(() => {
    if (!on) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) setActive(e.target.id);
    }), { rootMargin: '-40% 0px -55%' });
    ['start', ...ids].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [on]);
  return active;
}

export function Header() {
  const { t, lang, setLang, page } = usePrefs();
  const [dark, toggleTheme] = useTheme();
  const home = page === 'home';
  const active = useActiveSection(home);
  const [open, setOpen] = useState(false);
  const still = useReducedMotion();
  const btn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, [open]);

  return (
    <header className="no-print sticky top-0 z-30 border-b border-line bg-bg">
      <div className="wrap flex h-18 items-center justify-between gap-4">
        <a href={home ? '#start' : 'index.html'} className="flex min-h-11 items-center gap-3 text-[1.0625rem] font-bold text-ink no-underline">
          <Mark />
          <span className="font-stretch-semi-expanded max-[26rem]:sr-only">{site.name}</span>
        </a>

        {home && (
          <nav aria-label={t.ui.nav} className="hidden xl:block">
            <ul className="flex gap-1 text-base">
              {ids.map((id) => (
                <li key={id} className="relative">
                  <a href={`#${id}`} aria-current={active === id ? 'true' : undefined} className={cx('relative z-10 flex min-h-11 items-center px-3 no-underline transition-colors duration-150', active === id ? 'text-on-signal' : 'text-ink hover:text-accent')}>{t.nav[id]}</a>
                  {active === id && <m.span layoutId="nav" transition={{ duration: still ? 0 : 0.25, ease: 'easeOut' }} className="absolute inset-x-0 inset-y-1.5 rounded-sm bg-signal" />}
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="needs-js flex items-center gap-2 text-base font-semibold">
          <div role="group" aria-label={t.ui.lang} className="flex rounded-sm border border-line">
            {(['de', 'en'] as Lang[]).map((l) => (
              <button key={l} type="button" lang={l} aria-pressed={lang === l} aria-label={l === 'de' ? 'DE – Deutsch' : 'EN – English'} onClick={() => setLang(l)}
                className={cx('min-h-11 min-w-11 rounded-[3px] text-[0.9375rem]', lang === l ? 'bg-ink text-bg' : 'hover:bg-sunk')}>{l.toUpperCase()}</button>
            ))}
          </div>
          <button type="button" onClick={toggleTheme} aria-label={dark ? t.ui.light : t.ui.dark} className="flex size-11.5 items-center justify-center rounded-sm border border-line hover:bg-sunk">
            {dark ? <Sun aria-hidden="true" size={20} /> : <Moon aria-hidden="true" size={20} />}
          </button>
          {home && (
            <button ref={btn} type="button" aria-expanded={open} aria-controls="menu" aria-label={open ? t.ui.close : t.ui.menu} onClick={() => setOpen(!open)} className="flex size-11.5 items-center justify-center rounded-sm border border-line hover:bg-sunk xl:hidden">
              {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.nav id="menu" aria-label={t.ui.nav} initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: still ? 0 : 0.22, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full overflow-hidden border-b border-line bg-bg xl:hidden">
            <ul className="wrap max-h-[calc(100svh-5rem)] overflow-y-auto pb-5">
              {ids.map((id) => (
                <li key={id} className="border-t border-line first:border-0">
                  <a href={`#${id}`} onClick={() => setOpen(false)} className="flex min-h-13 items-center text-xl font-semibold text-ink no-underline hover:text-accent">{t.nav[id]}</a>
                </li>
              ))}
            </ul>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  // RECHTSSEITEN AUS: const { t } = usePrefs();
  return (
    <footer className="no-print is-dark bg-coal text-chalk">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-base">
        <span className="text-ash">© 2026 {site.name}</span>
        {/* RECHTSSEITEN AUS
        <nav aria-label={t.ui.legal} className="flex gap-7">
          <a className="flex min-h-11 items-center underline underline-offset-4 hover:text-glow" href="impressum.html">{t.foot.imprint}</a>
          <a className="flex min-h-11 items-center underline underline-offset-4 hover:text-glow" href="datenschutz.html">{t.foot.privacy}</a>
        </nav>
        */}
      </div>
    </footer>
  );
}
