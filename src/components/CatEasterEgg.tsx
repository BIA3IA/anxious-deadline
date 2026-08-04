import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { copy, type Language } from '../i18n';

const baseMessages = [
  'Il gatto ha già consegnato.',
  'Non guardare dietro le pagine.',
  'Le nove vite non bastano.',
  'Ha studiato mentre dormivi.',
  'Dice che la data è sbagliata.',
  'Il gatto conosce la risposta. Non la tua.',
  'Ha corretto il tuo sogno in rosso.',
  'L’orologio miagola solo quando sei in ritardo.',
  'La penna sa dove hai esitato.',
  'Hai chiuso il libro. Il libro no.',
  'Anche i gatti hanno paura del lunedì.',
  'Il corridoio fuori dall’aula è più lungo oggi.',
  'Hai sentito il campanello? Non è ancora suonato.',
  'Le risposte si sono nascoste sotto il divano.',
  'Non era un ripasso. Era un addio.',
  'Il gatto ha contato i tuoi caffè.',
  'La tua agenda ha trattenuto il fiato.',
  'Qualcuno ha sottolineato il silenzio.',
  'La pagina 47 ti sta aspettando.',
  'Non voltarti: ha già voltato lei.',
  'La sveglia suonerà anche se non dormi.',
  'C’è una formula sul soffitto. Non guardarla.',
  'Il tempo non passa. Ti osserva.',
  'Il gatto dice che manca una risposta.',
  'Quel rumore era il tuo ultimo minuto.',
  'La tastiera ricorda ogni cancellazione.',
  'Hai studiato abbastanza per essere inquieto.',
  'Le ore hanno imparato il tuo nome.',
  'Il tuo evidenziatore è rimasto acceso.',
  'L’esame sa che stai contando.',
  'Non fidarti dei minuti pari.',
  'Il gatto ha visto la correzione.',
  'C’è una sedia vuota che prende appunti.',
  'Le pagine girano anche senza vento.',
  'Hai dimenticato qualcosa. Forse il sonno.',
  'L’aula è già aperta da ieri.',
  'Il gatto ti ha lasciato una zampa sul calendario.',
  'L’ultima domanda non è ancora stata scritta.',
  'Qualcosa ripete il tuo nome in corsivo.',
  'La notte ha evidenziato il capitolo sbagliato.',
  'Non è ansia. È il countdown che respira.',
  'Il gatto non sbatte le palpebre per solidarietà.',
  'Le tue note hanno iniziato a bisbigliare.',
  'Quella data non si può spostare. Nemmeno di un secondo.',
  'Hai ancora tempo. È questo il problema.',
];

const catSubjects = [
  'Il gatto',
  'La sua ombra',
  'La ciotola vuota',
  'Il pelo sul quaderno',
  'La zampa sul calendario',
  'Il miagolio nel corridoio',
  'La ciotola sotto la scrivania',
  'Il gatto che non possiedi',
  'La coda dietro la porta',
  'Il riflesso del gatto',
  'Il gatto della biblioteca',
  'La sua nona vita',
  'Il gatto nella foto',
  'La zampa sul vetro',
  'Il gatto che hai sognato',
  'Il pelo viola sul libro',
  'La sua ombra sul soffitto',
  'Il gatto fuori dalla finestra',
];

const catPredicates = [
  'ha già letto la soluzione',
  'ha scelto il capitolo da sacrificare',
  'sta facendo le fusa al countdown',
  'sa perché la sveglia suona prima di te',
  'ha nascosto una risposta sotto il divano',
  'non vuole guardare la data',
  'ha lasciato impronte nell’ultima pagina',
  'ti ha sentito dire “domani”',
  'sta contando i tuoi respiri',
  'ha chiesto all’orologio di rallentare',
  'non crede nella pausa pranzo',
  'ha trovato il tuo paragrafo preferito',
  'dice che il silenzio è una domanda',
  'ha dormito sul programma d’esame',
  'sta aspettando la campanella sbagliata',
  'conosce il nome della prossima distrazione',
  'ha visto la porta aprirsi da sola',
  'non ha intenzione di spiegarsi',
];

