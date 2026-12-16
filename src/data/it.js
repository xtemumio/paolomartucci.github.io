// Testi in italiano. Ogni modifica va riportata in en.js:
// "node --test" controlla che i due file abbiano la stessa struttura.
export default {
  pageTitle: "Paolo Martucci | Android Developer",
  nav: {
    label: "Navigazione principale",
    projects: "Progetti",
    experience: "Esperienza",
    skills: "Competenze",
    about: "Chi sono",
    contact: "Contatti",
    openMenu: "Apri il menu",
    closeMenu: "Chiudi il menu",
    lightTheme: "Attiva il tema chiaro",
    darkTheme: "Attiva il tema scuro",
  },
  hero: {
    intro:
      "Sono Paolo Martucci. Da oltre 3 anni sviluppo in Kotlin: prima applicazioni automotive per Stellantis, oggi app per i terminali di pagamento di Nexi.",
    projects: "Guarda i progetti",
    cv: "Scarica il CV",
    caption: "Garage, la mia app in Kotlin",
    screens: "Schermate di Garage: panoramica di un'auto, interventi, scadenze e spese",
    pause: "Ferma le schermate",
    play: "Fai scorrere le schermate",
  },
  garage: {
    tagline: "Il registro delle auto e delle moto di famiglia.",
    description:
      "Interventi, scadenze, rifornimenti e spese di ogni veicolo, condivisi tra più persone. Calcola la prossima revisione e i consumi, e avvisa prima di ogni scadenza.",
    desktopAlt: "Garage su desktop: scadenze e ultimi interventi di un'auto",
    phoneAlt: "Garage su telefono: spese dell'anno divise per voce",
    gallery: "Schermate di Garage su telefono",
    screens: ["Rifornimenti e consumi", "Spese per voce", "Scadenze"],
    note: "Schermate reali dell'app, con dati di esempio.",
    facts: [
      { title: "Una sola base di codice", text: "Android, desktop e web con interfaccia Compose condivisa." },
      { title: "Anche il server è in Kotlin", text: "API Ktor e database SQLite, su un server di casa." },
      { title: "Verificata dai test", text: "Oltre 70 test automatici su calcoli, API e accessi." },
    ],
  },
  projects: {
    code: "Codice su GitHub",
    items: [
      {
        title: "Segnapunti tennis e padel",
        kind: "Progetto personale",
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
    ],
  },
  experience: {
    client: "Cliente",
    more: "Mostra le attività",
    less: "Nascondi le attività",
    items: [
      {
        role: "Android Developer",
        company: "IT Consulting",
        client: "Nexi",
        period: "Nov 2026 – oggi",
        summary: "App Android in Kotlin per terminali di pagamento, nel team SmartPOS.",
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
        summary: "Applicazioni Kotlin per l'automotive, a contatto diretto con l'hardware.",
        points: [
          "Nuove funzionalità e correzione di bug, sia sull'interfaccia sia sulla logica.",
          "Refactoring da classi statiche a un'architettura a oggetti, più facile da mantenere e da testare.",
          "Test unitari con Kotest e MockK per raggiungere la copertura richiesta da SonarQube.",
          "Lavoro con la rete CAN e le centraline elettroniche.",
          "Strumenti Python per automatizzare la misurazione dei KPI.",
        ],
      },
    ],
  },
  skills: [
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
  ],
  about: {
    paragraphs: [
      "Lavoro in consulenza, in team Agile, su nuove funzionalità, risoluzione di bug, refactoring e test unitari. Mi adatto in fretta a contesti e tecnologie nuovi: in tre anni sono passato dalle centraline delle auto ai terminali di pagamento.",
      "Nel tempo libero sviluppo app in Kotlin Multiplatform e seguo auto e intelligenza artificiale.",
    ],
    details: [
      { title: "Formazione", text: "Diploma in Informatica e Telecomunicazioni, ITIS Francesco Giordani, Caserta (2018 – 2022)" },
      { title: "Lingue", text: "Italiano madrelingua, inglese B2" },
      { title: "Disponibilità", text: "Trasferte e lavoro anche fuori dalla Campania" },
      { title: "Patenti", text: "B e A2" },
    ],
  },
  contact: {
    intro: "Scrivimi per un'offerta di lavoro o per una domanda sui progetti.",
    location: "San Nicola la Strada (CE), Italia",
    phone: "Telefono",
    cv: "Curriculum",
    cvAction: "Scarica il PDF",
  },
  footer: { rights: "Tutti i diritti riservati.", top: "Torna su" },
};
