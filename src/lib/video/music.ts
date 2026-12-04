// Procedural, royalty-free ambient score rendered offline. Shared by the website player and the MP4 export.
export const MUSIC_RATE = 48000;

const CHORDS = [
  [62, 66, 69, 74], // D
  [59, 62, 66, 71], // Bm
  [55, 59, 62, 67], // G
  [57, 61, 64, 69], // A
];
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);

export async function renderMusic(seconds: number): Promise<AudioBuffer> {
  const ctx = new OfflineAudioContext(2, Math.ceil(seconds * MUSIC_RATE), MUSIC_RATE);
  const master = ctx.createGain(); master.gain.value = 0.5;
  const delay = ctx.createDelay(1); delay.delayTime.value = 0.42;
  const fb = ctx.createGain(); fb.gain.value = 0.35;
  const wet = ctx.createGain(); wet.gain.value = 0.4;
  delay.connect(fb).connect(delay); delay.connect(wet).connect(master);
  master.connect(ctx.destination);
  const bar = 4.5;
  for (let b = 0; b * bar < seconds; b++) {
    const chord = CHORDS[b % CHORDS.length]!;
    const t0 = b * bar;
    chord.forEach((n, i) => {
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = midi(n - 12);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.06, t0 + 1.5);
      g.gain.linearRampToValueAtTime(0, t0 + bar + 0.8);
      o.connect(g).connect(master); o.start(t0); o.stop(t0 + bar + 1);
      // arpeggio pluck
      for (let r = 0; r < 2; r++) {
        const at = t0 + i * 0.55 + r * 2.25;
        if (at > seconds) continue;
        const p = ctx.createOscillator(); p.type = "triangle"; p.frequency.value = midi(n + 12);
        const pg = ctx.createGain();
        pg.gain.setValueAtTime(0, at); pg.gain.linearRampToValueAtTime(0.09, at + 0.02);
        pg.gain.exponentialRampToValueAtTime(0.0001, at + 1.8);
        p.connect(pg); pg.connect(master); pg.connect(delay); p.start(at); p.stop(at + 2);
      }
    });
  }
  master.gain.setValueAtTime(0.5, Math.max(0, seconds - 2.5));
  master.gain.linearRampToValueAtTime(0, seconds);
  return ctx.startRendering();
}

export function bufferToWav(buf: AudioBuffer): Blob {
  const ch = buf.numberOfChannels, len = buf.length, out = new DataView(new ArrayBuffer(44 + len * ch * 2));
  const w = (o: number, s: string) => [...s].forEach((c, i) => out.setUint8(o + i, c.charCodeAt(0)));
  w(0, "RIFF"); out.setUint32(4, 36 + len * ch * 2, true); w(8, "WAVE"); w(12, "fmt ");
  out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, ch, true);
  out.setUint32(24, buf.sampleRate, true); out.setUint32(28, buf.sampleRate * ch * 2, true);
  out.setUint16(32, ch * 2, true); out.setUint16(34, 16, true); w(36, "data"); out.setUint32(40, len * ch * 2, true);
  const data = Array.from({ length: ch }, (_, i) => buf.getChannelData(i));
  let o = 44;
  for (let i = 0; i < len; i++) for (let c = 0; c < ch; c++) {
    const v = Math.max(-1, Math.min(1, data[c]![i]!)); out.setInt16(o, v * 0x7fff, true); o += 2;
  }
  return new Blob([out], { type: "audio/wav" });
}
