// ✏️  EDIT THIS FILE to personalise the whole site.
export const profile = {
  name: "James Kiven Burce",
  brand: "kiven.dev", // logo text in the navbar
  status: "Open to internships", // badge above your name; "" hides it
  headline: "3rd Year IT Student | Aspiring Full-Stack Developer",
  intro:
    "An Information Technology student passionate about building modern web applications, exploring emerging technologies, and transforming ideas into functional digital experiences.",
  tagline: "Building ideas into meaningful digital experiences.",
  photo: "/images/profile.webp", // large portrait in the hero
  avatar: "/images/avatar.webp", // small square crop for the navbar and footer
  resume: "/resume.pdf", // the button appears once client/public/resume.pdf exists
  startYear: 2024, // used to compute "Years of Learning"
  email: "jameskivenburce0@gmail.com",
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
    "My goal is to grow into a full-stack software engineer who ships reliable, well-designed products, and I'm looking for internships and learning opportunities that help me get there.",
  ],
  interests: [
    "Full-stack web development",
    "Database design",
    "Mobile apps",
    "Emerging technologies",
  ],
  goals: [
    "Land an internship in software development",
    "Build and deploy production-ready apps",
    "Deepen backend and database skills",
  ],
};

// icon keys map to components in components/techIcons.js
// orbit: "outer" or "inner" puts the logo on that ring around your photo
export const skillGroups = [
  {
    title: "Frontend Development",
    items: [
      { name: "HTML5", icon: "html", orbit: "inner" },
      { name: "CSS3", icon: "css", orbit: "inner" },
      { name: "JavaScript", icon: "js", orbit: "outer" },
      { name: "React.js", icon: "react", orbit: "outer" },
      { name: "Tailwind CSS", icon: "tailwind", orbit: "outer" },
    ],
  },
  {
    title: "Backend Development",
    items: [
      { name: "Node.js", icon: "node", orbit: "outer" },
      { name: "Express.js", icon: "express", orbit: "inner" },
      { name: "REST APIs", icon: "api" },
    ],
  },
  {
    title: "Database Management",
    items: [
      { name: "PostgreSQL", icon: "postgres", orbit: "outer" },
      { name: "Supabase", icon: "supabase", orbit: "inner" },
    ],
  },
  {
    title: "Tools & Environment",
    items: [
      { name: "Git", icon: "git", orbit: "outer" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
];

// Leave github/demo/image as "" until real ones exist. Empty values are hidden.
export const projects = [
  {
    id: "tindaflow",
    name: "TindaFlow",
    summary:
      "A point-of-sale, inventory and customer credit (utang) system for Filipino sari-sari stores. Built solo and used by a real store.",
    details:
      "A sari-sari store has to track more than sales: who owes what, which items are running out, and who was at the counter. TindaFlow keeps all of it in one place. Owners see sales, estimated profit and stock, while cashiers get their own sign-in with only the tools they need. Sales made without internet are saved on the device and uploaded later. I built every part of it myself, from the interface to the database. To look around without an account, choose “Try the demo” on the site.",
    stack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Supabase",
    ],
    features: [
      "Checkout with barcode scanning, cash and e-wallet payments",
      "Offline sales that upload once internet is back",
      "Utang balances and partial payments per customer",
      "Separate owner and cashier accounts, with shifts and alerts",
      "Stock and expiry tracking, plus PDF and Excel sales reports",
    ],
    image: "/images/projects/tindaflow-sell.webp",
    imageMobile: "/images/projects/tindaflow-utang.webp", // optional
    github: "https://github.com/vskib/tindahan_frontend",
    demo: "https://tindaflow.vercel.app/",
  },
  {
    id: "arachnex",
    name: "ARACHNEX",
    summary:
      "A private, invitation-only map for families and close friends. Each person decides who can see their location, and when.",
    details:
      "Location sharing should not mean being tracked. In ARACHNEX you join small groups called circles, and sharing starts switched off in each one. People can share, pause or stop whenever they like, and only their latest location is kept, never a history. Access rules are enforced in the database itself, so someone who leaves a circle or stops sharing disappears from the map right away. It runs in the browser and can be installed on a phone or computer.",
    stack: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "PostGIS",
      "MapLibre",
    ],
    features: [
      "Live map of everyone who is sharing with your circle",
      "Share, pause or stop separately for each circle",
      "Invitations by link or code, with expiry and use limits",
      "SOS alerts that show who in the circle has seen them",
      "Safety threads that alert your circle if you don't arrive on time",
    ],
    image: "/images/projects/arachnex-landing.webp",
    imageMobile: "/images/projects/arachnex-phone.webp",
    github: "",
    demo: "https://arachnex.vercel.app/",
  },
];

export const education = {
  degree: "Bachelor of Science in Information Technology",
  school: "Naga College Foundation, Inc.",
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
      issuerUrl: "https://eastwest-lms.com/",
    },
  ],
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "About Me", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
