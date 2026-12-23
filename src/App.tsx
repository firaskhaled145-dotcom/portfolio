import { Suspense } from 'react';
import { domMax, LazyMotion, MotionConfig } from 'motion/react';
import type { PageId } from './content';
import { PrefsProvider, usePrefs } from './lib/prefs';
import { Footer, Header } from './components/Header';
import { Hero } from './sections/Hero';
import { Project } from './sections/Project';
import { Practice } from './sections/Practice';
import { Contact, Education, Lab, /* Legal, */ Profile, Skills } from './sections/Rest';

function Skip() {
  const { t } = usePrefs();
  return <a href="#inhalt" className="no-print fixed -top-24 left-4 z-50 rounded-sm bg-ink px-5 py-3 font-semibold text-bg focus:top-3">{t.ui.skip}</a>;
}

export function App({ page }: { page: PageId }) {
  return (
    <PrefsProvider page={page}>
      <LazyMotion features={domMax} strict><MotionConfig reducedMotion="user">
        <Skip />
        <Header />
        <main id="inhalt" tabIndex={-1}>
          {/* Jede Suspense-Grenze ist ein eigener Schritt beim Übernehmen der fertigen Seite. */}
          {page === 'home' ? <><Hero />{[Profile, Project, Practice, Lab, Skills, Education, Contact].map((S, i) => <Suspense key={i}><S /></Suspense>)}</> : null /* RECHTSSEITEN AUS: <Legal /> */}
        </main>
        <Footer />
      </MotionConfig></LazyMotion>
    </PrefsProvider>
  );
}