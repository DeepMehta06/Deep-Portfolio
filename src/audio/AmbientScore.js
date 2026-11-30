/*
  A generative ambient score, synthesised live with the Web Audio API.

  There is no audio file: a slow pad holds each chord for nine seconds while
  sparse, soft plucked notes wander over it through a long reverb. Because it
  is generated, it never loops audibly and costs no bytes to ship.

  It follows the day. In the first three quarters of the scroll it plays a
  bright, open progression and a wide filter; as the sky darkens it moves to a
  lower, quieter progression and closes the filter, so the music dims with
  the light.
*/

const midi = (n) => 440 * Math.pow(2, (n - 69) / 12);

const PROGRESSIONS = {
  day: [
    { pad: [48, 55, 59, 64], tones: [67, 71, 72, 74, 76, 79] },
    { pad: [45, 52, 55, 60], tones: [64, 67, 69, 72, 74, 76] },
    { pad: [41, 48, 52, 57], tones: [65, 67, 69, 72, 76, 77] },
    { pad: [43, 50, 55, 59], tones: [62, 67, 69, 71, 74, 79] },
  ],
  night: [
    { pad: [45, 52, 55, 60], tones: [57, 60, 64, 67, 69, 72] },
    { pad: [41, 48, 52, 57], tones: [57, 60, 64, 65, 69, 72] },
    { pad: [40, 47, 52, 55], tones: [59, 62, 64, 67, 71, 74] },
    { pad: [48, 55, 59, 62], tones: [60, 62, 64, 67, 71, 72] },
  ],
};

const LEVEL = 0.7;
const CHORD_SECONDS = 9;
const LOOKAHEAD = 1.6;
const STEPS = [-2, -1, -1, 0, 1, 1, 2];

function makeImpulse(ctx) {
  const seconds = 3.6;
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let c = 0; c < 2; c += 1) {
    const data = buffer.getChannelData(c);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.6);
    }
  }
  return buffer;
}

