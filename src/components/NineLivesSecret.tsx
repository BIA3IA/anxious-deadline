import { motion } from 'framer-motion';
import { useMemo } from 'react';

const revelations = [
  'Il gatto ha corretto anche la tua ombra.',
  'La nona vita era scritta nel margine.',
  'Hai trovato la pagina che non esiste.',
  'Il calendario ha smesso di fingere di essere carta.',
  'La risposta era sotto la zampa. Adesso non più.',
  'Ogni gatto della città ha ricevuto il tuo nome.',
  'La campanella ha suonato in una stanza senza porte.',
  'Il gatto ha chiuso gli occhi. Il tempo no.',
  'Hai toccato nove volte. Qualcosa ha risposto dieci.',
  'La tua prossima distrazione ha già fatto l’appello.',
  'La data si è girata per guardarti meglio.',
  'Il libro ha fatto le fusa. Non aprirlo.',
  'La nona zampa non compare nelle fotografie.',
  'Hai trovato il punto in cui i minuti cambiano pelle.',
  'Il corridoio sa che sei arrivato qui per errore.',
  'Una sedia vuota ha ottenuto il voto che volevi.',
  'Il gatto ha lasciato una virgola dentro il tuo futuro.',
  'Le lancette hanno chiesto di non essere nominate.',
  'Questa non era la combinazione. Era un invito.',
  'Il tuo quaderno ha iniziato a respirare piano.',
  'La porta dell’aula era aperta dall’altra parte.',
  'Il gatto non ha nove vite. Ne ha una per ogni pagina.',
  'La tua memoria ha cambiato stanza senza avvertire.',
  'Il silenzio ha pronunciato il tuo cognome perfettamente.',
  'L’ultima domanda ha chiesto di te.',
  'Hai fatto abbastanza rumore da svegliare il lunedì.',
  'Il gatto ha contato fino a nove. Poi ha sorriso.',
  'Il countdown non si è fermato. Ha trattenuto il fiato.',
];

const afterwords = [
  'Non dire a nessuno dove hai trovato questa vita.',
  'La decima volta non sarà un segreto.',
  'Adesso il gatto sa che sai.',
  'Il tempo riprenderà a fare finta di niente.',
  'Non guardare il calendario quando torna il suono.',
  'Questa pagina non ricorderà di essere esistita.',
  'Hai lasciato una traccia che non puoi cancellare.',
  'La prossima risposta potrebbe miagolare.',
  'Non era un gioco. Ma grazie per aver giocato.',
];

export function NineLivesSecret() {
  const [revelation, afterword] = useMemo(
    () => [
      revelations[Math.floor(Math.random() * revelations.length)],
      afterwords[Math.floor(Math.random() * afterwords.length)],
    ],
    [],
  );

  return (
    <motion.section
      className="nine-lives-secret"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      aria-live="assertive"
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {revelation}
      </motion.p>
      <motion.small initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
        {afterword}
      </motion.small>
    </motion.section>
  );
}
