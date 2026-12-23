import { usePrefs } from '../lib/prefs';
import { cx, useSeen, WithTodos } from '../components/ui';

/** Prinzipskizze: vier Kameras um einen Profilquerschnitt, Kontur und Maße. */
function MeasureSketch() {
  const { t } = usePrefs();
  const [ref, seen] = useSeen<SVGSVGElement>();
  return (
    <svg ref={ref} viewBox="0 0 640 560" role="img" aria-label={t.practice.sketchAlt} className={cx('w-full', seen && 'seen')}>
      <g className="stroke-ink" fill="none" strokeWidth="2.5">
        <circle cx="320" cy="280" r="262" />
        <circle cx="320" cy="280" r="236" strokeWidth="1.5" className="stroke-muted" />
      </g>
      {[45, 135, 225, 315].map((a, i) => (
        <g key={a} transform={`rotate(${a} 320 280)`}>
          <path className="pop fill-signal" style={{ ['--i' as string]: 2 + i }} fillOpacity=".3" d="M320 96 204 330H436Z" />
          <rect x="284" y="26" width="72" height="44" rx="3" className="fill-ink" />
          <path d="M300 70H340L348 92H292Z" className="fill-ink" />
        </g>
      ))}
      <path className="fill-panel" d="M212 196H392V252H434V364H212V336H232V230H212Z" />
      <g fill="none" className="stroke-ink" strokeWidth="2.5">
        <path d="M252 216H318V274H252ZM334 216H372V256H334ZM252 290H414V344H252ZM352 290V344" />
        <path pathLength={1} className="draw stroke-accent" strokeWidth="6" strokeLinejoin="round" style={{ ['--i' as string]: 6 }} d="M212 196H392V252H434V364H212V336H232V230H212Z" />
      </g>
      <defs><marker id="dim" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0 2 10 5 0 8Z" className="fill-ink" /></marker></defs>
      <g className="pop stroke-ink" fill="none" strokeWidth="1.75" style={{ ['--i' as string]: 16 }}>
        <path d="M212 374V424M434 374V424M444 196H492M444 364H492" strokeWidth="1.25" />
        <path d="M212 412H434" markerStart="url(#dim)" markerEnd="url(#dim)" />
        <path d="M480 196V364" markerStart="url(#dim)" markerEnd="url(#dim)" />
        <g stroke="none" className="fill-ink" fontFamily="var(--font-mono)" fontWeight="500" fontSize="24"><text x="316" y="442">b</text><text x="492" y="288">h</text></g>
      </g>
    </svg>
  );
}

export function Practice() {
  const { t } = usePrefs();
  const p = t.practice;
  return (
    <section id="praxis" aria-labelledby="h-praxis" className="py-20 lg:py-28">
      <div className="wrap print-flow grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
        <figure className="no-print order-2 lg:order-1 lg:col-span-6">
          <MeasureSketch />
          <figcaption className="mt-4 text-[0.9375rem] text-muted">{p.sketch}</figcaption>
        </figure>
        <div className="order-1 lg:order-2 lg:col-span-6">
          <h2 id="h-praxis" className="title">{p.h}</h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">{p.meta.map((m) => <span key={m} className="block">{m}</span>)}<span className="mt-1 block"><WithTodos text={p.todo} /></span></p>
          <h3 className="mt-9 text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] leading-tight font-bold font-stretch-[106%]">{p.title}</h3>
          <ul className="print-tight mt-5 text-[1.1875rem] leading-snug">
            {p.tasks.map((x) => <li key={x} className="border-t border-line py-4 last:border-b">{x}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
