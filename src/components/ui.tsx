import { useEffect, useRef, useState, type AnchorHTMLAttributes, type ReactNode } from 'react';

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/** Ball mit Schwerpunktsymbol: macht die Drehung sichtbar und dient als Bildmarke. */
export function Ball({ r, className }: { r: number; className?: string }) {
  return (
    <g className={className}>
      <circle r={r} fill="var(--chalk)" stroke="var(--coal)" strokeWidth={r * 0.075} />
      <path d={`M0 0V${-r}A${r} ${r} 0 0 1 ${r} 0ZM0 0V${r}A${r} ${r} 0 0 1 ${-r} 0Z`} fill="var(--coal)" />
    </g>
  );
}

export function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="-16 -16 32 32"><Ball r={14.5} /></svg>
  );
}

const styles = {
  signal: 'bg-signal text-on-signal hover:bg-ink hover:text-bg',
  line: 'border-2 border-ink text-ink hover:bg-ink hover:text-bg',
  coal: 'bg-coal text-chalk hover:bg-chalk hover:text-coal',
  signalLine: 'border-2 border-on-signal text-on-signal hover:bg-on-signal hover:text-signal',
};
export const button = (kind: keyof typeof styles, extra = '') =>
  cx('inline-flex min-h-13 items-center justify-center gap-3 rounded-sm px-5 py-2 text-[1.0625rem] font-semibold no-underline transition-colors duration-150', styles[kind], extra);

export function LinkButton({ kind, className, children, ...p }: { kind: keyof typeof styles; children: ReactNode } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return <a className={button(kind, className)} {...p}>{children}</a>;
}

/** Einmal sichtbar geworden: startet die Zeichnung, blendet aber nie Inhalt aus. */
export function useSeen<T extends Element>(margin = '-15% 0px') {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setSeen(true); io.disconnect(); } }, { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [margin]);
  return [ref, seen] as const;
}

/** Text mit hervorgehobenen [TODO: …]-Platzhaltern. */
export function WithTodos({ text }: { text: string }) {
  return text.split(/(\[TODO: [^\]]+\])/).map((part, i) =>
    part.startsWith('[TODO:') ? <mark key={i} className="bg-signal/30 text-ink outline-1 outline-offset-1 outline-dashed outline-muted">{part}</mark> : part);
}
