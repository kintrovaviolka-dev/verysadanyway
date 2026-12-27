/**
 * USG School - Core Real-Time Echocardiography Engine
 * Procedural PLAX teaching model with a bounded-resolution B-mode image pipeline.
 */

class UsgEngine {
  constructor(canvasId, ecgCanvasId, gizmoCanvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.ecgCanvas = document.getElementById(ecgCanvasId);
    this.ecgCtx = this.ecgCanvas.getContext('2d');
    this.gizmoCanvas = document.getElementById(gizmoCanvasId);
    this.gizmoCtx = this.gizmoCanvas ? this.gizmoCanvas.getContext('2d') : null;

    // Simulation Parameters
    this.bpm = 72;
    this.cycleDuration = (60 / this.bpm) * 1000; // ~833 ms
    this.startTime = performance.now();
    this.isFrozen = false;
    this.frozenTime = this.startTime;
    this.gain = 1.0; // 0.5 to 1.6
    this.activeCase = 'physiological'; // 'physiological' | 'pericardial_effusion'

    // Probe Orientation (Smoothed)
    this.targetOrientation = { pitch: 0, roll: 0, yaw: 0 };
    this.currentOrientation = { pitch: 0, roll: 0, yaw: 0 };
    this.zeroOffset = { pitch: 0, roll: 0, yaw: 0 };

    // Accuracy Score (0 - 100%)
    this.accuracyScore = 100;
    this.guidanceText = 'Optimální PLAX zobrazení';

    // ECG Buffer
    this.ecgPoints = [];
    this.maxEcgPoints = 300;

    // Resize listeners
    this.handleResize();
    window.addEventListener('resize', () => this.handleResize());
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    [this.canvas, this.ecgCanvas, this.gizmoCanvas].filter(Boolean).forEach((canvas) => {
      this.resizeObserver.observe(canvas);
    });

    this.initBMode();

    // Start render loop
    this.render = this.render.bind(this);
    requestAnimationFrame(this.render);
  }

