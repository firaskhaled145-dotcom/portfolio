import { useEffect, useRef, useSyncExternalStore, type PointerEvent } from 'react';
import { AnimatePresence } from 'motion/react';
import * as m from 'motion/react-m';
import * as Slider from '@radix-ui/react-slider';
import * as Switch from '@radix-ui/react-switch';
import { DEG, GEO, sim, WINDOW } from '../lib/sim';
import { usePrefs } from '../lib/prefs';
import { setText, useFrames } from '../lib/useFrames';
import { Ball } from '../components/ui';

const RANGE = 15; // Grad
const ARC = GEO.R + GEO.r + 104;
const HOLES = Array.from({ length: 8 }, (_, i) => i * 45);
const TICKS = Array.from({ length: 72 }, (_, i) => i * 5);

export function useSim() { return useSyncExternalStore(sim.subscribe, sim.getSnapshot, sim.getSnapshot); }

export function formatDeg(rad: number, comma: boolean) {
  const d = Math.abs(rad * DEG) < 0.05 ? 0 : rad * DEG;
  const s = Math.abs(d).toFixed(1);
  return (d < 0 ? '−' : '+') + (comma ? s.replace('.', ',') : s) + '°';
}

function plotPath() {
  let d = '', pen = false;
  for (let i = 0; i < WINDOW; i++) {
    const v = sim.hist[i]!;
    if (Number.isNaN(v)) { pen = false; continue; }
    const y = 50 - Math.max(-RANGE, Math.min(RANGE, v * DEG)) * (48 / RANGE);
    d += `${pen ? 'L' : 'M'}${((i * 600) / (WINDOW - 1)).toFixed(1)} ${y.toFixed(1)}`;
    pen = true;
  }
  return d || 'M0 50';
}