export function createAmbientScore() {
  let ctx = null;
  let master = null;
  let tone = null;
  let padBus = null;
  let pluckBus = null;
  let timer = null;
  let suspendTimer = null;
  let enabled = false;
  let mode = "day";
  let chordIndex = 0;
  let nextChord = 0;
  let nextPluck = 0;
  let melody = 2;
  let schedule = [];

  const build = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();

    master = ctx.createGain();
    master.gain.value = 0;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -22;
    comp.ratio.value = 3;
    comp.attack.value = 0.02;
    comp.release.value = 0.4;

    tone = ctx.createBiquadFilter();
    tone.type = "lowpass";
    tone.frequency.value = 1800;
    tone.Q.value = 0.3;

    padBus = ctx.createGain();
    pluckBus = ctx.createGain();

    const reverb = ctx.createConvolver();
    reverb.buffer = makeImpulse(ctx);
    const wetTone = ctx.createBiquadFilter();
    wetTone.type = "lowpass";
    wetTone.frequency.value = 2800;
    const wet = ctx.createGain();
    wet.gain.value = 0.55;
    const padSend = ctx.createGain();
    padSend.gain.value = 0.3;
    const pluckSend = ctx.createGain();
    pluckSend.gain.value = 0.75;

    padBus.connect(tone);
    pluckBus.connect(tone);
    padBus.connect(padSend);
    pluckBus.connect(pluckSend);
    padSend.connect(reverb);
    pluckSend.connect(reverb);
    reverb.connect(wetTone);
    wetTone.connect(wet);
    wet.connect(master);
    tone.connect(master);
    master.connect(comp);
    comp.connect(ctx.destination);
    return true;
  };

  const padVoice = (note, at, dur) => {
    const f = midi(note);
    [
      ["sine", 0, 0.026],
      ["triangle", 5, 0.012],
    ].forEach(([type, cents, peak]) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.value = f;
      osc.detune.value = cents + (Math.random() * 4 - 2);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(peak, at + 3.4);
      g.gain.setValueAtTime(peak, at + dur - 0.5);
      g.gain.linearRampToValueAtTime(0.0001, at + dur + 3.6);
      osc.connect(g);
      g.connect(padBus);
      osc.start(at);
      osc.stop(at + dur + 3.8);
    });
  };

  const pluck = (note, at, vel) => {
    const f = midi(note);
    const o1 = ctx.createOscillator();
    o1.type = "triangle";
    o1.frequency.value = f;
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = f * 2;
    const g2 = ctx.createGain();
    g2.gain.value = 0.25;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.linearRampToValueAtTime(vel, at + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 3.4);
    o1.connect(g);
    o2.connect(g2);
    g2.connect(g);
    let out = g;
    if (ctx.createStereoPanner) {
      const pan = ctx.createStereoPanner();
      pan.pan.value = Math.random() * 0.8 - 0.4;
      g.connect(pan);
      out = pan;
    }
    out.connect(pluckBus);
    o1.start(at);
    o2.start(at);
    o1.stop(at + 3.5);
    o2.stop(at + 3.5);
  };

  const tick = () => {
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const prog = PROGRESSIONS[mode];

    while (nextChord < now + LOOKAHEAD) {
      const chord = prog[chordIndex % prog.length];
      chord.pad.forEach((n, i) => padVoice(n, nextChord + i * 0.12, CHORD_SECONDS));
      schedule.push({ at: nextChord, chord });
      if (schedule.length > 4) schedule.shift();
      chordIndex += 1;
      nextChord += CHORD_SECONDS;
    }

    while (nextPluck < now + LOOKAHEAD) {
      const current = [...schedule].reverse().find((s) => s.at <= nextPluck + 0.001);
      const chord = current ? current.chord : prog[0];
      if (Math.random() < 0.72) {
        melody = Math.max(0, Math.min(chord.tones.length - 1, melody + STEPS[Math.floor(Math.random() * STEPS.length)]));
        pluck(chord.tones[melody], nextPluck, 0.05 + Math.random() * 0.05);
        if (Math.random() < 0.12) {
          const up = Math.min(chord.tones.length - 1, melody + 2);
          pluck(chord.tones[up], nextPluck + 0.42, 0.035);
        }
      }
      nextPluck += 1.6 + Math.random() * 2.4;
    }
  };

  const begin = () => {
    const t = ctx.currentTime + 0.1;
    nextChord = t;
    nextPluck = t + 2.5;
    chordIndex = 0;
    schedule = [];
    timer = setInterval(tick, 300);
    tick();
  };

  return {
    enable() {
      enabled = true;
      clearTimeout(suspendTimer);
      if (!ctx && !build()) {
        enabled = false;
        return false;
      }
      const go = () => {
        const t = ctx.currentTime;
        master.gain.cancelScheduledValues(t);
        master.gain.setValueAtTime(master.gain.value, t);
        master.gain.linearRampToValueAtTime(LEVEL, t + 3);
        if (!timer) begin();
      };
      if (ctx.state === "suspended") ctx.resume().then(go).catch(() => {});
      else go();
      return true;
    },

    disable() {
      enabled = false;
      if (!ctx) return;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(0, t + 1.1);
      clearTimeout(suspendTimer);
      suspendTimer = setTimeout(() => {
        if (enabled) return;
        clearInterval(timer);
        timer = null;
        ctx.suspend().catch(() => {});
      }, 1300);
    },

    hold() {
      if (enabled && ctx && ctx.state === "running") ctx.suspend().catch(() => {});
    },

    release() {
      if (enabled && ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    },

    setDay(p) {
      if (p > 0.78) mode = "night";
      else if (p < 0.7) mode = "day";
      if (!ctx) return;
      const cutoff = 1900 - 1200 * Math.min(1, Math.max(0, p));
      tone.frequency.setTargetAtTime(cutoff, ctx.currentTime, 1.5);
    },
  };
}