  handleResize() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    [this.canvas, this.ecgCanvas, this.gizmoCanvas].filter(Boolean).forEach((canvas) => {
      canvas.width = Math.round(canvas.clientWidth * pixelRatio);
      canvas.height = Math.round(canvas.clientHeight * pixelRatio);
      canvas.getContext('2d').setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    });
    this.width = this.canvas.clientWidth;
    this.height = this.canvas.clientHeight;
    this.ecgWidth = this.ecgCanvas.clientWidth;
    this.ecgHeight = this.ecgCanvas.clientHeight;
  }

  initBMode() {
    // Keep acoustic resolution independent of viewport size and device pixel ratio.
    this.bModeSize = 448;
    this.echoCanvas = document.createElement('canvas');
    this.echoCanvas.width = this.echoCanvas.height = this.bModeSize;
    this.echoCtx = this.echoCanvas.getContext('2d', { willReadFrequently: true });
    this.bModeCanvas = document.createElement('canvas');
    this.bModeCanvas.width = this.bModeCanvas.height = this.bModeSize;
    this.bModeCtx = this.bModeCanvas.getContext('2d');
    this.bModeImage = this.bModeCtx.createImageData(this.bModeSize, this.bModeSize);
    this.speckle = new Float32Array(this.bModeSize ** 2);
    this.temporalNoise = new Float32Array(this.speckle.length);
    this.sensitivity = new Float32Array(this.speckle.length);
    this.tissueVariation = new Float32Array(this.speckle.length);
    this.spread = new Float32Array(this.speckle.length);
    this.lastImageKey = '';

    // Fixed scatterers avoid flickering white noise and make frozen frames repeatable.
    let seed = 173;
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return (seed + 1) / 4294967297;
    };
    const raw = new Float32Array(this.speckle.length);
    for (let i = 0; i < raw.length; i++) raw[i] = Math.sqrt(-2 * Math.log(random()));
    const coarseNoise = (x, y) => {
      const ix = Math.floor(x), iy = Math.floor(y);
      const fx = x - ix, fy = y - iy;
      const a = raw[iy * this.bModeSize + ix] * (1 - fx) + raw[iy * this.bModeSize + ix + 1] * fx;
      const b = raw[(iy + 1) * this.bModeSize + ix] * (1 - fx) + raw[(iy + 1) * this.bModeSize + ix + 1] * fx;
      return a * (1 - fy) + b * fy;
    };
    for (let y = 0; y < this.bModeSize; y++) {
      for (let x = 0; x < this.bModeSize; x++) {
        const i = y * this.bModeSize + x;
        const left = y * this.bModeSize + Math.max(0, x - 1);
        const above = Math.max(0, y - 1) * this.bModeSize + x;
        this.speckle[i] = (raw[i] * 0.55 + raw[left] * 0.3 + raw[above] * 0.15) / 1.25;
        this.temporalNoise[i] = random() - 0.5;
        this.tissueVariation[i] = 0.2 + coarseNoise(x / 12, y / 8) * 0.65;
        const depth = Math.hypot(x - 224, y - 8) / 368;
        const angle = Math.atan2(x - 224, y - 8);
        const edge = Math.max(0, Math.min(1, (0.594 - Math.abs(angle)) / 0.05));
        const scanline = 0.96 + 0.04 * Math.cos(angle * 260);
        this.sensitivity[i] = edge * scanline * (1 - Math.min(1, depth) * 0.48);
      }
    }
  }

  setProbeData(data) {
    for (const axis of ['pitch', 'roll', 'yaw']) {
      if (Number.isFinite(data[axis])) this.targetOrientation[axis] = data[axis] - this.zeroOffset[axis];
    }
    if (Number.isFinite(data.gain)) this.gain = Math.max(0.5, Math.min(1.6, data.gain));
    if (typeof data.frozen === 'boolean') this.isFrozen = data.frozen;
    if (['physiological', 'pericardial_effusion'].includes(data.activeCase)) this.activeCase = data.activeCase;
  }

  calibrateZero() {
    this.zeroOffset.pitch += this.targetOrientation.pitch;
    this.zeroOffset.roll += this.targetOrientation.roll;
    this.zeroOffset.yaw += this.targetOrientation.yaw;
    this.targetOrientation = { pitch: 0, roll: 0, yaw: 0 };
    this.currentOrientation = { pitch: 0, roll: 0, yaw: 0 };
  }

  // Smooth angle interpolation
  updateOrientation() {
    const lerp = 0.15;
    this.currentOrientation.pitch += (this.targetOrientation.pitch - this.currentOrientation.pitch) * lerp;
    this.currentOrientation.roll += (this.targetOrientation.roll - this.currentOrientation.roll) * lerp;
    this.currentOrientation.yaw += (this.targetOrientation.yaw - this.currentOrientation.yaw) * lerp;

    // Calculate Deviation & Clinical Guidance
    const pitchErr = Math.abs(this.currentOrientation.pitch);
    const rollErr = Math.abs(this.currentOrientation.roll);
    const yawErr = Math.abs(this.currentOrientation.yaw);

    const totalError = Math.sqrt(pitchErr * pitchErr + rollErr * rollErr + yawErr * yawErr);
    this.accuracyScore = Math.max(0, Math.min(100, Math.round(100 - totalError * 4)));

    if (totalError < 4) {
      this.guidanceText = 'Perfektní zobrazení PLAX! (Všechny struktury v ose)';
    } else if (pitchErr > 10 && this.currentOrientation.pitch > 0) {
      this.guidanceText = 'Příliš velký náklon nahoru (fanning) – ztrácíte hrot LK a vidíte RVOT';
    } else if (pitchErr > 10 && this.currentOrientation.pitch < 0) {
      this.guidanceText = 'Příliš velký náklon dolů – řez koronárním sinem';
    } else if (rollErr > 10) {
      this.guidanceText = 'Špatná rotace sondy – zkrácení levé komory (foreshortening)';
    } else if (yawErr > 12) {
      this.guidanceText = 'Sonda vychýlena ze středu (rocking)';
    } else {
      this.guidanceText = 'Mírná odchylka – jemně dotáhněte polohu k 0°';
    }
  }

  getCardiacPhase(time) {
    const phase = (((time - this.startTime) / this.cycleDuration) % 1 + 1) % 1;
    const smooth = (start, end) => {
      const p = Math.max(0, Math.min(1, (phase - start) / (end - start)));
      return p * p * (3 - 2 * p);
    };
    const pulse = (start, end) => {
      const p = Math.max(0, Math.min(1, (phase - start) / (end - start)));
      return Math.sin(p * Math.PI) ** 2;
    };
    // Mechanical systole follows the QRS; filling and wall motion remain continuous.
    const lvContraction = smooth(0.22, 0.55) * (1 - smooth(0.56, 0.84));
    const avOpen = pulse(0.26, 0.52);
    const mvOpen = 0.12 * (1 - smooth(0.16, 0.22) + smooth(0.60, 0.65))
      + 0.88 * pulse(0.60, 0.80) + 0.5 * pulse(0.86, 0.99);
    return { phase, lvContraction, mvOpen, avOpen, rvCollapse: pulse(0.56, 0.72) };
  }

  // Render Loop
  render(now) {
    if (!this.isFrozen) {
      this.frozenTime = now;
    }
    const simTime = this.isFrozen ? this.frozenTime : now;

    if (!this.isFrozen) this.updateOrientation();

    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // Setup Sector Geometry
    const apexX = this.width * 0.48;
    const apexY = this.height * 0.08;
    const sectorRadius = Math.min(this.width * 0.75, this.height * 0.82);
    const sectorAngle = 68 * (Math.PI / 180); // ~68 degrees

    // 1. Draw Ultrasound Sector Background & Mask
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.arc(apexX, apexY, sectorRadius, Math.PI / 2 - sectorAngle / 2, Math.PI / 2 + sectorAngle / 2);
    ctx.closePath();
    ctx.fillStyle = '#030303';
    ctx.fill();
    ctx.clip(); // Clip everything to the acoustic cone

    this.drawBMode(simTime);
    const imageScale = sectorRadius / 368;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(this.bModeCanvas, apexX - 224 * imageScale, apexY - 8 * imageScale,
      this.bModeSize * imageScale, this.bModeSize * imageScale);

    ctx.restore();

    // 4. Draw Sector Boundaries, Depth Scale & Probe Orientation Marker Dot
    this.drawSectorGridAndOverlays(ctx, apexX, apexY, sectorRadius, sectorAngle);

    // 5. Draw Synchronized ECG Waveform
    this.drawEcg(simTime);

    // 6. Draw 3D Gizmo if canvas exists
    if (this.gizmoCtx) {
      this.draw3DGizmo();
    }

    requestAnimationFrame(this.render);
  }

  drawBMode(time) {
    const frame = Math.max(0, Math.floor((time - this.startTime) * 30 / 1000));
    const { pitch, roll, yaw } = this.currentOrientation;
    const key = [frame, this.gain, this.activeCase, pitch.toFixed(2), roll.toFixed(2), yaw.toFixed(2)].join(':');
    if (key === this.lastImageKey) return;
    this.lastImageKey = key;
    this.drawEchocardiogram(this.echoCtx, this.startTime + frame * 1000 / 30);
    const size = this.bModeSize;
    const source = this.echoCtx.getImageData(0, 0, size, size).data;
    const output = this.bModeImage.data;
    const temporal = Math.sin(frame * 0.19) * 0.16;
    const deviation = Math.hypot(pitch, roll, yaw);
    const dropout = 1 - Math.min(0.85, Math.max(0, deviation - 14) * 0.045);
    // Lateral resolution is coarser than axial resolution.
    for (let y = 0; y < size; y++) {
      for (let x = 2; x < size - 2; x++) {
        const i = y * size + x;
        const p = i * 4;
        this.spread[i] = source[p] * 0.4 + (source[p - 4] + source[p + 4]) * 0.22
          + (source[p - 8] + source[p + 8]) * 0.08;
      }
    }
    for (let y = 1; y < size - 1; y++) {
      for (let x = 2; x < size - 2; x++) {
        const i = y * size + x;
        const p = i * 4;
        // A short point-spread kernel softens interfaces without CSS filter support.
        const echo = this.spread[i] * 0.56 + (this.spread[i - size] + this.spread[i + size]) * 0.22;
        const scatter = Math.max(0.1, this.speckle[i] + this.temporalNoise[i] * temporal);
        const signal = echo * scatter * this.tissueVariation[i] * this.sensitivity[i] * this.gain * dropout;
        // Soft compression preserves bright interfaces without clipped white areas.
        const value = 255 * signal / (signal + 105);
        output[p] = output[p + 1] = output[p + 2] = value;
        output[p + 3] = 255;
      }
    }
    this.bModeCtx.putImageData(this.bModeImage, 0, 0);
  }

  drawEchocardiogram(ctx, time) {
    const size = this.bModeSize;
    const cardiac = this.getCardiacPhase(time);
    const effusion = this.activeCase === 'pericardial_effusion';
    const { pitch, roll, yaw } = this.currentOrientation;
    const background = ctx.createLinearGradient(0, 0, 0, size);
    background.addColorStop(0, '#484848');
    background.addColorStop(0.3, '#202020');
    background.addColorStop(1, '#303030');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, size, size);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#888888';
    for (const depth of [35, 49]) {
      ctx.beginPath();
      ctx.ellipse(224, 8, depth * 1.25, depth, 0, 0, Math.PI);
      ctx.stroke();
    }

    ctx.save();
    ctx.translate(215 + yaw * 1.4, 214 + pitch * 1.7);
    ctx.rotate(-0.15);
    ctx.scale(Math.max(0.65, Math.cos(roll * Math.PI / 180)), 1);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // The pericardial envelope stays outside the moving heart.
    ctx.beginPath();
    ctx.moveTo(-190, 10);
    ctx.bezierCurveTo(-181, -140, -15, -158, 85, -84);
    ctx.bezierCurveTo(159, -50, 161, 85, 85, 118);
    ctx.bezierCurveTo(-15, 134, -176, 100, -190, 10);
    ctx.closePath();
    ctx.fillStyle = effusion ? '#030303' : '#282828';
    ctx.fill();
    if (effusion) {
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#c6c6c6';
      ctx.stroke();
    }
    // Descending aorta is posterior to the pericardium, not inside the fluid layer.
    ctx.beginPath();
    ctx.ellipse(96, 136, 14, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#080808';
    ctx.fill();
    ctx.strokeStyle = '#999999';
    ctx.lineWidth = 3;
    ctx.stroke();
    if (effusion) {
      ctx.translate(Math.sin(cardiac.phase * Math.PI * 2) * 7, Math.cos(cardiac.phase * Math.PI * 2) * 4);
    }

    const contraction = cardiac.lvContraction;
    const top = -27 + contraction * 12;
    const bottom = 44 - contraction * 14;
    const tip = -158 + contraction * 10;
    const middle = (top + bottom) / 2;

    // RV free wall moves inward in early diastole in the effusion scenario.
    const collapse = effusion ? cardiac.rvCollapse * 36 : 0;
    ctx.beginPath();
    ctx.moveTo(-140, -41);
    ctx.bezierCurveTo(-112, -104 + collapse, -25, -107 + collapse, 38, -53);
    ctx.quadraticCurveTo(-45, -43, -140, -41);
    ctx.fillStyle = '#060606';
    ctx.fill();
    ctx.strokeStyle = '#858585';
    ctx.lineWidth = 6;
    ctx.stroke();

    const muscle = ctx.createLinearGradient(0, -52, 0, 77);
    muscle.addColorStop(0, '#a8a8a8');
    muscle.addColorStop(0.5, '#707070');
    muscle.addColorStop(1, '#bebebe');
    ctx.beginPath();
    ctx.moveTo(-178, 11);
    ctx.bezierCurveTo(-159, -54, -48, -55, 24, -40);
    ctx.quadraticCurveTo(49, -27, 42, 22);
    ctx.lineTo(28, 60);
    ctx.bezierCurveTo(-52, 76, -154, 72, -178, 11);
    ctx.fillStyle = muscle;
    ctx.fill();

    // LV and LA communicate through the mitral opening, not a polygon edge.
    ctx.beginPath();
    ctx.moveTo(tip, middle);
    ctx.bezierCurveTo(-140, top - 13, -51, top - 11, 21, top);
    ctx.lineTo(39, 5);
    ctx.bezierCurveTo(90, 0, 132, 18, 119, 62);
    ctx.bezierCurveTo(109, 96, 55, 97, 24, bottom);
    ctx.bezierCurveTo(-46, bottom + 10, -134, bottom + 16, tip, middle);
    ctx.fillStyle = '#050505';
    ctx.fill();
    ctx.strokeStyle = '#8d8d8d';
    ctx.lineWidth = 3;
    ctx.stroke();

    // LV outflow tract and open-ended aortic root.
    ctx.beginPath();
    ctx.moveTo(14, top);
    ctx.bezierCurveTo(45, -40, 80, -39, 114, -27);
    ctx.lineTo(114, 4);
    ctx.bezierCurveTo(82, -6, 53, -7, 27, 15);
    ctx.closePath();
    ctx.fillStyle = '#060606';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(14, top);
    ctx.bezierCurveTo(45, -40, 80, -39, 114, -27);
    ctx.moveTo(39, 6);
    ctx.bezierCurveTo(68, -7, 91, -3, 114, 4);
    ctx.strokeStyle = '#cfcfcf';
    ctx.lineWidth = 4;
    ctx.stroke();

    const separation = cardiac.avOpen * 12;
    ctx.beginPath();
    ctx.moveTo(58, -34);
    ctx.quadraticCurveTo(67, -24, 75, -18 - separation);
    ctx.moveTo(58, -3);
    ctx.quadraticCurveTo(67, -13, 75, -18 + separation);
    ctx.strokeStyle = '#f2f2f2';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    const anteriorX = -5 - 24 * cardiac.mvOpen;
    const anteriorY = middle - (middle - top - 5) * cardiac.mvOpen;
    const posteriorX = -5 - 5 * cardiac.mvOpen;
    const posteriorY = middle + (bottom - middle - 7) * cardiac.mvOpen;
    ctx.beginPath();
    ctx.moveTo(21, top);
    ctx.quadraticCurveTo(3, top + 6, anteriorX, anteriorY);
    ctx.moveTo(24, bottom);
    ctx.quadraticCurveTo(7, bottom - 5, posteriorX, posteriorY);
    ctx.strokeStyle = '#ededed';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(-64, bottom - 3, 9, 7, -0.35, 0, Math.PI * 2);
    ctx.fillStyle = '#8d8d8d';
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(anteriorX, anteriorY);
    ctx.lineTo(-61, bottom - 7);
    ctx.moveTo(posteriorX, posteriorY);
    ctx.lineTo(-61, bottom - 7);
    ctx.strokeStyle = '#636363';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-178, 11);
    ctx.bezierCurveTo(-154, 72, -52, 76, 28, 60);
    ctx.strokeStyle = '#dcdcdc';
    ctx.lineWidth = 4.5;
    ctx.stroke();
    ctx.restore();
  }

  // Draw Sector Grid, Depth Ruler and Golden Index Marker
  drawSectorGridAndOverlays(ctx, apexX, apexY, radius, angle) {
    ctx.save();
    ctx.strokeStyle = 'rgba(180, 180, 180, 0.3)';
    ctx.lineWidth = 1;

    // Sector Arc Borders
    const startA = Math.PI / 2 - angle / 2;
    const endA = Math.PI / 2 + angle / 2;

    ctx.beginPath();
    ctx.moveTo(apexX, apexY);
    ctx.lineTo(apexX + Math.cos(startA) * radius, apexY + Math.sin(startA) * radius);
    ctx.arc(apexX, apexY, radius, startA, endA);
    ctx.lineTo(apexX, apexY);
    ctx.stroke();

    // Depth Ticks (Every 1 cm, total ~16 cm depth)
    ctx.font = '10px JetBrains Mono';
    ctx.fillStyle = '#64748b';
    const numTicks = 16;
    for (let i = 1; i <= numTicks; i++) {
      const r = (i / numTicks) * radius;
      const x = apexX + Math.cos(endA) * r;
      const y = apexY + Math.sin(endA) * r;

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (i % 5 === 0 ? 8 : 4), y);
      ctx.stroke();

      if (i % 5 === 0) {
        ctx.fillText(`${i}`, x + 12, y + 3);
      }
    }

    // Ultrasound Orientation Marker Dot (Akustický index - Golden dot at right side of sector)
    const markerRadius = radius * 0.18;
    const markerX = apexX + Math.cos(startA + 0.12) * markerRadius;
    const markerY = apexY + Math.sin(startA + 0.12) * markerRadius;

    ctx.beginPath();
    ctx.arc(markerX, markerY, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffb700';
    ctx.shadowColor = '#ffb700';
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.restore();
  }

  // Draw ECG Monitor Trace
  drawEcg(time) {
    const ctx = this.ecgCtx;
    const w = this.ecgWidth;
    const h = this.ecgHeight;
    ctx.clearRect(0, 0, w, h);

    const phase = ((time - this.startTime) % this.cycleDuration) / this.cycleDuration;

    // Generate ECG voltage
    let v = 0;
    if (phase > 0.05 && phase < 0.12) {
      // P wave
      v = Math.sin(((phase - 0.05) / 0.07) * Math.PI) * 0.25;
    } else if (phase >= 0.18 && phase < 0.20) {
      // Q wave
      v = -0.2;
    } else if (phase >= 0.20 && phase < 0.24) {
      // R peak (QRS)
      v = 1.0;
    } else if (phase >= 0.24 && phase < 0.27) {
      // S wave
      v = -0.35;
    } else if (phase >= 0.40 && phase < 0.58) {
      // T wave
      v = Math.sin(((phase - 0.40) / 0.18) * Math.PI) * 0.4;
    }

    if (!this.isFrozen) {
      this.ecgPoints.push(v);
      if (this.ecgPoints.length > w) this.ecgPoints.splice(0, this.ecgPoints.length - w);
    }

    // Render Waveform
    ctx.beginPath();
    ctx.strokeStyle = '#00ff88';
    ctx.lineWidth = 1.8;
    ctx.shadowColor = '#00ff88';
    ctx.shadowBlur = 6;

    const centerY = h * 0.55;
    for (let i = 0; i < this.ecgPoints.length; i++) {
      const x = i;
      const y = centerY - this.ecgPoints[i] * (h * 0.4);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
  }

  // Draw 3D Orientation Gizmo in Station Sidebar
  draw3DGizmo() {
    const ctx = this.gizmoCtx;
    const w = this.gizmoCanvas.clientWidth;
    const h = this.gizmoCanvas.clientHeight;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    const pitch = (this.currentOrientation.pitch * Math.PI) / 180;
    const roll = (this.currentOrientation.roll * Math.PI) / 180;
    const yaw = (this.currentOrientation.yaw * Math.PI) / 180;

    ctx.save();
    ctx.translate(cx, cy);

    // Draw Target Orientation (Grey Reference Box)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-25, -45, 50, 90);

    // Draw Active Probe Transformation
    ctx.rotate(yaw);
    ctx.transform(Math.cos(roll), Math.sin(pitch) * 0.5, 0, 1, 0, 0);

    // Probe Body
    ctx.fillStyle = this.accuracyScore > 85 ? 'rgba(0, 255, 136, 0.25)' : 'rgba(0, 229, 255, 0.25)';
    ctx.strokeStyle = this.accuracyScore > 85 ? '#00ff88' : '#00e5ff';
    ctx.lineWidth = 2;
    ctx.fillRect(-22, -40, 44, 80);
    ctx.strokeRect(-22, -40, 44, 80);

    // Index Marker on Gizmo
    ctx.fillStyle = '#ffb700';
    ctx.fillRect(22, -30, 4, 15);

    // Acoustic Beam Cone projecting from top
    ctx.beginPath();
    ctx.moveTo(-15, -40);
    ctx.lineTo(-35, -75);
    ctx.lineTo(35, -75);
    ctx.lineTo(15, -40);
    ctx.fillStyle = 'rgba(0, 229, 255, 0.15)';
    ctx.fill();

    ctx.restore();
  }
}

// Global Export
window.UsgEngine = UsgEngine;
