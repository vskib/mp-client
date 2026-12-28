// ✏️  EDIT THIS FILE to personalise the whole site.
export const profile = {
  name: "James Kiven Burce",
  brand: "devkib", // logo text in the navbar
  status: "", // badge above your name; "" hides it
  headline: "3rd Year IT Student | Aspiring Web Developer",
  intro:
    "An Information Technology student passionate about building modern web applications, exploring emerging technologies, and transforming ideas into functional digital experiences.",
  tagline: "Building ideas into meaningful digital experiences.",
  roles: ["3rd-Year IT Student", "Aspiring Web Developer", "Web App Builder"], // rotate under your name
  photo: "/images/profile.webp", // large portrait in the hero
  avatar: "/images/avatar.webp", // small square crop for the navbar and footer
  resume: "/resume.pdf", // the button appears once client/public/resume.pdf exists
  email: "iamdevkib@yahoo.com",
  location: "Philippines",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/vskib", icon: "github" },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/kib05",
    icon: "linkedin",
  },
  {
    label: "Facebook",
    href: "https://facebook.com/bikswonkenoon",
    icon: "facebook",
  },
];

export const about = {
  headline: "A student builder who learns by shipping.",
  paragraphs: [
    "I'm a Bachelor of Science in Information Technology student who enjoys turning everyday problems into working software. I like understanding how a system fits together, from the interface a person taps to the database behind it.",
    "Right now I'm building my foundation in web development, databases, and API design, and practising by building small, practical tools for real use cases such as retail operations and sports.",
    "My goal is to grow into a web developer who ships fast, reliable and well-designed web apps, and I'm looking for internships and learning opportunities that help me get there.",
  ],
  interests: [
    "Web development",
    "Database design",
    "Installable web apps (PWAs)",
    "Emerging technologies",
  ],
  goals: [
    "Land a web development internship",
    "Build and deploy production-ready web apps",
    "Deepen my frontend, API and database skills",
  ],
};

