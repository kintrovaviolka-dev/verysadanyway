/**
 * Persistent 3D/2.5D Anatomical Skin & Soft-Tissue Stage
 * Sculpted medical-illustration cross-section featuring:
 *  - Epidermis with Langer micro-relief, follicular pores, emerging hairs, rete ridges & edge eversion
 *  - Dermis (papillary + reticular) with pilosebaceous unit, coiled eccrine sweat gland & vascular plexuses
 *  - Subcutis packed with 3D-shaded adipose lobules, fibrous septa (retinacula cutis) & perforators
 *  - Glistening cross-hatched aponeurotic fascia
 *  - Striated skeletal muscle with perimysial fascicles
 *  - Realistic wound cleft depth shading, debridement, healing phases, and shaded 3D sutures + knots
 */

const LAYERS = [
  {
    id: 'epidermis',
    label: 'Epidermis',
    depth: '0,1–0,2 mm',
    h: 0.13,
    topA: '#f3cdb3',
    topB: '#e2ad8d',
    frontA: '#e8b697',
    frontB: '#cf9372',
    side: '#c28666',
    cleft: '#b8795b',
  },
  {
    id: 'dermis',
    label: 'Dermis',
    depth: '1–3 mm · corium',
    h: 0.34,
    topA: '#eba69e',
    topB: '#d9847c',
    frontA: '#e79d95',
    frontB: '#cc6f68',
    side: '#b75c56',
    cleft: '#a64d47',
  },
  {
    id: 'subcutis',
    label: 'Podkoží',
    depth: '5–20 mm · tela subcutanea',
    h: 0.46,
    topA: '#f2d67e',
    topB: '#dfb855',
    frontA: '#e5bf5c',
    frontB: '#c99b3b',
    side: '#b6892f',
    cleft: '#9f7524',
  },
  {
    id: 'fascia',
    label: 'Fascie',
    depth: 'aponeuróza',
    h: 0.14,
    topA: '#f1f6f9',
    topB: '#d6e2ea',
    frontA: '#e8eff4',
    frontB: '#c5d4df',
    side: '#aebfcb',
    cleft: '#9fb2c0',
  },
  {
    id: 'muscle',
    label: 'Sval',
    depth: 'musculus striatus',
    h: 0.48,
    topA: '#ad3d45',
    topB: '#89272f',
    frontA: '#9f333b',
    frontB: '#741d24',
    side: '#63171d',
    cleft: '#551218',
  },
];

export const STAGE_PRESETS = {
  hero: {
    yaw: -0.54, pitch: 0.46, explode: 0.0, woundGap: 0.20,
    necrotic: 0, irrigation: 0, cdc: 0, suture: 'none',
    healing: -1, closure: 'none', ssi: -1, docked: false, spin: 0.07,
  },
  explode: {
    yaw: -0.60, pitch: 0.38, explode: 1.0, woundGap: 0.34,
    necrotic: 0, irrigation: 0, cdc: 0, suture: 'none',
    healing: -1, closure: 'none', ssi: -1, docked: false, spin: 0.025,
  },
  cdc: {
    yaw: -0.46, pitch: 0.48, explode: 0.0, woundGap: 0.56, zoom: 1.06,
    necrotic: 0.12, irrigation: 0, cdc: 0, autoCdc: true, suture: 'none',
    healing: -1, closure: 'none', ssi: -1, docked: false, spin: 0.02,
  },
  irrigation: {
    yaw: -0.48, pitch: 0.50, explode: 0.0, woundGap: 0.74, zoom: 1.04,
    necrotic: 0.05, irrigation: 1.0, cdc: 0, suture: 'none',
    healing: -1, closure: 'none', ssi: -1, docked: false, spin: 0.0,
  },
  debridement: {
    yaw: -0.46, pitch: 0.46, explode: 0.0, woundGap: 0.64, zoom: 1.12,
    necrotic: 1.0, autoDebride: true, irrigation: 0, cdc: 0, suture: 'none',
    healing: -1, closure: 'none', ssi: -1, docked: false, spin: 0.0,
  },
  dock: {
    yaw: -0.54, pitch: 0.44, explode: 0.0, woundGap: 0.22, zoom: 1.0,
    necrotic: 0, irrigation: 0, cdc: 0, suture: 'none',
    healing: -1, closure: 'none', ssi: -1, docked: true, spin: 0.14,
  },
  closure: {
    yaw: -0.40, pitch: 0.46, explode: 0.0, woundGap: 0.06, zoom: 1.16,
    necrotic: 0, irrigation: 0, cdc: 0, suture: 'none',
    healing: -1, closure: 'primary', ssi: -1, docked: false, spin: 0.0,
  },
  sutures: {
    yaw: -0.34, pitch: 0.42, explode: 0.0, woundGap: 0.05, zoom: 1.24,
    necrotic: 0, irrigation: 0, cdc: 0, suture: 'simple',
    healing: -1, closure: 'none', ssi: -1, docked: false, spin: 0.0,
  },
  healing: {
    yaw: -0.38, pitch: 0.43, explode: 0.0, woundGap: 0.54, zoom: 1.20,
    necrotic: 0, irrigation: 0, cdc: 0, suture: 'none',
    healing: 0, closure: 'none', ssi: -1, docked: false, spin: 0.0,
  },
  ssi: {
    yaw: -0.56, pitch: 0.38, explode: 0.22, woundGap: 0.36, zoom: 0.96,
    necrotic: 0, irrigation: 0, cdc: 0, suture: 'none',
    healing: -1, closure: 'none', ssi: 99, docked: false, spin: 0.0,
  },
};

// Precomputed deterministic fat lobule layout for organic subcutaneous look
const FAT_LOBULES = [
  { u: 0.13, v: 0.26, rx: 0.11, ry: 0.072 },
  { u: 0.33, v: 0.23, rx: 0.12, ry: 0.078 },
  { u: 0.55, v: 0.26, rx: 0.11, ry: 0.070 },
  { u: 0.77, v: 0.24, rx: 0.12, ry: 0.075 },
  { u: 0.90, v: 0.32, rx: 0.08, ry: 0.065 },
  { u: 0.21, v: 0.53, rx: 0.125, ry: 0.080 },
  { u: 0.45, v: 0.51, rx: 0.13, ry: 0.082 },
  { u: 0.68, v: 0.54, rx: 0.115, ry: 0.076 },
  { u: 0.87, v: 0.58, rx: 0.095, ry: 0.068 },
  { u: 0.14, v: 0.78, rx: 0.11, ry: 0.068 },
  { u: 0.36, v: 0.79, rx: 0.125, ry: 0.074 },
  { u: 0.60, v: 0.80, rx: 0.12, ry: 0.072 },
  { u: 0.82, v: 0.79, rx: 0.105, ry: 0.068 },
];

const SIDE_FAT_LOBULES = [
  { u: 0.16, v: 0.28, rx: 0.11, ry: 0.074 },
  { u: 0.42, v: 0.25, rx: 0.13, ry: 0.078 },
  { u: 0.68, v: 0.28, rx: 0.12, ry: 0.074 },
  { u: 0.88, v: 0.32, rx: 0.09, ry: 0.066 },
  { u: 0.26, v: 0.56, rx: 0.13, ry: 0.082 },
  { u: 0.55, v: 0.54, rx: 0.13, ry: 0.080 },
  { u: 0.81, v: 0.58, rx: 0.11, ry: 0.074 },
  { u: 0.19, v: 0.80, rx: 0.115, ry: 0.068 },
  { u: 0.48, v: 0.80, rx: 0.125, ry: 0.072 },
  { u: 0.76, v: 0.80, rx: 0.115, ry: 0.068 },
];

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

export class TissueStage {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.target = { ...STAGE_PRESETS.hero };
    this.curr = {
      yaw: this.target.yaw,
      pitch: this.target.pitch,
      roll: 0,
      explode: this.target.explode,
      woundGap: this.target.woundGap,
      necrotic: 0,
      irrigation: 0,
      x: window.innerWidth * 0.68,
      y: window.innerHeight * 0.52,
      scale: 155,
    };

    // Choreographed 3D flight state for dock <-> stage transitions
    this.flight = {
      active: false,
      t: 1,
      duration: 0.88,
      variant: 0,
      toDock: false,
      fromX: 0,
      fromY: 0,
      fromScale: 155,
      fromYaw: -0.54,
      fromPitch: 0.46,
      fromExplode: 0,
    };
    this.flightCounter = 0;

    this.activeSlotEl = null;
    this.dockSlotEl = document.getElementById('dockSlot');
    this.darkTheme = false;
    this.time = 0;
    this.lastTs = performance.now();
    this.pointerYaw = 0;
    this.pointerPitch = 0;

    this.onResize = this.resize.bind(this);
    window.addEventListener('resize', this.onResize);
    this.resize();

    window.addEventListener('pointermove', (e) => {
      if (this.target.docked) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      this.pointerYaw = nx * 0.065;
      this.pointerPitch = ny * 0.04;
    }, { passive: true });

