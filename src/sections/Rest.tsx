import { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import * as Tabs from '@radix-ui/react-tabs';
import { Check, Copy, Download } from 'lucide-react';
import { site } from '../content';
import { usePrefs } from '../lib/prefs';
import { button, cx, LinkButton, useSeen } from '../components/ui';
import { LabDrawing } from './LabDrawings';

export function Profile() {
  const { t } = usePrefs();
  const p = t.profile;
  return (
    <section id="profil" aria-labelledby="h-profil" className="py-20 lg:py-28">
      <div className="wrap print-flow grid gap-x-16 gap-y-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="h-profil" className="title">{p.h}</h2>
          <div className="print-text mt-7 space-y-6 text-[clamp(1.25rem,1.05rem+0.8vw,1.75rem)] leading-[1.42]">
            <p>{p.text}</p>
            <p className="font-bold">{p.goal}</p>
          </div>
        </div>
        <dl className="self-end lg:col-span-5 lg:pb-1">
          {p.facts.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.75rem_minmax(0,1fr)] gap-x-4 gap-y-1 border-t max-[359px]:grid-cols-1 sm:grid-cols-[8.5rem_minmax(0,1fr)] border-line py-4 leading-snug last:border-b">
              <dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Lab() {
  const { t } = usePrefs();
  const l = t.lab;
  const [tab, setTab] = useState(l.topics[0]!.id);
  const still = useReducedMotion();
  const [ref, seen] = useSeen<HTMLDivElement>();
  return (
    <section id="labor" aria-labelledby="h-labor" className="bg-sunk py-20 lg:py-28">
      <div className="wrap">
        <h2 id="h-labor" className="title">{l.h}</h2>
        <Tabs.Root ref={ref} value={tab} onValueChange={setTab} orientation="vertical" className={cx('print-flow mt-9 grid gap-x-12 gap-y-6 lg:mt-12 lg:grid-cols-12', seen && 'seen')}>
          <Tabs.List aria-label={l.tabs} className="needs-js no-print flex flex-wrap gap-2 lg:col-span-4 lg:flex-col lg:gap-0 lg:border-t lg:border-line">
            {l.topics.map((x) => (
              <Tabs.Trigger key={x.id} value={x.id} className="group relative min-h-11 rounded-sm border border-muted px-4 text-left font-semibold lg:min-h-19 lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-5 lg:text-[1.5rem] lg:font-bold lg:font-stretch-[106%] lg:hover:bg-panel">
                {tab === x.id && <m.span layoutId="lab" transition={{ duration: still ? 0 : 0.25, ease: 'easeOut' }} className="absolute inset-0 bg-signal max-lg:rounded-[1px]" />}
                <span className="relative z-10 group-data-[state=active]:text-on-signal">{x.name}</span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
          <div className="lg:col-span-8">
            {l.topics.map((x) => (
              <Tabs.Content key={x.id} value={x.id} forceMount className="tab-panel h-full content-start gap-x-10 gap-y-8 border border-line bg-panel p-6 lg:min-h-[45rem] data-[state=active]:grid data-[state=inactive]:hidden sm:p-10">
                <h3 className="print-only hidden font-bold [html:not(.js)_&]:block">{x.name}</h3>
                <figure className="no-print">
                  <LabDrawing id={x.id} label={x.fig} />
                  <figcaption className="mt-3 text-[0.9375rem] text-muted">{x.fig}</figcaption>
                </figure>
                <ul className="print-tight border-t border-line text-[1.1875rem] leading-snug font-medium">
                  {x.items.map((i) => <li key={i} className="border-b border-line py-3.5 last:border-0 last:pb-0">{i}</li>)}
                </ul>
              </Tabs.Content>
            ))}
          </div>
        </Tabs.Root>
      </div>
    </section>
  );
}

const Screw = ({ className, a }: { className: string; a: number }) => (
  <svg aria-hidden="true" viewBox="-10 -10 20 20" className={cx('no-print absolute size-5', className)}>
    <circle r="8.5" className="fill-bg stroke-plate-line" strokeWidth="1.5" /><path d="M-6 0H6" transform={`rotate(${a})`} className="stroke-plate-line" strokeWidth="2.5" />
  </svg>
);

/** Kenntnisse als Typenschild, wie es auf Motoren und Schaltschränken sitzt. */
export function Skills() {
  const { t } = usePrefs();
  const span = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-7', 'lg:col-span-5', 'lg:col-span-12'];
  return (
    <section id="kenntnisse" aria-labelledby="h-kenntnisse" className="py-20 lg:py-28">
      <div className="wrap">
        <div className="relative rounded-md border-2 border-plate-line bg-plate p-8 sm:p-12 print:border-0 print:p-0">
          <Screw className="top-2 left-2 sm:top-3 sm:left-3" a={35} /><Screw className="top-2 right-2 sm:top-3 sm:right-3" a={-20} />
          <Screw className="bottom-2 left-2 sm:bottom-3 sm:left-3" a={80} /><Screw className="right-2 bottom-2 sm:right-3 sm:bottom-3" a={10} />
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pb-6">
            <h2 id="h-kenntnisse" className="title">{t.skills.h}</h2>
            <p className="no-print font-semibold font-stretch-[112%]">{site.name}</p>
          </div>
          <div className="grid border-t-2 border-l-2 border-plate-line lg:grid-cols-12 print:border-0">
            {t.skills.groups.map((g, i) => (
              <div key={g.name} className={cx('border-r-2 border-b-2 border-plate-line px-4 pt-3.5 pb-5 sm:px-5 print:border-0 print:p-0', span[i])}>
                <h3 className="text-[0.9375rem] font-semibold">{g.name}</h3>
                <ul className="print-text mt-1.5 flex flex-wrap gap-x-7 gap-y-1 text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-tight font-bold font-stretch-[78%]">
                  {g.items.map((x) => { const q = x.match(/^(.*?) (\(.*\))$/); return <li key={x}>{q ? <>{q[1]} <span className="text-[0.62em] font-medium font-stretch-[95%]">{q[2]}</span></> : x}</li>; })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Education() {
  const { t } = usePrefs();
  return (
    <section id="ausbildung" aria-labelledby="h-ausbildung" className="border-t border-line py-20 lg:py-28">
      <div className="wrap">
        <h2 id="h-ausbildung" className="title">{t.edu.h}</h2>
        <ol className="mt-10 lg:mt-14">
          {t.edu.items.map((x, i) => (
            <li key={x.from} className="print-flow relative grid gap-x-16 gap-y-3 pb-14 pl-9 last:pb-0 lg:grid-cols-12 lg:pl-12">
              <span aria-hidden="true" className={cx('no-print absolute top-2 left-0 size-5 rounded-full border-[5px] lg:top-4', i ? 'border-muted bg-bg' : 'border-signal bg-signal')} />
              {i === 0 && <span aria-hidden="true" className="no-print absolute top-7 -bottom-2 left-[0.5625rem] w-0.5 bg-line lg:top-9 lg:-bottom-4" />}
              <div className="lg:col-span-5">
                <p aria-hidden="true" className="no-print text-[clamp(2rem,1.2rem+2.6vw,3.75rem)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap font-stretch-[112%]">{x.from}–{x.to}</p>
                <p className="mt-2 text-muted">{x.when}</p>
              </div>
              <div className="lg:col-span-7">
                <h3 className="text-[clamp(1.375rem,1.1rem+1vw,2rem)] leading-tight font-bold font-stretch-[106%]">{x.title}</h3>
                <p className="mt-2 text-lg" lang={i === 0 ? 'de' : undefined}>{x.where}</p>
                <p className="text-muted">{x.note}</p>
                {x.parts.length > 0 && (
                  <ul className="no-print mt-6 border-t border-line">
                    {x.parts.map(([when, what, href]) => (
                      <li key={href}><a href={href} className="flex min-h-13 flex-wrap items-center gap-x-6 border-b border-line py-2.5 no-underline hover:text-accent"><span className="w-52 text-muted">{when}</span><span className="font-semibold underline decoration-line decoration-2 underline-offset-4">{what}</span></a></li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = usePrefs();
  const c = t.contact;
  const [state, setState] = useState<'copied' | 'manual' | null>(null);
  const link = useRef<HTMLAnchorElement>(null);
  const copy = async () => {
    try { await navigator.clipboard.writeText(site.mail); setState('copied'); }
    catch {
      const r = document.createRange(); r.selectNodeContents(link.current!);
      const s = getSelection()!; s.removeAllRanges(); s.addRange(r);
      setState(document.execCommand('copy') ? 'copied' : 'manual');
    }
  };
  return (
    <section id="kontakt" aria-labelledby="h-kontakt" className="is-signal graph bg-signal py-20 text-on-signal lg:py-28">
      <div className="wrap">
        <h2 id="h-kontakt" className="title">{c.h}</h2>
        <p className="mt-4 text-[clamp(1.25rem,1.05rem+0.8vw,1.75rem)] font-medium">{c.lead}</p>
        <a ref={link} href={`mailto:${site.mail}`} className="mt-9 block w-fit max-w-full text-[clamp(1.4rem,-0.1rem+6.1vw,5.6rem)] leading-[1.1] font-extrabold tracking-[-0.035em] underline decoration-[0.06em] underline-offset-[0.14em] font-stretch-[106%] hover:decoration-[0.11em] max-sm:font-stretch-[88%]">{site.mail}</a>
        <div className="no-print mt-10 flex flex-wrap items-center gap-3">
          <button type="button" onClick={copy} className={button('coal', 'needs-js')}>{state === 'copied' ? <Check aria-hidden="true" size={19} /> : <Copy aria-hidden="true" size={19} />}{c.copy}</button>
          {site.cv && <LinkButton kind="signalLine" href={site.cv} download><Download aria-hidden="true" size={19} />{t.cta.cv}</LinkButton>}
          <span role="status" className="font-semibold">{state && c[state]}</span>
        </div>
        <dl className="mt-14 flex flex-wrap gap-x-14 gap-y-3 border-t-2 border-on-signal pt-5 print:mt-1 print:border-0 print:pt-0">
          {c.facts.map(([k, v]) => <div key={k} className="flex gap-3"><dt>{k}</dt><dd className="font-bold">{v}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}

/* RECHTSSEITEN AUS
export function Legal() {
  const { t, page } = usePrefs();
  const d = page === 'imprint' ? t.legal.imprint : t.legal.privacy;
  return <LegalBody h={d.h} blocks={d.blocks} />;
}
function LegalBody({ h, blocks }: { h: string; blocks: string[][] }) {
  const { t } = usePrefs();
  return (
    <div className="wrap py-14 lg:py-20">
      <div className="max-w-[44rem]">
        <h1 className="title">{h}</h1>
        {JSON.stringify(blocks).includes('[TODO') && <p className="mt-7 rounded-sm border-2 border-ink px-5 py-4 font-semibold">{t.legal.notice}</p>}
        {blocks.map(([title, ...ps]) => (
          <section key={title} className="mt-10">
            <h2 className="text-2xl leading-tight font-bold">{title}</h2>
            <div className="mt-3 space-y-3.5">{ps.map((x) => <LegalText key={x} x={x} />)}</div>
          </section>
        ))}
        <p className="no-print mt-14"><a className="text-accent underline underline-offset-4 hover:text-ink" href="index.html">{t.legal.back}</a></p>
      </div>
    </div>
  );
}
function LegalText({ x }: { x: string }) {
  const { t } = usePrefs();
  if (x === '@mail') return <p>{t.legal.mail} <a className="text-accent underline underline-offset-4 hover:text-ink" href={`mailto:${site.mail}`}>{site.mail}</a></p>;
  return <p>{x.split(/(\[TODO: [^\]]+\]|https:\S+)/).map((s, i) => (s.startsWith('https:') ? <a key={i} href={s} className="break-words text-accent underline underline-offset-4 hover:text-ink">{s}</a> : s.startsWith('[TODO:') ? <mark key={i} className="bg-signal/30 text-ink outline-1 outline-offset-1 outline-dashed outline-muted">{s}</mark> : s))}</p>;
}
*/
