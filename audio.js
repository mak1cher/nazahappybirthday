/** Звуки через Web Audio — без внешних файлов */
const AudioFX = (() => {
  let ctx = null;
  let bgOsc = null;
  let bgGain = null;
  let bgInterval = null;
  let enabled = true;

  function getCtx() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function resume() {
    const c = getCtx();
    if (c.state === "suspended") c.resume();
  }

  function tone(freq, dur, type = "square", vol = 0.06, when = 0) {
    if (!enabled) return;
    resume();
    const c = getCtx();
    const t = c.currentTime + when;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t);
    osc.stop(t + dur);
  }

  return {
    resume,

    setEnabled(on) {
      enabled = on;
      if (!on) this.stopBg();
    },

    achievement() {
      tone(659, 0.08, "square", 0.07, 0);
      tone(880, 0.1, "square", 0.07, 0.1);
      tone(1046, 0.15, "square", 0.06, 0.2);
    },

    xpLand() {
      tone(523, 0.06, "sine", 0.05, 0);
      tone(784, 0.08, "sine", 0.04, 0.05);
    },

    wrong() {
      tone(180, 0.12, "sawtooth", 0.05, 0);
      tone(140, 0.15, "sawtooth", 0.04, 0.1);
    },

    click() {
      tone(400, 0.03, "square", 0.03, 0);
    },

    purchase() {
      tone(600, 0.06, "square", 0.06, 0);
      tone(900, 0.08, "square", 0.06, 0.08);
      tone(1200, 0.12, "square", 0.05, 0.16);
    },

    startBg() {
      if (!enabled || bgInterval) return;
      resume();
      const notes = [262, 330, 392, 523];
      let i = 0;
      bgInterval = setInterval(() => {
        if (!enabled) return;
        tone(notes[i % notes.length], 0.2, "sine", 0.012, 0);
        i++;
      }, 900);
    },

    stopBg() {
      if (bgInterval) {
        clearInterval(bgInterval);
        bgInterval = null;
      }
    },

    applause() {
      if (!enabled) return;
      resume();
      for (let i = 0; i < 12; i++) {
        const t = i * 0.09;
        tone(200 + Math.random() * 80, 0.04, "square", 0.035, t);
        tone(150 + Math.random() * 40, 0.03, "sawtooth", 0.02, t + 0.02);
      }
      tone(523, 0.12, "sine", 0.06, 0.95);
      tone(659, 0.15, "sine", 0.055, 1.05);
    },

    fanfare() {
      if (!enabled) return;
      resume();
      const notes = [
        [523, 0.12],
        [659, 0.12],
        [784, 0.12],
        [1046, 0.25],
        [784, 0.1],
        [1046, 0.35],
      ];
      let when = 0;
      notes.forEach(([freq, dur]) => {
        tone(freq, dur, "square", 0.065, when);
        tone(freq * 2, dur * 0.5, "sine", 0.025, when);
        when += dur * 0.85;
      });
    },

    partyPop() {
      if (!enabled) return;
      resume();
      tone(180, 0.05, "sawtooth", 0.05, 0);
      tone(400, 0.08, "square", 0.06, 0.04);
      tone(800, 0.1, "sine", 0.05, 0.08);
      tone(1200, 0.15, "sine", 0.04, 0.12);
    },

    happyBirthday() {
      if (!enabled) return;
      resume();
      const q = 0.3;
      const notes = [
        [392, q],
        [392, q],
        [440, q],
        [392, q],
        [523, q * 1.4],
        [494, q * 1.4],
        [392, q],
        [392, q],
        [440, q],
        [392, q],
        [587, q * 1.4],
        [523, q * 1.4],
        [392, q],
        [392, q],
        [784, q],
        [659, q],
        [523, q],
        [494, q],
        [440, q],
        [349, q],
        [349, q],
        [329, q],
        [261, q],
        [294, q],
        [261, q * 1.8],
      ];
      let when = 0;
      notes.forEach(([freq, dur]) => {
        tone(freq, dur * 0.92, "sine", 0.085, when);
        when += dur * 0.82;
      });
    },
  };
})();
