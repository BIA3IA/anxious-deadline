import { motion } from 'framer-motion';
import { copy, type Language } from '../i18n';

export function FinalSequence({ title, language }: { title: string; language: Language }) {
  const text = copy[language];
  return (
    <motion.div
      className="final-sequence"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.p
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 0, 1], scale: 1 }}
        transition={{ duration: 4 }}
      >
        {text.finalArrival}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1] }}
        transition={{ delay: 5, duration: 2 }}
      >
        {title}
      </motion.h2>
      <motion.small initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 7 }}>
        {text.finalTime}
      </motion.small>
    </motion.div>
  );
}
