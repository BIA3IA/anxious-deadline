import { motion } from 'framer-motion';
import { useMemo } from 'react';
import type { Language } from '../i18n';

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

const englishRevelations = [
  'The cat marked your shadow too.',
  'The ninth life was written in the margin.',
  'You found the page that does not exist.',
  'The calendar stopped pretending to be paper.',
  'The answer was under the paw. Not anymore.',
  'Every cat in the city received your name.',
  'The bell rang in a room without doors.',
  'The cat closed its eyes. Time did not.',
  'You touched it nine times. Something answered ten.',
  'Your next distraction has already taken attendance.',
  'The date turned around to look at you properly.',
  'The book purred. Do not open it.',
  'The ninth paw does not appear in photographs.',
  'You found the point where minutes change skin.',
  'The corridor knows you arrived here by mistake.',
  'An empty chair got the grade you wanted.',
  'The cat left a comma inside your future.',
  'The clock hands asked not to be named.',
  'This was not the combination. It was an invitation.',
  'Your notebook began to breathe softly.',
];

const englishAfterwords = [
  'Tell no one where you found this life.',
  'The tenth time will not be a secret.',
  'Now the cat knows that you know.',
  'Time will go back to pretending nothing happened.',
  'Do not look at the calendar when the sound returns.',
  'This page will not remember existing.',
  'You left a trace you cannot erase.',
  'The next answer might meow.',
  'It was not a game. Thanks for playing anyway.',
];

export function NineLivesSecret({ language }: { language: Language }) {
  const activeRevelations = language === 'it' ? revelations : englishRevelations;
  const activeAfterwords = language === 'it' ? afterwords : englishAfterwords;
  const [revelation, afterword] = useMemo(
    () => [
      activeRevelations[Math.floor(Math.random() * activeRevelations.length)],
      activeAfterwords[Math.floor(Math.random() * activeAfterwords.length)],
    ],
    [activeAfterwords, activeRevelations],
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
