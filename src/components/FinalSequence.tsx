import { motion } from 'framer-motion';
export function FinalSequence({ title }: { title: string }) {
  return (
    <motion.div
      className="final"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.p
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: [0, 0, 1], scale: 1 }}
        transition={{ duration: 4 }}
      >
        È arrivata.
      </motion.p>
      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0, 1] }}
        transition={{ delay: 5, duration: 2 }}
      >
        {title}
      </motion.h2>
      <motion.small initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 7 }}>
        Non c’è più tempo.
      </motion.small>
    </motion.div>
  );
}