// icon keys map to components in components/techIcons.js
// stack: this tool's name in the projects' stack lists, so it can show where it was used
export const skillGroups = [
  {
    title: "Frontend",
    items: [
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "JavaScript", icon: "js" },
      { name: "React.js", icon: "react", stack: "React" },
      { name: "Tailwind CSS", icon: "tailwind", stack: "Tailwind CSS" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "node", stack: "Node.js" },
      { name: "Express.js", icon: "express", stack: "Express" },
      { name: "REST APIs", icon: "api" },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "PostgreSQL", icon: "postgres", stack: "PostgreSQL" },
      { name: "Supabase", icon: "supabase", stack: "Supabase" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
];

// Leave github/demo/image as "" until real ones exist. Empty values are hidden.
// accent is the colour behind the project's screenshots. The first 4 features show on the card.
// The buttons above the projects. Each project lists the ones it belongs to in "tags".
export const projectFilters = [
  { id: "all", label: "All" },
  { id: "web", label: "Web" },
  { id: "mobile", label: "Mobile" },
  { id: "offline", label: "Works offline" },
];

export const projects = [
  {
    id: "tindaflow",
    kind: "Web app",
    tags: ["web", "offline"],
    name: "TindaFlow",
    accent: "#0A7F50",
    summary:
      "A point-of-sale and store manager for Filipino sari-sari stores. Sales, stock, customer credit (utang) and cash in one app that keeps selling without internet. Built solo and used by a real store.",
    details:
      "A sari-sari store has to track more than sales: who owes what, which items are about to expire, and whether the cash in the drawer matches the day. TindaFlow keeps all of it in one place. Owners see sales, estimated profit, stock and alerts about what their cashiers did, while cashiers get their own sign-in with only the tools they need. Sales and utang payments made without internet wait on the device and upload later. To look around without an account, choose “Try the demo” on the site, as an owner or as a cashier.",
    stack: [
      "React",
      "Tailwind CSS",
      "daisyUI",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
      "Motion",
    ],
    features: [
      "Checkout with barcode scanning, cash, GCash and Maya",
      "Sells without internet and syncs when it's back",
      "Utang balances, partial payments and credit limits",
      "Stock tracking, with items close to expiry shown first",
      "Owner and cashier accounts, with store hours and owner alerts",
      "Opening cash and end-of-day count of coins and bills",
      "Undo for removed items and cleared orders",
      "Sales reports in PDF and Excel, plus a full backup download",
    ],
    // optional: extra sections shown in the project's dialog
    caseStudy: [
      {
        title: "The problem",
        body: "A store can't stop selling because the signal dropped. A checkout that waits for the server means a customer standing at the counter and a sale that might never get recorded.",
      },
      {
        title: "The hard part",
        body: "Saving a sale offline is easy. Uploading it exactly once is not: the connection can die after the server saved the sale but before the phone hears back, so a naive retry records the same sale twice and throws off stock, cash and utang.",
      },
      {
        title: "How I solved it",
        body: "Every sale carries an idempotency key, so the server saves it once however many times it is sent. Each waiting sale gets its own storage entry, so two open tabs can't overwrite each other. Sales upload before utang payments, because a payment may be for credit that is still waiting on the device.",
      },
      {
        title: "When it still fails",
        body: "Not every error should be retried. No internet or a busy server means try again later. A clear rejection from the server is kept and shown to the cashier, so a person decides what happens to it and no sale silently disappears.",
      },
    ],
    image: "/images/projects/tindaflow-sell.webp",
    imageMobile: "/images/projects/tindaflow-utang.webp", // optional
    github: "https://github.com/vskib/sarisari_pos_frontend",
    demo: "https://tindaflow.vercel.app/",
  },
  {
    id: "diamond-hitters",
    kind: "Web app",
    tags: ["web"],
    name: "Diamond Hitters",
    accent: "#0047AB",
    summary:
      "Tournament registration, live brackets and scoring for a volleyball organization. Teams sign up and pay, organizers run game day, and players see when they play next.",
    details:
      "Running a volleyball tournament means tracking sign-ups, payments, courts and scores all at once. Diamond Hitters puts them on one site. Teams register and pay with GCash or cash, and an organizer approves them. On game day, organizers check teams in by scanning their QR tickets, and scorekeepers tap points into a full-screen scoreboard. Players enter their tracking code to see their next match, their results and their road to the final. The live demo opens a sample tournament, so you can look around without an account.",
    stack: ["React", "Tailwind CSS", "Supabase", "Motion", "Three.js"],
    features: [
      "Team registration with GCash receipts or cash",
      "Live brackets and one schedule across courts",
      "Scoring that keeps points on weak Wi-Fi and counts each once",
      "QR tickets for checking in teams",
      "Waitlists, forfeits, awards and player stats",
      "Shuffle Game, which draws teams from single players",
    ],
    image: "/images/projects/diamond-hitters-wide.webp",
    imageMobile: "/images/projects/diamond-hitters-phone.webp",
    imageNote: "Sample data shown", // optional: a line under the details
    github: "https://github.com/vskib/diahitters",
    demo: "https://diahittersofficial.vercel.app/demo",
  },
  {
    id: "arachnex",
    kind: "Web and Android",
    tags: ["web", "mobile"],
    name: "ARACHNEX",
    accent: "#D11F33",
    summary:
      "A private safety app for family and close friends. See your people, know they arrived, and reach them in one press when something's wrong. Runs on the web and on Android.",
    details:
      "Location sharing should not mean being tracked. In ARACHNEX you join small invitation-only groups called circles, and each person decides who can see them and when. Only the latest location is kept, never a history, and the access rules are enforced in the database itself with row-level security. On top of the live map there are SOS alerts, saved places that tell a circle when you arrive or leave, and safety threads for trips home. It installs as a PWA or as an Android app, with push notifications for alerts when the app is closed.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "PostGIS",
      "MapLibre",
      "Capacitor",
    ],
    features: [
      "Live map with share, pause or stop for each circle",
      "One-press SOS alerts to the people in your circle",
      "Safety threads for letting your circle know you got home",
      "Saved places with optional arrive and leave updates",
      "Invitations by link or code, with expiry and use limits",
      "Push notifications on the web and in the Android app",
    ],
    image: "/images/projects/arachnex-landing.webp",
    imageMobile: "/images/projects/arachnex-phone.webp",
    github: "https://github.com/vskib/arachnex",
    demo: "https://arachnex.vercel.app/",
  },
  {
    id: "lys", // the app's first name, kept so that shared links (?project=lys) still work
    kind: "Installable web app",
    tags: ["web", "offline"],
    name: "Loaf",
    accent: "#A03E00",
    summary:
      "A daily budget app that shows how much you can still spend each day so your money lasts, even when it arrives in uneven amounts on unknown days.",
    details:
      "Most budget apps expect a fixed income on a fixed date. Loaf is for money that comes in uneven amounts on unknown days. You log money when it arrives and pick the day it has to last until, and the app holds back bills and savings and works out what is safe to spend today. It draws the days ahead as slices of bread, and today's slice gets eaten as you spend. You can also chat with a cat in plain words, to log an expense or to ask where the money went and whether it will last. It works offline, needs no account, and keeps every record on the phone, with backups you can protect with a password.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Dexie",
      "Motion",
      "Vite PWA",
    ],
    features: [
      "A daily amount that adjusts to spending, bills and savings",
      "More for school days and less for free days",
      "Cash, GCash, Maya and bank accounts, for spending or savings",
      "Log expenses and ask about your money by chatting with a cat",
      "Insights on spending and how long the money should last",
      "Utang, savings goals and bills coming up",
      "Works offline, with a PIN lock and password-protected backups",
      "Streaks, and outfits for Luna, Yuki and Sumi, the app's cats",
    ],
    image: "/images/projects/loaf-wide.webp",
    imageMobile: "/images/projects/loaf-phone.webp",
    github: "https://github.com/vskib/dailyloaf",
    demo: "https://vskib.github.io/dailyloaf/",
  },
  {
    id: "charrette",
    kind: "Android app",
    tags: ["mobile", "offline"],
    name: "Charrette",
    accent: "#B04125",
    summary:
      "An Android app for architecture students that keeps a studio project in one place, from the first site visit to the final plates. The main tools work without internet.",
    details:
      "In architecture, a charrette is the intense push to finish a design before the deadline. The app organizes that push: what must be submitted, what was found on the site, and how the sun moves over it. Plates, site notes and the sun study belong to the same project and are stored on the phone, so weak or no signal on site doesn't stop the work. No account is needed; one is only used for the optional cloud backup of text data.",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "NativeWind",
      "SQLite",
      "Supabase",
      "MapLibre",
    ],
    features: [
      "Plate checklists, deadlines and print-time reminders",
      "Site journal with photos, voice notes, sketches and notes",
      "Sun path and shadow direction for any place, date and time",
      "Camera view of the sun's path while on the site",
      "Draw arrows, dimensions and labels on site photos",
      "Map of site entries, and a site analysis sheet to share",
      "Backup file with everything, plus optional cloud backup of text",
    ],
    image: "/images/projects/charrette-screens.webp",
    imageMobile: "/images/projects/charrette-sun.webp",
    github: "https://github.com/vskib/charrete",
    demo: "",
  },
  {
    id: "tala-banga",
    kind: "Installable web app, in trial",
    tags: ["web", "offline"],
    name: "Tala Banga",
    accent: "#0D7D6C",
    summary:
      "An installable attendance system for Barangay Banga, with QR ID cards, PIN-verified clock-ins, duty schedules and attendance reports.",
    details:
      "Tala Banga is an installable, offline-capable attendance app built for Barangay Banga in Tinambac. Staff clock in by scanning personalized QR cards and entering a PIN; officers manage people, duty schedules, daily attendance and monthly Form 48 DTRs. The station can keep recording locally after the first online visit. It is still in trial and is not ready for real records: sign-in, approvals, server backups and key DTR cases have not yet been fully validated.",
    stack: [
      "React",
      "TypeScript",
      "Dexie",
      "Supabase",
      "Vite PWA",
      "QR Scanner",
      "jsPDF",
    ],
    features: [
      "Personalized QR ID cards with PIN-protected clock-ins",
      "Works offline after the app's first online visit",
      "Duty schedules and daily on-time, late, absent and missing-time views",
      "Monthly attendance reports as CSC Form 48 PDFs",
      "Append-only attendance log with a record integrity check",
    ],
    image: "/images/projects/tala-banga-preview.png",
    github: "",
    demo: "https://talabanga.vercel.app",
  },
];

export const education = {
  degree: "Bachelor of Science in Information Technology",
  school: "Naga College Foundation, Inc.",
  seal: "/images/ncf-seal.webp", // on the lanyard and ID card
  lanyard: "NAGA COLLEGE FOUNDATION",
  period: "2024–2028",
  status: "Currently enrolled",

  coursework: [],

  achievements: [
    "Dean's Lister – 1st Semester, 1st Year",
    "Dean's Lister – 2nd Semester, 1st Year",
    "Dean's Lister – 2nd Semester, 2nd Year",
  ],

  certifications: [
    {
      name: "Certified Data Science Associate (CDSA)",
      issuer: "East West International Educational Specialists, Inc.",
      date: "August 25, 2026",
      credentialUrl: "", // link to your own certificate, if you have one
      issuerUrl: "",
    },
  ],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
