let ctx = null;

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  return ctx;
}

function playTone({ freq = 440, duration = 0.12, type = 'sine', gain = 0.15, decay = 0.08 }) {
  try {
    const c = getCtx();
    const osc = c.createOscillator();
    const gainNode = c.createGain();
    osc.connect(gainNode);
    gainNode.connect(c.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime);
    gainNode.gain.setValueAtTime(gain, c.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration + decay);
    osc.start(c.currentTime);
    osc.stop(c.currentTime + duration + decay);
  } catch (_) {
    // Audio not supported or blocked — silent fail
  }
}

export function playCorrect() {
  playTone({ freq: 523, duration: 0.1, type: 'sine', gain: 0.12 });
  setTimeout(() => playTone({ freq: 659, duration: 0.1, type: 'sine', gain: 0.1 }), 100);
}

export function playWrong() {
  playTone({ freq: 220, duration: 0.18, type: 'sawtooth', gain: 0.08, decay: 0.12 });
}

export function playNeutral() {
  playTone({ freq: 392, duration: 0.1, type: 'sine', gain: 0.08 });
}

export function playClick() {
  playTone({ freq: 600, duration: 0.04, type: 'sine', gain: 0.06, decay: 0.03 });
}

export function triggerHaptic(type = 'light') {
  if (!navigator.vibrate) return;
  const patterns = { light: [10], medium: [20], heavy: [30, 10, 30] };
  navigator.vibrate(patterns[type] || patterns.light);
}
