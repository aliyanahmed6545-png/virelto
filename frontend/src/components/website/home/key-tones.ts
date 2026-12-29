/** The two sounds that real phones play for each key. */
const TONES: Record<string, [number, number]> = {
  "1": [697, 1209], "2": [697, 1336], "3": [697, 1477],
  "4": [770, 1209], "5": [770, 1336], "6": [770, 1477],
  "7": [852, 1209], "8": [852, 1336], "9": [852, 1477],
  "*": [941, 1209], "0": [941, 1336], "#": [941, 1477],
};

let audio: AudioContext | undefined;

export function playTone(key: string) {
  const pair = TONES[key];
  if (!pair) return;
  try {
    audio ??= new AudioContext();
    const now = audio.currentTime;
    const volume = audio.createGain();
    volume.gain.setValueAtTime(0.05, now);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    volume.connect(audio.destination);
    for (const frequency of pair) {
      const sound = audio.createOscillator();
      sound.frequency.value = frequency;
      sound.connect(volume);
      sound.start();
      sound.stop(now + 0.18);
    }
  } catch {
    // No sound on this device. The keypad still works.
  }
}
