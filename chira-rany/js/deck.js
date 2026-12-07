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

// Per-slide state: cdc=0 means automatic 4-class cycle (row hover temporarily sets 1..4)
const slideStates = {
  cdc: 0,
  closure: 'primary',
  suture: 'simple',
  healing: '0',
};

function getSlideTabsInfo(slideEl) {
  const groupEl = slideEl.querySelector('[data-state-group]');
  if (!groupEl) return null;
  const group = groupEl.dataset.stateGroup;
  const tabs = Array.from(groupEl.querySelectorAll('.state-tab'));
  const vals = tabs.map((t) => t.dataset.stateVal);
  const currVal = String(slideStates[group] ?? vals[0]);
  const activeIdx = Math.max(0, vals.indexOf(currVal));
  return { groupEl, group, tabs, vals, activeIdx };
}

function updateCounterAndStepHint(slideEl) {
  const numStr = String(currentIndex + 1).padStart(2, '0');
  const totalStr = String(total).padStart(2, '0');
  const info = getSlideTabsInfo(slideEl);

  if (info && info.vals.length > 1) {
    const stepNum = info.activeIdx + 1;
    const stepTotal = info.vals.length;
    const prep = stepTotal === 4 ? 'ze' : 'z';
    slideCounter.textContent = `${numStr} / ${totalStr} (${stepNum}/${stepTotal})`;
    const hintEl = slideEl.querySelector('[data-step-hint]');
    if (hintEl) {
      hintEl.textContent = stepNum < stepTotal
        ? `Krok ${stepNum} ${prep} ${stepTotal} · šipka → další podstav`
        : `Krok ${stepNum} ${prep} ${stepTotal} · šipka → další slide`;
    }
  } else {
    slideCounter.textContent = `${numStr} / ${totalStr}`;
  }

  prevBtn.disabled = currentIndex === 0 && (!info || info.activeIdx === 0);
  nextBtn.disabled = currentIndex === total - 1 && (!info || info.activeIdx === info.vals.length - 1);
}

function getOverridesForSlide(slideEl) {
  const preset = slideEl.dataset.preset;
  if (preset === 'cdc') {
    const cdc = Number(slideStates.cdc) || 0;
    return cdc > 0
      ? { cdc, autoCdc: false, woundGap: cdc >= 3 ? 0.68 : 0.45 }
      : {};
  }
  if (preset === 'closure') {
    const c = slideStates.closure;
    return {
      closure: c,
      woundGap: c === 'primary' ? 0.06 : c === 'delayed' ? 0.54 : 0.72,
    };
  }
  if (preset === 'sutures') {
    return { suture: slideStates.suture, woundGap: 0.05 };
  }
  if (preset === 'healing') {
    const h = Number(slideStates.healing) || 0;
    const gaps = [0.58, 0.54, 0.46, 0.05];
    return { healing: h, woundGap: gaps[h] ?? 0.45 };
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
  updateCounterAndStepHint(slideEl);
}

function applySubStateUI(group, val) {
  slideStates[group] = String(val);

  document.querySelectorAll(`[data-state-group="${group}"] .state-tab`).forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.stateVal === String(val));
  });

  document.querySelectorAll(`[data-panel-group="${group}"] .state-panel`).forEach((panel) => {
    panel.classList.toggle('active', panel.dataset.panelVal === String(val));
  });
}

function setSubState(group, val) {
  applySubStateUI(group, val);
  syncStage(slides[currentIndex]);
}

