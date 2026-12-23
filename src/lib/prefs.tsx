import { createContext, startTransition, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from 'react';
import { content, type Content, type Lang, type PageId } from '../content';

interface Prefs { lang: Lang; t: Content; setLang: (l: Lang) => void; page: PageId }
const Ctx = createContext<Prefs | null>(null);

export function usePrefs() {
  const c = useContext(Ctx);
  if (!c) throw new Error('usePrefs außerhalb von PrefsProvider');
  return c;
}

const read = (k: string) => { try { return localStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* Speicher gesperrt: Auswahl gilt nur für diese Seite */ } };

export function PrefsProvider({ page, children }: { page: PageId; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('de');
  const t = content[lang];

  useLayoutEffect(() => {
    if (read('lang') === 'en') startTransition(() => setLangState('en'));
  }, []);

  useLayoutEffect(() => {
    const [title, description] = t.meta[page];
    document.documentElement.lang = lang;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    if (read('lang') !== 'en' || lang === 'en') document.documentElement.classList.remove('pending');
  }, [lang, page, t]);

  const setLang = useCallback((l: Lang) => { write('lang', l); setLangState(l); }, []);
  const value = useMemo(() => ({ lang, t, setLang, page }), [lang, t, setLang, page]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** Hell ist Standard, dunkel nur nach Auswahl. Nur der Kopfbereich braucht den Zustand, alle Farben folgen per CSS. */
export function useTheme() {
  const [dark, setDark] = useState(false);
  /* Farbe der Browserleiste an den Seitenhintergrund angleichen. */
  const paintBar = () => document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim());
  useEffect(() => {
    if (document.documentElement.dataset.theme !== 'dark') return;
    setDark(true);
    paintBar();
  }, []);
  const toggle = () => {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    write('theme', next);
    setDark(!dark);
    paintBar();
  };
  return [dark, toggle] as const;
}
