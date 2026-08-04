import { useEffect, useRef, useState } from 'react';
import { copy, type Language } from '../i18n';

export function AudioControl({ language }: { language: Language }) {
  const [on, setOn] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    return () => {
      void audio.current?.close();
    };
  }, []);

  const toggle = async () => {
    if (on) {
      audio.current?.close();
      audio.current = null;
      setOn(false);
      return;
    }
    const AudioContextConstructor =
      window.AudioContext ??
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextConstructor) return;

    const a = new AudioContextConstructor(),
      o = a.createOscillator(),
      g = a.createGain(),
      l = a.createOscillator();
    o.type = 'sine';
    o.frequency.value = 48;
    l.type = 'sine';
    l.frequency.value = 0.12;
    g.gain.value = 0;
    l.connect(g.gain);
    o.connect(g);
    g.connect(a.destination);
    o.start();
    l.start();
    await a.resume();
    audio.current = a;
    setOn(true);
  };
  const text = copy[language];
  return (
    <button
      type="button"
      className="audio"
      onClick={toggle}
      aria-pressed={on}
      aria-label={text.soundLabel}
    >
      {on ? '◉' : '○'} <span>{on ? text.soundOff : text.soundOn}</span>
    </button>
  );
}
