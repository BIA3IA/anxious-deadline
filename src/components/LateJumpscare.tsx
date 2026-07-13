import { useEffect } from 'react';

function playJumpscare(context: AudioContext) {
  const now = context.currentTime;
  const master = context.createGain();
  const low = context.createOscillator();
  const high = context.createOscillator();
  const noise = context.createBufferSource();
  const noiseGain = context.createGain();
  const filter = context.createBiquadFilter();
  const noiseBuffer = context.createBuffer(1, context.sampleRate * 0.9, context.sampleRate);
  const samples = noiseBuffer.getChannelData(0);

  for (let index = 0; index < samples.length; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }

  master.gain.setValueAtTime(0.001, now);
  master.gain.exponentialRampToValueAtTime(0.13, now + 0.025);
  master.gain.exponentialRampToValueAtTime(0.045, now + 0.58);
  master.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

  low.type = 'sawtooth';
  low.frequency.setValueAtTime(82, now);
  low.frequency.exponentialRampToValueAtTime(38, now + 0.9);
  high.type = 'square';
  high.frequency.setValueAtTime(470, now);
  high.frequency.exponentialRampToValueAtTime(128, now + 0.75);

  filter.type = 'bandpass';
  filter.frequency.value = 920;
  filter.Q.value = 1.6;
  noise.buffer = noiseBuffer;
  noiseGain.gain.setValueAtTime(0.001, now);
  noiseGain.gain.exponentialRampToValueAtTime(0.08, now + 0.035);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

  low.connect(master);
  high.connect(master);
  noise.connect(filter);
  filter.connect(noiseGain);
  noiseGain.connect(master);
  master.connect(context.destination);

  low.start(now);
  high.start(now);
  noise.start(now);
  low.stop(now + 1.12);
  high.stop(now + 1.12);
  noise.stop(now + 0.9);
  low.addEventListener('ended', () => void context.close(), { once: true });
}

export function LateJumpscare() {
  useEffect(() => {
    let context: AudioContext | undefined;
    let timeout: number | undefined;

    const trigger = () => {
      if (document.hidden) {
        document.addEventListener('visibilitychange', trigger, { once: true });
        return;
      }
      if (!context) return;
      playJumpscare(context);
      context = undefined;
    };

    const arm = () => {
      if (context || timeout !== undefined) return;
      const AudioContextConstructor =
        window.AudioContext ??
        (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextConstructor) return;

      context = new AudioContextConstructor();
      void context.resume();
      timeout = window.setTimeout(trigger, (15 + Math.random() * 10) * 60_000);
    };

    window.addEventListener('pointerdown', arm, { once: true });
    window.addEventListener('keydown', arm, { once: true });
    return () => {
      window.removeEventListener('pointerdown', arm);
      window.removeEventListener('keydown', arm);
      if (timeout !== undefined) window.clearTimeout(timeout);
      void context?.close();
    };
  }, []);

  return null;
}
