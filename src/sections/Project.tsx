import { useEffect, useRef, useState } from 'react';
import { site } from '../content';
import { usePrefs } from '../lib/prefs';
import { sim } from '../lib/sim';
import { cx } from '../components/ui';
import { LoopDiagram, type Block } from './LoopDiagram';
import { useSim } from './Stage';

/** Welche Blöcke zu welchem Arbeitsschritt gehören. */
const FOCUS: readonly (readonly Block[])[] = [['motor', 'plant'], ['amp', 'motor'], ['ctrl'], ['ctrl', 'amp', 'motor', 'plant', 'sensor', 'set']];

export function Project() {
  const { t } = usePrefs();
  const s = useSim();
  const p = t.project;
  const [step, setStep] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setStep(Number((e.target as HTMLElement).dataset.step)); }), { rootMargin: '-45% 0px -50%' });
    list.current?.querySelectorAll('[data-step]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="projekt" aria-labelledby="h-projekt" className="is-dark bg-night py-20 text-chalk lg:py-28">
      <div className="wrap">
        <h2 id="h-projekt" lang="en" className="text-[clamp(2.75rem,0.9rem+7.6vw,9rem)] leading-[0.92] font-extrabold tracking-[-0.04em] font-stretch-[118%] max-sm:font-stretch-[100%]">Ball on the Wheel</h2>
        <p className="mt-5 flex flex-wrap gap-x-8 gap-y-1 text-lg text-ash"><span>{p.kind}</span><span lang="de">{site.school}</span></p>

        <div className="print-flow mt-12 grid gap-x-16 gap-y-12 lg:mt-16 lg:grid-cols-12">
          <ol ref={list} className="order-2 lg:order-1 lg:col-span-5">
            {p.steps.map((x, i) => (
              <li key={i} data-step={i} className={cx('border-t py-7 transition-colors duration-300 lg:flex lg:min-h-[42vh] lg:flex-col lg:justify-center lg:py-0', step === i ? 'lg:border-glow' : '', 'border-seam')}>
                <h3 className={cx('text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] leading-tight font-bold font-stretch-[108%] transition-colors duration-300', step === i && 'lg:text-glow')}>{x.h}</h3>
                <p className="mt-3 max-w-[32em] text-[1.125rem] text-chalk/90">{x.p}</p>
              </li>
            ))}
          </ol>
          <div className="no-print order-1 lg:order-2 lg:col-span-7">
            <figure className="lg:sticky lg:top-[calc(50vh-15rem)]">
              <LoopDiagram active={FOCUS[step]!} />
              <figcaption className="mt-6 hidden flex-wrap items-center justify-between gap-4 text-[0.9375rem] text-ash sm:flex">
                <span className="if-motion">{p.loop.live}</span>
                <button type="button" onClick={() => sim.kick()} className="needs-js if-motion min-h-11 rounded-sm border-2 border-chalk px-4 text-base font-semibold text-chalk hover:bg-chalk hover:text-coal">{s.phase === 'gone' ? t.sim.again : t.sim.kick}</button>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