function goToSlide(idx, updateHash = true, subTabMode = 'first') {
  const next = Math.max(0, Math.min(total - 1, idx));
  currentIndex = next;

  slides.forEach((s, i) => s.classList.toggle('active', i === currentIndex));

  const active = slides[currentIndex];
  const info = getSlideTabsInfo(active);
  if (info && info.vals.length > 0) {
    if (subTabMode === 'first') {
      applySubStateUI(info.group, info.vals[0]);
    } else if (subTabMode === 'last') {
      applySubStateUI(info.group, info.vals[info.vals.length - 1]);
    }
  }

  const bg = active.dataset.bg || '#fbf7f0';
  const theme = active.dataset.theme || 'light';
  document.documentElement.style.setProperty('--bg', bg);
  document.body.style.backgroundColor = bg;
  document.body.setAttribute('data-theme', theme);

  const numStr = String(currentIndex + 1).padStart(2, '0');
  progressBar.style.width = `${((currentIndex + 1) / total) * 100}%`;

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

// Unified presenter flow: ArrowRight / Space / clicker steps through text sub-panels (Slides 7, 9, 11) automatically!
function stepForward(skipSubSteps = false) {
  if (!skipSubSteps) {
    const info = getSlideTabsInfo(slides[currentIndex]);
    if (info && info.activeIdx < info.vals.length - 1) {
      setSubState(info.group, info.vals[info.activeIdx + 1]);
      return;
    }
  }
  if (currentIndex < total - 1) {
    goToSlide(currentIndex + 1, true, 'first');
  }
}

function stepBackward(skipSubSteps = false) {
  if (!skipSubSteps) {
    const info = getSlideTabsInfo(slides[currentIndex]);
    if (info && info.activeIdx > 0) {
      setSubState(info.group, info.vals[info.activeIdx - 1]);
      return;
    }
  }
  if (currentIndex > 0) {
    goToSlide(currentIndex - 1, true, skipSubSteps ? 'first' : 'last');
  }
}

// Wire state tabs (Slides 7, 9, 11)
document.querySelectorAll('[data-state-group]').forEach((groupEl) => {
  const group = groupEl.dataset.stateGroup;
  groupEl.querySelectorAll('.state-tab').forEach((btn) => {
    btn.addEventListener('click', () => setSubState(group, btn.dataset.stateVal));
  });
});

// Optional passive hover highlight on Slide 3 CDC table rows (reverts to auto-cycle when pointer leaves)
document.querySelectorAll('tr[data-cdc]').forEach((row) => {
  row.addEventListener('mouseenter', () => {
    slideStates.cdc = Number(row.dataset.cdc) || 0;
    if (slides[currentIndex]?.dataset.preset === 'cdc') {
      syncStage(slides[currentIndex]);
    }
  });
  row.addEventListener('mouseleave', () => {
    slideStates.cdc = 0;
    if (slides[currentIndex]?.dataset.preset === 'cdc') {
      syncStage(slides[currentIndex]);
    }
  });
});

// Wire chapter pills & nav buttons
chapterBtns.forEach((btn) => {
  btn.addEventListener('click', () => goToSlide(Number(btn.dataset.go), true, 'first'));
});

prevBtn.addEventListener('click', (e) => stepBackward(e.shiftKey));
nextBtn.addEventListener('click', (e) => stepForward(e.shiftKey));

// Build Overview Grid
slides.forEach((s, i) => {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'ov-card';
  card.innerHTML = `<span>${String(i + 1).padStart(2, '0')} · ${s.dataset.time || ''}</span><b>${s.dataset.title || ''}</b>`;
  card.addEventListener('click', () => {
    goToSlide(i, true, 'first');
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
    stepForward(e.shiftKey);
  } else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) {
    e.preventDefault();
    stepBackward(e.shiftKey);
  } else if (e.key === 'Home') {
    e.preventDefault();
    goToSlide(0, true, 'first');
  } else if (e.key === 'End') {
    e.preventDefault();
    goToSlide(total - 1, true, 'first');
  } else if (['1', '2', '3', '4'].includes(e.key)) {
    const info = getSlideTabsInfo(slides[currentIndex]);
    if (!info) return;
    const idx = Number(e.key) - 1;
    if (info.vals[idx] !== undefined) {
      setSubState(info.group, info.vals[idx]);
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
    if (dir > 0) stepForward(false);
    else stepBackward(false);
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
    if (dx < 0) stepForward(false);
    else stepBackward(false);
  }
}, { passive: true });

// Initialize from URL hash if present
const hashMatch = location.hash.match(/^#slide-(\d+)$/);
const startIdx = hashMatch ? Math.max(0, Math.min(total - 1, Number(hashMatch[1]) - 1)) : 0;
goToSlide(startIdx, false, 'first');
