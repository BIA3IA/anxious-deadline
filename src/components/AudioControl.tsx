import { useRef, useState } from 'react';
import { deadline } from '../deadlineConfig';
export function AudioControl() {
  const [on, setOn] = useState(false);
  const audio = useRef<AudioContext | null>(null);
  const toggle = () => {
    if (on) {
      audio.current?.close();
      audio.current = null;
      setOn(false);
      return;
    }
    const a = new AudioContext(),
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
    audio.current = a;
    setOn(true);
  };
  return (
    <button
      className="audio"
      onClick={toggle}
      aria-pressed={on}
      aria-label="Attiva o disattiva il suono"
    >
      {on ? '◉' : '○'} <span>{on ? 'silenzio' : 'suono'}</span>
    </button>
  );
}
