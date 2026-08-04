import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { getThreatPool, type Phase } from '../deadlineConfig';
import type { TimeLeft } from '../hooks';
import type { Language } from '../i18n';

function phrase(language: Language, phase: Phase, time: TimeLeft, previous?: string) {
  const dynamic =
    language === 'it'
      ? [
          `Mancano ancora ${time.days} giorni. Per ora.`,
          `Hai perso altri ${time.minutes} minuti.`,
          'Questo secondo non tornerà.',
          'Quando il countdown arriverà a zero, lei arriverà a te.',
        ]
      : [
          `${time.days} days remain. For now.`,
          `You lost another ${time.minutes} minutes.`,
          'This second will not come back.',
          'When the countdown reaches zero, it will reach you.',
        ];
  const pool = [...getThreatPool(language, phase), ...dynamic];
  const choices = pool.filter(message => message !== previous);
  return choices[Math.floor(Math.random() * choices.length)];
}
export function ThreatMessage({
  language,
  phase,
  time,
}: {
  language: Language;
  phase: Phase;
  time: TimeLeft;
}) {
  const [message, setMessage] = useState(() => phrase(language, phase, time));
  const [id, setId] = useState(0);
  useEffect(() => {
    const next = () => {
      setMessage(current => phrase(language, phase, time, current));
      setId(x => x + 1);
    };
    const delay = 5000 + Math.random() * 6500;
    const t = window.setTimeout(next, delay);
    return () => clearTimeout(t);
  }, [id, language, phase, time.days, time.minutes]);
  return (
    <div className="threat-wrap" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.p
          key={id}
          className="threat"
          initial={{ opacity: 0, y: 14, filter: 'blur(7px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          exit={{ opacity: 0, y: -8, filter: 'blur(7px)' }}
          transition={{ duration: 1.2 }}
        >
          {message}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
