/* =========================================================
   CONTENT: all the words on the home page live here.
   - Text goes inside "quotes". Items in a list end with a comma.
   - Delete a project or skill by deleting its { ... } block or line.
   - Reorder sections by reordering "sections" below.
   ========================================================= */

const CONTENT = {
  name: "Muhammad Baber Ali",
  headline: "CS student at FAST-NUCES Lahore. Backend, web, mobile, games, compilers and security.",
  location: "Faisalabad, Pakistan",
  typingWords: ["web apps", "backends", "mobile apps", "games", "compilers", "security tools"], // after "I build"
  status: "Open to internships",

  links: {
    github: "https://github.com/BaberSilver",
    linkedin: "https://www.linkedin.com/in/baber-ali-dev/",
    email: "", // Anyone can see this once the site is online. Leave "" to hide it.
  },

  githubUser: "BaberSilver", // used for the live repository list

  sections: ["about", "projects", "skills", "education", "certificates", "repos", "contact"],

  // Words on the moving strip under the opening.
  ticker: ["Open to internships", "Backend", "Web", "Mobile", "Games", "Compilers", "Security"],

  // The closing section.
  contact: {
    title: "Your move.",
    text: "If you have an internship in any of these areas, I would like to hear about it.",
  },

  // Words and phrases picked out in colour in the About text (write them exactly as they appear).
  highlights: ["FAST-NUCES Lahore", "web apps", "mobile apps", "games", "compiler", "compilers", "ransomware early-warning tool", "internships"],

  about:
    "I am a BS Computer Science student at FAST-NUCES Lahore. I have built web apps with " +
    "React, Next.js and NestJS, mobile apps with Java and React Native, games in C++, Python " +
    "and 8086 Assembly, a compiler for a subset of C, and, with a team, a ransomware " +
    "early-warning tool. I am looking for internships in software development, backend, " +
    "web, mobile, game development, compilers and security.",

  // Filter buttons above the projects: a project is shown if it has one of these tags.
  filters: {
    Web: ["Next.js", "React", "NestJS", "Node.js"],
    Mobile: ["Android", "React Native"],
    Games: ["Game", "Game AI", "DOS"],
    Compilers: ["Compilers"],
    Security: ["Security"],
    Science: ["Simulation"],
  },

  // image: picture on the card (leave it out to show the project's initial instead).
  // demo: path or URL of a playable page (demoLabel changes the button text, default "Play demo").  code: link to the repository.  Either can be left out.
  projects: [
    {
      title: "C-- Compiler and Interpreter",
      year: "2026",
      tags: ["C++", "Compilers"],
      text: "Lexer, LL(1) parser, semantic analysis, three-address code and an interpreter.",
      demo: "demos/compiler/",
      image: "img/compiler.jpg",
      code: "https://github.com/BaberSilver/Compiler_C--",
    },
    {
      title: "Shajra",
      year: "2026",
      tags: ["React", "TypeScript", "PWA", "IndexedDB"],
      text: "A private family registry that works offline and can be installed like an app. Search a name to see how that person is related to you, in English or Urdu. Everything stays on your device.",
      demo: "https://shajra-family.netlify.app",
      demoLabel: "Open app",
      image: "img/shajra.jpg",
      code: "https://github.com/BaberSilver/Shajra",
    },
    {
      title: "2D Fluid Flow Simulator",
      year: "2026",
      tags: ["Fortran", "Simulation"],
      text: "Lattice Boltzmann fluid simulator written in Fortran to learn the language. It shows vortices shedding behind a cylinder, and its Strouhal number of 0.174 is close to the published 0.16 to 0.17. A lid-driven cavity case matches a published reference at one point.",
      demo: "demos/fluid/",
      demoLabel: "Watch video",
      image: "img/fluid.jpg",
      code: "https://github.com/BaberSilver/2D-fluid-flow-simulator",
    },
    {
      title: "Block Drop",
      tags: ["C++17", "SFML", "Game"],
      text: "Falling-block puzzle game with hold, ghost piece, saved games and themes.",
      demo: "demos/blockdrop/",
      image: "img/blockdrop.jpg",
      code: "https://github.com/BaberSilver/Block_Drop",
    },
    {
      title: "Bingo",
      tags: ["C++", "SFML", "Game"],
      text: "Two-player Bingo with a computer opponent, online play and unit tests.",
      demo: "demos/bingo/",
      image: "img/bingo.jpg",
      code: "https://github.com/BaberSilver/Bingo_Game",
    },
    {
      title: "Fences",
      tags: ["Python", "pygame", "Game AI"],
      text: "Board game against a computer that uses minimax with alpha-beta pruning.",
      demo: "demos/fences/",
      image: "img/fences.jpg",
      code: "https://github.com/BaberSilver/Fences-Game",
    },
    {
      title: "Sudoku",
      tags: ["8086 Assembly", "DOS"],
      text: "Sudoku written in Assembly. The demo runs the original program in a DOS emulator.",
      demo: "demos/sudoku/",
      image: "img/sudoku.jpg",
      code: "https://github.com/BaberSilver/SudukoGame",
    },
    {
      title: "Kora: Smart Travel Planning and Assistance System",
      year: "2026",
      tags: ["Next.js", "NestJS", "Supabase"],
      text: "Travel planning and assistance system.",
    },
    {
      title: "RansomSentinel",
      year: "2026",
      tags: ["Python", "Security"],
      text: "Detects ransomware-like file behaviour on Windows, freezes the program and restores files from backups. Team project with Ahmed Nasir and Abdur Rehman, tested in a VM only.",
      code: "https://github.com/BaberSilver/RansomSentinel",
    },
    {
      title: "Car Rental System Website",
      year: "2025 - 2026",
      tags: ["React", "Node.js", "MSSQL"],
      text: "Database-driven car rental website.",
    },
    {
      title: "Furqan: My Quran Companion",
      year: "2026",
      tags: ["Android", "Java", "Firebase", "SQLite", "Gemini API"],
      text: "Android app for reading and listening to the Quran, with tafseer, bookmarks, reading progress and streaks, duas, a prayer guide, a tasbeeh counter, sign-in, and AI-assisted search and verse language analysis.",
    },
    {
      title: "habitTrack",
      tags: ["React Native", "Expo", "SQLite"],
      text: "Habit tracker with routines, streaks, insights and encrypted local storage.",
      code: "https://github.com/BaberSilver/habitTrack",
    },
    {
      title: "Health and Fitness Tracking App",
      year: "2024 - 2025",
      tags: ["C++", "OOP"],
      text: "Console application for tracking health and fitness.",
      code: "https://github.com/BaberSilver/Fitness",
    },
  ],

  skills: {
    "Languages": ["C++", "Java", "Python", "TypeScript / JavaScript", "SQL", "8086 Assembly", "Fortran"],
    "Web and mobile": ["React", "Next.js", "Node.js", "NestJS", "React Native", "Android (Java, XML)"],
    "Data and services": ["MSSQL", "Supabase", "Firebase", "SQLite"],
    "AI and ML (coursework)": ["scikit-learn", "PyTorch", "TensorFlow / Keras", "Pandas"],
    "Core": ["Data structures and algorithms", "Object-oriented programming", "Problem solving"],
    "Tools": ["Git / GitHub", "Figma", "Lucidchart"],
  },

  education: [
    { place: "FAST-NUCES Lahore", what: "BS Computer Science, GPA 3.35 / 4.0", when: "2023 - Present" },
    { place: "Punjab College", what: "Intermediate (ICS-Physics)", when: "2021 - 2023" },
    { place: "Allied School", what: "Matriculation", when: "2017 - 2021" },
  ],

  certificates: [
    {
      name: "Microsoft Office Specialist: Word Associate (Office 2019)",
      url: "https://www.credly.com/badges/44b9916d-0845-44d3-baac-4ec33fbe1821/public_url",
    },
  ],
};
