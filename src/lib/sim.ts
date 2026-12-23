/**
 * Vereinfachte Simulation „Ball on the Wheel“.
 *
 * Rollender Ball (Vollkugel) auf angetriebenem Rad, ohne Schlupf:
 *   phi'' = A·sin(phi) + B·u      u = Winkelbeschleunigung des Rads
 * Zustandsregler:
 *   u = −(k1·phi + k2·phi' + k3·omega)
 * Die Verstärkungen folgen aus drei vorgegebenen Polen, die der Schieberegler
 * gemeinsam verschiebt. Das Zeitverhalten ist für die Anzeige gewählt und
 * nicht aus dem echten Versuchsstand übernommen.
 */
export const GEO = { cx: 400, cy: 640, R: 330, r: 62 } as const;
const L = GEO.R + GEO.r;

const A = 9;
const B = (2 * GEO.R) / (7 * L);
const DT = 1 / 240;
const KICK = 1.25;
export const WINDOW = 360; // 6 s bei 60 Werten pro Sekunde
export const DEG = 180 / Math.PI;

export type Phase = 'balance' | 'free' | 'flight' | 'gone' | 'drop';
export interface Snapshot { on: boolean; phase: Phase; still: boolean; speed: number }

function gains(s: number) {
  const c2 = 6.2 * s, c1 = 15.36 * s * s, c0 = 14.43 * s ** 3;
  return { k1: (c1 + A) / B, k2: (c2 + c0 / A) / B, k3: -c0 / A };
}

class Sim {
  phi = 0; v = 0; omega = 0; wheel = 0; spin = 0; u = 0;
  x: number = GEO.cx; y: number = GEO.cy - L;
  hist = new Float32Array(WINDOW);
  /** Position des Standbild-Markers im Diagramm, nur bei reduzierter Bewegung. */
  mark = -1;

  private vx = 0; private vy = 0; private lift = 0;
  private k = gains(1);
  private running = false; private last = 0; private acc = 0; private sub = 0; private rest = 0;
  private budget = 1; private dir = 1; private t = 0;
  private frames = new Set<() => void>();
  private listeners = new Set<() => void>();
  private snap: Snapshot = { on: true, phase: 'balance', still: false, speed: 1 };

  getSnapshot = () => this.snap;
  subscribe = (f: () => void) => { this.listeners.add(f); return () => { this.listeners.delete(f); }; };
  /** Wird nach jedem Rechenschritt aufgerufen; Komponenten zeichnen direkt ins SVG. */
  onFrame(f: () => void) { this.frames.add(f); f(); return () => { this.frames.delete(f); }; }

  private set(p: Partial<Snapshot>) { this.snap = { ...this.snap, ...p }; this.listeners.forEach((f) => f()); }
  private paint() { this.frames.forEach((f) => f()); }

  private step() {
    const p = this.snap.phase;
    if (p === 'balance' || p === 'free') {
      this.u = p === 'balance' ? -(this.k.k1 * this.phi + this.k.k2 * this.v + this.k.k3 * this.omega) : 0;
      this.v += (A * Math.sin(this.phi) + B * this.u) * DT;
      this.omega += this.u * DT;
      this.phi += this.v * DT;
      this.spin += ((L * this.v - GEO.R * this.omega) / GEO.r) * DT;
      this.place();
      /* Der Ball löst sich, sobald die Normalkraft null wird. */
      if (p === 'free' && 1.4 * A * Math.cos(this.phi) - this.v * this.v <= 0) {
        this.vx = L * this.v * Math.cos(this.phi);
        this.vy = L * this.v * Math.sin(this.phi);
        this.set({ phase: 'flight' });
      }
    } else if (p === 'flight') {
      this.vy += 1.4 * A * L * DT;
      this.x += this.vx * DT;
      this.y += this.vy * DT;
      this.spin += (this.vx / GEO.r) * DT;
      if (this.y > 900) this.set({ phase: 'gone' });
    } else if (p === 'drop') {
      this.vy += 1.4 * A * L * 0.5 * DT;
      this.lift = Math.max(0, this.lift - this.vy * DT);
      this.y = GEO.cy - L - this.lift;
      if (this.lift === 0) { this.set({ phase: 'balance' }); this.v = 0.55 * this.dir; this.dir = -this.dir; }
    }
    if (p !== 'balance') this.omega *= 1 - 0.8 * DT;
    this.wheel += this.omega * DT;
    this.sub = (this.sub + 1) % 4;
    if (this.sub === 0) {
      this.hist.copyWithin(0, 1);
      this.hist[WINDOW - 1] = p === 'balance' || p === 'free' ? this.phi : NaN;
    }
  }
  private place() {
    this.x = GEO.cx + L * Math.sin(this.phi);
    this.y = GEO.cy - L * Math.cos(this.phi);
  }

