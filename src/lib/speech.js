// Japanese audio through the browser's own speech engine: no files, no network API.
const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;

export const canSpeak = Boolean(synth);

// Voices load late in some browsers; asking once early starts the load.
synth?.getVoices();

export function speak(text, rate = 0.9) {
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ja-JP';
  u.rate = rate;
  const voice = synth.getVoices().find((v) => v.lang.replace('_', '-').startsWith('ja'));
  if (voice) u.voice = voice;
  synth.speak(u);
}
