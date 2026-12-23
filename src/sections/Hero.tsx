import { ArrowDown, Download } from 'lucide-react';
import { site } from '../content';
import { usePrefs } from '../lib/prefs';
import { Ball, LinkButton } from '../components/ui';
import { Stage } from './Stage';

function Photo() {
  const { t } = usePrefs();
  // Höhe folgt dem freien Platz: Name, Text und Buttons bleiben auf Laptops ohne Scrollen sichtbar.
  const box = `aspect-4/5 max-w-none h-[min(57.5vw,17rem)] sm:h-80 sm:max-lg:row-span-2 ${site.cv ? 'lg:h-[clamp(9rem,74svh-25rem,20rem)]' : 'lg:h-[clamp(9rem,74svh-21rem,20rem)]'} xl:row-span-2 xl:h-[clamp(10rem,min(74svh-16.5rem,56vw-27rem),22rem)] print:h-40`;
  if (site.photo) return <img src={site.photo} width={320} height={400} alt={t.hero.photoAlt} className={`${box} w-auto object-cover`} />;
  return (
    <div className={`${box} no-print relative overflow-hidden bg-signal`}>
      <svg aria-hidden="true" viewBox="0 0 160 200" className="size-full"><g transform="translate(80 206)"><Ball r={92} /></g></svg>
      <span className="absolute inset-x-0 top-3 text-center text-[0.9375rem] font-semibold text-on-signal">{t.hero.photoTodo}</span>
    </div>
  );
}

export function Hero() {
  const { t } = usePrefs();
  return (
    <section id="start" aria-labelledby="name" className="grid lg:min-h-[min(56rem,calc(100svh-4.5rem))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)]">
      <div className="flex flex-col justify-between gap-10 px-[clamp(1.25rem,4.2vw,4rem)] py-10 lg:gap-8 lg:py-[clamp(1.5rem,6svh,3.5rem)] xl:pr-8 lg:pl-[max(clamp(1.25rem,4.2vw,4rem),calc((100vw-88rem)/2+4rem))]">
        <div>
          <h1 id="name" className="text-[clamp(2.75rem,1rem+7.6vw,4rem)] leading-[0.94] whitespace-nowrap sm:text-[9vw] lg:text-[min(6vw,12.5svh,5.375rem)] font-extrabold tracking-[-0.035em] font-stretch-[118%] max-sm:font-stretch-[108%]">Firas <br />Abu Khaled</h1>
          <p className="mt-6 max-w-[24em] text-[clamp(1.375rem,1.05rem+1.15vw,2rem)] leading-tight font-medium text-balance lg:text-[min(1.05rem+1.15vw,4svh,2rem)]">{t.hero.fields}</p>
        </div>
        <div className="grid grid-cols-[auto_minmax(0,1fr)] grid-rows-[1fr_auto] gap-x-5 gap-y-8 max-[359px]:grid-cols-1 sm:gap-x-6 sm:gap-y-6">
          <Photo />
          <div className="space-y-3 self-end text-[1.0625rem] leading-snug">
            <p className="font-semibold">{t.hero.degree}</p>
            <p className="text-muted">{t.profile.facts[2]![1]}</p>
          </div>
          <div className="no-print flex flex-wrap gap-3 max-sm:col-span-full lg:max-xl:col-span-full">
            <LinkButton kind="signal" href="#kontakt">{t.cta.contact}<ArrowDown aria-hidden="true" size={19} /></LinkButton>
            {site.cv && <LinkButton kind="line" href={site.cv} download><Download aria-hidden="true" size={19} />{t.cta.cv}</LinkButton>}
          </div>
        </div>
      </div>
      <Stage />
    </section>
  );
}
