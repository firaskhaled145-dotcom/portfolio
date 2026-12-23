import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from 'react';
import { content, type Content, type Lang, type PageId } from '../content';

interface Prefs { lang: Lang; t: Content; setLang: (l: Lang) => void; dark: boolean; toggleTheme: () => void; page: PageId }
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
  const [dark, setDark] = useState(false);
  const t = content[lang];

  useLayoutEffect(() => {
    if (read('lang') === 'en') setLangState('en');
    const sys = matchMedia('(prefers-color-scheme: dark)');
    const sync = () => { const own = document.documentElement.dataset.theme; setDark(own ? own === 'dark' : sys.matches); };
    sync();
    sys.addEventListener('change', sync);
    return () => sys.removeEventListener('change', sync);
  }, []);

  useLayoutEffect(() => {
    const [title, description] = t.meta[page];
    document.documentElement.lang = lang;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    if (read('lang') !== 'en' || lang === 'en') document.documentElement.classList.remove('pending');
  }, [lang, page, t]);

  useEffect(() => {
    const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => { m.content = bg; });
  }, [dark]);

  const setLang = useCallback((l: Lang) => { write('lang', l); setLangState(l); }, []);
  const toggleTheme = useCallback(() => {
    const next = !dark;
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    write('theme', next ? 'dark' : 'light');
    setDark(next);
  }, [dark]);

  return <Ctx.Provider value={{ lang, t, setLang, dark, toggleTheme, page }}>{children}</Ctx.Provider>;
}
