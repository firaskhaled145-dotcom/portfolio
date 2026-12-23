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

/** Hell/Dunkel. Nur der Kopfbereich braucht den Zustand, alle Farben folgen per CSS. */
export function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const sys = matchMedia('(prefers-color-scheme: dark)');
    const sync = () => { const own = document.documentElement.dataset.theme; setDark(own ? own === 'dark' : sys.matches); };
    sync();
    sys.addEventListener('change', sync);
    return () => sys.removeEventListener('change', sync);
  }, []);
  const toggle = () => {
    const next = dark ? 'light' : 'dark', root = document.documentElement;
    root.dataset.theme = next;
    write('theme', next);
    setDark(!dark);
    const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = bg; });
  };
  return [dark, toggle] as const;
}