const messages = [
  ...baseMessages,
  ...catSubjects.flatMap(subject => catPredicates.map(predicate => `${subject} ${predicate}.`)),
];

const englishBaseMessages = [
  'The cat has already handed it in.',
  'Do not look behind the pages.',
  'Nine lives are not enough.',
  'It studied while you slept.',
  'It says the date is wrong.',
  'The cat knows the answer. Not yours.',
  'It marked your dream in red.',
  'The clock only meows when you are late.',
  'The pen knows where you hesitated.',
  'You closed the book. The book did not.',
  'Even cats fear Mondays.',
  'The corridor outside the exam room is longer today.',
  'Did you hear the bell? It has not rung yet.',
  'The answers hid beneath the sofa.',
  'That was not revision. It was goodbye.',
  'The cat counted your coffees.',
  'Your planner held its breath.',
  'Someone underlined the silence.',
  'Page 47 is waiting for you.',
  'Do not turn around. It already did.',
  'The alarm will ring even if you do not sleep.',
  'There is a formula on the ceiling. Do not look at it.',
  'Time does not pass. It watches you.',
  'The cat says an answer is missing.',
  'That noise was your last minute.',
  'The keyboard remembers every deletion.',
  'You studied enough to be uneasy.',
  'The hours learned your name.',
  'Your highlighter is still on.',
  'The exam knows you are counting.',
];

const englishCatSubjects = [
  'The cat',
  'Its shadow',
  'The empty bowl',
  'The fur on the notebook',
  'The paw on the calendar',
  'The meow in the corridor',
  'The bowl under the desk',
  'The cat you do not own',
  'The tail behind the door',
  'The cat’s reflection',
  'The library cat',
  'Its ninth life',
  'The cat in the picture',
  'The paw on the glass',
  'The cat you dreamed about',
];

const englishCatPredicates = [
  'already read the solution',
  'chose the chapter to sacrifice',
  'is purring at the countdown',
  'knows why the alarm rings before you wake up',
  'hid an answer under the sofa',
  'does not want to look at the date',
  'left prints on the last page',
  'heard you say tomorrow',
  'is counting your breaths',
  'asked the clock to slow down',
  'does not believe in lunch breaks',
  'found your favourite paragraph',
  'says silence is a question',
  'slept on the syllabus',
  'is waiting for the wrong bell',
  'knows the name of your next distraction',
  'saw the door open on its own',
  'has no intention of explaining itself',
];

const englishMessages = [
  ...englishBaseMessages,
  ...englishCatSubjects.flatMap(subject =>
    englishCatPredicates.map(predicate => `${subject} ${predicate}.`),
  ),
];

type Edge = 'top' | 'right' | 'bottom' | 'left';
type Visit = {
  message: string;
  edge: Edge;
  left: number;
  top: number;
  rotation: number;
  enterX: number;
  enterY: number;
};

function createVisit(messages: string[], previousMessage?: string): Visit {
  const isMobile = window.matchMedia('(max-width: 600px)').matches;
  const edge: Edge = isMobile
    ? Math.random() < 0.5
      ? 'left'
      : 'right'
    : (['top', 'right', 'bottom', 'left'] as const)[Math.floor(Math.random() * 4)];
  const across = isMobile ? 24 + Math.random() * 52 : 30 + Math.random() * 40;
  const choices = messages.filter(message => message !== previousMessage);
  const message = choices[Math.floor(Math.random() * choices.length)];

  if (edge === 'top') {
    return { message, edge, left: across, top: -2, rotation: 180, enterX: 0, enterY: -42 };
  }
  if (edge === 'right') {
    return { message, edge, left: 100, top: across, rotation: -90, enterX: 42, enterY: 0 };
  }
  if (edge === 'left') {
    return { message, edge, left: 0, top: across, rotation: 90, enterX: -42, enterY: 0 };
  }
  return { message, edge, left: across, top: 102, rotation: 0, enterX: 0, enterY: 42 };
}

