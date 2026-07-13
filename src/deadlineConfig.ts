export type Phase = 'distant' | 'near' | 'imminent' | 'critical' | 'final' | 'passed';
export type DeadlineSettings = Pick<typeof deadline, 'title' | 'date'>;
export const DEADLINE_STORAGE_KEY = 'l-esame-deadline-settings';

function defaultDeadlineDate() {
  const date = new Date();
  date.setDate(date.getDate() + 7);
  date.setHours(9, 0, 0, 0);
  return date.toISOString();
}

export const deadline = {
  title: 'L’ESAME',
  date: defaultDeadlineDate(),
  thresholds: { near: 14, imminent: 7, critical: 3, finalHours: 24, lastHour: 1 },
  anomalyEvery: [16000, 36000] as [number, number],
};

export function loadDeadlineSettings(): DeadlineSettings {
  try {
    const saved = localStorage.getItem(DEADLINE_STORAGE_KEY);
    if (!saved) return { title: deadline.title, date: deadline.date };
    const parsed = JSON.parse(saved) as Partial<DeadlineSettings>;
    const date =
      parsed.date && !Number.isNaN(new Date(parsed.date).getTime()) ? parsed.date : deadline.date;
    const title = parsed.title?.trim() || deadline.title;
    return { title, date };
  } catch {
    return { title: deadline.title, date: deadline.date };
  }
}

export function saveDeadlineSettings(settings: DeadlineSettings) {
  localStorage.setItem(DEADLINE_STORAGE_KEY, JSON.stringify(settings));
}

export function resetDeadlineSettings() {
  localStorage.removeItem(DEADLINE_STORAGE_KEY);
}

export const universalThreats = [
  'Il soffitto ha ascoltato tutto il tuo ripasso.',
  'Qualcuno ha spostato le virgole nei tuoi appunti.',
  'Le ore non fanno rumore quando si allontanano.',
  'Il quaderno ricorda ogni pagina saltata.',
  'Non era un brivido. Era il calendario.',
  'Una nota a margine ha appena smesso di tremare.',
  'Il tempo non giudica. Archivia.',
  'Hai lasciato una finestra aperta nel programma.',
  'Le risposte sbagliate sanno aspettare.',
  'La tua scrivania trattiene il respiro.',
  'La matita ha una punta. Il tempo pure.',
  'Ogni pausa ha lasciato una sedia vuota.',
  'Un capitolo ti ha sognato stanotte.',
  'Il cursore sa quante volte hai esitato.',
  'C’è un rumore di pagine sotto il pavimento.',
  'Non cercare conforto nell’orologio.',
  'La parola “domani” ha un’ombra molto lunga.',
  'Le lancette non tornano mai a chiedere scusa.',
  'Hai mai visto una scadenza sorridere?',
  'Il silenzio tra due tic è più grande del previsto.',
  'Le note vocali non contano come memoria.',
  'Il calendario non è cattivo. È affamato.',
  'La tua agenda ha trattenuto il fiato.',
  'Il buio non ha bisogno di una connessione.',
  'Ogni tab aperta è una piccola promessa infranta.',
  'Le definizioni ti riconoscerebbero ancora?',
  'Il capitolo finale ha sempre saputo che saresti arrivato tardi.',
  'C’è una risposta che ti aspetta dietro una parola.',
  'Hai sfiorato il tasto “chiudi”. Lei ha notato.',
  'I minuti non si perdono: cambiano padrone.',
  'La luce dello schermo non è abbastanza calda.',
  'Qualcuno ha contato i tuoi “cinque minuti”.',
  'L’indice del libro porta dove non vuoi andare.',
  'Non sei distratto. Sei circondato.',
  'Anche i promemoria hanno dei promemoria.',
  'Una parte di te è ancora alla prima pagina.',
  'Il tempo ha una calligrafia pessima.',
  'La notte corregge i compiti senza di te.',
  'Il prossimo sorso di caffè non sa nulla.',
  'Le parentesi non ti proteggeranno.',
  'C’è una data scritta dietro tutte le altre date.',
  'Il margine della pagina è diventato più stretto.',
  'La memoria non è sparita. Si è nascosta.',
  'Hai detto “dopo”. Il dopo ha preso nota.',
  'L’aria sa di evidenziatore e conseguenze.',
  'Ogni pagina letta troppo in fretta lascia un’eco.',
  'Il countdown non ha bisogno della tua attenzione.',
  'Le ore piccole non sono mai innocenti.',
  'La penna non giudica. Scricchiola.',
  'Il silenzio è solo il rumore del tempo da lontano.',
  'C’è una formula che ti guarda dal fondo del quaderno.',
  'Le lancette si sono consultate senza di te.',
  'Nessuno ha mai finito di studiare davvero.',
  'La data non è lontana: è solo dall’altra parte del vetro.',
  'Un’altra notifica. Un altro granello.',
  'Il tempo non corre. Ti aspetta all’arrivo.',
  'Non puoi mettere in pausa una presenza.',
  'Il libro è pesante perché sa troppe cose.',
  'Le ore trascorse non fanno più parte di te.',
  'Qualcosa nell’ombra ha appena aperto il programma.',
];