  private frame = (now: number) => {
    if (!this.running) return;
    const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
    this.last = now;
    this.t += dt;
    this.budget = Math.min(1, this.budget + dt);
    for (this.acc += dt; this.acc >= DT; this.acc -= DT) this.step();
    /* In Ruhe anhalten: nichts bewegt sich dauerhaft von selbst. */
    const p = this.snap.phase;
    const calm = p === 'balance'
      ? Math.abs(this.phi) < 0.0008 && Math.abs(this.v) < 0.003 && Math.abs(this.omega) < 0.03
      : p === 'gone' && Math.abs(this.omega) < 0.05;
    this.rest = calm ? this.rest + dt : 0;
    if (this.rest > 0.3) {
      if (p === 'balance') { this.phi = this.v = this.u = 0; this.place(); }
      this.omega = 0;
      this.running = false;
    }
    this.paint();
    if (this.running) requestAnimationFrame(this.frame);
  };
  private run() {
    this.rest = 0;
    if (this.running || this.snap.still) return;
    this.running = true;
    this.last = 0;
    requestAnimationFrame(this.frame);
  }

  private push(dv: number) {
    if (this.snap.phase !== 'balance' && this.snap.phase !== 'free') return;
    this.v = Math.max(-1.3, Math.min(1.3, this.v + dv));
    this.run();
  }
  /** Stoß: ohne Angabe abwechselnd nach rechts und links. */
  kick(side?: 1 | -1) {
    if (this.snap.still) return;
    if (this.snap.phase === 'gone' || this.snap.phase === 'flight') { this.setOn(true); return; }
    this.push((side ?? this.dir) * KICK);
    this.dir = -this.dir;
  }
  /** Zeigerbewegung, begrenzt, damit hektische Bewegung den Ball nicht abwirft. */
  nudge(dx: number) {
    if (this.snap.still || this.snap.phase !== 'balance') return;
    const dv = Math.min(this.budget, 0.16, Math.abs(dx) * 0.012);
    if (dv < 0.01) return;
    this.budget -= dv;
    this.push(dx > 0 ? dv : -dv);
  }
  setOn(on: boolean) {
    if (this.snap.still) return;
    if (!on) {
      this.set({ on, phase: 'free' });
      if (Math.abs(this.phi) < 0.01 && Math.abs(this.v) < 0.05) this.v += 0.12 * this.dir;
    } else if (this.snap.phase === 'free' && Math.abs(this.phi) < 0.2) {
      this.set({ on, phase: 'balance' });
    } else {
      this.phi = this.v = this.u = this.vy = 0;
      this.lift = 260;
      this.x = GEO.cx;
      this.y = GEO.cy - L - this.lift;
      this.set({ on, phase: 'drop' });
    }
    this.run();
  }
  setSpeed(speed: number) { this.k = gains(speed); this.set({ speed }); if (!this.snap.still) this.run(); }

  start(still: boolean) {
    this.phi = this.v = this.omega = this.u = this.wheel = this.spin = 0;
    this.hist.fill(0);
    this.mark = -1;
    this.place();
    /* Unveränderten Zustand nicht melden: sonst rechnet React die Seite beim Start doppelt. */
    const s = this.snap;
    if (!s.on || s.phase !== 'balance' || s.still !== still) this.set({ on: true, phase: 'balance', still });
    if (!still) { this.kick(1); return; }
    /* Standbild: ganze Reaktion auf einen Stoß, Ball bei größter Auslenkung. */
    this.running = false;
    let peak = { phi: 0, wheel: 0, spin: 0, u: 0 }, at = 0;
    for (let i = 0; i < WINDOW * 4; i++) {
      if (i === 240) this.v = KICK;
      this.step();
      if (this.phi > peak.phi) { peak = { phi: this.phi, wheel: this.wheel, spin: this.spin, u: this.u }; at = i / 4; }
    }
    Object.assign(this, peak);
    this.mark = at;
    this.place();
    this.paint();
  }
  get active() { return this.running; }
}

export const sim = new Sim();
