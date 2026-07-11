import { motion } from 'framer-motion';
export function CursorEffect({
  pointer,
  reduced,
}: {
  pointer: { x: number; y: number };
  reduced: boolean;
}) {
  if (reduced) return null;
  return (
    <>
      <motion.div
        className="cursor-aura"
        animate={{ left: `${pointer.x * 100}%`, top: `${pointer.y * 100}%` }}
        transition={{ type: 'spring', stiffness: 110, damping: 18 }}
      />
      <motion.div
        className="cursor-dot"
        animate={{ left: `${pointer.x * 100}%`, top: `${pointer.y * 100}%` }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
      />
    </>
  );
}
