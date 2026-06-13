export const site = {
  name: "Nivedi Misal",
  headline: "Cybersecurity Engineer & Full-Stack Developer",
  tagline:
    "Building secure applications, AI-powered security tools, and modern web experiences.",
  summary:
    "Computer Engineering student blending cybersecurity, full-stack engineering, Flutter app development, and AI-driven security tooling into polished, production-minded products.",
  githubUsername: "Nivedi-999"
} as const;

export type SectionId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "github"
  | "experience"
  | "resume"
  | "contact";

export const navigation: { label: string; id: SectionId }[] = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Skills", id: "skills" },
  { label: "Projects", id: "projects" },
  { label: "GitHub", id: "github" },
  { label: "Experience", id: "experience" },
  { label: "Resume", id: "resume" },
  { label: "Contact", id: "contact" }
];

export const typingRoles = [
  "Cybersecurity Engineer",
  "Full-Stack Developer",
  "Flutter Developer",
  "AI Security Enthusiast"
];

export const aboutPoints = [
  "Computer Engineering student focused on building secure, scalable systems with a strong product sense.",
  "Experience across cybersecurity, modern web development, Flutter mobile apps, and AI-powered threat analysis.",
  "Comfortable translating security concepts into usable tools for clients, teams, and non-technical stakeholders."
];

export const internship = {
  company: "DeepCytes Cyber Labs, UK (Remote)",
  role: "Cybersecurity Intern",
  period: "Dec 2025 – Present",
  highlights: [
    "Supported threat analysis, phishing simulations, and blue-team style investigations.",
    "Built and tested lightweight security workflows, incident insights, and proof-of-concept tooling.",
    "Collaborated remotely with security-minded teams in a fast-moving internship environment."
  ]
};

export const skills = [
  {
    category: "Frontend",
    items: ["HTML5", "CSS3", "JavaScript", "React.js", "Vite", "Tailwind CSS"]
  },
  {
    category: "Backend",
    items: ["Python", "Node.js", "Express.js", "REST APIs", "SQL"]
  },
  {
    category: "Mobile",
    items: ["Flutter", "Dart"]
  },
  {
    category: "AI / ML",
    items: ["Scikit-learn", "NLP", "Text Classification", "Phishing Detection"]
  },
  {
    category: "Cybersecurity",
    items: ["Threat Simulation", "EDR", "Phishing Analysis", "Blue Team Operations"]
  },
  {
    category: "Tools",
    items: ["Git", "Firebase", "Linux", "PyInstaller"]
  }
] as const;

export type Project = {
  name: string;
  description: string;
  tech: string[];
  details: string;
  bullets: string[];
  outcome: string;
  github?: string;
  accent: string;
};