export function CatApparition({
  reduced,
  onNineLives,
  language,
}: {
  reduced: boolean;
  onNineLives?: () => void;
  language: Language;
}) {
  const [visit, setVisit] = useState<Visit | null>(null);
  const taps = useRef(0);
  const lastMessage = useRef<string | undefined>(undefined);
  const activeMessages = language === 'it' ? messages : englishMessages;
  const text = copy[language];

  const playMeow = () => {
    const AudioContextConstructor =
      window.AudioContext ??
      (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextConstructor) return;

    const context = new AudioContextConstructor();
    const voice = context.createOscillator();
    const overtone = context.createOscillator();
    const vibrato = context.createOscillator();
    const gain = context.createGain();
    const overtoneGain = context.createGain();
    const vibratoGain = context.createGain();
    const filter = context.createBiquadFilter();
    const now = context.currentTime;

    voice.type = 'sine';
    overtone.type = 'triangle';
    voice.frequency.setValueAtTime(175, now);
    voice.frequency.exponentialRampToValueAtTime(118, now + 0.3);
    voice.frequency.exponentialRampToValueAtTime(165, now + 0.75);
    overtone.frequency.setValueAtTime(265, now);
    overtone.frequency.exponentialRampToValueAtTime(175, now + 0.3);
    overtone.frequency.exponentialRampToValueAtTime(245, now + 0.75);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.17, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.1, now + 0.45);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    overtoneGain.gain.value = 0.16;
    vibrato.frequency.value = 4.2;
    vibratoGain.gain.value = 5;
    filter.type = 'lowpass';
    filter.frequency.value = 580;
    filter.Q.value = 0.8;
    vibrato.connect(vibratoGain);
    vibratoGain.connect(voice.frequency);
    vibratoGain.connect(overtone.frequency);
    voice.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(filter);
    filter.connect(context.destination);
    voice.start(now);
    overtone.start(now);
    vibrato.start(now);
    voice.stop(now + 0.92);
    overtone.stop(now + 0.92);
    vibrato.stop(now + 0.92);
    voice.addEventListener('ended', () => void context.close(), { once: true });
    void context.resume();
  };

  useEffect(() => {
    if (reduced) return;
    let showTimer: number;
    let hideTimer: number;

    const scheduleVisit = () => {
      showTimer = window.setTimeout(
        () => {
          const nextVisit = createVisit(activeMessages, lastMessage.current);
          lastMessage.current = nextVisit.message;
          setVisit(nextVisit);
          hideTimer = window.setTimeout(() => {
            setVisit(null);
            scheduleVisit();
          }, 6200);
        },
        10000 + Math.random() * 20000,
      );
    };

    scheduleVisit();
    return () => {
      window.clearTimeout(showTimer);
      window.clearTimeout(hideTimer);
    };
  }, [activeMessages, reduced]);

  useEffect(() => {
    taps.current = 0;
  }, [visit?.message]);

  const handleClick = () => {
    playMeow();
    if (!visit || !onNineLives) return;
    taps.current += 1;
    if (taps.current < 9) return;
    taps.current = 0;
    onNineLives();
  };

  return (
    <AnimatePresence>
      {visit && (
        <motion.button
          type="button"
          className={`cat-apparition cat-edge-${visit.edge}`}
          style={
            {
              left: `${visit.left}%`,
              top: `${visit.top}%`,
              '--cat-rotation': `${visit.rotation}deg`,
            } as React.CSSProperties
          }
          initial={{ opacity: 0, x: visit.enterX, y: visit.enterY, scale: 0.86 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          exit={{ opacity: 0, x: visit.enterX * 0.6, y: visit.enterY * 0.6, scale: 0.92 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          aria-live="polite"
          aria-label={text.catLabel}
          onClick={handleClick}
        >
          <p>{visit.message}</p>
          <div className="oracle-cat" aria-hidden="true">
            <i className="cat-ear cat-ear-left" />
            <i className="cat-ear cat-ear-right" />
            <i className="cat-eye cat-eye-left" />
            <i className="cat-eye cat-eye-right" />
          </div>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
