import { TissueStage } from './tissue-stage.js';

const slides = Array.from(document.querySelectorAll('.slide'));
const total = slides.length;
const canvas = document.getElementById('tissueCanvas');
const stage = new TissueStage(canvas);

const progressBar = document.getElementById('progressBar');
const slideCounter = document.getElementById('slideCounter');
const dockWidget = document.getElementById('dockWidget');
const dockLabelEl = dockWidget.querySelector('.dock-meta span');
const dockSlideNum = document.getElementById('dockSlideNum');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const chapterBtns = Array.from(document.querySelectorAll('#chapterPills button'));

const notesDrawer = document.getElementById('notesDrawer');
const notesToggle = document.getElementById('notesToggle');
const notesCloseBtn = document.getElementById('notesCloseBtn');
const notesMeta = document.getElementById('notesMeta');
const notesBody = document.getElementById('notesBody');

const overviewModal = document.getElementById('overviewModal');
const overviewGrid = document.getElementById('overviewGrid');
const overviewToggle = document.getElementById('overviewToggle');
const overviewCloseBtn = document.getElementById('overviewCloseBtn');

const stopwatchEl = document.getElementById('stopwatch');
const timerStartBtn = document.getElementById('timerStartBtn');
const timerResetBtn = document.getElementById('timerResetBtn');

let currentIndex = 0;
let wheelLock = 0;

// Context-specific docked poses & flight styles so every dock/undock has its own character
const DOCK_VARIATIONS = {
  5:  { label: 'ANTISEPSE',   variant: 0, overrides: { yaw: -0.36, pitch: 0.56, woundGap: 0.30, spin: 0.12 } },
  7:  { label: 'SUTURA',      variant: 1, overrides: { yaw: -0.70, pitch: 0.50, woundGap: 0.08, suture: 'simple', spin: 0.10 } },
  9:  { label: 'FASCIE · TAC', variant: 2, overrides: { yaw: -0.44, pitch: 0.35, woundGap: 0.62, ssi: 1, spin: 0.12 } },
  11: { label: 'JIZVA ~80 %', variant: 3, overrides: { yaw: -0.62, pitch: 0.56, woundGap: 0.05, healing: 3, spin: 0.12 } },
  13: { label: 'DEHISCENCE',  variant: 1, overrides: { yaw: -0.68, pitch: 0.42, woundGap: 0.82, necrotic: 0.28, spin: 0.14 } },
  14: { label: 'REMODELACE',  variant: 2, overrides: { yaw: -0.40, pitch: 0.58, woundGap: 0.06, healing: 3, spin: 0.12 } },
  15: { label: '5 VRSTEV',    variant: 0, overrides: { yaw: -0.58, pitch: 0.38, woundGap: 0.28, explode: 0.48, spin: 0.15 } },
};
// Track per-slide sub-states so switching slides remembers or resets cleanly
const slideStates = {
  cdc: 1,
  debride: 'before',
  closure: 'primary',
  suture: 'simple',
  healing: 0,
  ssi: 0,
};

function getOverridesForSlide(slideEl) {
  const preset = slideEl.dataset.preset;
  if (preset === 'cdc') {
    const cdc = Number(slideStates.cdc) || 1;
    return { cdc, woundGap: cdc >= 3 ? 0.68 : 0.45 };
  }
  if (preset === 'debridement') {
    return slideStates.debride === 'after'
      ? { necrotic: 0.0, irrigation: 0.25, woundGap: 0.56 }
      : { necrotic: 1.0, irrigation: 0.0, woundGap: 0.64 };
  }
  if (preset === 'closure') {
    const c = slideStates.closure;
    return {
      closure: c,
      woundGap: c === 'primary' ? 0.06 : c === 'delayed' ? 0.54 : 0.72,
    };
  }
  if (preset === 'sutures') {
    return { suture: slideStates.suture, woundGap: 0.08 };
  }
  if (preset === 'healing') {
    const h = Number(slideStates.healing) || 0;
    const gaps = [0.62, 0.58, 0.50, 0.06];
    return { healing: h, woundGap: gaps[h] ?? 0.45 };
  }
  if (preset === 'ssi') {
    const s = Number(slideStates.ssi) || 0;
    return { ssi: s };
  }
  if (preset === 'dock' && DOCK_VARIATIONS[currentIndex]) {
    return DOCK_VARIATIONS[currentIndex].overrides;
  }
  return {};
}

function syncStage(slideEl) {
  const preset = slideEl.dataset.preset || 'hero';
  const dark = slideEl.dataset.theme === 'dark';
  const slotEl = slideEl.querySelector('[data-slot]');
  const overrides = getOverridesForSlide(slideEl);
  const dockCfg = DOCK_VARIATIONS[currentIndex];
  const variantHint = dockCfg ? dockCfg.variant : (currentIndex % 4);

  stage.setState(preset, overrides, slotEl, dark, variantHint);

  const isDocked = preset === 'dock';
  dockWidget.classList.toggle('visible', isDocked);
  if (dockLabelEl) {
    dockLabelEl.textContent = (isDocked && dockCfg) ? dockCfg.label : 'TKÁŇOVÁ KOTVA';
  }
  dockSlideNum.textContent = `${String(currentIndex + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}`;
}

