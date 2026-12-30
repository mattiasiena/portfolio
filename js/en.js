/* Testi inglesi del sito.
   Ogni chiave corrisponde a un data-t (o data-t-label) in index.html o in calendario.html. */
window.EN = {
  /* Titolo della scheda e descrizione per i motori di ricerca, una riga per pagina */
  pages: {
    home: ["Mattia Siena | Software development and networks", "Mattia Siena studies computer science in Bari, Italy, and is looking for a first role in software development or network management. Projects, education and contact."],
    calendario: ["Calendario | Mattia Siena", "Calendario, a Windows and Linux app by Mattia Siena: what it does, how it’s built and how it can be adapted."]
  },

  /* Header, menu e footer */
  skip: "Skip to content",
  menuLabel: "Sections",
  navProfile: "Profile",
  navWork: "Projects",
  navStudy: "Education",
  navContact: "Contact",
  langLabel: "Site language",
  role: "Software development and networks",
  footLabel: "More links",
  footDegree: "Degree and diploma",
  backTop: "Back to top",

  /* Diritti, privacy e cookie */
  rightsTitle: "Copyright",
  rights: "All rights reserved on the text, design and code of this site.",
  privacy: "I don’t collect any data: there are no forms, analytics or ads here. GitHub, which hosts the pages, does log visitors’ IP addresses for security.",
  privacyGithub: "GitHub privacy",
  cookieTitle: "Cookies",
  cookie: "This site doesn’t use cookies. It only saves the language you choose and the state of the animations in your browser: they keep the site working and aren’t sent to anyone.",

  /* Home */
  cubeLabel: "Four-dimensional cube",
  cubeHelp: "Arrow keys to turn it, Shift and arrows to move it, plus and minus for the fourth dimension, space to stop it, Enter to bring it back to the centre.",
  hint: "Drag to turn it",
  say3: "I’m looking for my first role in software development or network management.",
  homeProfile: "Read my profile",
  homeLinkedin: "Message me on LinkedIn",

  /* Profilo (note3 è anche nei Contatti) */
  introLabel: "Introduction",
  say0: "Computer science is my passion. I learn quickly and start using what I’ve learned right away.",
  say1: "I study computer science at the University of Bari and put the skills I’ve gained into practice by developing websites.",
  note1: "BSc in Computer Science and Software Production Technologies, expected in September 2027.",
  say2: "I also know networking, thanks to the Cisco CCNA courses.",
  note2: "Networking fundamentals, switching, routing, wireless, security and automation. Certificates earned in 2023 and 2024.",
  note3: "Available now for part-time work, internships or seasonal work. Full-time after graduation.",
  skillsTitle: "Skills",
  skills: "Java, JavaScript, Python, SQL, HTML, CSS, React\u00a0Native, C\u00a0and\u00a0C++.",
  tongues: "Italian (native), English (basic)",
  jobTitle: "Work",
  jobName: "Waiter, Chalet Dei Gourmet",
  jobWhat: "Two summer seasons in a fast-paced restaurant, with table service, order-taking and customer support. I learned to work in a team, communicate and handle pressure.",
  jobWhen: "August and September, 2024 and 2025",

  /* Progetti */
  p1What: "A Windows and Linux app that keeps events, deadlines and reminders in one calendar. Reminders arrive even when the window is closed, and the data stays on your computer.",
  p1Note: "2026. TypeScript, Electron, React and SQLite. Interface in Italian.",
  p1More: "More about Calendario",
  lockedTitle: "Page locked",
  lockedText: "The code for Calendario isn’t public.",
  close: "Close",
  p2What: "A party card game for adults, for 2 to 25 players sharing one phone. Each turn you draw a dare, and whoever fails it gets a penalty. It opens in the browser and can be installed as an app.",
  p2Note: "2026. HTML, CSS and JavaScript, no libraries. Works offline too. Interface in Italian.",
  p2Code: "Code on GitHub",

  /* Testi comuni alle pagine dei progetti */
  backWork: "Back to projects",
  builtTitle: "How it’s built",
  writeTitle: "Get in touch",
  writeMail: "Write to info@mattts.it",

  /* Pagina di Calendario (calendario.html) */
  calSay: "A desktop app that keeps your events in one calendar. The data stays on your computer and isn’t synced with other devices.",
  calNote: "2026. TypeScript, Electron, React, FullCalendar and SQLite. Interface in Italian.",
  calDoesTitle: "What it does",
  calDoes: "The home screen shows today’s and tomorrow’s events. The calendar can be viewed by month, week or day.",
  calDoesNote: "At midnight the home screen updates by itself.",
  calEdit: "Double-click a day or a time to create an event, with a title and an optional description. Drag it to move it, or pull its edge to change how long it lasts.",
  calEditNote: "Click an event to edit or delete it. The app asks for confirmation before deleting.",
  calNotes: "There’s a notepad too: the first line is the title, and the text saves itself as you type.",
  calNotesNote: "In the Windows version.",
  calTray: "After you close the window, the app keeps running in the system tray, and you can reopen it from there.",
  calTrayNote: "If you start it a second time, the window that’s already open comes to the front.",
  calBuilt: "The code has three parts: the main process, which handles the window and the database, the React interface, and a secure bridge between them.",
  calBuiltNote: "The interface doesn’t touch any files: through the bridge it can only ask for specific operations, such as reading, saving or deleting an event.",
  calData: "Events are saved in an SQLite database on your computer. When the app is updated, the database adapts to the new version and the data is kept.",
  calDataNote: "No account, and no data sent online.",
  calTests: "TypeScript checks the types before every build, and automated tests verify the date and time calculations.",
  calTestsNote: "The calendar uses the FullCalendar library.",
  calCustom: "The app can be adapted to your needs: wording, colours, the details saved for each event, new screens and new features.",
  calCustomNote: "For example, for a business’s bookings, shifts or deadlines.",
  calWrite: "Tell me how you’d use it, on which computer, and what you’d like to change.",

  /* Studi */
  degreeName: "Computer Science and Software Production Technologies",
  degreeWhere: "BSc, University of Bari Aldo Moro",
  degreeWhen: "In progress, expected September 2027",
  diplomaName: "Technical high school diploma",
  diplomaWhen: "July 2024, grade 84/100",
  ciscoTitle: "Cisco certificates",

  /* Contatti */
  contactSay: "For an interview, an internship or a question, message me on LinkedIn.",
  linkedin: "Open my LinkedIn profile",
  githubSay: "The code of my projects is on GitHub.",
  github: "Open my GitHub profile",
  githubNote: "A desktop app, a browser game and the code of this site."
};