const surrealSubjects = [
  'Il calendario',
  'La pagina lasciata aperta',
  'Il corridoio vuoto',
  'La tua ultima nota',
  'Il margine del quaderno',
  'La sedia davanti a te',
  'L’ora che manca',
  'Il capitolo saltato',
  'La lampada accesa',
  'Il tavolo della biblioteca',
  'La parentesi dimenticata',
  'Il caffè ormai freddo',
  'La sveglia di domani',
  'Il foglio bianco',
  'La data sul display',
  'La risposta cancellata',
  'Il silenzio della stanza',
  'La penna sul bordo',
];

const surrealPredicates = [
  'ha imparato il tuo nome completo',
  'sta leggendo la pagina prima di te',
  'ha lasciato un segno nel posto sbagliato',
  'non vuole più restare immobile',
  'conosce la domanda che non hai ripassato',
  'ha contato le volte in cui hai detto “dopo”',
  'si è svegliato cinque minuti fa',
  'non compare nel programma, ma arriverà lo stesso',
  'ha chiesto informazioni sul tuo sonno',
  'sta aspettando che tu chiuda gli occhi',
  'ricorda ogni parola letta troppo in fretta',
  'ha cambiato posto mentre guardavi altrove',
  'sa quale capitolo stai evitando',
  'ha iniziato a fare domande sottovoce',
  'si è fermato esattamente un secondo troppo tardi',
  'ha promesso di non dirlo alle lancette',
  'sta tenendo il conto al posto tuo',
  'ha trovato una scorciatoia verso lunedì',
];

export const surrealThreats = surrealSubjects.flatMap(subject =>
  surrealPredicates.map(predicate => `${subject} ${predicate}.`),
);

