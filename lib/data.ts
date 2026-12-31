export const profile = {
  name: "Karen Agus Welas",
  initials: "KAW",
  headline: "Karen Agus Welas, informatics student, freelance web developer, and content creator.",
  bio: "Informatics student at UIN Sunan Gunung Djati Bandung with a passion for technology, cybersecurity, public relations, and financial markets. Open to work and freelance projects.",
  about: [
    "I'm an informatics student at UIN Sunan Gunung Djati Bandung and a freelance web developer, currently building POS systems for small businesses (UMKM).",
    "I have been handling organizational tasks, team coordination, and public engagement since high school. Today I serve as a brand and campus ambassador for several platforms while creating content and writing.",
    "My background spans cybersecurity analysis, creative media production, and market analysis.",
  ],
  skills: ["HTML", "CSS", "JavaScript", "Tailwind CSS", "PHP", "Python", "Java", "MySQL", "Firebase", "Git", "GitHub", "Linux", "VS Code", "Canva", "Image Editing", "Social Media"],
};

export const socials = [
  { label: "GitHub", url: "https://github.com/karenarchives" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/karenaguswelas/" },
  { label: "Instagram", url: "https://www.instagram.com/itsme.rensz" },
  { label: "YouTube", url: "https://www.youtube.com/@scubachannel1" },
  { label: "TikTok", url: "https://www.tiktok.com/@karen.archives" },
  { label: "X", url: "https://x.com/renzbaiter" },
  { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61596754617528" },
  { label: "Linktree", url: "https://linktr.ee/punyaren" },
  { label: "Saweria", url: "https://saweria.co/scubachannel1" },
  { label: "Email", url: "mailto:karenagusw@gmail.com" },
];

const x = (role: string, place: string, period: string, desc = "") => ({ role, place, period, desc });

export const experiences = [
  x("Freelance Web Developer", "Bandung", "Present", "Building websites and POS systems for small businesses."),
  x("Cybersecurity Analyst", "Dewan Kerja Cabang Kabupaten Ciamis", "Apr 2026 - Present"),
  x("Content Creator", "Instagram", "Dec 2018 - Present", "Content strategy experiments, audience performance analysis, and consistent content creation."),
  x("Social Media Manager", "P3RI Salman ITB 1447 H", "Feb 2026 - Jun 2026"),
  x("Secretary I, Scouting Committees", "Ambalan Teuku Umar - Cut Nyak Dien, SMAN 1 Lakbok", "2025", "Secretary for the joint training before Indonesia's 80th Independence Day, the Penegak deliberation (Musyawarah Penegak), and the TKK inauguration."),
];

export const ambassadors = [
  x("Google Student Ambassador", "Google", "Sep 2026 - Present"),
  x("Ambassador", "MySkill", "Aug 2026 - Present"),
  x("Ambassador", "AIESEC in Indonesia", "Sep 2026 - Present"),
  x("Ambassador", "Tribunnews", "Sep 2026 - Present"),
  x("Ambassador", "Indonesia Youth Coalition to Climate Actions", "Sep 2026 - Present"),
  x("Ambassador", "Photomatics Group", "Sep 2026 - Present"),
  x("Ambassador", "AwareMind Indonesia", "Sep 2026 - Present"),
];

export const organizations = [
  x("Member", "Korps Relawan Salman ITB (KORSA)", "Nov 2026 - Present"),
  x("Member", "Himpunan Mahasiswa Islam", "Nov 2026 - Present"),
  x("Member", "Reklamasa ITB", "Oct 2026 - Present"),
  x("Activist", "Salman Spiritual Camp", "Sep 2026 - Present"),
  x("Activist", "Institut Teknologi Bandung (ITB)", "Sep 2026 - Present"),
  x("Secretary", "Dewan Kerja Ranting Lakbok", "Jan 2024 - Present"),
  x("Secretary", "Praja Muda Karana (Scouts)", "Jan 2024 - Dec 2025"),
  x("Member", "Student Council (OSIS)", "Jan 2024 - Dec 2025"),
  x("Coach", "Flag Hoisting Troop (Paskibra)", "Aug 2025"),
  x("Member", "Flag Hoisting Troop (Paskibra)", "Aug 2024"),
];

export const education = [
  x("Informatics", "UIN Sunan Gunung Djati Bandung", "Aug 2026 - 2030"),
  x("Biological and Physical Sciences", "SMA Negeri 1 Lakbok", "Jul 2023 - Jul 2026"),
];

export const certifications = [
  "AI Foundations",
  "Getting Started with Java Programming",
  "Learning Cloud Fundamentals and Gen AI on AWS",
  "Spec-Driven Development with Kiro",
  "Learning the Basics of Project Management",
  "Git and GitHub specialization (MySkill)",
  "Troubleshooting & Debugging specialization (MySkill)",
  "AI for Work Productivity (MySkill)",
  "Intro to Business Development (MySkill)",
  "VLOOKUP/HLOOKUP and Index Match (MySkill)",
  "IELTS Test Preparation (MySkill)",
];

const gh = "https://github.com/karenarchives/";
const p = (repo: string, title: string, tech: string, desc: string, url = "") => ({ title, tech, desc, url, repo: gh + repo });

export const projects = [
  p("TaskoraSpace", "TaskoraSpace", "PHP, MySQL", "Task and deadline manager for UIN SGD Bandung students, with a class calendar, focus sessions, and a chatbot.", "https://taskoraspace.page.gd/?i=1"),
  p("kedai-kopi", "Kedai Kopi", "Laravel, PHP", "A coffee shop website deployed on Vercel.", "https://kedai-kopi-hnll.vercel.app/"),
  p("ZakatinSGD-Website", "ZakatinSGD Web", "PHP, MySQL", "Zakat management system with online receipt verification.", "https://zakatinajasgd.my.id/"),
  p("ZakatinSGD-CPP", "ZakatinSGD Desktop", "C++, MySQL", "Calculates zakat, records funds, ranks recipients by priority, and generates receipts."),
  p("Famousda", "Famousda", "HTML, CSS, JavaScript", "Class website with student profiles, a gallery, a music player, and mini games.", "https://karenarchives.github.io/Famousda/"),
  p("SimpleCalculatorApp", "Simple Calculator", "Kotlin, Jetpack Compose", "Android calculator with the four basic operations and light and dark themes.", "https://karenarchives.github.io/SimpleCalculatorApp/"),
  p("taskoraexe", "Taskora.exe", "Windows", "Opens the Taskora web app in its own window on Windows."),
  p("SebuahKata", "Sebuah Kata", "HTML", "A 2026 memories page with an aurora and mountain backdrop.", "https://sebuahkata.vercel.app"),
  p("Pacman-Game", "Pacman Game", "TypeScript", "Turns a GitHub contribution graph into an arcade animation. Based on pacman-contribution-graph by abozanona.", "https://karenarchives.github.io/Pacman-Game/"),
];
