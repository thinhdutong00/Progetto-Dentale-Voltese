export interface PatientReview {
  author: string;
  initials: string;
  rating: number;
  relativeTime: string;
  text?: string;
  avatar?: string;
  featured?: boolean;
}

type RawPatientReview = Omit<PatientReview, 'initials'> & {
  initials?: string;
};

const getInitials = (name: string) => {
  const words = name
    .replace(/[^\wÀ-ÿ\s.]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  if (words.length === 0) return 'PV';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();

  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
};

// Recensioni tratte dal profilo Google Business di Progetto Dentale Voltese
// (rilevazione del 2 dicembre 2026: 4,8 su 5 con 66 recensioni).
// Testi degli autori, riportati con minimi interventi su spazi, maiuscole e punteggiatura;
// le recensioni più lunghe sono in estratto. Aggiornare periodicamente dal profilo Google.
const rawPatientReviews: RawPatientReview[] = [
  {
    author: 'Xhorxhina Keqaj',
    rating: 5,
    relativeTime: '2 settimane fa',
    text: 'Ho fatto recentemente una seduta di igiene dentale e il trattamento sbiancante presso questo studio e non potrei essere più soddisfatta! Fin dal primo momento l’accoglienza è stata calorosa e professionale. Il personale è estremamente attento a ogni dettaglio e mette a proprio agio anche chi, come me, ha un po’ di timore del dentista.',
    featured: true,
  },
  {
    author: 'Adele Gorni Silvestrini',
    rating: 5,
    relativeTime: '2 mesi fa',
    text: 'Cortesia, pazienza e professionalità. Ambiente accogliente, sono contenta di averne appreso l’esistenza.',
    featured: true,
  },
  {
    author: 'Patrizia Besacchi',
    rating: 5,
    relativeTime: '1 mese fa',
    text: 'Personale qualificato, gentilezza e professionalità. Bravi.',
    featured: true,
  },
  {
    author: 'Giorgia Vesentini',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Dopo diversi anni senza dentista, è arrivato il Progetto Dentale Voltese! Ines e il suo team sono fantastici. Dei veri professionisti, attenti ai bisogni del paziente. Consiglio fortemente questo studio!',
    featured: true,
  },
  {
    author: 'Massimiliano Malacarne',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Dire eccezionali è riduttivo... lavorano benissimo con pazienza e coscienza. Ascoltano e danno consigli validi ed efficaci... sono in cura da loro e mi trovo benissimo... 5 stelle più che meritate',
    featured: true,
  },
  {
    author: 'Debora Giuradei',
    rating: 5,
    relativeTime: '2 anni fa',
    text: 'Servizio top! Personale professionale, disponibile e alla mano. Anche con i bambini sono bravissimi! Lo consiglio a tutti',
    featured: true,
  },
  {
    author: 'Graziella Cannata',
    rating: 4,
    relativeTime: '1 mese fa',
    text: 'Finalmente, persone alla mano... Ti sembra di andare a trovare gli amici, niente timore reverenziale, niente posto da “lasciate ogni speranza o voi che entrate!!!” Menomale.',
  },
  {
    author: 'Roberto Dall’Oglio',
    rating: 5,
    relativeTime: '1 mese fa',
    text: 'Ottima esperienza, dottore Mario molto bravo e meticoloso, un professionista, a tutto lo staff, consigliato!',
  },
  { author: 'Demetra Vazzoler', rating: 5, relativeTime: '1 mese fa' },
  { author: 'elena zecchini', rating: 5, relativeTime: '2 mesi fa' },
  { author: 'giacomo bocchio', rating: 5, relativeTime: '3 mesi fa' },
  {
    author: 'Ol Badu',
    rating: 5,
    relativeTime: '4 mesi fa',
    text: 'Persone molto competenti e molto gentili!!',
  },
  {
    author: 'marco motta',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Mi sono rivolto allo studio Progetto Dentale Voltese per migliorare il mio sorriso e sono rimasto molto entusiasta. Il dott. Citarella e il suo team, un giovane odontoiatra e assistente, sono estremamente disponibili, gentili, precisi e attenti alle esigenze del paziente. Mi hanno messo subito a mio agio e spiegato tutto con chiarezza. L’ambiente è moderno, attrezzato, molto accogliente e soprattutto pulitissimo. Consigliatissimo a chi cerca uno studio dove essere seguiti con cura e qualità',
  },
  {
    author: 'Marco Pederzani',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Molto preparati, cordiali e sempre disponibili... prezzi competitivi e professionalità! Ines grande professionista e figura di rilievo nell’ambulatorio, con lei competenza e cuore sono in simbiosi perfetta',
  },
  {
    author: 'Tiziana Ottoboni',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Devo ringraziare staff di Progetto Dentale Voltese per la professionalità e con la cura con cui mi hanno trattata, un particolare ringraziamento a Ines per la sua gentilezza e grande umanità. Quando le persone ti trattano bene non solo perché guadagnano, ma perché ti trattano come persona e amano il loro lavoro, che dire io sono stata trattata benissimo grazie mille',
  },
  {
    author: 'lorella bonafini',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Consiglio vivamente questo studio dentistico. Sono tutti molto bravi e professionali. In particolar modo, ringrazio la dottoressa Deborah, che con il suo modo di fare, sa sempre mettermi a mio agio... E Ines, colonna importante dello studio, sempre gentile, disponibile e affettuosa con tutti i suoi pazienti',
  },
  {
    author: 'Pasqui 10',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Io devo dire che qui ho trovato la mia salvezza. Avevo problemi da mesi che non ero riuscito a risolvere da altre parti. Il dottor Citarella e Ines mi hanno aiutato e mi stanno aiutando molto. Ottimi professionisti e sempre disponibili',
  },
  {
    author: 'Davide Monti',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'La mia esperienza con lo studio Progetto Dentale Voltese è stata estremamente positiva. Fin dal primo appuntamento ho trovato un team di medici e assistenti altamente professionali, competenti e sempre molto cordiali. Nonostante le cure dentistiche possano risultare poco piacevoli, ogni seduta si è svolta in un clima sereno e con grande attenzione al confort del paziente. Grazie a questa esperienza, lo Studio Progetto Dentale Voltese è diventato il mio punto di riferimento di fiducia, che consiglio vivamente a chiunque cerchi qualità e professionalità',
  },
  {
    author: 'Paola Peretti',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'La disponibilità, l’attenzione e la cura che ho trovato al poliambulatorio voltese non l’avevo mai riscontrata... grazie a tutti voi per la vostra dedizione e cordialità',
  },
  {
    author: 'Valentina Forghieri',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Ambulatorio molto confortevole, lo staff molto efficiente e disponibile e soprattutto molto attenti alle esigenze dei pazienti. Cercano sempre di farti sentire a tuo agio e di tranquillizzarti',
  },
  {
    author: 'Sara Turrini',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Personale sempre allegro e sorridente, non sembra assolutamente di essere dal dentista',
  },
  {
    author: 'Laura Zanola',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Personale sempre gentile e professionale',
  },
  {
    author: 'Giovanni Corniani',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Team fantastico al giusto prezzo',
  },
  {
    author: 'Roberta Brunetta',
    rating: 5,
    relativeTime: 'un anno fa',
    text: 'Ambiente famigliare, medico umani e professionale',
  },
  { author: 'fabio gennari', rating: 5, relativeTime: 'un anno fa' },
  { author: 'Andrea Sofia Mirone', rating: 5, relativeTime: 'un anno fa' },
  { author: 'Giulia Piva', rating: 4, relativeTime: 'un anno fa' },
  { author: 'debora tosoni', rating: 5, relativeTime: 'un anno fa' },
  { author: 'Salvatore Salvatore', rating: 5, relativeTime: 'un anno fa' },
  { author: 'Antonella B', rating: 5, relativeTime: 'un anno fa' },
  { author: 'Giuseppe Caputo', rating: 5, relativeTime: 'un anno fa' },
  { author: 'marika facchini', rating: 5, relativeTime: 'un anno fa' },
  {
    author: 'Denis Dalloglio',
    rating: 5,
    relativeTime: '2 anni fa',
    text: 'Buongiorno, la mia esperienza con il settore dentista è sempre stata complicata dato il mio vero e proprio terrore, menomale ho conosciuto questo staff di dentisti che mi ha messo a mio agio con svariati appuntamenti. Volevo ringraziare questo staff perché ad oggi riesco persino a mangiare e condurre una vita regolare, volevo anche dare conto alla pazienza che hanno avuto nei miei confronti, quindi per me consigliatissimo, provare per credere',
  },
  {
    author: 'nicoletta besacchi',
    rating: 5,
    relativeTime: '2 anni fa',
    text: 'Studio dentistico molto professionale, nessun dentista ti chiama a casa per sapere come stai alle 21, dopo un impianto (dolce Ines): questa cosa la continuo a ribadire a chiunque mi chieda com’è quello studio. Lo consiglio a chi vuole trovare professionalità, gentilezza e simpatia che non guasta mai.',
  },
  {
    author: 'Laura Tanzi',
    rating: 5,
    relativeTime: '2 anni fa',
    text: 'Professionali, dedicano tempo al paziente per spiegare il trattamento, disponibili e attenti. Mi sono trovata bene',
  },
  {
    author: 'Elisa Dall Oglio',
    rating: 5,
    relativeTime: '2 anni fa',
    text: 'Personale top... professionali... molto gentili... attenti ad ogni esigenza... lo consiglio assolutamente',
  },
  {
    author: 'Fabio Tavacca',
    rating: 5,
    relativeTime: '2 anni fa',
    text: 'Sono anni che mi reco regolarmente allo studio, ultimamente mi hanno soccorso per un ascesso importante: devo solo ringraziare tutto il personale per come gestiscono i problemi. Top',
  },
  {
    author: 'Elena Bianchera',
    rating: 5,
    relativeTime: '2 anni fa',
    text: 'Ottima accoglienza, ascolto e servizio ricevuto. Massima puntualità e disponibilità.',
  },
  {
    author: 'Anna Milani',
    rating: 5,
    relativeTime: '2 anni fa',
    text: 'Professionali, gentili, a prova di fifoni',
  },
  { author: 'Francesca Campostrini', rating: 5, relativeTime: '2 anni fa' },
  { author: 'paolo savi', rating: 5, relativeTime: '2 anni fa' },
  { author: 'Francesca Basso', rating: 5, relativeTime: '2 anni fa' },
  { author: 'Nicola Menegozzo', rating: 5, relativeTime: '2 anni fa' },
  { author: 'Mirco Cristofori', rating: 5, relativeTime: '2 anni fa' },
  { author: 'Chiara Basso', rating: 5, relativeTime: '2 anni fa' },
  { author: 'Mirko Bracchi', rating: 5, relativeTime: '2 anni fa' },
  { author: 'Baldo Alcuri', rating: 5, relativeTime: '2 anni fa' },
  { author: 'Chris Melch', rating: 4, relativeTime: '2 anni fa' },
  {
    author: 'Massimiliano Franzini',
    rating: 5,
    relativeTime: '3 anni fa',
    text: 'La mia esperienza presso di loro mi porta a scrivere che sono bravissimi. Perché? Quando hai problemi ai denti e ti risolvono la problematica sempre e in orari strani con celerità e a prezzi decisamente concorrenziali... Non puoi far altro che apprezzare lo staff, e uscirai sempre col sorriso.',
  },
  {
    author: 'Kevin Bozzetto',
    rating: 5,
    relativeTime: '3 anni fa',
    text: 'Personale qualificato e molto cortese, pazienti trattati con molta cura, consigliatissimo.',
  },
  {
    author: 'Emma Cerchia',
    rating: 5,
    relativeTime: '3 anni fa',
    text: 'Poliambulatorio professionale e con la capacità di trasmettere tranquillità ai pazienti, sia grandi che piccoli.',
  },
  {
    author: 'Gabriella Lambertini',
    rating: 5,
    relativeTime: '4 anni fa',
    text: 'Ottimo studio, professionale, sicuro, ottime tempistiche!',
  },
  { author: 'Graziella Carlomagno', rating: 5, relativeTime: '4 anni fa' },
  { author: 'Michelle Gualano', rating: 5, relativeTime: '4 anni fa' },
  {
    author: 'Nicola giacomazzi',
    rating: 5,
    relativeTime: '5 anni fa',
    text: 'Hanno risolto i miei problemi, non ho sentito dolore, si fanno pure 2 bagole in allegria... Ci vado volentieri e non l’avrei mai detto',
  },
  {
    author: 'Alessandra Perdoncin',
    rating: 4,
    relativeTime: '5 anni fa',
    text: 'Personale sempre gentile e sorridente, disponibile e che sa metterti a tuo agio!! Consigliato ad amici e parenti',
  },
  {
    author: 'Roberta Marini',
    rating: 5,
    relativeTime: '5 anni fa',
    text: 'Grande professionalità, ottime competenze, sempre disponibili e con il sorriso',
  },
  { author: 'Ilaria Bignotti', rating: 5, relativeTime: '5 anni fa' },
  { author: 'Gianluca Rotella', rating: 5, relativeTime: '5 anni fa' },
  { author: 'Valentina Residori', rating: 5, relativeTime: '5 anni fa' },
  {
    author: 'Gianluca Perazzani',
    rating: 4,
    relativeTime: '6 anni fa',
    text: 'Buono, gentili e cordiali, anche per bambini piccoli... le prime esperienze molto positive',
  },
  {
    author: 'Caterina Storti',
    rating: 5,
    relativeTime: '7 anni fa',
    text: 'Consiglio a tutti: dottoressa molto competente e tutti i medici e segretaria disponibili e professionali',
  },
  {
    author: 'paola bonatti',
    rating: 5,
    relativeTime: '7 anni fa',
    text: 'Studio piccolo ma molto competente, lo consiglio a tutti',
  },
  {
    author: 'Luca Salandini',
    rating: 5,
    relativeTime: '9 anni fa',
    text: 'Tutto a posto',
  },
];

export const patientReviews: PatientReview[] = rawPatientReviews.map((review) => ({
  ...review,
  initials: review.initials || getInitials(review.author),
}));

export const featuredPatientReviews = patientReviews.filter((review) => review.featured);