export const projects: Project[] = [
  {
    name: "Digital Forensic Simulator",
    description:
      "Cross-platform Flutter application simulating real-world forensic investigations including file metadata analysis, evidence recovery, and network log review.",
    tech: ["Flutter", "Dart", "Firebase"],
    details:
      "A polished lab-style interface designed to help learners and teams practice forensic triage with realistic evidence workflows and structured reporting.",
    bullets: [
      "File metadata inspection and evidence review panels",
      "Recovery-oriented workflows with structured case notes",
      "Firebase-backed persistence for investigation artifacts"
    ],
    outcome: "Transforms complex digital forensics concepts into an approachable, demo-ready application.",
    accent: "from-sky-500/25 via-cyan-500/10 to-transparent"
  },
  {
    name: "SpamShield",
    description:
      "AI-powered phishing email detector using machine learning and NLP techniques for threat classification and phishing identification.",
    tech: ["Python", "Scikit-learn", "JavaScript", "Machine Learning"],
    details:
      "Designed to classify suspicious email content with a practical security-first workflow that balances clarity, reliability, and explainability.",
    bullets: [
      "Text preprocessing and classification pipeline",
      "Phishing-risk scoring with explainable output",
      "Frontend-friendly API integration for quick demos"
    ],
    outcome: "GitHub repo: https://github.com/Nivedi-999/spamshield",
    github: "https://github.com/Nivedi-999/spamshield",
    accent: "from-violet-500/25 via-fuchsia-500/10 to-transparent"
  },
  {
    name: "CyberShield",
    description:
      "Mobile security dashboard featuring AES-encrypted credential vault and threat visualizations.",
    tech: ["Flutter", "AES Encryption", "Dart"],
    details:
      "A mobile-first security companion with a clean dashboard, protected storage, and visual cues that make security feel approachable.",
    bullets: [
      "AES-encrypted credential vault",
      "Threat visualization cards and status views",
      "Mobile UX tailored for quick security checks"
    ],
    outcome: "Combines defensive UX with mobile usability for day-to-day security awareness.",
    accent: "from-emerald-500/20 via-cyan-500/10 to-transparent"
  },
  {
    name: "AI Resume Checker",
    description:
      "AI-based resume analysis tool that generates role-specific feedback and improvement suggestions.",
    tech: ["Python", "AI", "NLP"],
    details:
      "Built to help candidates and recruiters quickly understand resume quality, match signals, and improvement opportunities.",
    bullets: [
      "Role-aware feedback generation",
      "NLP-driven content analysis",
      "Actionable improvement suggestions for candidates"
    ],
    outcome: "Useful for screening, self-optimization, and iterative resume refinement.",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent"
  },
  {
    name: "Fake Software Delivery & Telemetry Agent",
    description:
      "Full-stack security simulation platform demonstrating supply-chain attack techniques and defensive monitoring strategies.",
    tech: ["React", "Node.js", "Express", "Python", "PyInstaller"],
    details:
      "Created as an educational security simulation that showcases how defenders can observe, detect, and reason about suspicious software delivery behavior.",
    bullets: [
      "Full-stack simulation with monitoring concepts",
      "Telemetry-oriented visibility for defensive analysis",
      "Scenario-based learning for supply-chain style threats"
    ],
    outcome: "Shows a practical blend of application engineering and security awareness.",
    accent: "from-blue-500/20 via-indigo-500/10 to-transparent"
  }
];

export const experience = {
  company: "DeepCytes Cyber Labs",
  role: "Cybersecurity Intern",
  period: "Dec 2025 – Present",
  description:
    "Contributing to security-focused research, analysis, and practical tooling in a remote internship setting.",
  bullets: [
    "Assisted with phishing analysis, simulated threats, and blue-team operations.",
    "Explored incident patterns and defensive workflows for security awareness.",
    "Built small utility tools and reports that support security education."
  ]
};

export const resumeHighlights = [
  "Computer Engineering student with a security-first full-stack mindset.",
  "Experience in Flutter, React, Node.js, Python, AI/ML, and cybersecurity tooling.",
  "Internship experience at DeepCytes Cyber Labs, UK (Remote)."
];

export const contacts = [
  {
    label: "Email",
    value: "your.email@example.com",
    href: "mailto:your.email@example.com"
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/your-handle",
    href: "https://linkedin.com/in/your-handle"
  },
  {
    label: "GitHub",
    value: "github.com/Nivedi-999",
    href: "https://github.com/Nivedi-999"
  },
  {
    label: "Phone",
    value: "+91 00000 00000",
    href: "tel:+910000000000"
  }
] as const;

export const paletteCommands = [
  ...navigation.map((entry) => ({
    label: `Jump to ${entry.label}`,
    description: `Navigate to the ${entry.label.toLowerCase()} section`,
    action: { kind: "scroll" as const, id: entry.id }
  })),
  {
    label: "View Resume",
    description: "Open the resume page",
    action: { kind: "link" as const, href: "/resume" }
  },
  {
    label: "Download Resume",
    description: "Download the resume PDF",
    action: { kind: "link" as const, href: "/api/resume" }
  },
  {
    label: "GitHub Profile",
    description: "Open the GitHub profile",
    action: { kind: "link" as const, href: "https://github.com/Nivedi-999" }
  },
  {
    label: "Contact Me",
    description: "Jump to the contact section",
    action: { kind: "scroll" as const, id: "contact" as SectionId }
  }
];
