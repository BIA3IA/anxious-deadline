import { AnimatePresence, motion } from 'framer-motion';
import { type FormEvent, useState } from 'react';
import { type DeadlineSettings, deadline } from '../deadlineConfig';
import './settings.css';

function toLocalInput(date: string) {
  const value = new Date(date);
  const offset = value.getTimezoneOffset() * 60000;
  return new Date(value.getTime() - offset).toISOString().slice(0, 16);
}

export function DeadlineSettingsPanel({
  settings,
  onSave,
  onReset,
}: {
  settings: DeadlineSettings;
  onSave: (next: DeadlineSettings) => void;
  onReset: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(settings.title);
  const [date, setDate] = useState(toLocalInput(settings.date));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!date) return;
    onSave({ title: title.trim() || settings.title, date: new Date(date).toISOString() });
    setOpen(false);
  };
  const reset = () => {
    onReset();
    setTitle(deadline.title);
    setDate(toLocalInput(deadline.date));
    setOpen(false);
  };
  return (
    <div className="settings">
      <button
        type="button"
        className="settings-trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        ⌁ impostazioni
      </button>
      <AnimatePresence>
        {open && (
          <motion.form
            className="settings-panel"
            onSubmit={submit}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <label>
              Titolo
              <input value={title} maxLength={24} onChange={e => setTitle(e.target.value)} />
            </label>
            <label>
              Data e ora
              <input
                type="datetime-local"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
              />
            </label>
            <div>
              <button type="submit">sigilla la data</button>
              <button type="button" onClick={reset}>
                ripristina
              </button>
            </div>
            <small>Salvata solo in questo browser.</small>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