    this.raf = requestAnimationFrame((ts) => this.tick(ts));
  }

  resize() {
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.canvas.width = Math.floor(this.w * this.dpr);
    this.canvas.height = Math.floor(this.h * this.dpr);
    this.canvas.style.width = `${this.w}px`;
    this.canvas.style.height = `${this.h}px`;
  }

  setState(presetName, overrides = {}, slotEl = null, darkTheme = false, variantHint = null) {
    const prevDocked = Boolean(this.target.docked);
    const base = STAGE_PRESETS[presetName] || STAGE_PRESETS.hero;
    const nextTarget = { ...base, ...overrides };

    this.activeSlotEl = slotEl;
    this.darkTheme = darkTheme;
    this.target = nextTarget;

    const nextDocked = Boolean(nextTarget.docked);
    const dest = this.updateSlotMetrics();
    const dist = Math.hypot(dest.x - this.curr.x, dest.y - this.curr.y);

    // Trigger curved 3D flight choreography whenever docking, undocking, or making a large spatial jump
    if (prevDocked !== nextDocked || dist > 140) {
      const v = variantHint !== null && variantHint !== undefined
        ? (variantHint % 4)
        : (this.flightCounter % 4);
      this.flightCounter += 1;

      this.flight = {
        active: true,
        t: 0,
        duration: nextDocked ? 0.86 : 0.94,
        variant: v,
        toDock: nextDocked,
        fromX: this.curr.x,
        fromY: this.curr.y,
        fromScale: this.curr.scale,
        fromYaw: this.curr.yaw,
        fromPitch: this.curr.pitch,
        fromExplode: this.curr.explode,
      };
    }
  }

  updateSlotMetrics() {
    const el = this.target.docked ? this.dockSlotEl : this.activeSlotEl;
    if (!el || !el.getBoundingClientRect) {
      return {
        x: this.w * 0.72,
        y: this.h * 0.52,
        scale: Math.min(this.w, this.h) * 0.19,
      };
    }
    const r = el.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) {
      return {
        x: this.w * 0.72,
        y: this.h * 0.52,
        scale: Math.min(this.w, this.h) * 0.18,
      };
    }
    const minDim = Math.min(r.width, r.height);
    const isSsiBrackets = !this.target.docked && this.target.ssi === 99;
    const isExplodeCallouts = !this.target.docked && (this.curr && this.curr.explode > 0.35 && this.target.explode > 0.5);
    const hasRightCallouts = isSsiBrackets || isExplodeCallouts;
    const zoom = this.target.docked ? 1.0 : (this.target.zoom || 1.0);
    return {
      x: r.left + r.width * (isSsiBrackets ? 0.28 : hasRightCallouts ? 0.35 : 0.5),
      y: r.top + r.height * (zoom > 1.15 ? 0.56 : 0.52),
      scale: (this.target.docked ? minDim * 0.34 : minDim * (hasRightCallouts ? 0.21 : 0.265)) * zoom,
    };
  }

  /**
   * True camera-space 3D projection:
   * +Y = up (epidermis), +Z = front cross-section closest to viewer, +X = right.
   * For yaw < 0 (~-0.5) and pitch > 0 (~+0.46), visible faces are:
   *   1) Front face (z = +halfD)
   *   2) +X lateral face (cleft inner wall of Left slab & outer right wall of Right slab)
   *   3) Top face (y = yTop)
   */
  project(x, y, z, yaw, pitch, roll, cx, cy, scale) {
    const cyaw = Math.cos(yaw);
    const syaw = Math.sin(yaw);
    const cpitch = Math.cos(pitch);
    const spitch = Math.sin(pitch);

    const x1 = x * cyaw + z * syaw;
    const z1 = -x * syaw + z * cyaw;

    const y2 = y * cpitch - z1 * spitch;
    const zCam = y * spitch + z1 * cpitch;

    // 2D camera-plane banking roll preserves zCam depth ordering completely
    let xr = x1;
    let yr = y2;
    if (roll) {
      const cr = Math.cos(roll);
      const sr = Math.sin(roll);
      xr = x1 * cr - y2 * sr;
      yr = x1 * sr + y2 * cr;
    }

    const persp = 5.6 / (5.6 - zCam * 0.28);
    return {
      x: cx + xr * scale * persp,
      y: cy - yr * scale * persp,
      z: zCam,
      s: persp,
    };
  }

  makeLinearGrad(pA, pB, cA, cB) {
    const g = this.ctx.createLinearGradient(pA.x, pA.y, pB.x, pB.y);
    g.addColorStop(0, cA);
    g.addColorStop(1, cB);
    return g;
  }

  drawPoly(pts, fill, stroke = null, lineWidth = 1) {
    const ctx = this.ctx;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
  }

  evalCubicBezier(p0, p1, p2, p3, u) {
    const inv = 1 - u;
    return (
      inv * inv * inv * p0 +
      3 * inv * inv * u * p1 +
      3 * inv * u * u * p2 +
      u * u * u * p3
    );
  }

  easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  tick(ts) {
    const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
    this.lastTs = ts;
    this.time += dt;

    const k = 1 - Math.exp(-7.5 * dt);
    const slot = this.updateSlotMetrics();

    if (this.flight.active) {
      this.flight.t += dt / this.flight.duration;
      if (this.flight.t >= 1) {
        this.flight.t = 1;
        this.flight.active = false;
      }

      const rawT = this.flight.t;
      const u = this.easeInOutCubic(rawT);
      const bell = Math.sin(Math.PI * u); // 0 -> 1 -> 0 smooth mid-flight envelope
      const f = this.flight;

      // 4 distinct 3D flight curve & rotation choreographies so transitions never feel repetitive or flat
      let c1x, c1y, c2x, c2y;
      let rollArc = 0;
      let yawArc = 0;
      let pitchArc = 0;
      let explodeArc = 0;

      if (f.variant === 0) {
        // Variant 0: Swoop & Bank — low sweeping gravity arc with inward banking roll
        c1x = lerp(f.fromX, slot.x, 0.25) - 70;
        c1y = Math.max(f.fromY, slot.y) + 95;
        c2x = lerp(f.fromX, slot.x, 0.72) - 40;
        c2y = Math.max(f.fromY, slot.y) + 55;
        rollArc = (f.toDock ? -0.24 : 0.22) * bell;
        yawArc = -0.24 * bell;
        pitchArc = -0.10 * bell;
      } else if (f.variant === 1) {
        // Variant 1: Lofted Orbit & Layer Breathe — high arc while skin layers gently fan open mid-air!
        c1x = lerp(f.fromX, slot.x, 0.28) + 65;
        c1y = Math.min(f.fromY, slot.y) - 135;
        c2x = lerp(f.fromX, slot.x, 0.76) + 35;
        c2y = Math.min(f.fromY, slot.y) - 85;
        rollArc = (f.toDock ? 0.20 : -0.20) * bell;
        yawArc = 0.22 * bell;
        pitchArc = -0.14 * bell;
        explodeArc = 0.34 * Math.pow(bell, 1.25);
      } else if (f.variant === 2) {
        // Variant 2: S-Curve Counter-Bank & Steep Surgical Tilt
        c1x = f.fromX + (f.toDock ? 90 : -140);
        c1y = f.fromY - (f.toDock ? 80 : 120);
        c2x = slot.x - (f.toDock ? 120 : -75);
        c2y = slot.y + (f.toDock ? -95 : 85);
        rollArc = 0.24 * Math.sin(Math.PI * 2 * u) * (1 - u * 0.45);
        yawArc = -0.20 * bell;
        pitchArc = 0.20 * bell;
      } else {
        // Variant 3: Wide Lateral Pirouette + Subtle Layer Fan
        c1x = Math.min(f.fromX, slot.x) - 135;
        c1y = lerp(f.fromY, slot.y, 0.30) - 55;
        c2x = lerp(f.fromX, slot.x, 0.68) - 80;
        c2y = lerp(f.fromY, slot.y, 0.78) + 35;
        rollArc = (f.toDock ? -0.22 : 0.24) * bell;
        yawArc = 0.26 * bell;
        pitchArc = 0.14 * bell;
        explodeArc = 0.20 * bell;
      }

      this.curr.x = this.evalCubicBezier(f.fromX, c1x, c2x, slot.x, u);
      this.curr.y = this.evalCubicBezier(f.fromY, c1y, c2y, slot.y, u);

      // Scale with subtle anticipation lift (when shrinking to dock) or buoyant spring cushion (when expanding to stage)
      let scaleFactor = u;
      if (f.toDock) {
        // Brief anticipation swell at start of shrink, then smooth settle
        const swell = Math.sin(Math.PI * clamp(rawT / 0.28, 0, 1)) * (rawT < 0.28 ? 0.06 : 0);
        this.curr.scale = lerp(f.fromScale * (1 + swell), slot.scale, u);
      } else {
        // Gentle elastic cushion at end of expansion onto stage
        const overshoot = Math.sin(rawT * Math.PI) * Math.sin(rawT * Math.PI * 1.5) * 0.055;
        scaleFactor = clamp(u + overshoot * (1 - rawT * 0.3), 0, 1.06);
        this.curr.scale = lerp(f.fromScale, slot.scale, scaleFactor);
      }

      this.curr.yaw = lerp(f.fromYaw, this.target.yaw, u) + yawArc;
      this.curr.pitch = lerp(f.fromPitch, this.target.pitch, u) + pitchArc;
      this.curr.roll = rollArc;
      this.curr.explode = clamp(lerp(f.fromExplode, this.target.explode, u) + explodeArc, 0, 1.15);
    } else {
      this.curr.x = lerp(this.curr.x, slot.x, k);
      this.curr.y = lerp(this.curr.y, slot.y, k);
      this.curr.scale = lerp(this.curr.scale, slot.scale, k);
      this.curr.yaw = lerp(this.curr.yaw, this.target.yaw, k);
      this.curr.pitch = lerp(this.curr.pitch, this.target.pitch, k);
      this.curr.roll = lerp(this.curr.roll || 0, 0, k);
      this.curr.explode = lerp(this.curr.explode, this.target.explode, k);
    }

    // Automatic smooth surgical debridement cycle on Slide 5 (no manual clicking required)
    let targetNecrotic = this.target.necrotic || 0;
    let targetGap = this.target.woundGap;
    if (this.target.autoDebride && !this.target.docked) {
      // Smooth 6.2s cycle with plateau holds at necrotic (1) and clean debrided (0)
      const wave = Math.cos(this.time * 1.02);
      targetNecrotic = clamp(wave * 1.45 + 0.5, 0, 1);
      targetGap = lerp(0.56, 0.68, targetNecrotic);
    }

    this.curr.woundGap = lerp(this.curr.woundGap, targetGap, k);
    this.curr.necrotic = lerp(this.curr.necrotic, targetNecrotic, k);
    this.curr.irrigation = lerp(this.curr.irrigation, this.target.irrigation, k);

    this.render();
    this.raf = requestAnimationFrame((t) => this.tick(t));
  }

  render() {
    const ctx = this.ctx;
    ctx.save();
    ctx.scale(this.dpr, this.dpr);
    ctx.clearRect(0, 0, this.w, this.h);

    const spin = this.target.spin ? Math.sin(this.time * 0.65) * this.target.spin : 0;
    const yaw = clamp(this.curr.yaw + spin + (this.target.docked ? 0 : this.pointerYaw), -0.95, -0.20);
    const pitch = clamp(this.curr.pitch + (this.target.docked ? 0 : this.pointerPitch), 0.22, 0.74);
    const roll = this.curr.roll || 0;
    const cx = this.curr.x;
    const cy = this.curr.y;
    const scale = this.curr.scale;
    const isDetailed = scale > 38;
    const inFlight = this.flight && this.flight.active;

    const proj = (x, y, z) => this.project(x, y, z, yaw, pitch, roll, cx, cy, scale);

    const halfW = 1.46;
    const halfD = 1.04;
    const gapBase = this.curr.woundGap * 0.25;
    const explodeGap = this.curr.explode * 0.23;
    const intactAlpha = clamp(1 - this.curr.explode * 2.4, 0, 1);

    // Eversion lift when sutured (pronounced on Donati so audience clearly sees edge eversion!)
    const eversion = (this.target.suture === 'donati') ? 0.088
      : (this.target.suture === 'simple' || this.target.suture === 'allgower') ? 0.045
      : 0;

    // Active CDC level (either hovered row override or gentle automatic 4-class showcase)
    const activeCdc = this.target.cdc > 0
      ? this.target.cdc
      : (this.target.autoCdc ? (Math.floor(this.time * 0.45) % 4) + 1 : 0);

    // Erythema intensity near wound edges (inflammation, high CDC, superficial SSI, necrotic border)
    const erythema = (this.target.healing === 1) ? 0.65
      : (this.target.ssi === 0 || this.target.ssi === 99) ? 0.55
      : (activeCdc >= 3) ? 0.48
      : (this.curr.necrotic > 0.2) ? 0.42 * this.curr.necrotic
      : 0.08;

    const totalH = LAYERS.reduce((acc, l) => acc + l.h, 0) + explodeGap * (LAYERS.length - 1);
    let yCursor = totalH * 0.5;

    // Soft ambient shadow beneath specimen (plus elevated floating shadow during 3D flight!)
    if (!this.target.docked || inFlight) {
      const flightLift = inFlight ? Math.sin(Math.PI * this.flight.t) * 0.32 : 0;
      const shY = -totalH * 0.5 - 0.15 - flightLift;
      const shPts = [
        proj(-halfW - 0.12, shY, halfD + 0.12),
        proj(halfW + 0.12, shY, halfD + 0.12),
        proj(halfW + 0.12, shY, -halfD - 0.12),
        proj(-halfW - 0.12, shY, -halfD - 0.12),
      ];
      ctx.save();
      ctx.filter = inFlight ? 'blur(12px)' : 'blur(8px)';
      const shAlpha = inFlight ? (this.darkTheme ? 0.30 : 0.10) : (this.darkTheme ? 0.44 : 0.13);
      this.drawPoly(shPts, this.darkTheme ? `rgba(0,0,0,${shAlpha})` : `rgba(18,32,42,${shAlpha})`);
      ctx.restore();
    }

    const layerCoords = [];
    for (let i = 0; i < LAYERS.length; i++) {
      const layer = LAYERS[i];
      const yTop = yCursor;
      const yBot = yCursor - layer.h;
      layerCoords.push({ layer, yTop, yBot, idx: i });
      yCursor = yBot - explodeGap;
    }

    // SSI Organ/space pocket sits beneath muscle (draw first so muscle sits over it properly)
    if (this.target.ssi === 2 || this.target.ssi === 99) {
      this.drawOrganSpaceSsi(proj, layerCoords[4].yBot, scale, this.target.ssi === 99);
    }

    const layerBounds = [];

    // Painter's order: bottom layer (4: Muscle) -> top layer (0: Epidermis)
    // Within each layer (yaw < 0): Left slab (further) -> Cleft bridge if any -> Right slab (closer)
    for (let i = layerCoords.length - 1; i >= 0; i--) {
      const { layer, yTop, yBot, idx } = layerCoords[i];
      // For delayed primary closure, fascia & muscle at bottom are ALREADY sutured closed while skin/subcutis stay open!
      const isDelayedClosedDeep = (this.target.closure === 'delayed' && idx >= 3);
      const layerGapFactor = isDelayedClosedDeep ? 0.04
        : (idx === 0 ? 1.0 : idx === 1 ? 0.90 : idx === 2 ? 0.74 : idx === 3 ? 0.42 : 0.14);
      const halfGap = gapBase * layerGapFactor;

      let ssiGlow = null;
      if ((this.target.ssi === 0 || this.target.ssi === 99) && idx <= 2) ssiGlow = 'rgba(245, 158, 11, 0.22)';
      if ((this.target.ssi === 1 || this.target.ssi === 99) && idx >= 3) ssiGlow = 'rgba(239, 68, 68, 0.28)';

      // 1. LEFT SLAB (-halfW .. -halfGap)
      this.drawHalfSlab({
        proj, layer, idx, yTop, yBot,
        x0: -halfW, x1: -halfGap,
        halfD, scale, side: 'L',
        isDetailed, eversion, erythema, ssiGlow,
      });

      // 2. Cleft Floor / Biological Fill between Left and Right slabs at appropriate depth
      if (idx === 2 && this.curr.explode < 0.2) {
        if (activeCdc > 1) {
          this.drawCdcOverlay(proj, layerCoords[0].yTop, layerCoords[2].yBot, halfD, scale, activeCdc);
        }
      }

      // 3. RIGHT SLAB (+halfGap .. +halfW)
      this.drawHalfSlab({
        proj, layer, idx, yTop, yBot,
        x0: halfGap, x1: halfW,
        halfD, scale, side: 'R',
        isDetailed, eversion, erythema, ssiGlow,
      });

      // Store exact midpoint of the rightmost vertical edge (x = +halfW, z = -halfD for yaw < 0)
      const rEdgeMid = proj(halfW, (yTop + yBot) * 0.5, -halfD);
      layerBounds[idx] = {
        x: rEdgeMid.x,
        y: rEdgeMid.y,
      };
    }

    // Cross-layer cutaneous appendages on the front histological cut-section (z = +halfD)
    if (isDetailed && intactAlpha > 0.05) {
      ctx.save();
      ctx.globalAlpha = intactAlpha;
      this.drawFrontAppendages(proj, layerCoords, gapBase, halfD, scale);
      ctx.restore();
    }

    // Healing & Closure cross-section + top cleft fill (clearly visible on front cut face & cleft opening)
    if (this.curr.explode < 0.2) {
      if (this.target.healing >= 0) {
        this.drawHealingInCleft(proj, layerCoords, gapBase, halfD, scale);
      }
      if (this.target.closure && this.target.closure !== 'none') {
        this.drawClosureInCleft(proj, layerCoords, gapBase, halfD, scale);
      }
    }

    // Fine emerging hairs on outer skin surface
    if (isDetailed) {
      this.drawSurfaceHairs(proj, layerCoords[0].yTop, gapBase, halfW, halfD, scale);
    }

    // Irrigation saline lavage stream + syringe cannula + surrounding skin antisepsis
    if (this.curr.irrigation > 0.05) {
      this.drawIrrigationOverlay(proj, layerCoords, gapBase, halfW, halfD, scale);
    }

    // Sutures, knots & curved needle on top of epidermis/dermis
    if (this.target.suture && this.target.suture !== 'none') {
      this.drawSutureOverlay(proj, layerCoords[0].yTop, layerCoords[1].yBot, gapBase, halfD, scale, eversion);
    }

    // Animated surgical scalpel sweep during automatic debridement on Slide 5
    if (this.target.autoDebride && !this.target.docked && !inFlight) {
      this.drawAutoDebridementScalpel(proj, layerCoords[0].yTop, gapBase, halfD, scale);
    }

    // All-3-tiers SSI anatomical depth brackets on Slide 13
    if (this.target.ssi === 99 && !this.target.docked && !inFlight) {
      this.drawSsiTierBrackets(proj, layerBounds, layerCoords, halfW, halfD, scale);
    }

    // Floating crisp stage caption badge beneath 3D specimen so it never collides with top instruments
    if (!this.target.docked && !inFlight) {
      this.drawStageBadge(cx, cy + scale * 1.26, activeCdc);
    }

    // Explode layer callout labels (Slide 2 only — never show mid-flight)
    if (this.curr.explode > 0.35 && !this.target.docked && !inFlight && this.target.explode > 0.5) {
      const alpha = clamp((this.curr.explode - 0.35) / 0.5, 0, 1);
      ctx.save();
      ctx.globalAlpha = alpha;

      // Prevent vertical text collision while keeping anchor dot dead-center on each layer edge
      const labelYs = layerBounds.map((pt) => (pt ? pt.y : 0));
      const minGap = 31;
      for (let i = 1; i < labelYs.length; i++) {
        if (labelYs[i] - labelYs[i - 1] < minGap) {
          labelYs[i] = labelYs[i - 1] + minGap;
        }
      }

      for (let i = 0; i < LAYERS.length; i++) {
        const pt = layerBounds[i];
        if (!pt) continue;
        const tx = pt.x + 30;
        const ty = labelYs[i];
        ctx.strokeStyle = this.darkTheme ? 'rgba(45, 212, 191, 0.82)' : 'rgba(15, 118, 110, 0.70)';
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.moveTo(pt.x + 2, pt.y);
        ctx.lineTo(pt.x + 14, pt.y);
        ctx.lineTo(tx - 6, ty);
        ctx.stroke();

        ctx.fillStyle = this.darkTheme ? '#2dd4bf' : '#0f766e';
        ctx.beginPath();
        ctx.arc(pt.x + 2, pt.y, 3.4, 0, Math.PI * 2);
        ctx.fill();

        ctx.textAlign = 'left';
        ctx.fillStyle = this.darkTheme ? '#f5f2eb' : '#14202b';
        ctx.font = '700 13px -apple-system, BlinkMacSystemFont, sans-serif';
        ctx.fillText(LAYERS[i].label, tx, ty - 2);
        ctx.fillStyle = this.darkTheme ? 'rgba(245,242,235,0.68)' : 'rgba(20,32,43,0.62)';
        ctx.font = '500 11px ui-monospace, SFMono-Regular, monospace';
        ctx.fillText(LAYERS[i].depth, tx, ty + 13);
      }
      ctx.restore();
    }

    ctx.restore();
  }

  drawHalfSlab(opts) {
    const {
      proj, layer, idx, yTop, yBot, x0, x1, halfD, scale,
      side, isDetailed, eversion, erythema, ssiGlow,
    } = opts;
    const ctx = this.ctx;
    const edgeStroke = this.darkTheme ? 'rgba(255,255,255,0.10)' : 'rgba(30,24,22,0.11)';

    // Slight eversion lift right at the wound edge for epidermis & dermis
    const liftInner = (idx <= 1 && eversion > 0) ? eversion * (idx === 0 ? 1 : 0.45) : 0;
    const yTopL = side === 'L' ? yTop : yTop + liftInner;
    const yTopR = side === 'L' ? yTop + liftInner : yTop;
    const yBotL = side === 'L' ? yBot : yBot + (idx === 0 ? liftInner * 0.5 : 0);
    const yBotR = side === 'L' ? yBot + (idx === 0 ? liftInner * 0.5 : 0) : yBot;

    // 8 projected corners (+Z = front closest to viewer, -Z = back)
    const pTFL = proj(x0, yTopL, halfD);
    const pTFR = proj(x1, yTopR, halfD);
    const pTBR = proj(x1, yTopR, -halfD);
    const pTBL = proj(x0, yTopL, -halfD);
    const pBFL = proj(x0, yBotL, halfD);
    const pBFR = proj(x1, yBotR, halfD);
    const pBBR = proj(x1, yBotR, -halfD);

    // 1. +X Lateral Face:
    //    - On Left slab (side === 'L'), x = x1 is the INNER WOUND CLEFT WALL!
    //    - On Right slab (side === 'R'), x = x1 is the OUTER RIGHT ANATOMICAL WALL!
    if (side === 'L') {
      let cleftFill = layer.cleft;
      if (this.curr.necrotic > 0.08 && idx <= 2) {
        cleftFill = this.blendHex(layer.cleft, '#3c2e2c', this.curr.necrotic * 0.82);
      }
      // Ambient depth gradient inside cleft (darker deeper down)
      const gCleft = this.makeLinearGrad(pTFR, pBFR, cleftFill, this.blendHex(cleftFill, '#1c1113', 0.34));
      this.drawPoly([pTFR, pTBR, pBBR, pBFR], gCleft, edgeStroke, 0.7);

      if (isDetailed) {
        this.drawLateralWallDetails(proj, idx, x1, yTopR, yBotR, halfD, scale, true);
      }
    } else {
      const gSide = this.makeLinearGrad(pTFR, pBBR, layer.frontB, layer.side);
      this.drawPoly([pTFR, pTBR, pBBR, pBFR], gSide, edgeStroke, 0.75);

      if (isDetailed) {
        this.drawLateralWallDetails(proj, idx, x1, yTopR, yBotR, halfD, scale, false);
      }
    }

    // 2. TOP FACE (y = yTop)
    if (idx === 0) {
      this.drawEpidermisTop(proj, x0, x1, yTopL, yTopR, halfD, scale, side, isDetailed, erythema, edgeStroke);
    } else {
      const gTop = this.makeLinearGrad(pTBL, pTFR, layer.topB, layer.topA);
      this.drawPoly([pTBL, pTBR, pTFR, pTFL], gTop, edgeStroke, 0.65);
      if (isDetailed && idx === 3) {
        // Fascia top collagen sheen
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 0.9;
        for (let k = -3; k <= 3; k++) {
          const zA = clamp(k * 0.28 - 0.18, -halfD, halfD);
          const zB = clamp(k * 0.28 + 0.18, -halfD, halfD);
          const a = proj(x0 + 0.08, yTop, zA);
          const b = proj(x1 - 0.08, yTop, zB);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // 3. FRONT CROSS-SECTION FACE (z = +halfD, closest to viewer)
    if (idx === 0 && isDetailed) {
      // Undulating histological dermo-epidermal junction (rete ridges / dermal papillae)!
      this.drawEpidermisFrontWithPapillae(proj, x0, x1, yTopL, yTopR, yBotL, yBotR, halfD, layer);
    } else if (idx === 1 && isDetailed && this.curr.explode < 0.25) {
      // Dermis front top interlocks seamlessly with papillae
      this.drawDermisFront(proj, x0, x1, yTopL, yTopR, yBotL, yBotR, halfD, scale, layer, side);
    } else {
      const gFront = this.makeLinearGrad(pTFL, pBFL, layer.frontA, layer.frontB);
      this.drawPoly([pTFL, pTFR, pBFR, pBFL], gFront, edgeStroke, 0.8);
      if (isDetailed) {
        if (idx === 1) this.drawDermisTextureOnly(proj, x0, x1, yTopL, yBotL, halfD, scale);
        if (idx === 2) this.drawSubcutisFront(proj, x0, x1, yTopL, yBotL, halfD, scale);
        if (idx === 3) this.drawFasciaFront(proj, x0, x1, yTopL, yBotL, halfD);
        if (idx === 4) this.drawMuscleFront(proj, x0, x1, yTopL, yBotL, halfD, scale);
      }
    }

    // SSI glow highlight
    if (ssiGlow) {
      this.drawPoly([pTFL, pTFR, pBFR, pBFL], ssiGlow);
      this.drawPoly([pTBL, pTBR, pTFR, pTFL], ssiGlow);
    }
  }

  drawEpidermisTop(proj, x0, x1, yTopL, yTopR, halfD, scale, side, isDetailed, erythema, edgeStroke) {
    const ctx = this.ctx;

    // Subdivide along X so everted curve & wound-edge erythema blend organically
    const pTBL = proj(x0, yTopL, -halfD);
    const pTBR = proj(x1, yTopR, -halfD);
    const pTFR = proj(x1, yTopR, halfD);
    const pTFL = proj(x0, yTopL, halfD);

    const gSkin = this.makeLinearGrad(pTBL, pTFR, '#e3ae8e', '#f5d2b9');
    this.drawPoly([pTBL, pTBR, pTFR, pTFL], gSkin, edgeStroke, 0.75);

    // Erythematous / hyperemic blush near incision edge
    if (erythema > 0.02) {
      const edgeX = side === 'L' ? x1 : x0;
      const fadeX = side === 'L' ? Math.max(x0, x1 - 0.42) : Math.min(x1, x0 + 0.42);
      const e1 = proj(edgeX, side === 'L' ? yTopR : yTopL, halfD);
      const e2 = proj(edgeX, side === 'L' ? yTopR : yTopL, -halfD);
      const e3 = proj(fadeX, yTopL, -halfD);
      const e4 = proj(fadeX, yTopL, halfD);
      const gEry = this.makeLinearGrad(
        side === 'L' ? e1 : e1,
        e4,
        `rgba(205, 58, 62, ${erythema * 0.55})`,
        'rgba(205, 58, 62, 0)'
      );
      this.drawPoly([e1, e2, e3, e4], gEry);
    }

    // Necrotic eschar/slough along wound lip (Slide 5)
    if (this.curr.necrotic > 0.05) {
      const edgeX = side === 'L' ? x1 : x0;
      const rimX = side === 'L' ? x1 - 0.15 : x0 + 0.15;
      const pts = [];
      const segs = 7;
      for (let s = 0; s <= segs; s++) {
        const z = lerp(-halfD, halfD, s / segs);
        pts.push(proj(edgeX, side === 'L' ? yTopR + 0.003 : yTopL + 0.003, z));
      }
      for (let s = segs; s >= 0; s--) {
        const z = lerp(-halfD, halfD, s / segs);
        const jag = Math.sin(s * 2.7 + (side === 'L' ? 0 : 1.4)) * 0.035;
        pts.push(proj(rimX + jag, yTopL + 0.003, z));
      }
      this.drawPoly(pts, `rgba(54, 39, 36, ${0.78 * this.curr.necrotic})`);
    }

    if (!isDetailed) return;

    // Natural skin sulci cutis (polygonal micro-relief diamond lines) & pores
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pTBL.x, pTBL.y);
    ctx.lineTo(pTBR.x, pTBR.y);
    ctx.lineTo(pTFR.x, pTFR.y);
    ctx.lineTo(pTFL.x, pTFL.y);
    ctx.closePath();
    ctx.clip();

    ctx.strokeStyle = 'rgba(148, 88, 62, 0.13)';
    ctx.lineWidth = 0.75;
    for (let k = -6; k <= 6; k++) {
      const a1 = proj(x0 - 0.2, yTopL, k * 0.24 - 0.5);
      const b1 = proj(x1 + 0.2, yTopR, k * 0.24 + 0.5);
      ctx.beginPath();
      ctx.moveTo(a1.x, a1.y);
      ctx.lineTo(b1.x, b1.y);
      ctx.stroke();

      const a2 = proj(x0 - 0.2, yTopL, k * 0.24 + 0.5);
      const b2 = proj(x1 + 0.2, yTopR, k * 0.24 - 0.5);
      ctx.beginPath();
      ctx.moveTo(a2.x, a2.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.stroke();
    }

    // Subtle follicular & sweat pores
    ctx.fillStyle = 'rgba(128, 72, 48, 0.24)';
    for (let u = 0; u < 5; u++) {
      for (let v = 0; v < 4; v++) {
        const px = lerp(x0 + 0.14, x1 - 0.14, (u + 0.5 + (v % 2) * 0.25) / 5.4);
        const pz = lerp(-halfD + 0.18, halfD - 0.18, (v + 0.5) / 4);
        const pp = proj(px, lerp(yTopL, yTopR, 0.5), pz);
        ctx.beginPath();
        ctx.arc(pp.x, pp.y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Soft warm specular sheen across upper skin surface
    const sp1 = proj(lerp(x0, x1, 0.25), yTopL, -halfD * 0.4);
    const sp2 = proj(lerp(x0, x1, 0.8), yTopR, halfD * 0.5);
    const gShine = this.makeLinearGrad(sp1, sp2, 'rgba(255,248,240,0.20)', 'rgba(255,248,240,0)');
    this.drawPoly([pTBL, pTBR, pTFR, pTFL], gShine);

    ctx.restore();
  }

  drawEpidermisFrontWithPapillae(proj, x0, x1, yTopL, yTopR, yBotL, yBotR, halfD, layer) {
    const ctx = this.ctx;
    const waves = 11;
    const amp = 0.024;
    const topPts = [];
    const botPts = [];

    for (let s = 0; s <= waves * 2; s++) {
      const t = s / (waves * 2);
      const x = lerp(x0, x1, t);
      const yt = lerp(yTopL, yTopR, t);
      const yb = lerp(yBotL, yBotR, t) + Math.sin(t * Math.PI * waves) * amp;
      topPts.push(proj(x, yt, halfD));
      botPts.push(proj(x, yb, halfD));
    }

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(topPts[0].x, topPts[0].y);
    for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
    for (let i = botPts.length - 1; i >= 0; i--) ctx.lineTo(botPts[i].x, botPts[i].y);
    ctx.closePath();

    const gEpi = this.makeLinearGrad(topPts[0], botPts[0], '#f0c4a7', '#c88364');
    ctx.fillStyle = gEpi;
    ctx.fill();

    // Stratum corneum thin horny surface line
    ctx.strokeStyle = '#b97756';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(topPts[0].x, topPts[0].y);
    for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
    ctx.stroke();

    // Basal layer (stratum basale) melanin-rich undulating junction line
    ctx.strokeStyle = 'rgba(138, 74, 52, 0.65)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(botPts[0].x, botPts[0].y);
    for (let i = 1; i < botPts.length; i++) ctx.lineTo(botPts[i].x, botPts[i].y);
    ctx.stroke();
    ctx.restore();
  }

  drawDermisFront(proj, x0, x1, yTopL, yTopR, yBotL, yBotR, halfD, scale, layer, side) {
    const ctx = this.ctx;
    const waves = 11;
    const amp = 0.024;
    const topPts = [];
    for (let s = 0; s <= waves * 2; s++) {
      const t = s / (waves * 2);
      const x = lerp(x0, x1, t);
      const yt = lerp(yTopL, yTopR, t) + Math.sin(t * Math.PI * waves) * amp;
      topPts.push(proj(x, yt, halfD));
    }
    const pBFR = proj(x1, yBotR, halfD);
    const pBFL = proj(x0, yBotL, halfD);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(topPts[0].x, topPts[0].y);
    for (let i = 1; i < topPts.length; i++) ctx.lineTo(topPts[i].x, topPts[i].y);
    ctx.lineTo(pBFR.x, pBFR.y);
    ctx.lineTo(pBFL.x, pBFL.y);
    ctx.closePath();

    const gDerm = this.makeLinearGrad(topPts[0], pBFL, layer.frontA, layer.frontB);
    ctx.fillStyle = gDerm;
    ctx.fill();
    ctx.clip();

    this.drawDermisTextureOnly(proj, x0, x1, yTopL, yBotL, halfD, scale);

    // Papillary capillary loops rising into dermal papillae
    ctx.strokeStyle = 'rgba(210, 38, 48, 0.55)';
    ctx.lineWidth = 1.05;
    for (let w = 0; w < waves; w++) {
      if (w % 2 !== 0) continue;
      const t = (w + 0.25) / waves;
      const cxp = lerp(x0 + 0.06, x1 - 0.06, t);
      const baseP = proj(cxp, lerp(yBotL, yTopL, 0.58), halfD + 0.002);
      const tipP = proj(cxp, lerp(yBotL, yTopL, 0.94), halfD + 0.002);
      ctx.beginPath();
      ctx.moveTo(baseP.x - 2, baseP.y);
      ctx.quadraticCurveTo(tipP.x, tipP.y - 3, baseP.x + 2, baseP.y);
      ctx.stroke();
    }

    // Deep dermal horizontal arteriole & venule plexus
    const vY = yBotL + (yTopL - yBotL) * 0.16;
    const va1 = proj(x0 + 0.05, vY, halfD + 0.003);
    const va2 = proj(x1 - 0.05, vY + (side === 'L' ? 0.02 : -0.02), halfD + 0.003);
    ctx.strokeStyle = 'rgba(215, 35, 45, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(va1.x, va1.y);
    ctx.quadraticCurveTo((va1.x + va2.x) * 0.5, (va1.y + va2.y) * 0.5 - 3, va2.x, va2.y);
    ctx.stroke();

    const vv1 = proj(x0 + 0.05, vY - 0.032, halfD + 0.003);
    const vv2 = proj(x1 - 0.05, vY - 0.015, halfD + 0.003);
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.62)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(vv1.x, vv1.y);
    ctx.quadraticCurveTo((vv1.x + vv2.x) * 0.5, (vv1.y + vv2.y) * 0.5 + 2, vv2.x, vv2.y);
    ctx.stroke();

    ctx.restore();
  }

  drawDermisTextureOnly(proj, x0, x1, yTop, yBot, halfD, scale) {
    const ctx = this.ctx;
    ctx.save();
    // Subtle reticular collagen fiber weave
    ctx.strokeStyle = 'rgba(255, 228, 224, 0.22)';
    ctx.lineWidth = 0.9;
    for (let r = 0; r < 4; r++) {
      const ry = lerp(yBot + 0.06, yTop - 0.06, r / 3);
      const p1 = proj(x0 + 0.06, ry, halfD + 0.002);
      const p2 = proj(lerp(x0, x1, 0.5), ry + (r % 2 === 0 ? 0.022 : -0.022), halfD + 0.002);
      const p3 = proj(x1 - 0.06, ry, halfD + 0.002);
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.quadraticCurveTo(p2.x, p2.y, p3.x, p3.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawSubcutisFront(proj, x0, x1, yTop, yBot, halfD, scale) {
    const ctx = this.ctx;
    const pTFL = proj(x0, yTop, halfD);
    const pTFR = proj(x1, yTop, halfD);
    const pBFR = proj(x1, yBot, halfD);
    const pBFL = proj(x0, yBot, halfD);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pTFL.x, pTFL.y);
    ctx.lineTo(pTFR.x, pTFR.y);
    ctx.lineTo(pBFR.x, pBFR.y);
    ctx.lineTo(pBFL.x, pBFL.y);
    ctx.closePath();
    ctx.clip();

    // Plump 3D-shaded fat lobules separated by fibrous retinacula cutis septa
    const spanX = Math.abs(x1 - x0);
    for (const lob of FAT_LOBULES) {
      const lx = lerp(x0, x1, lob.u);
      const ly = lerp(yTop, yBot, lob.v);
      const cp = proj(lx, ly, halfD + 0.003);
      const rx = scale * lob.rx * clamp(spanX / 1.25, 0.55, 1.05);
      const ry = scale * lob.ry;

      const grad = ctx.createRadialGradient(
        cp.x - rx * 0.28, cp.y - ry * 0.28, rx * 0.1,
        cp.x, cp.y, Math.max(rx, ry)
      );
      grad.addColorStop(0, '#fff0a8');
      grad.addColorStop(0.58, '#f0c755');
      grad.addColorStop(1, '#c5922d');

      ctx.fillStyle = grad;
      ctx.strokeStyle = 'rgba(138, 86, 22, 0.42)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.ellipse(cp.x, cp.y, rx, ry, -0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Subcutaneous perforating arteriole + venule
    const pa1 = proj(lerp(x0, x1, 0.46), yBot + 0.03, halfD + 0.005);
    const pa2 = proj(lerp(x0, x1, 0.54), yTop - 0.02, halfD + 0.005);
    ctx.strokeStyle = 'rgba(210, 35, 45, 0.75)';
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(pa1.x, pa1.y);
    ctx.quadraticCurveTo((pa1.x + pa2.x) * 0.5 - 4, (pa1.y + pa2.y) * 0.5, pa2.x, pa2.y);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(37, 99, 235, 0.65)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pa1.x + 3.5, pa1.y);
    ctx.quadraticCurveTo((pa1.x + pa2.x) * 0.5 + 1, (pa1.y + pa2.y) * 0.5, pa2.x + 3, pa2.y);
    ctx.stroke();

    ctx.restore();
  }

  drawFasciaFront(proj, x0, x1, yTop, yBot, halfD) {
    const ctx = this.ctx;
    ctx.save();
    // Dense glistening aponeurotic collagen cross-weave
    const midY = (yTop + yBot) * 0.5;
    const f1 = proj(x0 + 0.03, midY, halfD + 0.003);
    const f2 = proj(x1 - 0.03, midY, halfD + 0.003);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(f1.x, f1.y);
    ctx.lineTo(f2.x, f2.y);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(110, 136, 156, 0.38)';
    ctx.lineWidth = 0.85;
    const segs = 9;
    for (let i = 0; i < segs; i++) {
      const xa = lerp(x0 + 0.04, x1 - 0.12, i / segs);
      const xb = xa + 0.10;
      const pA = proj(xa, yBot + 0.015, halfD + 0.003);
      const pB = proj(xb, yTop - 0.015, halfD + 0.003);
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawMuscleFront(proj, x0, x1, yTop, yBot, halfD, scale) {
    const ctx = this.ctx;
    const pTFL = proj(x0, yTop, halfD);
    const pTFR = proj(x1, yTop, halfD);
    const pBFR = proj(x1, yBot, halfD);
    const pBFL = proj(x0, yBot, halfD);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pTFL.x, pTFL.y);
    ctx.lineTo(pTFR.x, pTFR.y);
    ctx.lineTo(pBFR.x, pBFR.y);
    ctx.lineTo(pBFL.x, pBFL.y);
    ctx.closePath();
    ctx.clip();

    // Perimysial muscle fascicle polygons/bundles on cross-cut face
    const cols = 4;
    const rows = 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = (c + 0.5 + (r % 2) * 0.22) / (cols + 0.2);
        const v = (r + 0.5) / rows;
        const fp = proj(lerp(x0, x1, u), lerp(yTop, yBot, v), halfD + 0.003);
        const rx = scale * 0.13;
        const ry = scale * 0.085;
        ctx.fillStyle = (r + c) % 2 === 0 ? 'rgba(180, 62, 70, 0.42)' : 'rgba(105, 22, 28, 0.35)';
        ctx.strokeStyle = 'rgba(245, 198, 202, 0.28)';
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.ellipse(fp.x, fp.y, rx, ry, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  drawLateralWallDetails(proj, idx, xPlane, yTop, yBot, halfD, scale, isCleft) {
    const ctx = this.ctx;
    const pTF = proj(xPlane, yTop, halfD);
    const pTB = proj(xPlane, yTop, -halfD);
    const pBB = proj(xPlane, yBot, -halfD);
    const pBF = proj(xPlane, yBot, halfD);

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pTF.x, pTF.y);
    ctx.lineTo(pTB.x, pTB.y);
    ctx.lineTo(pBB.x, pBB.y);
    ctx.lineTo(pBF.x, pBF.y);
    ctx.closePath();
    ctx.clip();

    if (idx === 2) {
      // Adipose lobules visible on outer right wall & inner cleft wall!
      const darkFactor = isCleft ? 0.78 : 0.92;
      for (const lob of SIDE_FAT_LOBULES) {
        const lz = lerp(halfD, -halfD, lob.u);
        const ly = lerp(yTop, yBot, lob.v);
        const cp = proj(xPlane, ly, lz);
        const rx = scale * lob.rx * 0.78;
        const ry = scale * lob.ry * 0.92;
        ctx.fillStyle = isCleft
          ? (this.curr.necrotic > 0.2 ? 'rgba(92, 72, 56, 0.55)' : `rgba(232, 188, 78, ${0.58 * darkFactor})`)
          : 'rgba(244, 205, 96, 0.65)';
        ctx.strokeStyle = 'rgba(120, 76, 20, 0.35)';
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.ellipse(cp.x, cp.y, rx, ry, 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    } else if (idx === 4) {
      // Longitudinal muscle fiber striations along Z
      ctx.strokeStyle = isCleft ? 'rgba(240, 175, 180, 0.14)' : 'rgba(245, 190, 195, 0.20)';
      ctx.lineWidth = 0.95;
      for (let r = 1; r <= 4; r++) {
        const my = lerp(yBot, yTop, r / 5);
        const a = proj(xPlane, my, halfD - 0.05);
        const b = proj(xPlane, my, -halfD + 0.05);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
    } else if (idx === 1 && isCleft && this.curr.necrotic < 0.3) {
      // Pinpoint dermal bleeding vessels on healthy debrided cleft wall
      ctx.fillStyle = 'rgba(200, 28, 38, 0.65)';
      for (let k = 0; k < 5; k++) {
        const pz = lerp(-halfD * 0.75, halfD * 0.75, k / 4);
        const py = lerp(yBot + 0.08, yTop - 0.06, (k % 2) * 0.45 + 0.25);
        const pp = proj(xPlane, py, pz);
        ctx.beginPath();
        ctx.arc(pp.x, pp.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  /**
   * Histological cutaneous appendages on the front cross-section (z = +halfD):
   *  - Left slab: Pilosebaceous unit (hair follicle + bulb + sebaceous gland + arrector pili)
   *  - Right slab: Coiled eccrine sweat gland + spiral excretory duct
   */
  drawFrontAppendages(proj, layerCoords, gapBase, halfD, scale) {
    const ctx = this.ctx;
    const epiTop = layerCoords[0].yTop;
    const dermBot = layerCoords[1].yBot;
    const subTop = layerCoords[2].yTop;

    // 1. LEFT SLAB: Pilosebaceous follicle unit
    const fxTop = -0.92;
    const fxBot = -1.04;
    const yBulb = subTop - 0.13;

    const pOstium = proj(fxTop, epiTop + 0.005, halfD + 0.006);
    const pMid = proj(lerp(fxTop, fxBot, 0.45), lerp(epiTop, yBulb, 0.45), halfD + 0.006);
    const pBulb = proj(fxBot, yBulb, halfD + 0.006);

    // Lobulated sebaceous gland (glandula sebacea) attached to upper follicle
    const sb1 = proj(fxTop + 0.11, epiTop - 0.21, halfD + 0.005);
    const sb2 = proj(fxTop + 0.16, epiTop - 0.27, halfD + 0.005);
    const sb3 = proj(fxTop + 0.08, epiTop - 0.30, halfD + 0.005);
    ctx.fillStyle = '#f7e5b7';
    ctx.strokeStyle = 'rgba(145, 96, 52, 0.55)';
    ctx.lineWidth = 0.9;
    for (const [pt, rMul] of [[sb1, 0.048], [sb2, 0.042], [sb3, 0.040]]) {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, scale * rMul, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Arrector pili smooth muscle slip
    const ap1 = proj(fxBot + 0.04, epiTop - 0.36, halfD + 0.005);
    const ap2 = proj(fxTop + 0.28, epiTop - 0.15, halfD + 0.005);
    ctx.strokeStyle = 'rgba(182, 62, 68, 0.72)';
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(ap1.x, ap1.y);
    ctx.quadraticCurveTo((ap1.x + ap2.x) * 0.5, (ap1.y + ap2.y) * 0.5 + 2, ap2.x, ap2.y);
    ctx.stroke();

    // Outer epithelial root sheath
    ctx.strokeStyle = 'rgba(218, 152, 126, 0.92)';
    ctx.lineWidth = Math.max(3.2, scale * 0.036);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pOstium.x, pOstium.y);
    ctx.quadraticCurveTo(pMid.x, pMid.y, pBulb.x, pBulb.y);
    ctx.stroke();

    // Bulbous hair papilla base
    ctx.fillStyle = '#c98268';
    ctx.beginPath();
    ctx.arc(pBulb.x, pBulb.y, scale * 0.038, 0, Math.PI * 2);
    ctx.fill();

    // Dark keratinized hair shaft rising above skin surface!
    const pHairTip = proj(fxTop + 0.10, epiTop + 0.24, halfD + 0.006);
    ctx.strokeStyle = '#3b261d';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(pBulb.x, pBulb.y);
    ctx.quadraticCurveTo(pMid.x, pMid.y, pOstium.x, pOstium.y);
    ctx.quadraticCurveTo(pOstium.x + 2, pOstium.y - scale * 0.11, pHairTip.x, pHairTip.y);
    ctx.stroke();

    // 2. RIGHT SLAB: Coiled eccrine sweat gland (glandula sudorifera)
    const sx = Math.max(gapBase + 0.42, 0.86);
    const syCoil = dermBot - 0.03;
    const pCoil = proj(sx, syCoil, halfD + 0.006);

    // Coiled secretory glomerulus
    ctx.fillStyle = '#f3cfd4';
    ctx.strokeStyle = 'rgba(165, 78, 90, 0.65)';
    ctx.lineWidth = 1.0;
    const coilOffsets = [[-3, -2], [3, -2], [0, 3], [-4, 2], [4, 2]];
    for (const [ox, oy] of coilOffsets) {
      ctx.beginPath();
      ctx.arc(pCoil.x + ox, pCoil.y + oy, scale * 0.028, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Wavy excretory sweat duct ascending through dermis & epidermis
    ctx.strokeStyle = 'rgba(175, 84, 96, 0.68)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    const ductSteps = 8;
    for (let d = 0; d <= ductSteps; d++) {
      const t = d / ductSteps;
      const dy = lerp(syCoil + 0.03, epiTop + 0.004, t);
      const dx = sx + Math.sin(t * Math.PI * 3.5) * 0.022;
      const dp = proj(dx, dy, halfD + 0.006);
      if (d === 0) ctx.moveTo(dp.x, dp.y);
      else ctx.lineTo(dp.x, dp.y);
    }
    ctx.stroke();
  }

  drawSurfaceHairs(proj, epiTop, gapBase, halfW, halfD, scale) {
    const ctx = this.ctx;
    // Delicate surface hairs only on outer uninjured skin zones
    const hairs = [
      { x: -1.16, z: -0.45, dx: 0.09, dz: 0.05 },
      { x: -0.78, z: 0.22,  dx: 0.08, dz: 0.04 },
      { x: 1.05,  z: -0.32, dx: 0.09, dz: 0.04 },
      { x: 1.22,  z: 0.38,  dx: 0.08, dz: 0.05 },
    ];
    ctx.save();
    ctx.lineCap = 'round';
    for (const h of hairs) {
      if (Math.abs(h.x) < gapBase + 0.35) continue;
      const root = proj(h.x, epiTop + 0.005, h.z);
      const mid = proj(h.x + h.dx * 0.4, epiTop + 0.11, h.z + h.dz * 0.4);
      const tip = proj(h.x + h.dx, epiTop + 0.19, h.z + h.dz);

      // Tiny follicle pore dot
      ctx.fillStyle = 'rgba(110, 62, 42, 0.42)';
      ctx.beginPath();
      ctx.arc(root.x, root.y, 1.5, 0, Math.PI * 2);
      ctx.fill();

      // Tapered curved hair shaft
      ctx.strokeStyle = 'rgba(62, 38, 28, 0.72)';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(root.x, root.y);
      ctx.quadraticCurveTo(mid.x, mid.y, tip.x, tip.y);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawOrganSpaceSsi(proj, muscleBotY, scale, compact = false) {
    const ctx = this.ctx;
    const o1 = proj(0, muscleBotY - 0.14, 0.15);
    ctx.save();
    const grad = ctx.createRadialGradient(o1.x, o1.y, 4, o1.x, o1.y, scale * 0.48);
    grad.addColorStop(0, 'rgba(248, 113, 113, 0.92)');
    grad.addColorStop(0.55, 'rgba(220, 38, 38, 0.85)');
    grad.addColorStop(1, 'rgba(127, 29, 29, 0.45)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(o1.x, o1.y, scale * 0.46, scale * 0.15, 0, 0, Math.PI * 2);
    ctx.fill();
    if (!compact) {
      ctx.fillStyle = '#fff';
      ctx.font = `600 ${Math.max(10, Math.round(scale * 0.085))}px -apple-system, BlinkMacSystemFont, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText('Orgánová / prostorová SSI', o1.x, o1.y + 4);
    }
    ctx.restore();
  }

  drawAutoDebridementScalpel(proj, topY, gapBase, halfD, scale) {
    // Show gleaming scalpel gliding along the wound margin during the transition from necrotic (1) -> clean (0)
    const dWave = -Math.sin(this.time * 1.02); // > 0 when necrotic is decreasing!
    if (dWave < 0.15 || this.curr.necrotic < 0.04 || this.curr.necrotic > 0.96) return;

    const ctx = this.ctx;
    const prog = 1 - this.curr.necrotic; // 0 (back) -> 1 (front)
    const zPos = lerp(-halfD * 0.85, halfD * 0.85, prog);
    const tip = proj(-gapBase - 0.04, topY + 0.02, zPos);
    const heel = { x: tip.x - scale * 0.24, y: tip.y - scale * 0.28 };
    const handleEnd = { x: tip.x - scale * 0.72, y: tip.y - scale * 0.78 };

    ctx.save();
    ctx.globalAlpha = clamp(dWave * 1.6, 0, 0.95);

    // Stainless surgical handle
    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(handleEnd.x, handleEnd.y);
    ctx.lineTo(heel.x, heel.y);
    ctx.stroke();

    // #15 curved surgical blade
    const gBlade = this.makeLinearGrad(heel, tip, '#e2e8f0', '#ffffff');
    ctx.fillStyle = gBlade;
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(heel.x, heel.y);
    ctx.lineTo(tip.x, tip.y);
    ctx.quadraticCurveTo(tip.x - scale * 0.06, tip.y - scale * 0.18, heel.x - 4, heel.y + 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  drawSsiTierBrackets(proj, layerBounds, layerCoords, halfW, halfD, scale) {
    const ctx = this.ctx;
    if (!layerBounds[0] || !layerBounds[4]) return;

    const topSup = proj(halfW, layerCoords[0].yTop, -halfD);
    const botSup = proj(halfW, layerCoords[2].yBot, -halfD);
    const topDeep = proj(halfW, layerCoords[3].yTop, -halfD);
    const botDeep = proj(halfW, layerCoords[4].yBot, -halfD);
    const organPt = proj(halfW * 0.55, layerCoords[4].yBot - 0.14, 0.15);

    const bx = Math.max(topSup.x, botDeep.x) + 16;
    const tiers = [
      { y0: topSup.y + 3, y1: botSup.y - 3, color: '#d97706', title: '1. Superficiální SSI', sub: 'kůže, podkoží (do 30 dnů)' },
      { y0: topDeep.y + 3, y1: botDeep.y - 3, color: '#dc2626', title: '2. Hluboká SSI', sub: 'fascie, sval (30 / 90 dnů)' },
    ];

    ctx.save();
    for (const t of tiers) {
      const ym = (t.y0 + t.y1) * 0.5;
      ctx.strokeStyle = t.color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(bx - 7, t.y0);
      ctx.lineTo(bx, t.y0);
      ctx.lineTo(bx, t.y1);
      ctx.lineTo(bx - 7, t.y1);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.fillStyle = this.darkTheme ? '#f5f2eb' : '#14202b';
      ctx.font = '700 13px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(t.title, bx + 10, ym - 1);
      ctx.fillStyle = this.darkTheme ? 'rgba(245,242,235,0.72)' : 'rgba(20,32,43,0.68)';
      ctx.font = '500 11px ui-monospace, SFMono-Regular, monospace';
      ctx.fillText(t.sub, bx + 10, ym + 14);
    }

    // 3rd tier leader to sub-fascial organ/space pocket
    const oy = Math.max(botDeep.y + 24, organPt.y);
    ctx.strokeStyle = '#9f1239';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(organPt.x + scale * 0.22, organPt.y);
    ctx.lineTo(bx, oy);
    ctx.stroke();
    ctx.fillStyle = '#9f1239';
    ctx.beginPath();
    ctx.arc(bx, oy, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = this.darkTheme ? '#f5f2eb' : '#14202b';
    ctx.font = '700 13px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillText('3. Orgánová / prostorová', bx + 10, oy - 1);
    ctx.fillStyle = this.darkTheme ? 'rgba(245,242,235,0.72)' : 'rgba(20,32,43,0.68)';
    ctx.font = '500 11px ui-monospace, SFMono-Regular, monospace';
    ctx.fillText('pod fascií (30 / 90 dnů)', bx + 10, oy + 14);
    ctx.restore();
  }

  drawStageBadge(cx, topY, activeCdc) {
    let text = null;
    let accent = this.darkTheme ? '#2dd4bf' : '#0f766e';

    if (this.target.autoDebride) {
      if (this.curr.necrotic > 0.5) {
        text = 'Před ošetřením: devitalizovaný nekrotický lem';
        accent = '#f87171';
      } else {
        text = 'Po debridementu: vitální krvácející okraje';
        accent = '#2dd4bf';
      }
    } else if (this.target.autoCdc || this.target.cdc > 0) {
      const labels = {
        1: ['I. Čistá rána (< 2 % SSI)', '#0f766e'],
        2: ['II. Čistě kontaminovaná (3–10 %)', '#0284c7'],
        3: ['III. Kontaminovaná (10–20 %)', '#d97706'],
        4: ['IV. Špinavá / infikovaná (> 25 %)', '#dc2626'],
      };
      const item = labels[activeCdc];
      if (item) [text, accent] = item;
    } else if (this.target.closure && this.target.closure !== 'none') {
      const map = {
        primary: ['1. Primární sutura po vrstvách', '#0f766e'],
        delayed: ['2. Otevřené podkoží s krytím → sutura 4.–5. den', '#b45309'],
        secondary: ['3. Granulace ode dna + kontrakce okrajů', '#b8323c'],
      };
      if (map[this.target.closure]) [text, accent] = map[this.target.closure];
    } else if (this.target.suture && this.target.suture !== 'none') {
      const map = {
        simple: '1. Jednotlivý steh: symetrický průchod dermis',
        donati: '2. Donati: hluboko (daleko) + povrchová everze (blízko)',
        allgower: '3. Allgöwer: vpravo čistě v dermis bez vpichu v kůži',
        intradermal: '4. Intradermální: podélná vlnovka skrytá v dermis',
      };
      text = map[this.target.suture];
      accent = this.target.suture === 'intradermal' ? '#7c3aed' : '#1d4ed8';
    } else if (this.target.healing >= 0) {
      const map = [
        ['1. Hemostáza: fibrinová zátka + vazokonstrikce', '#9f1239'],
        ['2. Zánět: migrace neutrofilů a makrofágů', '#d97706'],
        ['3. Proliferace: granulační tkáň + pučení kapilár + epitel', '#dc2626'],
        ['4. Remodelace: pevná vlákna kolagenu I v jizvě', '#0f766e'],
      ];
      if (map[this.target.healing]) [text, accent] = map[this.target.healing];
    } else if (this.curr.irrigation > 0.4) {
      text = 'Antisepse okolí + tlaková laváž 0,9% NaCl';
      accent = '#0284c7';
    }

    if (!text) return;

    const ctx = this.ctx;
    ctx.save();
    ctx.font = '600 12.5px -apple-system, BlinkMacSystemFont, sans-serif';
    const padX = 13;
    const tw = ctx.measureText(text).width;
    const bw = tw + padX * 2 + 12;
    const bh = 27;
    const bx = clamp(cx - bw * 0.5, 24, this.w - bw - 24);
    const by = clamp(topY, 66, this.h - bh - 22);

    ctx.fillStyle = this.darkTheme ? 'rgba(20, 30, 39, 0.88)' : 'rgba(255, 255, 255, 0.92)';
    ctx.strokeStyle = this.darkTheme ? 'rgba(255,255,255,0.16)' : 'rgba(20,32,43,0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, bh, 999);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(bx + 13, by + bh * 0.5, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = this.darkTheme ? '#f4f1ea' : '#14202b';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, bx + 23, by + bh * 0.5 + 0.5);
    ctx.restore();
  }

  drawIrrigationOverlay(proj, layerCoords, gapBase, halfW, halfD, scale) {
    const ctx = this.ctx;
    const topY = layerCoords[0].yTop;
    const bedY = layerCoords[2].yBot;
    const gTop = Math.max(0.14, gapBase);
    const gBed = Math.max(0.08, gapBase * 0.72);
    const t = this.time * 2.8;

    ctx.save();
    ctx.globalAlpha = this.curr.irrigation;

    // 1. Surrounding skin antiseptic prep band (PVP-I / CHG-alcohol golden-amber sheen on intact skin around wound)
    for (const side of ['L', 'R']) {
      const innerX = side === 'L' ? -gTop - 0.02 : gTop + 0.02;
      const outerX = side === 'L' ? Math.max(-halfW + 0.06, innerX - 0.58) : Math.min(halfW - 0.06, innerX + 0.58);
      const a1 = proj(innerX, topY + 0.004, halfD * 0.94);
      const a2 = proj(innerX, topY + 0.004, -halfD * 0.94);
      const a3 = proj(outerX, topY + 0.004, -halfD * 0.94);
      const a4 = proj(outerX, topY + 0.004, halfD * 0.94);
      const gPrep = this.makeLinearGrad(a1, a4, 'rgba(194, 106, 28, 0.34)', 'rgba(194, 106, 28, 0.03)');
      this.drawPoly([a1, a2, a3, a4], gPrep);
    }

    // 2. Swirling saline pool filling the open wound cleft + spilling slightly at front cut face
    const pFL = proj(-gTop * 0.92, topY - 0.04, halfD);
    const pFR = proj(gTop * 0.92, topY - 0.04, halfD);
    const pBR = proj(gTop * 0.92, topY - 0.04, -halfD);
    const pBL = proj(-gTop * 0.92, topY - 0.04, -halfD);
    const gPoolTop = this.makeLinearGrad(pBL, pFR, 'rgba(14, 165, 233, 0.55)', 'rgba(125, 211, 252, 0.78)');
    this.drawPoly([pFL, pFR, pBR, pBL], gPoolTop);

    // Front V-shaped cross-section saline wash + cascading front overflow
    const fTL = proj(-gTop * 0.94, topY - 0.035, halfD + 0.005);
    const fTR = proj(gTop * 0.94, topY - 0.035, halfD + 0.005);
    const fBR = proj(gBed * 0.95, bedY + 0.04, halfD + 0.005);
    const fBL = proj(-gBed * 0.95, bedY + 0.04, halfD + 0.005);
    const gFrontWash = this.makeLinearGrad(fTL, fBL, 'rgba(186, 230, 253, 0.85)', 'rgba(2, 132, 199, 0.68)');
    this.drawPoly([fTL, fTR, fBR, fBL], gFrontWash);

    // Animated wave ripples along the wound cleft surface
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.lineWidth = 1.5;
    for (let w = 0; w < 4; w++) {
      const prog = ((t * 0.35 + w * 0.25) % 1);
      const zWave = lerp(-halfD * 0.75, halfD * 0.88, prog);
      const wL = proj(-gTop * 0.72, topY - 0.03, zWave);
      const wM = proj(0, topY - 0.02 + Math.sin(t * 2 + w) * 0.012, zWave + 0.05);
      const wR = proj(gTop * 0.72, topY - 0.03, zWave);
      ctx.beginPath();
      ctx.moveTo(wL.x, wL.y);
      ctx.quadraticCurveTo(wM.x, wM.y, wR.x, wR.y);
      ctx.stroke();
    }

    // 3. Irrigating Syringe / Lavage Cannula angled from upper-left into the wound cavity
    const tip3D = proj(-0.10, topY + 0.62, -0.05);
    const hub3D = proj(-0.34, topY + 0.92, -0.16);
    const barrelStart = proj(-0.42, topY + 1.02, -0.20);
    const barrelEnd = proj(-0.88, topY + 1.58, -0.40);

    // Angle vector in 2D screen space for clean syringe barrel geometry
    const dx = barrelStart.x - barrelEnd.x;
    const dy = barrelStart.y - barrelEnd.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const bw = Math.max(8, scale * 0.095);

    // Plunger rod behind barrel
    ctx.strokeStyle = this.darkTheme ? '#cbd5e1' : '#64748b';
    ctx.lineWidth = bw * 0.55;
    ctx.lineCap = 'butt';
    ctx.beginPath();
    ctx.moveTo(barrelEnd.x - dx * 0.28, barrelEnd.y - dy * 0.28);
    ctx.lineTo(barrelEnd.x + dx * 0.22, barrelEnd.y + dy * 0.22);
    ctx.stroke();

    // Translucent syringe barrel filled with blue saline
    const b1 = { x: barrelEnd.x + nx * bw, y: barrelEnd.y + ny * bw };
    const b2 = { x: barrelStart.x + nx * bw, y: barrelStart.y + ny * bw };
    const b3 = { x: barrelStart.x - nx * bw, y: barrelStart.y - ny * bw };
    const b4 = { x: barrelEnd.x - nx * bw, y: barrelEnd.y - ny * bw };
    const gBarrel = this.makeLinearGrad(b1, b3, 'rgba(224, 242, 254, 0.95)', 'rgba(56, 189, 248, 0.78)');
    this.drawPoly([b1, b2, b3, b4], gBarrel, 'rgba(15, 118, 110, 0.55)', 1.4);

    // Graduation marks on syringe barrel
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.42)';
    ctx.lineWidth = 1.1;
    for (let g = 1; g <= 4; g++) {
      const f = g / 5;
      const gx = lerp(barrelEnd.x, barrelStart.x, f);
      const gy = lerp(barrelEnd.y, barrelStart.y, f);
      ctx.beginPath();
      ctx.moveTo(gx + nx * bw * 0.85, gy + ny * bw * 0.85);
      ctx.lineTo(gx + nx * bw * 0.15, gy + ny * bw * 0.15);
      ctx.stroke();
    }

    // Luer hub + tapered irrigation nozzle cannula
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = bw * 0.82;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(barrelStart.x, barrelStart.y);
    ctx.lineTo(hub3D.x, hub3D.y);
    ctx.stroke();

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.moveTo(hub3D.x, hub3D.y);
    ctx.lineTo(tip3D.x, tip3D.y);
    ctx.stroke();

    // 4. Pressurized continuous saline jet hitting the wound cavity + splash arcs & flushed debris
    const impact3D = proj(0.02, topY - 0.03, 0.06);
    const ctrlJet = {
      x: (tip3D.x + impact3D.x) * 0.5 + 6,
      y: (tip3D.y + impact3D.y) * 0.5 - 4,
    };

    // Outer jet glow
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.52)';
    ctx.lineWidth = 7.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tip3D.x, tip3D.y);
    ctx.quadraticCurveTo(ctrlJet.x, ctrlJet.y, impact3D.x, impact3D.y);
    ctx.stroke();

    // Inner pressurized core + animated white flow dashes
    ctx.strokeStyle = 'rgba(224, 242, 254, 0.96)';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(tip3D.x, tip3D.y);
    ctx.quadraticCurveTo(ctrlJet.x, ctrlJet.y, impact3D.x, impact3D.y);
    ctx.stroke();

    ctx.save();
    ctx.setLineDash([8, 9]);
    ctx.lineDashOffset = -this.time * 95;
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(tip3D.x, tip3D.y);
    ctx.quadraticCurveTo(ctrlJet.x, ctrlJet.y, impact3D.x, impact3D.y);
    ctx.stroke();
    ctx.restore();

    // Splash droplets & flushed debris particles washing out through front opening
    for (let s = 0; s < 8; s++) {
      const p = (t * 0.55 + s * 0.13) % 1;
      const sideSign = s % 2 === 0 ? -1 : 1;
      const sx = impact3D.x + sideSign * p * scale * 0.24;
      const sy = impact3D.y - Math.sin(p * Math.PI) * scale * 0.15 + p * 6;
      ctx.fillStyle = s % 3 === 0 ? 'rgba(120, 53, 45, 0.72)' : 'rgba(125, 211, 252, 0.90)';
      ctx.beginPath();
      ctx.arc(sx, sy, (1 - p * 0.4) * (s % 3 === 0 ? 2.4 : 3.1), 0, Math.PI * 2);
      ctx.fill();
    }

    // Runoff droplets spilling out of front wound V-opening
    for (let d = 0; d < 4; d++) {
      const dp = (t * 0.45 + d * 0.25) % 1;
      const dropPt = proj(Math.sin(d * 2.1) * gBed * 0.5, lerp(topY - 0.08, bedY - 0.16, dp), halfD + 0.04);
      ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.beginPath();
      ctx.ellipse(dropPt.x, dropPt.y, 2.8, 4.6, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  drawCdcOverlay(proj, topY, bedY, halfD, scale, cdcVal = null) {
    const ctx = this.ctx;
    const cdc = cdcVal ?? this.target.cdc;
    if (cdc <= 1) return;
    ctx.save();
    if (cdc === 4) {
      // Purulent creamy-yellow exudate pool in wound bed for Class IV Dirty/Infected
      const p1 = proj(-0.14, bedY + 0.10, halfD * 0.92);
      const p2 = proj(0.14, bedY + 0.10, halfD * 0.92);
      const p3 = proj(0.14, bedY + 0.10, -halfD * 0.92);
      const p4 = proj(-0.14, bedY + 0.10, -halfD * 0.92);
      this.drawPoly([p1, p2, p3, p4], 'rgba(234, 179, 8, 0.65)');
    }
    const colors = {
      2: 'rgba(245, 158, 11, 0.65)',
      3: 'rgba(234, 88, 12, 0.80)',
      4: 'rgba(220, 38, 38, 0.90)',
    };
    const count = cdc === 2 ? 6 : cdc === 3 ? 11 : 18;
    for (let i = 0; i < count; i++) {
      const z = lerp(-halfD * 0.84, halfD * 0.84, (i + 0.5) / count);
      const x = Math.sin(i * 4.3 + this.time * 0.9) * 0.085;
      const y = lerp(bedY + 0.08, topY - 0.08, (i % 3) / 2);
      const p = proj(x, y, z);
      ctx.fillStyle = colors[cdc] || colors[2];
      ctx.beginPath();
      ctx.arc(p.x, p.y, scale * (cdc === 4 ? 0.046 : 0.034), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawClosureInCleft(proj, layerCoords, gapBase, halfD, scale) {
    const ctx = this.ctx;
    const mode = this.target.closure;
    const topY = layerCoords[0].yTop;
    const dermBotY = layerCoords[1].yBot;
    const bedY = layerCoords[2].yBot;
    const fasciaMidY = (layerCoords[3].yTop + layerCoords[3].yBot) * 0.5;
    ctx.save();

    if (mode === 'primary') {
      // Hairline coaptation + front cross-section layered closure (deep fascial stitch + dermal/skin stitch!)
      const a = proj(0, topY + 0.01, -halfD * 0.94);
      const b = proj(0, topY + 0.01, halfD * 0.94);
      ctx.strokeStyle = '#b8323c';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Deep violet absorbable fascial suture visible on front cut face
      const fL = proj(-0.24, fasciaMidY, halfD + 0.008);
      const fR = proj(0.24, fasciaMidY, halfD + 0.008);
      const fTop = proj(0, fasciaMidY + 0.07, halfD + 0.008);
      this.drawThreadSegment(fL, fR, fTop, '#7c3aed', '#ddd6fe', false, 0.9);

      // Clean primary skin sutures on top & front cut face
      for (const z of [-0.52, 0.12, halfD + 0.008]) {
        const pIn = proj(-0.32, topY + 0.01, Math.min(z, halfD));
        const pOut = proj(0.32, topY + 0.01, Math.min(z, halfD));
        const pMid = proj(0, topY + 0.08, Math.min(z, halfD));
        if (z > halfD) {
          const dL = proj(-0.25, dermBotY + 0.04, z);
          const dR = proj(0.25, dermBotY + 0.04, z);
          this.drawThreadSegment(pIn, dL, null, '#1d4ed8', '#93c5fd', false, 0.95);
          this.drawThreadSegment(dL, dR, null, '#1d4ed8', '#93c5fd', false, 0.95);
          this.drawThreadSegment(dR, pOut, null, '#1d4ed8', '#93c5fd', false, 0.95);
        }
        this.drawThreadSegment(pIn, pOut, pMid, '#1d4ed8', '#93c5fd', false, 0.95);
        this.drawSurgicalKnot(proj(-0.29, topY + 0.025, Math.min(z, halfD)), '#1e3a8a', '#93c5fd', 0.9);
      }
    } else if (mode === 'delayed') {
      // Deep fascia is ALREADY closed at bottom, while subcutis + skin remain open with white moist gauze + pre-laid untied suture tails!
      const g = Math.max(0.14, gapBase);
      const fL = proj(-0.22, fasciaMidY, halfD + 0.008);
      const fR = proj(0.22, fasciaMidY, halfD + 0.008);
      this.drawThreadSegment(fL, fR, proj(0, fasciaMidY + 0.06, halfD + 0.008), '#7c3aed', '#ddd6fe', false, 0.9);

      // Front cross-section gauze plug filling open subcutis/dermis cavity
      const gTL = proj(-g * 0.92, topY - 0.02, halfD + 0.006);
      const gTR = proj(g * 0.92, topY - 0.02, halfD + 0.006);
      const gBR = proj(g * 0.70, bedY + 0.03, halfD + 0.006);
      const gBL = proj(-g * 0.70, bedY + 0.03, halfD + 0.006);
      this.drawPoly([gTL, gTR, gBR, gBL], 'rgba(241, 248, 250, 0.94)', 'rgba(15, 118, 110, 0.65)', 1.5);

      // Top sterile moist woven gauze bridge
      const p1 = proj(-g * 0.92, topY - 0.02, -halfD * 0.92);
      const p2 = proj(g * 0.92, topY - 0.02, -halfD * 0.92);
      const p3 = proj(g * 0.92, topY - 0.02, halfD * 0.92);
      const p4 = proj(-g * 0.92, topY - 0.02, halfD * 0.92);
      this.drawPoly([p1, p2, p3, p4], 'rgba(235, 245, 247, 0.93)', 'rgba(15, 118, 110, 0.55)', 1.4);

      // Cross-hatch gauze weave
      ctx.strokeStyle = 'rgba(15, 118, 110, 0.28)';
      ctx.lineWidth = 1.0;
      for (let m = -3; m <= 3; m++) {
        const z = m * 0.25;
        const m1 = proj(-g * 0.84, topY - 0.015, z);
        const m2 = proj(g * 0.84, topY - 0.015, z);
        ctx.beginPath();
        ctx.moveTo(m1.x, m1.y);
        ctx.lineTo(m2.x, m2.y);
        ctx.stroke();
      }

      // Pre-laid untied blue suture tails draped open to left & right awaiting Day 4–5 closure!
      for (const z of [-0.35, 0.45]) {
        const lEntry = proj(-g - 0.20, topY + 0.01, z);
        const lTail = proj(-g - 0.58, topY + 0.08, z + 0.10);
        const rEntry = proj(g + 0.20, topY + 0.01, z);
        const rTail = proj(g + 0.58, topY + 0.08, z + 0.10);
        this.drawPunctureDimple(lEntry, 0.85);
        this.drawPunctureDimple(rEntry, 0.85);
        this.drawThreadSegment(lEntry, lTail, proj(-g - 0.38, topY + 0.13, z), '#1d4ed8', '#93c5fd', false, 0.85);
        this.drawThreadSegment(rEntry, rTail, proj(g + 0.38, topY + 0.13, z), '#1d4ed8', '#93c5fd', false, 0.85);
      }
    } else if (mode === 'secondary') {
      // Wide defect filling from bottom up with bright pebbled red granulation bed + bold contraction vectors
      const g = Math.max(0.18, gapBase);
      const granTopY = lerp(bedY, topY, 0.54);

      // Front cross-section granulation fill rising halfway up the open wound
      const fTL = proj(-g * 0.84, granTopY, halfD + 0.006);
      const fTR = proj(g * 0.84, granTopY, halfD + 0.006);
      const fBR = proj(g * 0.72, bedY + 0.02, halfD + 0.006);
      const fBL = proj(-g * 0.72, bedY + 0.02, halfD + 0.006);
      this.drawPoly([fTL, fTR, fBR, fBL], this.makeLinearGrad(fTL, fBL, '#f4727c', '#be2633'));

      // Top pebbled granulation bed inside open cavity
      for (let i = 0; i < 20; i++) {
        const z = lerp(-halfD * 0.88, halfD * 0.88, i / 19);
        const x = Math.sin(i * 2.7) * g * 0.48;
        const p = proj(x, granTopY, z);
        const r = scale * 0.056;
        const grad = ctx.createRadialGradient(p.x - r * 0.25, p.y - r * 0.25, 1, p.x, p.y, r);
        grad.addColorStop(0, '#fda4af');
        grad.addColorStop(1, '#dc2626');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Bold inward myofibroblast contraction arrows on skin surface
      const drawArrow = (pStart, pEnd) => {
        const ang = Math.atan2(pEnd.y - pStart.y, pEnd.x - pStart.x);
        ctx.strokeStyle = '#0f766e';
        ctx.fillStyle = '#0f766e';
        ctx.lineWidth = 3.0;
        ctx.beginPath();
        ctx.moveTo(pStart.x, pStart.y);
        ctx.lineTo(pEnd.x, pEnd.y);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(pEnd.x, pEnd.y);
        ctx.lineTo(pEnd.x - 9 * Math.cos(ang - 0.45), pEnd.y - 9 * Math.sin(ang - 0.45));
        ctx.lineTo(pEnd.x - 9 * Math.cos(ang + 0.45), pEnd.y - 9 * Math.sin(ang + 0.45));
        ctx.closePath();
        ctx.fill();
      };
      drawArrow(proj(-g - 0.56, topY + 0.04, 0.15), proj(-g - 0.14, topY + 0.04, 0.15));
      drawArrow(proj(g + 0.56, topY + 0.04, 0.15), proj(g + 0.14, topY + 0.04, 0.15));
    }
    ctx.restore();
  }

  drawHealingInCleft(proj, layerCoords, gapBase, halfD, scale) {
    const ctx = this.ctx;
    const phase = this.target.healing;
    const topY = layerCoords[0].yTop;
    const dermBotY = layerCoords[1].yBot;
    const bedY = layerCoords[2].yBot;
    const gTop = Math.max(0.035, gapBase);
    const gBed = Math.max(0.02, gapBase * 0.72);
    ctx.save();

    // Front V-shaped cross-section polygon inside the incision at z = +halfD
    const fTL = proj(-gTop, topY - (phase === 2 ? 0.05 : 0.01), halfD + 0.004);
    const fTR = proj(gTop, topY - (phase === 2 ? 0.05 : 0.01), halfD + 0.004);
    const fBR = proj(gBed, bedY + 0.04, halfD + 0.004);
    const fBL = proj(-gBed, bedY + 0.04, halfD + 0.004);

    // Top cleft groove polygon along Z
    const tFL = proj(-gTop * 0.92, topY - 0.025, halfD);
    const tFR = proj(gTop * 0.92, topY - 0.025, halfD);
    const tBR = proj(gTop * 0.92, topY - 0.025, -halfD);
    const tBL = proj(-gTop * 0.92, topY - 0.025, -halfD);

    if (phase === 0) {
      // 1. Hemostasis: dark ruby fibrin-platelet clot filling top & front wedge + golden fibrin mesh
      this.drawPoly([tFL, tFR, tBR, tBL], 'rgba(122, 18, 26, 0.92)');
      this.drawPoly([fTL, fTR, fBR, fBL], 'rgba(138, 24, 33, 0.94)');

      ctx.strokeStyle = 'rgba(253, 230, 138, 0.82)';
      ctx.lineWidth = 1.15;
      for (let i = 0; i < 6; i++) {
        const yA = lerp(bedY + 0.10, topY - 0.04, i / 5);
        const yB = lerp(bedY + 0.16, topY - 0.02, ((i + 2) % 6) / 5);
        const pA = proj(-gBed * 0.85, yA, halfD + 0.006);
        const pB = proj(gBed * 0.85, yB, halfD + 0.006);
        ctx.beginPath();
        ctx.moveTo(pA.x, pA.y);
        ctx.lineTo(pB.x, pB.y);
        ctx.stroke();
      }
    } else if (phase === 1) {
      // 2. Inflammation: warm edematous exudate + neutrophils (amber) & macrophages (teal)
      this.drawPoly([tFL, tFR, tBR, tBL], 'rgba(218, 108, 92, 0.78)');
      this.drawPoly([fTL, fTR, fBR, fBL], 'rgba(228, 132, 114, 0.84)');

      for (let i = 0; i < 14; i++) {
        const u = ((i * 37) % 100) / 100;
        const v = (i + 0.5) / 14;
        const x = lerp(-gBed * 0.78, gBed * 0.78, u);
        const y = lerp(bedY + 0.08, topY - 0.06, v);
        const p = proj(x, y, halfD + 0.007);
        const isMacro = i % 3 === 0;
        ctx.fillStyle = isMacro ? '#0d9488' : '#f59e0b';
        ctx.beginPath();
        ctx.arc(p.x, p.y, scale * (isMacro ? 0.036 : 0.025), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (phase === 2) {
      // 3. Proliferation: rich pink-red pebbled granulation tissue + VEGF capillary loops + re-epithelializing tongues!
      this.drawPoly([tFL, tFR, tBR, tBL], '#e0525e');
      const gGran = this.makeLinearGrad(fTL, fBL, '#f27882', '#c8323e');
      this.drawPoly([fTL, fTR, fBR, fBL], gGran);

      // Pebbled granulation surface along cleft top
      for (let i = 0; i < 12; i++) {
        const z = lerp(-halfD * 0.85, halfD * 0.85, i / 11);
        const x = Math.sin(i * 2.4) * gTop * 0.35;
        const p = proj(x, topY - 0.025, z);
        ctx.fillStyle = i % 2 === 0 ? '#f68b94' : '#d93d4a';
        ctx.beginPath();
        ctx.arc(p.x, p.y, scale * 0.032, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sprouting VEGF capillary arches on front cut face
      ctx.strokeStyle = '#b91c1c';
      ctx.lineWidth = 1.8;
      for (const xOff of [-0.42, 0, 0.42]) {
        const bx = xOff * gBed;
        const b1 = proj(bx - 0.025, bedY + 0.06, halfD + 0.007);
        const tip = proj(bx, topY - 0.12, halfD + 0.007);
        const b2 = proj(bx + 0.025, bedY + 0.06, halfD + 0.007);
        ctx.beginPath();
        ctx.moveTo(b1.x, b1.y);
        ctx.quadraticCurveTo(tip.x, tip.y, b2.x, b2.y);
        ctx.stroke();
      }

      // Pale pink collagen III fibrils + migrating keratinocyte tongues from edges
      ctx.strokeStyle = 'rgba(255, 228, 230, 0.72)';
      ctx.lineWidth = 1.2;
      for (let r = 0; r < 4; r++) {
        const ry = lerp(bedY + 0.18, dermBotY + 0.18, r / 3);
        const c1 = proj(-gBed * 0.8, ry, halfD + 0.007);
        const c2 = proj(gBed * 0.8, ry + 0.02, halfD + 0.007);
        ctx.beginPath();
        ctx.moveTo(c1.x, c1.y);
        ctx.lineTo(c2.x, c2.y);
        ctx.stroke();
      }

      // Migrating epidermal keratinocyte tongues at top corners
      const kL1 = proj(-gTop, topY, halfD + 0.008);
      const kL2 = proj(-gTop * 0.25, topY - 0.04, halfD + 0.008);
      const kR1 = proj(gTop, topY, halfD + 0.008);
      const kR2 = proj(gTop * 0.25, topY - 0.04, halfD + 0.008);
      ctx.strokeStyle = '#f5d0b5';
      ctx.lineWidth = 3.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(kL1.x, kL1.y);
      ctx.lineTo(kL2.x, kL2.y);
      ctx.moveTo(kR1.x, kR1.y);
      ctx.lineTo(kR2.x, kR2.y);
      ctx.stroke();
    } else if (phase === 3) {
      // 4. Remodeling: narrow pale nacreous mature collagen I scar on top & dense horizontal bundles in dermis
      const s1 = proj(-0.048, topY + 0.006, halfD);
      const s2 = proj(0.048, topY + 0.006, halfD);
      const s3 = proj(0.048, topY + 0.006, -halfD);
      const s4 = proj(-0.048, topY + 0.006, -halfD);
      this.drawPoly([s1, s2, s3, s4], '#f7ece6', 'rgba(185, 138, 125, 0.40)', 1.0);

      const fS1 = proj(-0.075, topY, halfD + 0.006);
      const fS2 = proj(0.075, topY, halfD + 0.006);
      const fS3 = proj(0.055, dermBotY, halfD + 0.006);
      const fS4 = proj(-0.055, dermBotY, halfD + 0.006);
      this.drawPoly([fS1, fS2, fS3, fS4], 'rgba(248, 232, 228, 0.92)');

      // Prominent horizontal cross-linked Type I collagen fiber bundles across healed dermis!
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.0;
      for (let r = 0; r < 5; r++) {
        const cy = lerp(dermBotY + 0.06, topY - 0.12, r / 4);
        const cL = proj(-0.24, cy, halfD + 0.008);
        const cR = proj(0.24, cy, halfD + 0.008);
        ctx.beginPath();
        ctx.moveTo(cL.x, cL.y);
        ctx.lineTo(cR.x, cR.y);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  drawThreadSegment(pA, pB, pCtrl = null, color = '#1d4ed8', highlight = '#93c5fd', dashed = false, sRatio = 1) {
    const ctx = this.ctx;
    ctx.save();
    if (dashed) {
      ctx.setLineDash([4 * sRatio, 4 * sRatio]);
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.0 * sRatio;
      ctx.beginPath();
      ctx.moveTo(pA.x, pA.y);
      if (pCtrl) ctx.quadraticCurveTo(pCtrl.x, pCtrl.y, pB.x, pB.y);
      else ctx.lineTo(pB.x, pB.y);
      ctx.stroke();
      ctx.restore();
      return;
    }

    // Soft drop shadow on skin
    ctx.strokeStyle = 'rgba(20, 18, 28, 0.24)';
    ctx.lineWidth = 4.0 * sRatio;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y + 2.2 * sRatio);
    if (pCtrl) ctx.quadraticCurveTo(pCtrl.x, pCtrl.y + 2.5 * sRatio, pB.x, pB.y + 2.2 * sRatio);
    else ctx.lineTo(pB.x, pB.y + 2.2 * sRatio);
    ctx.stroke();

    // Main monofilament body
    ctx.strokeStyle = color;
    ctx.lineWidth = 3.2 * sRatio;
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y);
    if (pCtrl) ctx.quadraticCurveTo(pCtrl.x, pCtrl.y, pB.x, pB.y);
    else ctx.lineTo(pB.x, pB.y);
    ctx.stroke();

    // Cylindrical specular sheen
    ctx.strokeStyle = highlight;
    ctx.lineWidth = Math.max(0.6, 1.0 * sRatio);
    ctx.beginPath();
    ctx.moveTo(pA.x, pA.y - 0.7 * sRatio);
    if (pCtrl) ctx.quadraticCurveTo(pCtrl.x, pCtrl.y - 0.8 * sRatio, pB.x, pB.y - 0.7 * sRatio);
    else ctx.lineTo(pB.x, pB.y - 0.7 * sRatio);
    ctx.stroke();
    ctx.restore();
  }

  drawPunctureDimple(pt, sRatio = 1) {
    const ctx = this.ctx;
    ctx.save();
    ctx.fillStyle = 'rgba(185, 62, 62, 0.32)';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 4.2 * sRatio, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(95, 42, 36, 0.65)';
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 1.9 * sRatio, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawSurgicalKnot(pt, color = '#1e3a8a', highlight = '#93c5fd', sRatio = 1) {
    const ctx = this.ctx;
    ctx.save();
    // Cut suture tails (ears)
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2 * sRatio;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(pt.x - 7.5 * sRatio, pt.y - 6.5 * sRatio);
    ctx.moveTo(pt.x, pt.y);
    ctx.lineTo(pt.x - 3.0 * sRatio, pt.y - 9.0 * sRatio);
    ctx.stroke();

    // Stacked square-knot throws
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(pt.x, pt.y, 4.8 * sRatio, 3.6 * sRatio, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = highlight;
    ctx.lineWidth = Math.max(0.6, 1.0 * sRatio);
    ctx.beginPath();
    ctx.arc(pt.x - 1 * sRatio, pt.y - 1 * sRatio, 2.1 * sRatio, 0, Math.PI * 1.3);
    ctx.stroke();
    ctx.restore();
  }

  drawCurvedNeedle(pStart, pEnd, scale) {
    const ctx = this.ctx;
    ctx.save();
    const mx = (pStart.x + pEnd.x) * 0.5 + scale * 0.08;
    const my = (pStart.y + pEnd.y) * 0.5 - scale * 0.16;

    // Shadow
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.22)';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(pStart.x, pStart.y + 4);
    ctx.quadraticCurveTo(mx, my + 4, pEnd.x, pEnd.y + 4);
    ctx.stroke();

    // Metallic stainless body
    const grad = ctx.createLinearGradient(pStart.x, pStart.y, pEnd.x, pEnd.y);
    grad.addColorStop(0, '#64748b');
    grad.addColorStop(0.48, '#f8fafc');
    grad.addColorStop(0.75, '#cbd5e1');
    grad.addColorStop(1, '#334155');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(pStart.x, pStart.y);
    ctx.quadraticCurveTo(mx, my, pEnd.x, pEnd.y);
    ctx.stroke();
    ctx.restore();
  }

  drawSutureOverlay(proj, topY, dermisBotY, gapBase, halfD, scale, eversion) {
    const ctx = this.ctx;
    const mode = this.target.suture;
    const g = Math.max(0.03, gapBase);
    const subBlue = 'rgba(37, 99, 235, 0.45)';
    // Include z = halfD + 0.009 so the frontmost stitch sits BOLDLY on the front histological cut-section!
    const zs = scale > 55 ? [-0.62, -0.02, halfD + 0.009] : [-0.55, 0.0, 0.55];
    const sRatio = clamp(scale / 95, 0.34, 1.15);

    // Subtle hairline coaptation line on skin
    const cA = proj(0, topY + eversion + 0.006, -halfD * 0.96);
    const cB = proj(0, topY + eversion + 0.006, halfD * 0.98);
    ctx.save();
    ctx.strokeStyle = 'rgba(168, 52, 58, 0.62)';
    ctx.lineWidth = 1.8 * sRatio;
    ctx.beginPath();
    ctx.moveTo(cA.x, cA.y);
    ctx.lineTo(cB.x, cB.y);
    ctx.stroke();
    ctx.restore();

    // Helper for drawing high-contrast solid suture cross-section on front cut face (z > halfD)
    const drawFrontCutThread = (pts, color = '#1d4ed8', hi = '#bfdbfe') => {
      ctx.save();
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      // Crisp white halo against pink dermis so loop geometry is unmistakable from across the room
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 5.6 * sRatio;
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.lineWidth = 3.4 * sRatio;
      ctx.stroke();

      ctx.strokeStyle = hi;
      ctx.lineWidth = 1.1 * sRatio;
      ctx.stroke();
      ctx.restore();
    };

    if (mode === 'simple') {
      zs.forEach((z, idx) => {
        const isFront = z > halfD;
        const zSkin = Math.min(z, halfD);
        const pIn = proj(-0.36, topY + 0.01, zSkin);
        const pDeepL = proj(-0.30, dermisBotY + 0.04, z);
        const pDeepR = proj(0.30, dermisBotY + 0.04, z);
        const pOut = proj(0.36, topY + 0.01, zSkin);
        const pMidTop = proj(0, topY + eversion + 0.09, zSkin);

        if (isFront) {
          drawFrontCutThread([pIn, pDeepL, pDeepR, pOut]);
        } else {
          this.drawThreadSegment(pIn, pDeepL, null, subBlue, '', true, sRatio);
          this.drawThreadSegment(pDeepL, pDeepR, null, subBlue, '', true, sRatio);
          this.drawThreadSegment(pDeepR, pOut, null, subBlue, '', true, sRatio);
        }

        this.drawPunctureDimple(pIn, sRatio);
        this.drawPunctureDimple(pOut, sRatio);
        this.drawThreadSegment(pIn, pOut, pMidTop, '#1d4ed8', '#93c5fd', false, sRatio * (isFront ? 1.12 : 0.95));
        this.drawSurgicalKnot(proj(-0.33, topY + 0.025, zSkin), '#1e3a8a', '#93c5fd', sRatio * (isFront ? 1.1 : 0.95));
      });
    } else if (mode === 'donati') {
      zs.forEach((z) => {
        const isFront = z > halfD;
        const zSkin = Math.min(z, halfD);
        const farL = proj(-0.58, topY + 0.01, zSkin);
        const farR = proj(0.58, topY + 0.01, zSkin);
        const nearL = proj(-0.15, topY + eversion * 0.85 + 0.01, zSkin);
        const nearR = proj(0.15, topY + eversion * 0.85 + 0.01, zSkin);
        const deepL = proj(-0.46, dermisBotY - 0.03, z);
        const deepR = proj(0.46, dermisBotY - 0.03, z);
        const supR = proj(0.12, topY - 0.055, z);
        const supL = proj(-0.12, topY - 0.055, z);

        if (isFront) {
          // Deep far-far loop in bold cobalt + superficial near-near everting loop in bright sky-blue!
          drawFrontCutThread([farL, deepL, deepR, farR], '#1e40af', '#93c5fd');
          drawFrontCutThread([nearR, supR, supL, nearL], '#0284c7', '#e0f2fe');
        } else {
          this.drawThreadSegment(farL, deepL, null, subBlue, '', true, sRatio);
          this.drawThreadSegment(deepL, deepR, null, subBlue, '', true, sRatio);
          this.drawThreadSegment(deepR, farR, null, subBlue, '', true, sRatio);
          this.drawThreadSegment(nearR, nearL, proj(0, topY - 0.05, z), subBlue, '', true, sRatio);
        }

        for (const p of [farL, farR, nearL, nearR]) this.drawPunctureDimple(p, sRatio);
        this.drawThreadSegment(farR, nearR, proj(0.36, topY + 0.07, zSkin), '#1d4ed8', '#93c5fd', false, sRatio);
        this.drawThreadSegment(nearL, farL, proj(-0.36, topY + 0.07, zSkin), '#1d4ed8', '#93c5fd', false, sRatio);
        this.drawSurgicalKnot(proj(-0.54, topY + 0.028, zSkin), '#1e3a8a', '#93c5fd', sRatio * (isFront ? 1.1 : 0.95));

        if (isFront && scale > 70) {
          ctx.save();
          ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
          ctx.fillStyle = this.darkTheme ? '#93c5fd' : '#1e3a8a';
          ctx.textAlign = 'center';
          ctx.fillText('blízko', (nearL.x + nearR.x) * 0.5, nearL.y - 11);
          ctx.fillText('daleko', farR.x + 18, farR.y - 8);
          ctx.restore();
        }
      });
    } else if (mode === 'allgower') {
      zs.forEach((z) => {
        const isFront = z > halfD;
        const zSkin = Math.min(z, halfD);
        const farL = proj(-0.52, topY + 0.01, zSkin);
        const nearL = proj(-0.15, topY + eversion * 0.65 + 0.01, zSkin);
        const deepL = proj(-0.36, dermisBotY - 0.01, z);
        const intraDeepR = proj(0.26, dermisBotY + 0.08, z);
        const intraSupR = proj(0.24, topY - 0.11, z);

        if (isFront) {
          // Clearly shows thread turning around INSIDE right dermis without piercing right epidermis!
          drawFrontCutThread([farL, deepL, intraDeepR, intraSupR, nearL], '#1d4ed8', '#bfdbfe');
        } else {
          this.drawThreadSegment(farL, deepL, null, subBlue, '', true, sRatio);
          this.drawThreadSegment(deepL, intraSupR, null, subBlue, '', true, sRatio);
          this.drawThreadSegment(intraSupR, nearL, null, subBlue, '', true, sRatio);
        }

        this.drawPunctureDimple(farL, sRatio);
        this.drawPunctureDimple(nearL, sRatio);
        this.drawThreadSegment(nearL, farL, proj(-0.33, topY + 0.07, zSkin), '#1d4ed8', '#93c5fd', false, sRatio * 1.08);
        this.drawSurgicalKnot(proj(-0.48, topY + 0.028, zSkin), '#1e3a8a', '#93c5fd', sRatio * 1.05);

        if (isFront && scale > 70) {
          const intactPt = proj(0.45, topY + 0.04, zSkin);
          ctx.save();
          ctx.font = '700 11px ui-monospace, SFMono-Regular, monospace';
          ctx.fillStyle = '#0f766e';
          ctx.textAlign = 'left';
          ctx.fillText('✓ bez vpichu vpravo', intactPt.x - 10, intactPt.y - 8);
          ctx.restore();
        }
      });
    } else if (mode === 'intradermal') {
      // Bold glowing violet horizontal serpentine running longitudinally inside dermis!
      const apexBack = proj(0, topY + 0.012, -halfD * 0.94);
      const apexFront = proj(0, topY - 0.09, halfD + 0.01);
      const pts = [apexBack];
      const steps = 8;
      for (let i = 0; i < steps; i++) {
        const z = lerp(-halfD * 0.78, halfD * 0.86, i / (steps - 1));
        const side = i % 2 === 0 ? -1 : 1;
        pts.push(proj(side * (g + 0.26), topY - 0.09, z));
      }
      pts.push(apexFront);

      // Draw translucent dermal X-ray glow so the subcuticular serpentine is unmistakable through epidermis!
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 5.4 * sRatio;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
      ctx.stroke();

      ctx.strokeStyle = '#7c3aed';
      ctx.lineWidth = 3.2 * sRatio;
      ctx.setLineDash([7 * sRatio, 4 * sRatio]);
      ctx.stroke();
      ctx.restore();

      // Front cross-section dermal bite dots (left & right intradermal dots on front cut face)
      const cutDotL = proj(-0.26, topY - 0.11, halfD + 0.01);
      const cutDotR = proj(0.26, topY - 0.11, halfD + 0.01);
      drawFrontCutThread([cutDotL, apexFront, cutDotR], '#6d28d9', '#ede9fe');

      this.drawPunctureDimple(apexBack, sRatio);
      const tailBack = proj(-0.18, topY + 0.06, -halfD * 0.98);
      const tailFront = proj(0.24, topY + 0.06, halfD * 1.02);
      this.drawThreadSegment(tailBack, apexBack, null, '#6d28d9', '#ddd6fe', false, sRatio);
      this.drawThreadSegment(apexFront, tailFront, null, '#6d28d9', '#ddd6fe', false, sRatio);
      if (scale > 55) {
        this.drawCurvedNeedle(tailFront, proj(0.54, topY + 0.24, halfD * 1.04), scale);
      }
    }
  }

  blendHex(hexA, hexB, t) {
    const a = parseInt(hexA.slice(1), 16);
    const b = parseInt(hexB.slice(1), 16);
    const r = Math.round(lerp((a >> 16) & 255, (b >> 16) & 255, t));
    const g = Math.round(lerp((a >> 8) & 255, (b >> 8) & 255, t));
    const bl = Math.round(lerp(a & 255, b & 255, t));
    return `rgb(${r},${g},${bl})`;
  }
}
