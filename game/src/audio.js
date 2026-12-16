// audio.js — small original WebAudio bleeps. No audio files, no network.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  if (ctx && ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = "sine", gain = 0.12) {
  const ac = ensure();
  if (!ac || muted) return;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(gain, ac.currentTime + at);
  amp.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + at + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(ac.currentTime + at);
  osc.stop(ac.currentTime + at + dur + 0.02);
}

export const sfx = {
  found(streak = 1) {
    const base = 620 + Math.min(streak, 8) * 60;
    tone(base, 0, 0.16, "triangle", 0.14);
    tone(base * 1.5, 0.07, 0.2, "triangle", 0.12);
  },
  miss() {
    tone(160, 0, 0.22, "sawtooth", 0.06);
  },
  hint() {
    tone(880, 0, 0.14, "sine", 0.1);
    tone(1174, 0.1, 0.18, "sine", 0.1);
  },
  cleared() {
    [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.11, 0.3, "triangle", 0.13));
  },
  timeup() {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, "triangle", 0.11));
  },
  toggleMute() {
    muted = !muted;
    return muted;
  },
};