export const threats: Record<Phase, string[]> = {
  distant: [
    'Lei non dimentica.',
    'Ogni secondo le appartiene.',
    'Puoi chiudere la pagina. Lei continuerà ad avvicinarsi.',
    'L’ESAME ti sta aspettando.',
    'Non sei in ritardo. Non ancora.',
    'Il tempo non sta passando. Ti sta consumando.',
    'Dormire non fermerà il conto.',
    'Lei sa quanto manca.',
    'Prima erano settimane.',
    'Il calendario ha fame.',
    'La data è stata scelta.',
    'Continua pure a fare finta di niente.',
    'Il corridoio è più lungo quando non studi.',
    'Una pagina si è voltata da sola.',
    'Qualcuno ha sottolineato il tuo nome nel registro.',
    'La penna ha smesso di scrivere. Ti osserva.',
    'Non preoccuparti. Mancano ancora molti incubi.',
    'Il programma d’esame si muove quando non lo guardi.',
    'La sedia vuota sa già la risposta.',
    'C’è polvere anche dentro le ore.',
    'Hai sentito il calendario deglutire?',
    'La biblioteca chiude. Il tempo no.',
  ],
  near: [
    'Ti sembrava lontana.',
    'È già più vicina di prima.',
    'Non guardare i secondi.',
    'Non esiste il tasto rimanda.',
    'Il tempo perso non ritorna. Ma lei sì.',
    'Una pagina in meno. Un’ora in meno.',
    'Il silenzio non significa che se ne sia andata.',
    'Il margine si assottiglia.',
    'La notte lavora per lei.',
    'Le note prendono polvere troppo in fretta.',
    'Il libro è aperto. Non significa che tu lo abbia letto.',
    'La sveglia non è dalla tua parte.',
    'Ogni capitolo ricorda di essere stato ignorato.',
    'Il caffè non è un esorcismo.',
    'La tua to-do list ha imparato a respirare.',
    'Nello specchio c’è una versione di te che ha già ripassato.',
    'Le evidenziature sono piccoli segnali di soccorso.',
    'Non era ansia. Era il countdown che bussava.',
    'La scrivania aspetta il tuo ritorno.',
    'I minuti caduti dietro il letto non si recuperano.',
  ],
  imminent: [
    'Le settimane sono diventate giorni.',
    'Non hai sentito il suo respiro?',
    'Il calendario ha smesso di sorridere.',
    'Ogni scelta ora pesa di più.',
    'Sta contando anche lei.',
    'La porta è socchiusa.',
    'Il sonno ha un prezzo. Lo sai.',
    'Le pagine sfogliate a caso non contano come studio.',
    'Il silenzio prima dell’esame ha troppi denti.',
    'La tua memoria sta facendo le valigie.',
    'Il prossimo capitolo ti ha riconosciuto.',
    'Nessuno sa dove finiscono le ore buttate.',
    'La lampada è accesa da troppo tempo.',
    'Hai controllato il telefono. Di nuovo.',
    'Le formule si nascondono sotto la lingua.',
    'La notte ti ha promesso un ripasso. Ha mentito.',
  ],
  critical: [
    'Non c’è più spazio per fingere.',
    'Le ore hanno denti.',
    'Non voltarti. È inutile.',
    'Hai sentito quel rumore?',
    'La stanza è più piccola, vero?',
    'Il conto conosce il tuo nome.',
    'Il programma non è cambiato. Sei tu che sei più vicino al bordo.',
    'Le lancette sembrano nervose.',
    'Ogni distrazione lascia una piccola impronta umida.',
    'Il libro non vuole essere aperto. Aprilo lo stesso.',
    'Da qualche parte una pagina ti sta aspettando.',
    'Il panico è puntuale. Tu?',
    'Il cursore lampeggia come un avvertimento.',
    'Non puoi ripassare il tempo che hai perso.',
    'La notte ha ricevuto istruzioni precise.',
    'La risposta giusta è nascosta dietro un’altra ora.',
  ],
  final: [
    'Non c’è tempo per avere paura.',
    'È quasi qui.',
    'L’ultimo minuto non fa prigionieri.',
    'Non battere le palpebre.',
    'Ora ogni secondo è un presagio.',
    'Non sei pronto. Lei non aspetta.',
    'Le pareti stanno contando con te.',
    'L’orologio ha smesso di fingere.',
    'La prossima notifica potrebbe essere il silenzio.',
    'Respira piano. Non cambia nulla, ma fallo.',
    'Non c’è più abbastanza buio per nasconderti.',
    'Il tempo ti sta guardando studiare male.',
    'L’ultima pagina pesa quanto una porta chiusa.',
    'Tutto ciò che hai rimandato è qui nella stanza.',
    'Non è il cuore: sono i secondi.',
    'Il countdown è quasi arrivato. Tu no.',
  ],
  passed: [
    'Il conto è terminato.',
    'Lei è qui.',
    'Avresti dovuto iniziare prima.',
    'Non c’è più tempo.',
    'Il calendario ha chiuso gli occhi.',
    'La porta non è più socchiusa.',
    'Ora puoi smettere di contare.',
    'Il silenzio ha vinto.',
    'L’ultima lancetta è caduta.',
    'L’ESAME non aspettava altro.',
  ],
};
