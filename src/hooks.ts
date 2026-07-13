import { useEffect, useState } from 'react';
import {
  type DeadlineSettings,
  deadline,
  loadDeadlineSettings,
  type Phase,
} from './deadlineConfig';

export type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  total: number;
};
const getTime = (date = deadline.date): TimeLeft => {
  const total = Math.max(0, new Date(date).getTime() - Date.now());
  return {
    total,
    days: Math.floor(total / 86400000),
    hours: Math.floor(total / 3600000) % 24,
    minutes: Math.floor(total / 60000) % 60,
    seconds: Math.floor(total / 1000) % 60,
  };
};
export function useCountdown(date: string, paused = false) {
  const [time, setTime] = useState(() => getTime(date));
  useEffect(() => {
    if (paused) return;
    const update = () => setTime(getTime(date));
    update();
    const id = window.setInterval(update, 1000);
    return () => clearInterval(id);
  }, [date, paused]);
  return time;
}
export function useDeadlineSettings() {
  const [settings, setSettings] = useState<DeadlineSettings>(loadDeadlineSettings);
  return [settings, setSettings] as const;
}
export function useDeadlinePhase(time: TimeLeft): Phase {
  const h = time.total / 3600000,
    t = deadline.thresholds;
  if (!time.total) return 'passed';
  if (h < t.lastHour) return 'final';
  if (h < t.finalHours) return 'critical';
  if (time.days < t.critical) return 'critical';
  if (time.days < t.imminent) return 'imminent';
  if (time.days < t.near) return 'near';
  return 'distant';
}
export function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  );
  useEffect(() => {
    const query = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!query) return;
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return reduced;
}
export function usePageVisible() {
  const [visible, setVisible] = useState(!document.hidden);
  useEffect(() => {
    const fn = () => setVisible(!document.hidden);
    document.addEventListener('visibilitychange', fn);
    return () => document.removeEventListener('visibilitychange', fn);
  }, []);
  return visible;
}
