// English texts. Same structure as it.js, checked by "node --test".
export default {
  pageTitle: "Paolo Martucci | Android Developer",
  nav: {
    label: "Main navigation",
    projects: "Projects",
    experience: "Experience",
    skills: "Skills",
    about: "About",
    contact: "Contact",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    lightTheme: "Switch to light theme",
    darkTheme: "Switch to dark theme",
  },
  hero: {
    intro:
      "I'm Paolo Martucci. I've been building in Kotlin for over 3 years: first automotive applications for Stellantis, now apps for Nexi payment terminals.",
    projects: "See my projects",
    cv: "CV (in Italian)",
    caption: "Garage, my Kotlin app",
    screens: "Garage screens: car overview, maintenance, deadlines and expenses",
    pause: "Pause the screens",
    play: "Play the screens",
  },
  garage: {
    tagline: "A logbook for the family's cars and motorbikes.",
    description:
      "Maintenance, deadlines, refuels and expenses for every vehicle, shared between several people. It works out the next inspection and fuel consumption, and sends a reminder before each deadline.",
    desktopAlt: "Garage on desktop: a car's deadlines and latest maintenance",
    phoneAlt: "Garage on a phone: the year's expenses by category",
    gallery: "Garage screens on a phone",
    screens: ["Refuels and consumption", "Expenses by category", "Deadlines"],
    note: "Real screens from the app, in Italian, with sample data.",
    facts: [
      { title: "One codebase", text: "Android, desktop and web with a shared Compose interface." },
      { title: "The server is Kotlin too", text: "Ktor API and SQLite database, on a home server." },
      { title: "Backed by tests", text: "Over 70 automated tests on calculations, API and sign-in." },
    ],
  },
  projects: {
    code: "Code on GitHub",
    items: [
      {
        title: "Tennis and padel scorekeeper",
        kind: "Personal project",
        description:
          "Keeps the score of a match in real time, following the rules of each sport. You can search the official rulebook and see match statistics, from the score to how long the match lasted.",
        tags: ["Kotlin Multiplatform"],
      },
      {
        title: "KPI Automation & CAN Control",
        kind: "Work project",
        description:
          "A Python tool that automatically measures application KPIs at every release. It controls ETM and ECU units with python-CAN, through Vector hardware and virtual CAN channels.",
        tags: ["Python", "python-CAN", "Vector", "ECU"],
      },
      {
        title: "GitHub Repository Explorer",
        kind: "Personal project",
        description:
          "An Android app to sign in with GitHub, browse your repositories and view their details and statistics.",
        tags: ["Kotlin", "MVVM", "Retrofit", "OAuth"],
        link: "https://github.com/xtemumio/GitHubRepo",
      },
    ],
  },
  experience: {
    client: "Client",
    more: "Show details",
    less: "Hide details",
    items: [
      {
        role: "Android Developer",
        company: "IT Consulting",
        client: "Nexi",
        period: "Nov 2026 – present",
        summary: "Android apps in Kotlin for payment terminals, in the SmartPOS team.",
        points: [
          "Building payment flows: sale, reversal, pre-authorisation and receipt reprint, tested on the device.",
          "Investigating and fixing bugs across several apps and in the service that connects cash registers to the POS over the ECR protocol.",
          "Diagnosing sync issues with REST services, together with the app and backend teams.",
          "Code reviews, unit tests with fakes and Hilt, Gradle upgrades and release management.",
        ],
      },
      {
        role: "Software Developer",
        company: "NetCom Group",
        client: "Stellantis",
        period: "Sep 2023 – Oct 2026",
        summary: "Kotlin applications for automotive, working close to the hardware.",
        points: [
          "New features and bug fixes, in both the interface and the logic.",
          "Refactoring from static classes to an object-oriented design that is easier to maintain and test.",
          "Unit tests with Kotest and MockK to reach the coverage required by SonarQube.",
          "Hands-on work with the CAN bus and electronic control units.",
          "Python tools to automate KPI measurement.",
        ],
      },
    ],
  },
  skills: [
    {
      title: "Kotlin and Android",
      items: ["Kotlin", "Kotlin Multiplatform", "Android SDK", "Coroutines", "MVVM", "Hilt / Dagger", "REST APIs (OkHttp)", "Firebase", "Gradle"],
    },
    {
      title: "Testing and quality",
      items: ["Kotest", "MockK", "SonarQube", "Debugging with Logcat", "Code review", "Refactoring"],
    },
    {
      title: "Payments and automotive",
      items: ["SmartPOS", "ECR protocol", "CAN bus", "Electronic control units", "Python"],
    },
    {
      title: "Tools and process",
      items: ["Android Studio", "IntelliJ IDEA", "Git", "GitHub", "Jira", "Agile / Scrum"],
    },
  ],
  about: {
    paragraphs: [
      "I work as a consultant in Agile teams, on new features, bug fixing, refactoring and unit tests. I adapt quickly to new contexts and technologies: in three years I've gone from car control units to payment terminals.",
      "In my spare time I build apps in Kotlin Multiplatform and follow cars and artificial intelligence.",
    ],
    details: [
      { title: "Education", text: "High school diploma in IT and Telecommunications, ITIS Francesco Giordani, Caserta (2018 – 2022)" },
      { title: "Languages", text: "Italian (native), English (B2)" },
      { title: "Availability", text: "Open to travel and to working outside Campania" },
      { title: "Driving licences", text: "B and A2" },
    ],
  },
  contact: {
    intro: "Write to me about a job or with a question about my projects.",
    location: "San Nicola la Strada (Caserta), Italy",
    phone: "Phone",
    cv: "CV",
    cvAction: "Download the PDF (in Italian)",
  },
  footer: { rights: "All rights reserved.", top: "Back to top" },
};
