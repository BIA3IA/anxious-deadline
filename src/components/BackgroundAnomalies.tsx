import { useEffect, useState } from 'react';

type Kind = 'book' | 'eye' | 'sigil';
type Anomaly = {
  id: string;
  kind: Kind;
  left: number;
  top: number;
  rotation: number;
  scale: number;
  delay: number;
};

const kinds: Kind[] = ['book', 'eye', 'sigil'];

function createAnomalies() {
  return Array.from(
    { length: 11 },
    (_, index): Anomaly => ({
      id: `${Date.now()}-${index}`,
      kind: kinds[Math.floor(Math.random() * kinds.length)],
      left: 5 + Math.random() * 90,
      top: 8 + Math.random() * 82,
      rotation: -28 + Math.random() * 56,
      scale: 0.65 + Math.random() * 0.8,
      delay: -Math.random() * 7,
    }),
  );
}

export function BackgroundAnomalies({ reduced }: { reduced: boolean }) {
  const [anomalies, setAnomalies] = useState(createAnomalies);

  useEffect(() => {
    if (reduced) return;
    const interval = window.setInterval(() => setAnomalies(createAnomalies()), 13000);
    return () => window.clearInterval(interval);
  }, [reduced]);

  return (
    <div className="background-anomalies" aria-hidden="true">
      {anomalies.map(anomaly => (
        <span
          key={anomaly.id}
          className={`background-anomaly anomaly-${anomaly.kind}`}
          style={
            {
              '--anomaly-left': `${anomaly.left}%`,
              '--anomaly-top': `${anomaly.top}%`,
              '--anomaly-rotation': `${anomaly.rotation}deg`,
              '--anomaly-scale': anomaly.scale,
              '--anomaly-delay': `${anomaly.delay}s`,
            } as React.CSSProperties
          }
        >
          {anomaly.kind === 'eye' && <i />}
          {anomaly.kind === 'book' && <i />}
          {anomaly.kind === 'sigil' && <i />}
        </span>
      ))}
    </div>
  );
}
