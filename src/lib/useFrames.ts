import { useEffect, type RefObject } from 'react';
import { sim } from './sim';

/** Zeichnet die Simulation in ein Element, aber nur solange es sichtbar ist. */
export function useFrames(ref: RefObject<Element | null>, draw: () => void, key: string) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = false;
    const off = sim.onFrame(() => { if (visible) draw(); });
    const io = new IntersectionObserver((es) => {
      visible = es[es.length - 1]!.isIntersecting;
      if (visible) draw();
    }, { rootMargin: '80px' });
    io.observe(el);
    return () => { off(); io.disconnect(); };
    // draw liest nur Refs und die Sprache; key meldet einen Wechsel der Sprache.
  }, [key]);
}

/** Setzt Text nur bei Änderung, denn jede Zuweisung kostet eine Layoutberechnung. */
export const setText = (el: Element | null, s: string) => { if (el && el.textContent !== s) el.textContent = s; };
