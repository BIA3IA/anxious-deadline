import { AnimatePresence, motion } from 'framer-motion';
import type { Phase } from '../deadlineConfig';
import type { TimeLeft } from '../hooks';
import { copy, type Language } from '../i18n';

function Unit({ value, label, reduced }: { value: number; label: string; reduced: boolean }) {
  const content = String(value).padStart(2, '0');
  return (
    <div className="count-unit">
      <div className="number-wrap">
        <AnimatePresence mode="popLayout">
          <motion.span
            key={content}
            initial={reduced ? false : { opacity: 0, y: -18, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={reduced ? undefined : { opacity: 0, y: 22, filter: 'blur(6px)' }}
            transition={{ duration: 0.32 }}
            className="number"
          >
            {content}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="label">{label}</span>
    </div>
  );
}
export function Countdown({
  time,
  phase,
  reduced,
  language,
}: {
  time: TimeLeft;
  phase: Phase;
  reduced: boolean;
  language: Language;
}) {
  const text = copy[language];
  const labels = [text.days, text.hours, text.minutes, text.seconds];
  const vals = [time.days, time.hours, time.minutes, time.seconds];
  return (
    <div
      className={`countdown ${phase}`}
      role="timer"
      aria-label={text.timerLabel(time.days, time.hours, time.minutes, time.seconds)}
    >
      <div className="fire count-fire" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      {vals.map((v, i) => (
        <Unit key={labels[i]} value={v} label={labels[i]} reduced={reduced} />
      ))}
    </div>
  );
}
