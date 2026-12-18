import { createContext, useContext } from 'react';

export type Lang = 'en' | 'it';

/** Italian text for every English string shown in the interface. English is the source language. */
export const IT: Record<string, string> = {
  // shell
  Dashboard: 'Dashboard',
  Tracker: 'Tracker',
  'Search plan': 'Piano di ricerca',
  Courses: 'Corsi',
  Inbox: 'Posta',
  'Mockup · fictional data': 'Mockup · dati inventati',
  'Switch language': 'Cambia lingua',
  'Switch theme': 'Cambia tema',
  'Interactive mockup. Every name, number and message is invented, and nothing is saved or sent.':
    'Mockup interattivo. Ogni nome, numero e messaggio è inventato e non viene salvato né inviato niente.',
  Close: 'Chiudi',
  Back: 'Indietro',
  // dashboard
  'Your search at a glance': 'La tua ricerca in sintesi',
  'Active applications': 'Candidature attive',
  Interviews: 'Colloqui',
  Offers: 'Offerte',
  'Response rate': 'Tasso di risposta',
  'Applied or in interview': 'Inviate o in colloquio',
  'Scheduled or done': 'Fissati o fatti',
  'Waiting for your answer': 'In attesa della tua risposta',
  'Replies out of sent': 'Risposte sul totale inviato',
  'What to do now': 'Cosa fare ora',
  'Nothing urgent in the next days.': 'Niente di urgente nei prossimi giorni.',
  'Next interview': 'Prossimo colloquio',
  'No interview scheduled.': 'Nessun colloquio fissato.',
  'Waiting for a reply': 'In attesa di risposta',
  'No application is waiting for more than a week.': 'Nessuna candidatura aspetta da più di una settimana.',
  'Weekly goal': 'Obiettivo settimanale',
  'Applications sent this week': 'Candidature inviate questa settimana',
  Goal: 'Obiettivo',
  'Decrease goal': 'Diminuisci obiettivo',
  'Increase goal': 'Aumenta obiettivo',
  Pipeline: 'Pipeline',
  'Open details': 'Apri dettagli',
  'Sent {0} days ago': 'Inviata {0} giorni fa',
  'Sent today': 'Inviata oggi',
  'Sent yesterday': 'Inviata ieri',
  Today: 'Oggi',
  Tomorrow: 'Domani',
  'In {0} days': 'Tra {0} giorni',
  '{0} d ago': '{0} g fa',
  '{0} days ago': '{0} giorni fa',
  // tracker
  'Applications and where they stand': 'Le candidature e a che punto sono',
  All: 'Tutte',
  'Search company or role': 'Cerca azienda o ruolo',
  'Search applications': 'Cerca candidature',
  Company: 'Azienda',
  City: 'Città',
  Status: 'Stato',
  'Next step': 'Prossimo passo',
  Pay: 'Compenso',
  'No application matches the filters.': 'Nessuna candidatura corrisponde ai filtri.',
  '€{0} / month': '€{0} / mese',
  Group: 'Area',
  Sent: 'Inviata',
  Notes: 'Note',
  'No notes yet.': 'Ancora nessuna nota.',
  Unknown: 'Non indicato',
  'Not sent yet': 'Non ancora inviata',
  'To apply': 'Da inviare',
  Applied: 'Inviata',
  Interview: 'Colloquio',
  Offer: 'Offerta',
  Rejected: 'Rifiutata',
  'Change status': 'Cambia stato',
  // search plan
  'Where and what to look for': 'Dove e cosa cercare',
  'Roles to look for': 'Ruoli da cercare',
  'Cities and remote': 'Città',
  'Where to look': 'Dove guardare',
  'This week': 'Questa settimana',
  'Checked today': 'Controllata oggi',
  'Mark as checked': 'Segna come controllata',
  'tasks done': 'attività fatte',
  Strategy: 'Strategia',
  Data: 'Dati',
  Operations: 'Operations',
  Finance: 'Finanza',
  'Strategy Analyst': 'Analista di strategia',
  'Business Analyst': 'Business analyst',
  'Junior Consultant': 'Consulente junior',
  'Data Analyst': 'Analista dati',
  'Growth Analyst': 'Analista growth',
  'Pricing Analyst': 'Analista pricing',
  'Business Operations': 'Business operations',
  'Supply Chain Analyst': 'Analista supply chain',
  'Project Management': 'Project management',
  'Risk Analytics': 'Risk analytics',
  'Fintech Product': 'Prodotto fintech',
  'Corporate Finance': 'Finanza aziendale',
  Milan: 'Milano',
  Rome: 'Roma',
  Berlin: 'Berlino',
  Amsterdam: 'Amsterdam',
  Madrid: 'Madrid',
  Lisbon: 'Lisbona',
  Zurich: 'Zurigo',
  Paris: 'Parigi',
  Dublin: 'Dublino',
  Copenhagen: 'Copenaghen',
  Rotterdam: 'Rotterdam',
  London: 'Londra',
  Vienna: 'Vienna',
  'Company career pages': 'Pagine carriere delle aziende',
  'Job boards': 'Siti di annunci',
  'Professional network': 'Rete professionale',
  'University career service': 'Career service dell\'università',
  'Alumni community': 'Comunità alumni',
  Direct: 'Diretto',
  Board: 'Annunci',
  Network: 'Rete',
  School: 'Università',
  'Check the careers page of target companies every week': 'Controlla ogni settimana la pagina carriere delle aziende obiettivo',
  'Saved searches with one filter per role group': 'Ricerche salvate, una per ogni area di ruoli',
  'Short notes to people in target teams': 'Brevi messaggi alle persone dei team obiettivo',
  'Partner companies and career fairs': 'Aziende partner e career fair',
  'Ask for a 15 minute chat, not for a job': 'Chiedi una chiacchierata di 15 minuti, non un lavoro',
  'Review saved searches and archive stale ones': 'Rivedi le ricerche salvate e archivia quelle vecchie',
  'Send follow ups to applications older than 7 days': 'Invia un sollecito alle candidature più vecchie di 7 giorni',
  'Write two short notes to people in target teams': 'Scrivi due brevi messaggi a persone dei team obiettivo',
  'Update the tracker with new replies': 'Aggiorna il tracker con le nuove risposte',
  'Prepare for the next interview': 'Preparati per il prossimo colloquio',
  // courses
  'Courses and certificates': 'Corsi e certificazioni',
  'Save courses you want to take and follow your progress.': 'Salva i corsi che vuoi fare e segui i tuoi progressi.',
  'Add a course': 'Aggiungi un corso',
  'Paste a course link or write its name': 'Incolla il link di un corso o scrivi il nome',
  Add: 'Aggiungi',
  'Mockup: nothing is read from the link, the course is added with the text you typed.':
    'Mockup: il link non viene letto, il corso viene aggiunto con il testo che hai scritto.',
  Completed: 'Completato',
  'In progress': 'In corso',
  'To do': 'Da fare',
  'completed': 'completati',
  'of': 'su',
  'Click the status to change it': 'Clicca lo stato per cambiarlo',
  Other: 'Altro',
  'New course': 'Nuovo corso',
  'Cloud Practitioner Essentials': 'Cloud Practitioner Essentials',
  'Data Analytics Certificate': 'Certificato in Data Analytics',
  'Entry-Level Python Programmer': 'Programmatore Python base',
  'Platform Foundations': 'Platform Foundations',
  'Power BI Data Analyst Associate': 'Power BI Data Analyst Associate',
  'Excel for Business Analysis': 'Excel per l\'analisi aziendale',
  'Project Management Foundations': 'Fondamenti di project management',
  'Introduction to Generative AI': 'Introduzione all\'AI generativa',
  'Data Science Foundations': 'Fondamenti di data science',
  AWS: 'AWS',
  Coursera: 'Coursera',
  'Python Institute': 'Python Institute',
  Salesforce: 'Salesforce',
  'Microsoft Learn': 'Microsoft Learn',
  Udemy: 'Udemy',
  'LinkedIn Learning': 'LinkedIn Learning',
  Google: 'Google',
  'IBM SkillsBuild': 'IBM SkillsBuild',
  // inbox
  'Mail, calendar and tasks': 'Posta, calendario e task',
  Mail: 'Posta',
  Calendar: 'Calendario',
  Tasks: 'Task',
  Reply: 'Risposta',
  Rejection: 'Rifiuto',
  Info: 'Info',
  'Select a message to read it.': 'Scegli un messaggio per leggerlo.',
  'unread': 'da leggere',
  'No events.': 'Nessun evento.',
  'Video call': 'Videochiamata',
  'University campus': 'Campus universitario',
  Overdue: 'In ritardo',
  'Mark as done': 'Segna come fatta',
  // mail content
  '2 h ago': '2 ore fa',
  Yesterday: 'Ieri',
  '3 days ago': '3 giorni fa',
  '5 days ago': '5 giorni fa',
  '6 days ago': '6 giorni fa',
  'Northwind Labs Recruiting': 'Selezione Northwind Labs',
  'Final interview: confirm your slot': 'Colloquio finale: conferma il tuo orario',
  'We would like to invite you to a final interview with our partner...': 'Vorremmo invitarti a un colloquio finale con il nostro partner...',
  'Hello,\n\nthank you for the great conversation last week. We would like to invite you to a final interview with one of our partners. Please confirm one of the slots below and we will send the invitation.\n\nKind regards,\nThe Recruiting Team':
    'Buongiorno,\n\ngrazie per la bella conversazione della scorsa settimana. Vorremmo invitarti a un colloquio finale con uno dei nostri partner. Conferma uno degli orari qui sotto e ti invieremo l\'invito.\n\nCordiali saluti,\nIl team di selezione',
  'Tessera Bank': 'Tessera Bank',
  'Your offer letter': 'La tua lettera di offerta',
  'Please find attached the offer for the Risk Analytics internship...': 'In allegato trovi l\'offerta per lo stage in Risk Analytics...',
  'Dear candidate,\n\nwe are pleased to share the offer for the Risk Analytics internship. Please review the terms and reply within five working days.\n\nBest regards,\nHR Team':
    'Gentile candidato,\n\nsiamo lieti di inviarti l\'offerta per lo stage in Risk Analytics. Leggi le condizioni e rispondi entro cinque giorni lavorativi.\n\nCordiali saluti,\nTeam risorse umane',
  'Halden Analytics': 'Halden Analytics',
  'Technical call: what to prepare': 'Chiamata tecnica: cosa preparare',
  'The call will cover SQL and a short dashboard exercise...': 'La chiamata riguarderà SQL e un breve esercizio su una dashboard...',
  'Hi,\n\nthe technical call will cover SQL and a short dashboard exercise of about 45 minutes. No preparation is needed beyond the basics.\n\nSee you soon,\nTalent Team':
    'Ciao,\n\nla chiamata tecnica riguarderà SQL e un breve esercizio su una dashboard di circa 45 minuti. Non serve preparare altro oltre alle basi.\n\nA presto,\nTeam talent',
  Brightwave: 'Brightwave',
  'We received your application': 'Abbiamo ricevuto la tua candidatura',
  'Thank you for applying. Our team will review your profile...': 'Grazie per esserti candidato. Il nostro team esaminerà il tuo profilo...',
  'Thank you for applying to the Business Operations internship. Our team will review your profile and come back to you within two weeks.':
    'Grazie per esserti candidato allo stage in Business Operations. Il nostro team esaminerà il tuo profilo e ti risponderà entro due settimane.',
  'Marlowe Consulting': 'Marlowe Consulting',
  'Update on your application': 'Aggiornamento sulla tua candidatura',
  'After careful consideration we will not move forward...': 'Dopo un\'attenta valutazione non proseguiremo...',
  'Dear candidate,\n\nafter careful consideration we will not move forward with your application this time. We encourage you to apply again in the next cycle.\n\nBest wishes,\nRecruiting':
    'Gentile candidato,\n\ndopo un\'attenta valutazione questa volta non proseguiremo con la tua candidatura. Ti invitiamo a candidarti di nuovo nel prossimo ciclo.\n\nCordiali saluti,\nSelezione',
  'Career Service': 'Career service',
  'Career fair next month': 'Career fair il mese prossimo',
  'Registration for the spring career fair is now open...': 'Sono aperte le iscrizioni alla career fair di primavera...',
  'Registration for the spring career fair is now open. More than forty companies will attend. Book your slot from the student portal.':
    'Sono aperte le iscrizioni alla career fair di primavera. Partecipano più di quaranta aziende. Prenota il tuo orario dal portale studenti.',
  // events and tasks
  'Final interview, Northwind Labs': 'Colloquio finale, Northwind Labs',
  'Technical call, Halden Analytics': 'Chiamata tecnica, Halden Analytics',
  'Reply to the Tessera Bank offer': 'Rispondere all\'offerta di Tessera Bank',
  'Career fair': 'Career fair',
  'Coffee chat with an alumnus': 'Caffè con un alumnus',
  'Prepare questions for the partner': 'Preparare le domande per il partner',
  'Send follow up to Kestrel Energy': 'Inviare un sollecito a Kestrel Energy',
  'Update the CV with the latest course': 'Aggiornare il CV con l\'ultimo corso',
  'Practice a SQL case': 'Esercitarsi su un caso SQL',
  'Thank you note after the first interview': 'Ringraziamento dopo il primo colloquio',
  // application content
  'Strategy Analyst Intern': 'Stage Analista di strategia',
  'Data Analyst Intern': 'Stage Analista dati',
  'Business Operations Intern': 'Stage Business Operations',
  'Energy Market Analyst Intern': 'Stage Analista mercato energia',
  'Product Operations Intern': 'Stage Product Operations',
  'Growth Analyst Intern': 'Stage Analista growth',
  'Risk Analytics Intern': 'Stage Risk Analytics',
  'Project Management Intern': 'Stage Project Management',
  'Supply Chain Analyst Intern': 'Stage Analista supply chain',
  'Pricing Analyst Intern': 'Stage Analista pricing',
  'Junior Consultant Intern': 'Stage Consulente junior',
  'Business Analyst Intern': 'Stage Business analyst',
  'Fintech Product Intern': 'Stage Prodotto fintech',
  'Data Operations Intern': 'Stage Data Operations',
  'Final interview': 'Colloquio finale',
  'Technical call': 'Chiamata tecnica',
  'Follow up': 'Sollecito',
  'Reply to offer': 'Rispondere all\'offerta',
  Apply: 'Inviare',
  'Case study on market entry. Prepare 3 questions for the partner.': 'Caso di studio sull\'ingresso in un nuovo mercato. Prepara 3 domande per il partner.',
  'SQL and dashboard exercise, 45 minutes.': 'Esercizio su SQL e dashboard, 45 minuti.',
  'Offer received. Start date to negotiate.': 'Offerta ricevuta. Data di inizio da trattare.',
  // footer
  'A fictional demo of a personal job search tracker.': 'Una demo inventata di un tracker personale per la ricerca di lavoro.',
};

export type Tr = (s: string, ...args: (string | number)[]) => string;

interface Ctx {
  lang: Lang;
  t: Tr;
  when: (days: number) => string;
  date: (days: number) => string;
}

export function makeCtx(lang: Lang): Ctx {
  const missing: Set<string> = ((window as unknown as { __missing?: Set<string> }).__missing ||= new Set());
  const t: Tr = (s, ...args) => {
    let out = s;
    if (lang === 'it') {
      const v = IT[s];
      if (v === undefined) missing.add(s);
      else out = v;
    }
    args.forEach((a, i) => { out = out.split(`{${i}}`).join(String(a)); });
    return out;
  };
  const when = (days: number) => {
    if (days < 0) return t('{0} d ago', -days);
    if (days === 0) return t('Today');
    if (days === 1) return t('Tomorrow');
    return t('In {0} days', days);
  };
  const date = (days: number) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    return d.toLocaleDateString(lang === 'it' ? 'it-IT' : 'en-GB', { day: '2-digit', month: 'short' });
  };
  return { lang, t, when, date };
}

export const LangCtx = createContext<Ctx>(makeCtx('en'));
export const useI18n = () => useContext(LangCtx);
