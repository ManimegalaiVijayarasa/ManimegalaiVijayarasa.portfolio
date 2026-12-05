window.PORTFOLIO_DATA = (() => {
const PROFILE = {
  name: "Manimegalai Vijayarasa",
  shortName: "Manimegalai V.",
  initials: "MV",
  avatar: "assets/profile.jpg?v=4",
  role: "Information Technology Undergraduate",
  seeking: "Software Engineering & IT Internship",
  university: "University of Vavuniya, Sri Lanka",
  degree: "BSc (Hons) in Information Technology",
  year: "4th Year Undergraduate",
  cgpa: "3.4 / 4.0",
  location: "Jaffna, Sri Lanka",
  fullAddress: "Mandan, Karanavai West, Karaveddy, Jaffna, Sri Lanka",
  phone: "+94 77 663 9949",
  phoneRaw: "+94776639949",
  email: "megala0902@gmail.com",
  linkedin: "https://www.linkedin.com/in/manimegalai-vijayarasa",
  linkedinLabel: "linkedin.com/in/manimegalai-vijayarasa",
  github: "https://github.com/ManimegalaiVijayarasa",
  githubLabel: "github.com/ManimegalaiVijayarasa",
  statement:
    "Motivated and enthusiastic Information Technology undergraduate with a strong foundation in software development, programming, and database management. Experienced in building academic and individual applications across mobile, web, AI-assisted systems, and desktop software—passionate about learning new tools, solving real-world problems, and contributing to production engineering teams."
};

const HIGHLIGHTS = [
  { label: "Current CGPA", value: "3.4 / 4.0", detail: "BSc (Hons) IT · 4th Year" },
  { label: "Delivered Projects", value: "04", detail: "AI Mobile, Web MIS, Native & C#" },
  { label: "IEEE Xtreme", value: "2x", detail: "17.0 (2023) & 18.0 (2024)" },
  { label: "G.C.E. O/L", value: "8A · 1B", detail: "Distinctions incl. Math, Sci, Eng" }
];

const PROJECTS = [
  {
    id: "myunipal",
    code: "IT3162",
    type: "Group Project",
    category: "AI & Mobile",
    period: "Aug 2025 – Jan 2026",
    title: "MyUniPal — University AI Assistant",
    subtitle: "AI-powered academic & administrative companion for the University of Vavuniya",
    summary:
      "Designed to centralize and streamline essential university services for students and administrators—combining GPA analytics, voice and intent-based AI queries, and automated feedback intelligence.",
    features: [
      "Interactive GPA calculation engine for academic planning and semester forecasting.",
      "Smart GPA advisory insights tailored from calculated student performance results.",
      "Voice and intent-based query handling for fast, accessible university information lookup.",
      "Anonymous student feedback submission channel through the mobile interface.",
      "Administrator dashboard to receive and review AI-generated feedback reports and analytics."
    ],
    technologies: ["React Native", "Node.js", "Firebase", "Pinecone", "GroqAI API"],
    visualType: "ai-assistant",
    accent: "#FB7185",
    screenshot: "",
    repoUrl: "https://github.com/ManimegalaiVijayarasa/MyUniPal",
    demoUrl: ""
  },
  {
    id: "movie-discovery",
    code: "IT3133",
    type: "Individual Project",
    category: "Mobile",
    period: "May 2025 – June 2025",
    title: "Movie Discovery Mobile App",
    subtitle: "Cross-platform React Native film discovery experience with multilingual & theme support",
    summary:
      "Built end-to-end as an individual mobile engineering project featuring real-time film search, persistent personal ratings, authentication, and fluid onboarding animations.",
    features: [
      "Secure user registration and sign-in backed by Firebase Authentication.",
      "Movie browsing, search filtering, detailed film pages, and a 5-star rating system.",
      "Offline-friendly local persistence of movie ratings using AsyncStorage.",
      "Dynamic Dark & Light theme switching alongside multilingual interface support.",
      "Polished animated onboarding experience built with Expo Router and Lottie."
    ],
    technologies: [
      "React Native",
      "TypeScript",
      "JavaScript",
      "Firebase",
      "AsyncStorage",
      "Expo Router",
      "Lottie"
    ],
    visualType: "mobile-cinema",
    accent: "#2DD4BF",
    screenshot: "",
    repoUrl: "https://github.com/ManimegalaiVijayarasa/movie-discovery-mobile-application",
    demoUrl: ""
  },
  {
    id: "course-registration",
    code: "IT2212",
    type: "Group Project",
    category: "Full-Stack Web",
    period: "Apr 2025 – June 2025",
    title: "Course Registration & MIS Platform",
    subtitle: "Multi-faculty semester enrollment workflow with approval pipelines & analytics",
    summary:
      "Web-based Management Information System enabling students across faculties to enroll in semester courses under structured instructor/admin approval with full audit visibility.",
    features: [
      "Dedicated Student Registration Portal supporting multi-faculty course selection.",
      "Role-based Course Enrollment Approval workflow for instructors and administrators.",
      "Comprehensive Admin Panel with interactive Chart.js analytics and reporting.",
      "Real-time notifications, status alerts, and immutable Audit Logs for governance.",
      "Stateless JWT authentication backed by a Node.js and MongoDB REST architecture."
    ],
    technologies: ["React", "Node.js", "MongoDB", "JWT", "Chart.js"],
    visualType: "web-analytics",
    accent: "#60A5FA",
    screenshot: "",
    repoUrl: "https://github.com/ManimegalaiVijayarasa/my-project",
    demoUrl: ""
  },
  {
    id: "spaceshoot-game",
    code: "IT2143",
    type: "Group Project",
    category: "Desktop & Game",
    period: "Sept 2024 – Jan 2025",
    title: "SpaceShoot 2D Arcade Game",
    subtitle: "Desktop 2D space shooter engineered in C# WinForms with SQL Server integration",
    summary:
      "Interactive 2D arcade game implementing real-time game loop mechanics, enemy waves, munitions systems, audio integration, and persistent score tracking.",
    features: [
      "Responsive player ship movement, projectile firing, collision detection, and goal progression.",
      "Multiple enemy types with distinct movement and attack patterns.",
      "Dynamic scrolling space background paired with player munitions management.",
      "Integrated sound effects via Windows Media Player and data persistence in SQL Server."
    ],
    technologies: ["C#", "WinForms", "SQL Server", "Windows Media Player", ".NET Framework"],
    visualType: "arcade-game",
    accent: "#F472B6",
    screenshot: "",
    repoUrl: "",
    demoUrl: ""
  }
];

const SKILL_GROUPS = [
  {
    group: "Languages",
    items: ["C", "C++", "C#", "Java", "Python", "JavaScript", "TypeScript", "PHP"]
  },
  {
    group: "Frontend & Mobile",
    items: ["HTML", "CSS", "React", "React Native", "Expo Router", "Lottie", "Chart.js"]
  },
  {
    group: "Backend & Frameworks",
    items: ["Node.js", "ASP.NET Core", "Spring Boot", ".NET Framework", "WinForms", "JWT"]
  },
  {
    group: "Databases & AI",
    items: ["MySQL", "MongoDB", "Firebase", "SQL Server", "AsyncStorage", "Pinecone", "GroqAI API"]
  },
  {
    group: "Tools & Systems",
    items: ["Visual Studio", "Visual Studio Code", "IntelliJ IDEA", "Git", "GitHub", "Postman", "Shell Scripting", "Linux"]
  }
];

const SOFT_SKILLS = [
  "Communication",
  "Teamwork & Collaboration",
  "Problem-Solving",
  "Time Management",
  "Adaptability",
  "Quick Learning",
  "Critical Thinking"
];

const EDUCATION = [
  {
    institution: "University of Vavuniya, Sri Lanka",
    credential: "BSc (Hons) in Information Technology",
    period: "Sep 2023 – Present",
    badge: "4th Year · CGPA 3.4 / 4.0",
    details:
      "Comprehensive honours curriculum spanning algorithms, systems engineering, databases, and applied machine learning.",
    modules: [
      "Principles of Object Oriented Programming",
      "Data Structures and Algorithms",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
      "Database Systems",
      "Computer Graphics",
      "Data Science",
      "Machine Learning"
    ]
  },
  {
    institution: "G.C.E. Advanced Level Examination",
    credential: "Physical Science Stream",
    period: "2021",
    badge: "Combined Maths B · Physics C · Chemistry C",
    details: "Strong analytical and mathematical foundation supporting computer science and algorithmic problem-solving."
  },
  {
    institution: "G.C.E. Ordinary Level Examination",
    credential: "National Secondary Qualification",
    period: "2017",
    badge: "8 A's · 1 B",
    details: "Distinctions across core subjects including Mathematics, Science, and English."
  }
];

const ACHIEVEMENTS = [
  {
    title: "IEEE Xtreme 18.0 — Global 24-Hour Programming Competition",
    role: "Participant",
    year: "2024",
    description: "Collaborated under intense 24-hour algorithmic problem-solving conditions in IEEE's global competitive coding challenge."
  },
  {
    title: "IEEE Xtreme 17.0 — Global 24-Hour Programming Competition",
    role: "Participant",
    year: "2023",
    description: "Competed in algorithmic coding challenges focusing on data structures, logic, and rapid debugging."
  }
];

const CERTIFICATIONS = [
  {
    issuer: "CISCO Networking Academy",
    items: ["JavaScript Essentials 1", "JavaScript Essentials 2"]
  },
  {
    issuer: "Sololearn",
    items: ["Introduction to SQL", "SQL Intermediate"]
  }
];

return {
  PROFILE,
  HIGHLIGHTS,
  PROJECTS,
  SKILL_GROUPS,
  SOFT_SKILLS,
  EDUCATION,
  ACHIEVEMENTS,
  CERTIFICATIONS
};
})();