export function Stage() {
  const { t, lang } = usePrefs();
  const s = useSim();
  const svg = useRef<SVGSVGElement>(null);
  const wheel = useRef<SVGGElement>(null), ball = useRef<SVGGElement>(null), spin = useRef<SVGGElement>(null);
  const arc = useRef<SVGPathElement>(null), ray = useRef<SVGPathElement>(null), plot = useRef<SVGPathElement>(null), mark = useRef<SVGPathElement>(null);
  const read = useRef<HTMLOutputElement>(null);

  useEffect(() => {
    const mq = matchMedia('(prefers-reduced-motion: reduce)');
    const go = () => sim.start(mq.matches);
    /* Der erste Stoß wartet, bis die Seite bedienbar ist. */
    const wait = setTimeout(go, mq.matches ? 0 : 700);
    mq.addEventListener('change', go);
    return () => { clearTimeout(wait); mq.removeEventListener('change', go); };
  }, []);

  useFrames(svg, () => {
    const { phase } = sim.getSnapshot();
    const held = phase === 'balance' || phase === 'free';
    wheel.current?.setAttribute('transform', `rotate(${(sim.wheel * DEG).toFixed(2)})`);
    ball.current?.setAttribute('transform', `translate(${sim.x.toFixed(2)} ${sim.y.toFixed(2)})`);
    spin.current?.setAttribute('transform', `rotate(${(sim.spin * DEG).toFixed(2)})`);
    const ax = GEO.cx + ARC * Math.sin(sim.phi), ay = GEO.cy - ARC * Math.cos(sim.phi);
    arc.current?.setAttribute('d', held ? `M${GEO.cx} ${GEO.cy - ARC}A${ARC} ${ARC} 0 0 ${sim.phi >= 0 ? 1 : 0} ${ax.toFixed(2)} ${ay.toFixed(2)}` : '');
    ray.current?.setAttribute('d', held ? `M${GEO.cx} ${GEO.cy}L${ax.toFixed(2)} ${ay.toFixed(2)}` : '');
    plot.current?.setAttribute('d', plotPath());
    mark.current?.setAttribute('d', sim.mark < 0 ? '' : `M${((sim.mark * 600) / (WINDOW - 1)).toFixed(1)} 0V100`);
    setText(read.current, held || phase === 'drop' ? formatDeg(sim.phi, lang === 'de') : '–');
  }, lang);

  const down = (e: PointerEvent) => {
    const b = svg.current!.getBoundingClientRect();
    sim.kick(e.clientX < b.left + b.width / 2 ? 1 : -1);
  };
  const fallen = s.phase === 'gone' || s.phase === 'flight';

  return (
    <figure className="no-print flex min-h-[40rem] flex-col overflow-hidden bg-signal text-on-signal lg:min-h-0">
      <div className="is-signal graph relative min-h-[21rem] flex-1 contain-content">
        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-6 p-5 sm:p-7">
          <p className="text-base font-semibold">
            {t.sim.angle} φ
            <output ref={read} aria-live="off" className="block h-[1.25em] w-[6ch] contain-strict font-mono text-[2rem] leading-tight font-medium sm:text-[2.5rem]">+0,0°</output>
          </p>
          <p className="max-w-[8.75rem] text-right text-balance sm:max-w-[13rem] text-[0.9375rem] leading-snug">{t.sim.note}</p>
        </div>

        <svg ref={svg} viewBox="0 0 800 720" preserveAspectRatio="xMidYMax meet" role="img" aria-label={t.sim.label}
          onPointerMove={(e) => { if (e.pointerType !== 'touch') sim.nudge(e.movementX); }} onPointerDown={down}
          className="absolute inset-0 size-full cursor-crosshair touch-pan-y overflow-visible select-none">
          <path d={`M${GEO.cx} 60V${GEO.cy}`} stroke="var(--on-signal)" strokeWidth="2" strokeDasharray="28 7 4 7" />
          <path ref={ray} stroke="var(--on-signal)" strokeWidth="2.5" fill="none" />
          <path ref={arc} stroke="var(--on-signal)" strokeWidth="5" fill="none" />
          <g transform={`translate(${GEO.cx} ${GEO.cy})`}>
            <g ref={wheel}>
              <circle r={GEO.R} fill="var(--coal)" />
              <circle r={GEO.R - 34} fill="none" stroke="var(--glow)" strokeOpacity=".55" strokeWidth="2" />
              {TICKS.map((a) => <path key={a} transform={`rotate(${a})`} d={`M0 ${-GEO.R + 10}V${-GEO.R + (a % 45 ? 20 : 30)}`} stroke="var(--glow)" strokeWidth="3" />)}
              {HOLES.map((a) => <circle key={a} transform={`rotate(${a + 22.5})`} cy={-206} r={52} fill="var(--signal)" />)}
              <circle r={96} fill="none" stroke="var(--glow)" strokeWidth="3" />
              {HOLES.filter((a) => a % 90 === 0).map((a) => <circle key={a} transform={`rotate(${a})`} cy={-74} r={8} fill="var(--signal)" />)}
              <path d="M-26-26 26 26M26-26-26 26" stroke="var(--chalk)" strokeWidth="5" />
              <circle r={36} fill="none" stroke="var(--chalk)" strokeWidth="5" />
            </g>
          </g>
          <g ref={ball} transform={`translate(${GEO.cx} ${GEO.cy - GEO.R - GEO.r})`}><g ref={spin}><Ball r={GEO.r} /></g></g>
        </svg>

        <div role="status" className="pointer-events-none absolute inset-x-0 top-[30%] flex justify-center px-4">
          <AnimatePresence>
            {fallen && (
              <m.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                className="is-dark pointer-events-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-3 rounded-sm bg-coal px-5 py-4 text-chalk">
                <span className="font-semibold">{t.sim.fallen}</span>
                <button type="button" onClick={() => sim.setOn(true)} className="min-h-11 rounded-sm bg-signal px-4 font-semibold text-on-signal hover:text-coal hover:bg-chalk">{t.sim.again}</button>
              </m.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="is-dark relative z-10 bg-coal px-5 pt-5 pb-5 text-chalk sm:px-7">
        <div className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1.5 font-mono text-[0.8125rem] leading-none text-ash">
          <div aria-hidden="true" className="flex flex-col justify-between text-right"><span>+15°</span><span>0°</span><span>−15°</span></div>
          <svg viewBox="0 0 600 100" preserveAspectRatio="none" role="img" aria-label={t.sim.plot} className="h-22 w-full contain-strict border-l border-ash [&_path]:fill-none [&_path]:[vector-effect:non-scaling-stroke]">
            <path d="M0 1H600M0 99H600M100 0V100M200 0V100M300 0V100M400 0V100M500 0V100" stroke="var(--seam)" />
            <path d="M0 50H600" stroke="var(--ash)" />
            <path ref={mark} stroke="var(--chalk)" strokeDasharray="4 4" />
            <path ref={plot} d="M0 50H600" stroke="var(--glow)" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <div aria-hidden="true" className="col-start-2 flex justify-between"><span>−6 s</span><span>−3 s</span><span>0 s</span></div>
        </div>

        <div className="needs-js if-motion mt-4 flex flex-wrap items-center gap-x-7 gap-y-3 text-base">
          <label className="flex min-h-11 cursor-pointer items-center gap-3 font-semibold">
            <Switch.Root checked={s.on} onCheckedChange={(v) => sim.setOn(v)} aria-label={t.sim.controller}
              className="relative h-8 w-14 rounded-full border-2 border-ash bg-coal transition-colors data-[state=checked]:border-glow data-[state=checked]:bg-glow">
              <Switch.Thumb className="block size-5 translate-x-1 rounded-full bg-chalk transition-transform duration-150 data-[state=checked]:translate-x-7 data-[state=checked]:bg-coal" />
            </Switch.Root>
            <span>{t.sim.controller} <span className="inline-block min-w-[2.2rem]">{s.on ? t.sim.on : t.sim.off}</span></span>
          </label>
          <div className="flex min-h-11 flex-1 basis-60 items-center gap-3">
            <span aria-hidden="true" className="text-ash">{t.sim.slow}</span>
            <Slider.Root min={0.6} max={1.6} step={0.1} value={[s.speed]} onValueChange={([v]) => sim.setSpeed(v!)} disabled={!s.on} className="relative flex h-11 flex-1 touch-none items-center data-[disabled]:opacity-50">
              <Slider.Track className="relative h-1 grow bg-seam"><Slider.Range className="absolute h-full bg-glow" /></Slider.Track>
              <Slider.Thumb aria-label={t.sim.speed} aria-valuetext={`${Math.round(s.speed * 100)} %`} className="block size-6 rounded-full border-4 border-glow bg-coal" />
            </Slider.Root>
            <span aria-hidden="true" className="text-ash">{t.sim.fast}</span>
          </div>
          <button type="button" onClick={() => sim.kick()} className="min-h-11 rounded-sm border-2 border-chalk px-4 font-semibold hover:bg-chalk hover:text-coal">{t.sim.kick}</button>
        </div>
        <figcaption className="mt-3 text-[0.9375rem] leading-snug text-ash">
          <span className="if-motion">{t.sim.hint}</span><span className="if-still">{t.sim.still}</span>
        </figcaption>
      </div>
    </figure>
  );
}
