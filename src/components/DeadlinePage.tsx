import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { deadline, resetDeadlineSettings, saveDeadlineSettings } from '../deadlineConfig';
import { useCountdown, useDeadlinePhase, useDeadlineSettings, useReducedMotion } from '../hooks';
import { Atmosphere } from './Atmosphere';
import { Countdown } from './Countdown';
import { ThreatMessage } from './ThreatMessage';
import { CursorEffect } from './CursorEffect';
import { AudioControl } from './AudioControl';
import { FinalSequence } from './FinalSequence';
import { DeadlineSettingsPanel } from './DeadlineSettingsPanel';
import { BackgroundAnomalies } from './BackgroundAnomalies';
import { CatEasterEgg } from './CatEasterEgg';

export function DeadlinePage() {
  const [settings, setSettings] = useDeadlineSettings();
  const time = useCountdown(settings.date);
  const phase = useDeadlinePhase(time);
  const [reduced] = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });
  const [anomaly, setAnomaly] = useState('');
  useEffect(() => {
    if (reduced || phase === 'passed') return;
    let timer: number;
    const schedule = () => {
      const [a, b] = deadline.anomalyEvery;
      timer = window.setTimeout(
        () => {
          setAnomaly(
            ['eye', 'tilt', 'scratch', 'blackout', 'symbols'][Math.floor(Math.random() * 5)],
          );
          window.setTimeout(() => setAnomaly(''), 850);
          schedule();
        },
        a + Math.random() * (b - a),
      );
    };
    schedule();
    return () => clearTimeout(timer);
  }, [reduced, phase]);
  const leave = () => setAnomaly('leave');
  const saveSettings = (next: typeof settings) => {
    setSettings(next);
    saveDeadlineSettings(next);
  };
  const resetSettings = () => {
    resetDeadlineSettings();
    setSettings({ title: deadline.title, date: deadline.date });
  };
  const formattedDate = new Intl.DateTimeFormat('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(settings.date));
  return (
    <main
      className={`ritual phase-${phase} ${reduced ? 'reduced' : ''} anomaly-${anomaly}`}
      onPointerMove={e => {
        if (e.pointerType !== 'mouse') return;
        setPointer({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
      }}
      onPointerLeave={e => {
        if (e.pointerType === 'mouse') leave();
      }}
    >
      <Atmosphere pointer={pointer} phase={phase} reduced={reduced} />
      <BackgroundAnomalies reduced={reduced} />
      <div className="vignette" />
      <div className="noise" />
      <div className="glitch-lines" />
      <section
        className="altar"
        style={
          {
            '--px': `${(pointer.x - 0.5) * 16}px`,
            '--py': `${(pointer.y - 0.5) * 16}px`,
          } as React.CSSProperties
        }
      >
        <ThreatMessage phase={phase} time={time} />
        <motion.h1
          className="title"
          animate={
            reduced ? {} : { scale: [1, 1.018, 1], letterSpacing: ['.13em', '.16em', '.13em'] }
          }
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          {settings.title}
        </motion.h1>
        <div className="fire halo-fire" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <Countdown time={time} phase={phase} reduced={reduced} />
        <p className="date">{formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1)}</p>
      </section>
      <p className="epitaph">Il tempo continua anche quando non stai guardando.</p>
      <AudioControl />
      <DeadlineSettingsPanel settings={settings} onSave={saveSettings} onReset={resetSettings} />
      <CatEasterEgg reduced={reduced} />
      <CursorEffect pointer={pointer} reduced={reduced} />
      <AnimatePresence>
        {phase === 'passed' && <FinalSequence title={settings.title} />}
      </AnimatePresence>
      {anomaly === 'eye' && (
        <div className="eye" aria-hidden="true">
          <span />
        </div>
      )}
      {anomaly === 'leave' && <div className="leave-message">Dove credi di andare?</div>}
    </main>
  );
}
