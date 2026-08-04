import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { deadline, resetDeadlineSettings, saveDeadlineSettings } from '../deadlineConfig';
import { useCountdown, useDeadlinePhase, useDeadlineSettings, useReducedMotion } from '../hooks';
import { copy, useLanguage } from '../i18n';
import { Atmosphere } from './Atmosphere';
import { AudioControl } from './AudioControl';
import { BackgroundAnomalies } from './BackgroundAnomalies';
import { CatApparition } from './CatEasterEgg';
import { Countdown } from './Countdown';
import { CursorEffect } from './CursorEffect';
import { DeadlineSettingsPanel } from './DeadlineSettingsPanel';
import { FinalSequence } from './FinalSequence';
import { LateJumpscare } from './LateJumpscare';
import { NineLivesSecret } from './NineLivesSecret';
import { ThreatMessage } from './ThreatMessage';

export function DeadlinePage() {
  const [language, setLanguage] = useLanguage();
  const text = copy[language];
  const [settings, setSettings] = useDeadlineSettings();
  const [nineLivesActive, setNineLivesActive] = useState(false);
  const time = useCountdown(settings.date, nineLivesActive);
  const phase = useDeadlinePhase(time);
  const reduced = useReducedMotion();
  const [pointer, setPointer] = useState({ x: 0.5, y: 0.5 });
  const [anomaly, setAnomaly] = useState('');
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);
  useEffect(() => {
    if (reduced || nineLivesActive || phase === 'passed') return;
    let timer: number;
    const schedule = () => {
      const [a, b] = deadline.anomalyEvery;
      timer = window.setTimeout(
        () => {
          setAnomaly(['tilt', 'scratch', 'blackout', 'symbols'][Math.floor(Math.random() * 4)]);
          window.setTimeout(() => setAnomaly(''), 850);
          schedule();
        },
        a + Math.random() * (b - a),
      );
    };
    schedule();
    return () => clearTimeout(timer);
  }, [reduced, nineLivesActive, phase]);
  useEffect(() => {
    if (!nineLivesActive) return;
    const timeout = window.setTimeout(() => setNineLivesActive(false), 7000);
    return () => window.clearTimeout(timeout);
  }, [nineLivesActive]);
  const leave = () => setAnomaly('leave');
  const saveSettings = (next: typeof settings) => {
    setSettings(next);
    saveDeadlineSettings(next);
  };
  const resetSettings = () => {
    resetDeadlineSettings();
    setSettings({ title: deadline.title, date: deadline.date });
  };
  const formattedDate = new Intl.DateTimeFormat(text.dateLocale, {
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
      <section
        className="altar"
        style={
          {
            '--px': `${(pointer.x - 0.5) * 16}px`,
            '--py': `${(pointer.y - 0.5) * 16}px`,
          } as React.CSSProperties
        }
      >
        <ThreatMessage phase={phase} time={time} language={language} />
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
        <Countdown time={time} phase={phase} reduced={reduced} language={language} />
        <p className="date">{formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1)}</p>
      </section>
      <p className="epitaph">{text.epitaph}</p>
      <AudioControl language={language} />
      <button
        type="button"
        className="language-switcher"
        onClick={() => setLanguage(language === 'en' ? 'it' : 'en')}
        aria-label={language === 'en' ? 'Switch to Italian' : 'Passa all’inglese'}
      >
        {language === 'en' ? 'IT' : 'EN'}
      </button>
      <DeadlineSettingsPanel
        settings={settings}
        onSave={saveSettings}
        onReset={resetSettings}
        language={language}
      />
      <LateJumpscare />
      <CatApparition
        reduced={reduced}
        onNineLives={!nineLivesActive ? () => setNineLivesActive(true) : undefined}
        language={language}
      />
      <CursorEffect pointer={pointer} reduced={reduced} />
      <AnimatePresence>
        {phase === 'passed' && <FinalSequence title={settings.title} language={language} />}
      </AnimatePresence>
      <AnimatePresence>
        {nineLivesActive && <NineLivesSecret language={language} />}
      </AnimatePresence>
      {anomaly === 'leave' && <div className="leave-message">{text.leaveMessage}</div>}
    </main>
  );
}