function goToSlide(idx, updateHash = true) {
  const next = Math.max(0, Math.min(total - 1, idx));
  currentIndex = next;

  slides.forEach((s, i) => s.classList.toggle('active', i === currentIndex));

  const active = slides[currentIndex];
  const bg = active.dataset.bg || '#fbf7f0';
  const theme = active.dataset.theme || 'light';
  document.documentElement.style.setProperty('--bg', bg);
  document.body.style.backgroundColor = bg;
  document.body.setAttribute('data-theme', theme);

  const numStr = String(currentIndex + 1).padStart(2, '0');
  slideCounter.textContent = `${numStr} / ${String(total).padStart(2, '0')}`;
  progressBar.style.width = `${((currentIndex + 1) / total) * 100}%`;

  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === total - 1;

  const ch = active.dataset.chapter;
  chapterBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.go === ch);
  });

  notesMeta.textContent = `Slide ${numStr} / ${total} · Cíl ${active.dataset.time || '00:00'}`;
  notesBody.textContent = active.dataset.note || '';

  Array.from(overviewGrid.children).forEach((card, i) => {
    card.classList.toggle('current', i === currentIndex);
  });

  if (updateHash) {
    history.replaceState(null, '', `#slide-${currentIndex + 1}`);
  }

  syncStage(active);
}

function setSubState(group, val) {
  slideStates[group] = val;

  // Update tab buttons
  document.querySelectorAll(`[data-state-group="${group}"] .state-tab`).forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.stateVal === String(val));
  });

  // Update optional detail panels
  document.querySelectorAll(`[data-panel-group="${group}"] .state-panel`).forEach((panel) => {
    panel.classList.toggle('active', panel.dataset.panelVal === String(val));
  });

  syncStage(slides[currentIndex]);
}

// Wire state tabs
document.querySelectorAll('[data-state-group]').forEach((groupEl) => {
  const group = groupEl.dataset.stateGroup;
  groupEl.querySelectorAll('.state-tab').forEach((btn) => {
    btn.addEventListener('click', () => setSubState(group, btn.dataset.stateVal));
  });
});

// Wire chapter pills & buttons
chapterBtns.forEach((btn) => {
  btn.addEventListener('click', () => goToSlide(Number(btn.dataset.go)));
});

prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

// Build Overview Grid
slides.forEach((s, i) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'ov-card';
  card.innerHTML = `<span>${String(i + 1).padStart(2, '0')} · ${s.dataset.time || ''}</span><b>${s.dataset.title || ''}</b>`;
  card.addEventListener('click', () => {
    goToSlide(i);
    overviewModal.classList.remove('open');
  });
  overviewGrid.appendChild(card);
});

function toggleNotes() {
  notesDrawer.classList.toggle('open');
}

function toggleOverview() {
  overviewModal.classList.toggle('open');
}

notesToggle.addEventListener('click', toggleNotes);
notesCloseBtn.addEventListener('click', toggleNotes);
overviewToggle.addEventListener('click', toggleOverview);
overviewCloseBtn.addEventListener('click', toggleOverview);

// Stopwatch for 15-min pacing
let elapsedSec = 0;
let timerInterval = null;

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function updateStopwatch() {
  stopwatchEl.textContent = `${formatTime(elapsedSec)} / 15:00`;
}

timerStartBtn.addEventListener('click', () => {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
    timerStartBtn.textContent = 'Start';
  } else {
    timerInterval = setInterval(() => {
      elapsedSec += 1;
      updateStopwatch();
    }, 1000);
    timerStartBtn.textContent = 'Pauza';
  }
});

timerResetBtn.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsedSec = 0;
  timerStartBtn.textContent = 'Start';
  updateStopwatch();
});

// Keyboard navigation (clicker + lecture controls)
window.addEventListener('keydown', (e) => {
  if (e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;

  if (e.key === 'Escape') {
    overviewModal.classList.remove('open');
    notesDrawer.classList.remove('open');
    return;
  }

  if (e.key === 'n' || e.key === 'N') {
    e.preventDefault();
    toggleNotes();
    return;
  }

  if (e.key === 'g' || e.key === 'G') {
    e.preventDefault();
    toggleOverview();
    return;
  }

  if (e.key === 'f' || e.key === 'F') {
    e.preventDefault();
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
    return;
  }

  if (overviewModal.classList.contains('open')) return;

  if (['ArrowRight', 'ArrowDown', 'PageDown', ' '].includes(e.key)) {
    e.preventDefault();
    goToSlide(currentIndex + 1);
  } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
    e.preventDefault();
    goToSlide(currentIndex - 1);
  } else if (e.key === 'Home') {
    e.preventDefault();
    goToSlide(0);
  } else if (e.key === 'End') {
    e.preventDefault();
    goToSlide(total - 1);
  } else if (['1', '2', '3', '4'].includes(e.key)) {
    const active = slides[currentIndex];
    const groupEl = active.querySelector('[data-state-group]');
    if (!groupEl) return;
    const tabs = Array.from(groupEl.querySelectorAll('.state-tab'));
    const idx = Number(e.key) - 1;
    if (tabs[idx]) {
      setSubState(groupEl.dataset.stateGroup, tabs[idx].dataset.stateVal);
    }
  }
});

// Throttled trackpad / mouse-wheel navigation
window.addEventListener('wheel', (e) => {
  if (overviewModal.classList.contains('open')) return;
  if (window.innerWidth <= 980) return;
  const now = performance.now();
  if (now - wheelLock < 550) return;
  if (Math.abs(e.deltaY) > 28 || Math.abs(e.deltaX) > 28) {
    wheelLock = now;
    const dir = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) > 0 ? 1 : -1;
    goToSlide(currentIndex + dir);
  }
}, { passive: true });

// Touch swipe support
let touchX = 0;
window.addEventListener('touchstart', (e) => {
  touchX = e.changedTouches[0].clientX;
}, { passive: true });

window.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 48) {
    goToSlide(currentIndex + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

// Initialize from URL hash if present
const hashMatch = location.hash.match(/^#slide-(\d+)$/);
const startIdx = hashMatch ? Math.max(0, Math.min(total - 1, Number(hashMatch[1]) - 1)) : 0;
goToSlide(startIdx, false);
