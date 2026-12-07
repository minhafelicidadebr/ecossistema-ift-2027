import confetti from "canvas-confetti";

type WindowWithWebkitAudio = Window & { webkitAudioContext?: typeof AudioContext };

// Web Audio API — lightweight blip/chime; no assets.
let ctx: AudioContext | null = null;
const getCtx = () => {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      const AudioCtor = window.AudioContext || (window as WindowWithWebkitAudio).webkitAudioContext;
      if (AudioCtor) ctx = new AudioCtor();
    } catch {
      return null;
    }
  }
  return ctx;
};

const MUTE_KEY = "fx-muted-v1";
export const isMuted = () => {
  try { return localStorage.getItem(MUTE_KEY) === "1"; } catch { return false; }
};
export const setMuted = (v: boolean) => {
  try {
    localStorage.setItem(MUTE_KEY, v ? "1" : "0");
  } catch {
    // Ignore storage errors
  }
};

const tone = (freq: number, dur = 0.12, type: OscillatorType = "sine", gain = 0.06) => {
  if (isMuted()) return;
  const a = getCtx();
  if (!a) return;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(gain, a.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + dur);
  o.connect(g);
  g.connect(a.destination);
  o.start();
  o.stop(a.currentTime + dur);
};

export const fxPing = () => {
  tone(880, 0.09, "sine", 0.05);
  navigator.vibrate?.(15);
};

export const fxSuccess = () => {
  tone(660, 0.09);
  setTimeout(() => tone(880, 0.11), 90);
  setTimeout(() => tone(1175, 0.14), 200);
  navigator.vibrate?.([20, 40, 30]);
};

export const fxLevelUp = () => {
  tone(523, 0.11, "triangle", 0.07);
  setTimeout(() => tone(659, 0.11, "triangle", 0.07), 110);
  setTimeout(() => tone(784, 0.14, "triangle", 0.07), 220);
  setTimeout(() => tone(1047, 0.22, "triangle", 0.08), 360);
  navigator.vibrate?.([30, 30, 30, 60]);
  burstConfetti("levelup");
};

export const fxMilestone = () => {
  tone(784, 0.13, "triangle", 0.07);
  setTimeout(() => tone(1047, 0.18, "triangle", 0.08), 130);
  navigator.vibrate?.([25, 20, 40]);
  burstConfetti("milestone");
};

export const burstConfetti = (kind: "levelup" | "milestone" | "quest" = "milestone") => {
  const base = { spread: 70, startVelocity: 45, ticks: 200, zIndex: 9999 };
  if (kind === "levelup") {
    confetti({ ...base, particleCount: 120, origin: { y: 0.6 }, colors: ["#f59e0b", "#ef4444", "#8b5cf6", "#3b82f6", "#10b981"] });
    setTimeout(() => confetti({ ...base, particleCount: 80, angle: 60, origin: { x: 0, y: 0.7 } }), 180);
    setTimeout(() => confetti({ ...base, particleCount: 80, angle: 120, origin: { x: 1, y: 0.7 } }), 260);
  } else if (kind === "quest") {
    confetti({ ...base, particleCount: 60, origin: { y: 0.7 }, colors: ["#10b981", "#22d3ee", "#a3e635"] });
  } else {
    confetti({ ...base, particleCount: 70, origin: { y: 0.65 } });
  }
};
