"use client";

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === "suspended") {
    void sharedCtx.resume();
  }
  return sharedCtx;
}

/**
 * Subtle high-frequency crystalline tap on initial glass stress crack.
 */
export function playStressTap(enabled: boolean) {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.038, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);
    gain.connect(ctx.destination);

    const osc1 = ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(2250, now);
    osc1.frequency.exponentialRampToValueAtTime(1680, now + 0.08);

    const osc2 = ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(3820, now);
    osc2.frequency.exponentialRampToValueAtTime(2900, now + 0.06);

    osc1.connect(gain);
    osc2.connect(gain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.095);
    osc2.stop(now + 0.095);
  } catch {
    // Ignore audio errors silently
  }
}

/**
 * Delicate crystalline cascade when glass shatters into shards.
 * Intentionally low-gain and airy so it feels refined rather than harsh.
 */
export function playGlassShatter(enabled: boolean) {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Subtle high-pass noise transient (the crisp fracture snap)
    const bufferSize = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.22));
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const hp = ctx.createBiquadFilter();
    hp.type = "bandpass";
    hp.frequency.setValueAtTime(3600, now);
    hp.Q.setValueAtTime(1.8, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.032, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

    noise.connect(hp);
    hp.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);

    // 2. Five delicate falling crystal shard chimes
    const shardFreqs = [2640, 3380, 1980, 4120, 2950];
    shardFreqs.forEach((freq, i) => {
      const start = now + i * 0.024;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(0.024 / (1 + i * 0.2), start + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.16);
      g.connect(ctx.destination);

      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.92, start + 0.15);
      osc.connect(g);
      osc.start(start);
      osc.stop(start + 0.17);
    });
  } catch {
    // Ignore audio errors silently
  }
}

/**
 * Quiet ascending glass re-anneal harmonic when restoring a shattered pane.
 */
export function playRestoreChime(enabled: boolean) {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.026, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
    gain.connect(ctx.destination);

    const osc = ctx.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(740, now);
    osc.frequency.exponentialRampToValueAtTime(1240, now + 0.18);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.23);
  } catch {
    // Ignore audio errors silently
  }
}
