// Tutti i contenuti del sito: per aggiornare lavori, progetti o contatti basta questo file.
import garageDesktop from "../assets/images/garage-desktop.webp";
import garageSpese from "../assets/images/garage-spese.webp";

export const profile = {
  name: "Paolo Martucci",
  intro:
    "Sono Paolo Martucci. Da oltre 3 anni sviluppo in Kotlin: prima applicazioni automotive per Stellantis, oggi app per i terminali di pagamento di Nexi.",
  email: "mpaolo025@gmail.com",
  phone: "+39 391 100 9541",
  location: "San Nicola la Strada (CE), Italia",
  linkedin: "https://www.linkedin.com/in/paolomartucci",
  github: "https://github.com/xtemumio",
  cv: "/CV_Paolo_Martucci.pdf",
};

export const garage = {
  title: "Garage",
  tagline: "Il registro delle auto e delle moto di famiglia.",
  description:
    "Interventi, scadenze, rifornimenti e spese di ogni veicolo, condivisi tra più persone. Calcola la prossima revisione e i consumi, e avvisa prima di ogni scadenza.",
  facts: [
    ["Una sola base di codice", "Android, desktop e web con interfaccia Compose condivisa."],
    ["Anche il server è in Kotlin", "API Ktor e database SQLite, su un server di casa."],
    ["Verificata dai test", "Oltre 70 test automatici su calcoli, API e accessi."],
  ],
  tags: ["Kotlin Multiplatform", "Compose Multiplatform", "Ktor", "SQLite", "Coroutines", "WorkManager"],
  desktop: garageDesktop,
  mobile: garageSpese,
};

export const projects = [
  {
    title: "Segnapunti tennis e padel",
    kind: "Progetto personale",
    scoreboard: true,
    description:
      "Tiene il punteggio della partita in tempo reale, secondo le regole di ciascuno sport. Permette di cercare nel regolamento ufficiale e mostra le statistiche di gioco, dal punteggio alla durata dell'incontro.",
    tags: ["Kotlin Multiplatform"],
  },
  {
    title: "KPI Automation & CAN Control",
    kind: "Progetto professionale",
    description:
      "Strumento Python che misura in automatico i KPI delle applicazioni a ogni rilascio. Controlla le centraline ETM ed ECU con python-CAN, tramite Vector e canali CAN virtuali.",
    tags: ["Python", "python-CAN", "Vector", "ECU"],
  },
  {
    title: "GitHub Repository Explorer",
    kind: "Progetto personale",
    description:
      "App Android per accedere con GitHub, sfogliare i propri repository e consultarne dettagli e statistiche.",
    tags: ["Kotlin", "MVVM", "Retrofit", "OAuth"],
    link: "https://github.com/xtemumio/GitHubRepo",
  },
];

export const experience = [
  {
    role: "Android Developer",
    company: "IT Consulting",
    client: "Nexi",
    period: "Nov 2026 – oggi",
    summary:
      "App Android in Kotlin per terminali di pagamento, nel team SmartPOS.",
    points: [
      "Sviluppo dei flussi di pagamento: vendita, storno, preautorizzazione e ristampa della ricevuta, con test sul dispositivo.",
      "Analisi e risoluzione di bug su più app e sul servizio che collega i registratori di cassa al POS tramite il protocollo ECR.",
      "Diagnosi dei problemi di sincronizzazione con i servizi REST, insieme ai team app e backend.",
      "Code review, test unitari con fake e Hilt, aggiornamento di Gradle e gestione delle release.",
    ],
  },
  {
    role: "Software Developer",
    company: "NetCom Group",
    client: "Stellantis",
    period: "Set 2023 – ott 2026",
    summary:
      "Applicazioni Kotlin per l'automotive, a contatto diretto con l'hardware.",
    points: [
      "Nuove funzionalità e correzione di bug, sia sull'interfaccia sia sulla logica.",
      "Refactoring da classi statiche a un'architettura a oggetti, più facile da mantenere e da testare.",
      "Test unitari con Kotest e MockK per raggiungere la copertura richiesta da SonarQube.",
      "Lavoro con la rete CAN e le centraline elettroniche.",
      "Strumenti Python per automatizzare la misurazione dei KPI.",
    ],
  },
];

export const skills = [
  {
    title: "Kotlin e Android",
    items: ["Kotlin", "Kotlin Multiplatform", "Android SDK", "Coroutines", "MVVM", "Hilt / Dagger", "REST API (OkHttp)", "Firebase", "Gradle"],
  },
  {
    title: "Test e qualità",
    items: ["Kotest", "MockK", "SonarQube", "Debug con Logcat", "Code review", "Refactoring"],
  },
  {
    title: "Pagamenti e automotive",
    items: ["SmartPOS", "Protocollo ECR", "Reti CAN", "Centraline elettroniche", "Python"],
  },
  {
    title: "Strumenti e metodo",
    items: ["Android Studio", "IntelliJ IDEA", "Git", "GitHub", "Jira", "Agile / Scrum"],
  },
];

export const about = {
  paragraphs: [
    "Lavoro in consulenza, in team Agile, su nuove funzionalità, risoluzione di bug, refactoring e test unitari. Mi adatto in fretta a contesti e tecnologie nuovi: in tre anni sono passato dalle centraline delle auto ai terminali di pagamento.",
    "Nel tempo libero sviluppo app in Kotlin Multiplatform e seguo auto e intelligenza artificiale.",
  ],
  details: [
    ["Formazione", "Diploma in Informatica e Telecomunicazioni, ITIS Francesco Giordani, Caserta (2018 – 2022)"],
    ["Lingue", "Italiano madrelingua, inglese B2"],
    ["Disponibilità", "Trasferte e lavoro anche fuori dalla Campania"],
    ["Patenti", "B e A2"],
  ],
};
