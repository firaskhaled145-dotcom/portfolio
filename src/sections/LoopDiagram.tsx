import { useEffect, useRef } from 'react';
import { sim } from '../lib/sim';
import { usePrefs } from '../lib/prefs';
import { cx } from '../components/ui';
import { formatDeg } from './Stage';

export type Block = 'set' | 'ctrl' | 'amp' | 'motor' | 'plant' | 'sensor';
type Box = [x: number, y: number, w: number, h: number];

/* Breit: der Kreis läuft im Uhrzeigersinn. Schmal: senkrecht mit Rückführung rechts. */
const WIDE = {
  view: '0 0 760 430',
  box: { set: [1, 48, 124, 64], ctrl: [270, 36, 176, 88], amp: [530, 36, 228, 88], motor: [554, 304, 180, 88], plant: [350, 304, 150, 88], sensor: [82, 304, 216, 88] } as Record<Block, Box>,
  sum: [190, 80],
  edges: ['M125 80H168', 'M212 80H266', 'M446 80H526', 'M644 124V300', 'M554 348H504', 'M350 348H302', 'M190 304V102'],
  round: 'M212 80H644V348H190V102',
  minus: [208, 122],
  vals: { e: [300, 178], u: [300, 214], y: [300, 250] }, valX: 520,
} as const;
const TALL = {
  view: '0 0 340 596',
  box: { set: [30, 1, 220, 50], ctrl: [30, 160, 220, 62], amp: [30, 264, 220, 56], motor: [30, 362, 220, 62], plant: [30, 466, 220, 50], sensor: [30, 544, 220, 50] } as Record<Block, Box>,
  sum: [140, 104],
  edges: ['M140 51V80', 'M140 126V156', 'M140 222V260', 'M140 320V358', 'M140 424V462', 'M140 516V540', 'M250 569H310V104H163'],
  round: 'M140 126V569H310V104H163',
  minus: [172, 92],
  vals: null, valX: 0,
} as const;

function Diagram({ wide, active }: { wide: boolean; active: readonly Block[] }) {
  const { t, lang } = usePrefs();
  const l = t.project.loop, g = wide ? WIDE : TALL, id = wide ? 'w' : 't';
  const flow = useRef<SVGPathElement>(null);
  const e = useRef<SVGTextElement>(null), u = useRef<SVGTextElement>(null), y = useRef<SVGTextElement>(null);

  useEffect(() => {
    let off = 0;
    return sim.onFrame(() => {
      const { phase } = sim.getSnapshot();
      const closed = phase === 'balance';
      if (e.current) e.current.textContent = formatDeg(-sim.phi, lang === 'de');
      if (y.current) y.current.textContent = formatDeg(sim.phi, lang === 'de');
      if (u.current) { const v = Math.round(sim.u); u.current.textContent = (v < 0 ? '−' : '+') + Math.abs(v); }
      if (!flow.current) return;
      off -= 2.2;
      flow.current.setAttribute('stroke-dashoffset', off.toFixed(1));
      flow.current.setAttribute('opacity', sim.active && closed ? '1' : '0');
    });
  }, [lang]);

  const label: Record<Block, [string, string?]> = { set: [l.set], ctrl: [l.ctrl, l.ctrlSub], amp: [l.amp], motor: [l.motor, l.motorSub], plant: [l.plant], sensor: [l.sensor] };
  return (
    <svg viewBox={g.view} role="img" aria-label={l.alt} className={cx('w-full', wide ? 'hidden sm:block' : 'mx-auto max-w-[23rem] sm:hidden')}>
      <defs><marker id={`head-${id}`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse"><path d="M0 0 10 5 0 10Z" fill="var(--ash)" /></marker></defs>
      <g fill="none" stroke="var(--ash)" strokeWidth="2">{g.edges.map((d) => <path key={d} d={d} markerEnd={`url(#head-${id})`} />)}</g>
      <path ref={flow} d={g.round} fill="none" stroke="var(--glow)" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 27" opacity="0" />
      <circle cx={g.sum[0]} cy={g.sum[1]} r="19" className="fill-night" stroke="var(--chalk)" strokeWidth="2" />
      <path d={`M${g.sum[0] - 9} ${g.sum[1]}h18M${g.sum[0]} ${g.sum[1] - 9}v18`} stroke="var(--chalk)" strokeWidth="2" />
      <text x={g.minus[0]} y={g.minus[1]} fill="var(--chalk)" fontSize="24" fontWeight="600">−</text>
      {(Object.keys(g.box) as Block[]).map((k) => {
        const [x, by, w, h] = g.box[k], on = active.includes(k), [a, b] = label[k];
        return (
          <g key={k} className="transition-colors duration-300" style={{ color: on ? 'var(--on-signal)' : 'var(--chalk)' }}>
            <rect x={x} y={by} width={w} height={h} rx="3" strokeWidth="2" strokeDasharray={k === 'set' ? '6 5' : undefined} stroke={on ? 'var(--signal)' : k === 'set' ? 'var(--ash)' : 'var(--chalk)'} className={cx('transition-[fill] duration-300', on ? 'fill-signal' : 'fill-night')} />
            <text x={x + w / 2} y={by + h / 2 + (b ? -3 : 7)} textAnchor="middle" fill="currentColor" fontSize="20" fontWeight="650">{a}</text>
            {b && <text x={x + w / 2} y={by + h / 2 + 21} textAnchor="middle" fill="currentColor" fontSize="17">{b}</text>}
          </g>
        );
      })}
      {g.vals && (
        <g aria-hidden="true" fontFamily="var(--font-mono)" fontSize="22" fontWeight="500" fill="var(--chalk)" className="if-motion">
          {([['e', e, ''], ['u', u, ' rad/s²'], ['y', y, '']] as const).map(([k, ref, unit]) => (
            <g key={k}>
              <text x={g.vals[k][0]} y={g.vals[k][1]} fill="var(--glow)">{k}</text>
              <text ref={ref} x={g.valX - 70} y={g.vals[k][1]} textAnchor="end">+0</text>
              {unit && <text x={g.valX - 62} y={g.vals[k][1]} fontSize="16" fill="var(--ash)">{unit.trim()}</text>}
            </g>
          ))}
          <g fontSize="17" fill="var(--glow)"><text x="143" y="70">w</text><text x="234" y="70">e</text><text x="480" y="70">u</text><text x="320" y="338">y</text></g>
        </g>
      )}
    </svg>
  );
}

export function LoopDiagram({ active }: { active: readonly Block[] }) {
  return <><Diagram wide active={active} /><Diagram wide={false} active={['ctrl']} /></>;
}
