import type { CSSProperties, ReactNode } from 'react';
import { usePrefs } from '../lib/prefs';

/* Fünf kleine Fachzeichnungen, je Thema eine. Feldgröße 560 × 300. */
/* In „map“ steht neben jeder Zeichnung ihr linker Versatz, damit sie mittig sitzt. */
const at = (i: number) => ({ '--i': i }) as CSSProperties;
const Line = ({ d, i = 0, green, w = 2.5 }: { d: string; i?: number; green?: boolean; w?: number }) =>
  <path d={d} pathLength={1} className={`draw ${green ? 'stroke-accent' : 'stroke-ink'}`} strokeWidth={w} style={at(i)} />;
const T = ({ x, y, children, mid, i = 0 }: { x: number; y: number; children: ReactNode; mid?: boolean; i?: number }) =>
  <text x={x} y={y} textAnchor={mid ? 'middle' : 'start'} className="pop fill-ink" fontSize="18" fontWeight="550" style={at(i)}>{children}</text>;

function Grafcet() {
  const step = (y: number, n: string, i: number) => <g><Line i={i} d={`M196 ${y}h52v52h-52z`} /><T mid i={i + 2} x={222} y={y + 33}>{n}</T></g>;
  const trans = (y: number, i: number) => <><Line i={i} d={`M222 ${y}V${y + 38}`} /><Line i={i + 1} w={5} d={`M202 ${y + 19}h40`} /></>;
  return (
    <>
      {step(14, '0', 0)}<Line i={0} d="M202 20h40v40h-40z" w={1.75} />
      {trans(66, 2)}{step(104, '1', 3)}<Line i={5} d="M248 130h34M282 108h128v44h-128z" />
      {trans(156, 6)}{step(194, '2', 7)}<Line i={9} d="M248 220h34M282 198h128v44h-128z" />
      <Line i={11} green w={3.5} d="M222 246V284H120V40H186" />
      <path className="pop fill-accent" style={at(20)} d="M194 40 180 33V47Z" />
      <Line i={12} w={5} d="M202 265h40" />
      <Line i={8} w={1.75} green d="M298 130h96M298 220h64" />
    </>
  );
}

function StepResponse() {
  const { t } = usePrefs();
  let d = 'M70 250';
  /* PT2, Dämpfung 0,35 */
  const z = 0.35, wn = 0.034, wd = wn * Math.sqrt(1 - z * z);
  for (let x = 0; x <= 430; x += 4) {
    const y = 1 - Math.exp(-z * wn * x) * (Math.cos(wd * x) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * x));
    d += `L${70 + x} ${(250 - 150 * y).toFixed(1)}`;
  }
  return (
    <>
      <Line d="M70 20V250H520" />
      <path className="pop stroke-ink" strokeWidth="2" strokeDasharray="9 7" style={at(4)} d="M70 100H520" />
      <Line i={5} green w={5} d={d} />
      <T i={8} x={400} y={88}>{t.lab.figs.setpoint}</T><T i={3} x={506} y={278}>t</T><T i={3} x={44} y={36}>y</T>
    </>
  );
}

function Interrupts() {
  const { t } = usePrefs();
  return (
    <>
      <path className="pop stroke-ink" strokeWidth="2" strokeDasharray="7 6" style={at(2)} d="M296 44V284" />
      <T mid i={2} x={296} y={32}>{t.lab.figs.event}</T>
      <T x={14} y={112}>Polling</T>
      <Line i={1} d="M130 128h24v-36h22v36h58v-36h22v36h58v-36h22v36h58v-36h22v36h84" />
      <Line i={9} green w={7} d="M314 92h22" />
      <Line i={11} w={2} d="M296 150v12M314 150v12M296 156h18" />
      <T x={14} y={238}>Interrupt</T>
      <Line i={5} d="M130 254H298v-42h40v42h162" />
      <Line i={10} green w={7} d="M298 212h40" />
    </>
  );
}

function HBridge() {
  const leg = (x: number, i: number, a: boolean) => (
    <>
      <Line i={i} d={`M${x} 30V${a ? 62 : 62}M${x} 102V198M${x} 238V270`} />
      <Line i={i + 2} green={a} w={a ? 5 : 2.5} d={a ? `M${x} 62V102` : `M${x} 102L${x - 24} 66`} />
      <Line i={i + 2} green={!a} w={!a ? 5 : 2.5} d={!a ? `M${x} 198V238` : `M${x} 238L${x - 24} 202`} />
    </>
  );
  return (
    <>
      <Line d="M90 30H440M90 270H440" />
      {leg(160, 2, true)}{leg(400, 4, false)}
      <Line i={7} d="M160 150H240M320 150H400" />
      <circle pathLength={1} className="draw stroke-ink" cx="280" cy="150" r="40" strokeWidth="2.5" style={at(8)} />
      <text x="280" y="160" textAnchor="middle" fontSize="30" fontWeight="700" className="pop fill-ink" style={at(11)}>M</text>
      <Line i={13} green w={4} d="M190 126H226" /><path className="pop fill-accent" style={at(22)} d="M240 126 224 117V135Z" />
      <T x={64} y={36}>+</T><T x={64} y={276}>−</T>
      {([['S1', 112, 88], ['S2', 112, 224], ['S3', 420, 88], ['S4', 420, 224]] as const).map(([n, x, y]) => <T key={n} i={10} x={n === 'S1' || n === 'S2' ? x - 12 : x} y={y}>{n}</T>)}
    </>
  );
}

function Scope() {
  const { t } = usePrefs();
  let d = 'M60 200', x = 60;
  for (const on of [18, 30, 44, 50, 44, 30]) { d += `V80h${on}V200h${70 - on}`; x += 70; }
  let m = '';
  [18, 30, 44, 50, 44, 30].forEach((on, i) => { m += `${i ? 'L' : 'M'}${60 + 70 * i + 35} ${(200 - (120 * on) / 70).toFixed(0)}`; });
  return (
    <>
      <path className="stroke-line" strokeWidth="1.5" d="M60 20V260M130 20V260M200 20V260M270 20V260M340 20V260M410 20V260M480 20V260M40 60H500M40 100H500M40 140H500M40 180H500M40 220H500" />
      <Line d="M40 20H500V260H40Z" />
      <Line i={3} d={d + `H${x}`} />
      <Line i={9} green w={5} d={m} />
      <path className="stroke-accent" strokeWidth="5" d="M40 286h28" /><T x={78} y={292}>{t.lab.figs.mean}</T>
    </>
  );
}

const map: Record<string, [() => ReactNode, number]> = { steuerung: [Grafcet, -15], regelung: [StepResponse, 2], embedded: [Interrupts, -23], auto: [HBridge, -26], mess: [Scope, -10] };

export function LabDrawing({ id, label }: { id: string; label: string }) {
  const [D, x] = map[id]!;
  return <svg viewBox={`${x} 0 560 300`} role="img" aria-label={label} fill="none" className="mx-auto block w-full max-w-[42rem] [&_text]:stroke-none"><D /></svg>;
}
