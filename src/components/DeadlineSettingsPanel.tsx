import { AnimatePresence, motion } from 'framer-motion';
import { type FormEvent, useState } from 'react';
import { type DeadlineSettings, deadline } from '../deadlineConfig';
import { copy, type Language } from '../i18n';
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
  language,
}: {
  settings: DeadlineSettings;
  onSave: (next: DeadlineSettings) => void;
  onReset: () => void;
  language: Language;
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
  const text = copy[language];
  return (
    <div className="settings">
      <button
        type="button"
        className="settings-trigger"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        ⌁ {text.settings}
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
              {text.titleLabel}
              <input value={title} maxLength={24} onChange={e => setTitle(e.target.value)} />
            </label>
            <label>
              {text.dateLabel}
              <input
                type="datetime-local"
                value={date}
                onChange={e => setDate(e.target.value)}
                required
              />
            </label>
            <div>
              <button type="submit">{text.save}</button>
              <button type="button" onClick={reset}>
                {text.reset}
              </button>
            </div>
            <small>{text.savedLocally}</small>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
