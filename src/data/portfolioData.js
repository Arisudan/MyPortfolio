export const personalInfo = {
  name: "Arisudan TH",
  title: "Embedded Engineer & AI Enthusiast",
  roles: [
    "Real-Time Systems Developer",
    "FreeRTOS & STM32 Specialist",
    "AI Prompt Engineer"
  ],
  bio: "1+ years building real-time firmware using FreeRTOS, STM32, and ESP32. Currently exploring the intersection of embedded systems and AI automation.",
  aboutText: "I'm an Embedded Engineer currently pursuing my M.E in Embedded and Real-Time Systems at PSG College of Technology, Coimbatore. My core focus lies in building deterministic, resource-efficient systems — from writing FreeRTOS firmware for STM32 microcontrollers to crafting kernel modules on Linux. Beyond hardware, I've developed a strong interest in AI prompt engineering and intelligent automation, combining embedded systems thinking with modern AI tooling to solve complex, real-world engineering problems. I also write about embedded systems and AI on Medium.",
  quickInfo: [
    { icon: "📍", label: "Location", value: "Salem, Tamil Nadu, India" },
    { icon: "🎓", label: "Education", value: "M.E – PSG College of Technology" },
    { icon: "💼", label: "Status", value: "Open to Embedded & AI Roles" },
    { icon: "📧", label: "Email", value: "arisudant@gmail.com" }
  ],
  stats: [
    { value: "1+", label: "Years Experience" },
    { value: "9+", label: "Projects Built" },
    { value: "5+", label: "Certifications" }
  ],
  contacts: {
    email: "arisudant@gmail.com",
    address: "Salem, Tamil Nadu, India",
    linkedin: "https://www.linkedin.com/in/arisudanth/",
    github: "https://github.com/Arisudan",
    medium: "https://medium.com/@Arisudan"
  },
  resumeUrl: "https://arisudan.github.io/portfolio/assets/files/24MU01-ArisudanTHResume.pdf",
  profileImg: "https://arisudan.github.io/portfolio/assets/images/img-20230811-wa0009-removebg-preview-503x496.png"
};

export const education = [
  {
    institution: "PSG College of Technology",
    degree: "M.E — Embedded and Real-Time Systems",
    duration: "2024 – 2026",
    cgpa: "8.37*",
    tags: ["FreeRTOS", "Embedded Linux", "Python", "RTOS"],
    description: "I focus on real-time operating systems, embedded Linux, and advanced microcontroller architectures, while researching AI-integrated embedded systems."
  },
  {
    institution: "St. Joseph's College of Engineering",
    degree: "B.E — Electrical and Electronics Engineering",
    duration: "2020 – 2024",
    cgpa: "8.47",
    tags: ["Embedded Systems", "Circuit Design", "IEEE"],
    description: "I built a strong foundation in circuit design, electrical machines, and embedded system fundamentals, while leading IEEE chapter activities and hands-on hardware projects."
  }
];

export const experience = [
  {
    duration: "Jan 2025 – Jun 2025",
    role: "AI & Prompt Engineering Intern",
    company: "Self-Initiated & Certification-Based Learning",
    type: "Internship",
    bullets: [
      "Specialized in AI prompt design using Flowise for structured automation — email generation, HR workflows, and manager-level communications.",
      "Developed agent-based pipelines and intelligent automation solutions through tool-chain integration and iterative prompt refinement.",
      "Applied real-time systems thinking to AI task orchestration and multi-step agentic workflow design."
    ],
    tech: ["Flowise AI", "Prompt Engineering", "AgentFlows", "Python"]
  }
];

export const softSkills = [
  {
    title: "Quick Learner",
    body: "I pick up new tools and concepts fast. When I started with FreeRTOS, I had my first task running within a day. That speed of uptake is consistent across domains."
  },
  {
    title: "Time Management",
    body: "Managing coursework, projects, and IEEE responsibilities simultaneously taught me to prioritize ruthlessly and deliver on time without losing quality."
  },
  {
    title: "Adaptable",
    body: "I've shifted from hardware debugging to AI prompt engineering without friction. New environments don't slow me down — they sharpen my thinking."
  },
  {
    title: "Communication",
    body: "Whether presenting to IEEE panels or documenting embedded systems for non-technical peers, I adjust my register to match the audience."
  }
];

export const achievements = [
  {
    category: "IEEE",
    title: "IEEE Contributions & Leadership",
    date: "2023 – 2024",
    details: [
      "Best Volunteer Award — IEEE Madras Section (2023)",
      "Top 10 Finalist — IEEE Eureka 2023, Pune Section",
      "Graphic Designer — IEEE PES Young Professionals Team (2024)",
      "Past Chairperson — SJCE IEEE SIGHT Chapter (2024)",
      "Past Graphic Designer — IEEE SJCE Student Branch Chapter"
    ]
  },
  {
    category: "Certification",
    title: "TATA AI Virtual Internship — Forage",
    date: "June 2025",
    details: [
      "Simulation-based internship covering AI in manufacturing, data analysis, and ML model deployment using Python. Conducted via the Forage platform in collaboration with TATA."
    ]
  },
  {
    category: "Certification",
    title: "SocialEagle AI Upskill Challenge",
    date: "June 2025",
    details: [
      "Intensive 3-day challenge covering core AI/ML concepts, real-world implementation, and prompt-based model tasks with industry expert mentorship."
    ]
  },
  {
    category: "Certified",
    title: "AI Engineer Certification — OneRoadmap",
    date: "June 2025",
    details: [
      "Passed the AI Engineer assessment validating core ML fundamentals and practical problem-solving skills. Certified by OneRoadmap."
    ]
  },
  {
    category: "Certified",
    title: "Python Skill Certification — OneRoadmap",
    date: "June 2025",
    details: [
      "Certified in core Python programming by OneRoadmap. Certified by CEO & Founder Gaurav Ghai."
    ]
  },
  {
    category: "Workshop",
    title: "AI Sustainability Workshop — PSG Tech",
    date: "April 24, 2025",
    details: [
      "Pre-conference workshop: 'Driving Sustainability through AI: From Concept to Impact' — focused on AI's role in sustainable engineering innovation."
    ]
  },
  {
    category: "NVIDIA",
    title: "NVIDIA DLI — AI for Satellite Imagery",
    date: "April 2025",
    details: [
      "Deep learning certification from NVIDIA Deep Learning Institute on applying ML to satellite imagery for disaster risk assessment and geospatial analysis."
    ]
  }
];

export const projects = [
  {
    id: 1,
    category: "Web & AI",
    title: "QuickSplit Pro",
    year: "2024",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=640",
    description: "A premium client-side bill-splitting utility with glassmorphic UI, speech recognition for voice input, OCR camera receipt scanning, and a greedy debt-simplification algorithm for group settlements.",
    tech: ["JavaScript", "OCR", "Speech API", "CSS Glassmorphism", "Client-Side"],
    filter: "Web & AI",
    details: "This client-side web application features voice-controlled item entry and dynamic receipt image parsing. Integrated a greedy optimization algorithm to resolve debts among group members, reducing transaction counts to a mathematical minimum.",
    liveSite: "https://quick-split-pro-kappa.vercel.app/"
  },
  {
    id: 2,
    category: "AI & ML",
    title: "Lane Detection — YOLO V8",
    year: "2024",
    image: "https://images.unsplash.com/photo-1617696618050-b0fef0c666af?auto=format&fit=crop&q=80&w=640",
    description: "Real-time lane detection pipeline using YOLO V8. Trained and deployed for highway lane boundary identification with frame-level inference and annotation overlay.",
    tech: ["Python", "YOLOv8", "Computer Vision", "OpenCV"],
    filter: "Web & AI",
    details: "I developed this computer vision pipeline using YOLOv8 to isolate lane markers under varying lighting conditions. Configured image preprocessing layers in OpenCV and mapped boundary trajectories in real-time.",
    liveSite: "none"
  },
  {
    id: 3,
    category: "Embedded / Software",
    title: "ASTER — Voice Infotainment System",
    year: "2024",
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&q=80&w=640",
    description: "A Windows OS-based voice-controlled infotainment system. Built for hands-free interaction with system controls, media, and information retrieval through natural language voice commands.",
    tech: ["Python", "Speech Recognition", "Windows OS", "NLP", "Automation"],
    filter: "Embedded",
    details: "I constructed this hands-free voice interface using Python NLP engines. It interprets verbal queries to control native Windows applications, manage audio playback, and retrieve internet query summaries.",
    liveSite: "none"
  },
  {
    id: 4,
    category: "Web & AI",
    title: "JobVault",
    year: "2025",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=640",
    description: "A repository and workflow for tracking and applying to multiple jobs efficiently. Structured for organizing job targets, application statuses, and follow-ups in one place.",
    tech: ["Automation", "Job Tracking", "Productivity"],
    filter: "Web & AI",
    details: "I configured this automation workflow tracker to organize high-volume professional outreach. It models status progressions, aggregates submission timestamps, and generates alert timelines.",
    liveSite: "none"
  },
  {
    id: 5,
    category: "Web & AI",
    title: "SecureCheck Pro v3.5.0",
    year: "2025",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=640",
    description: "An elite client-side website security analyzer built for real-time vulnerability detection and security anomaly identification. Designed for total data autonomy — all analysis runs in-browser with no server calls.",
    tech: ["JavaScript", "Client-Side", "Security", "Digital Forensics"],
    filter: "Web & AI",
    details: "I built this lightweight security auditor to scan public domains for header misconfigurations, missing SSL properties, and open vulnerabilities. Runs fully on the client side to guarantee complete analytical privacy.",
    liveSite: "https://arisudan.github.io/SecureCheck-Pro/"
  },
  {
    id: 6,
    category: "Web & AI",
    title: "ResumeIQ — AI Resume Optimizer",
    year: "2025",
    image: "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&q=80&w=640",
    description: "Full-stack AI web app that analyzes resume-to-JD relevance, estimates ATS compatibility, identifies missing keywords, rewrites resume content using AI, and exports an optimized resume as a DOCX file.",
    tech: ["AI", "Python", "DOCX Export", "ATS", "NLP"],
    filter: "Web & AI",
    details: "I engineered this AI tool to match resume text with job descriptions. Evaluates keyword matches, rates structural compatibility with ATS parsers, and outputs edited blocks to DOCX documents dynamically.",
    liveSite: "https://arisudan.github.io/ResumeIQ/"
  },
  {
    id: 7,
    category: "Embedded",
    title: "Arduino Using Python",
    year: "2023",
    image: "https://images.unsplash.com/photo-1517055720413-77a28e351f21?auto=format&fit=crop&q=80&w=640",
    description: "Demonstrates controlling Arduino components from Python via pyFirmata — LED blink and servo motor control. Uses StandardFirmata firmware to enable direct Python-hardware communication without writing custom Arduino C code.",
    tech: ["Python", "Arduino", "pyFirmata", "Hardware"],
    filter: "Embedded",
    details: "I configured this integration demo utilizing pyFirmata serial loops. Allows real-time sensor polling and motor control directly from a Python script, avoiding localized sketch compilation.",
    liveSite: "none"
  },
  {
    id: 8,
    category: "Embedded",
    title: "STM32 Using Python — MicroPython",
    year: "2023",
    image: "https://images.unsplash.com/photo-1608564697071-ddf911d8a37e?auto=format&fit=crop&q=80&w=640",
    description: "Flashing MicroPython firmware on STM32F407 and F411RE boards to enable Python scripting directly on hardware. Serial communication setup, LED control, and getting started without complex toolchains.",
    tech: ["MicroPython", "STM32", "Serial", "Firmware", "Python"],
    filter: "Embedded",
    details: "I flashed and configured MicroPython environments on ARM Cortex-M microcontrollers. Verified serial communication pipelines and built basic digital control programs using Python's hardware modules.",
    liveSite: "none"
  },
  {
    id: 9,
    category: "Embedded",
    title: "IoT Projects Collection",
    year: "2022–2024",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=640",
    description: "A curated collection of IoT builds — sensor integrations, microcontroller automation, and connected hardware projects spanning my undergraduate engineering years.",
    tech: ["IoT", "Arduino", "Sensors", "Embedded C", "Hardware"],
    filter: "Embedded",
    details: "A collection of undergraduate hardware systems covering smart agricultural sensing, automated lighting thresholds, and basic serial communication protocols.",
    liveSite: "none"
  }
];

export const skills = {
  software: [
    { category: "FIRMWARE", title: "Firmware Development", body: "I work primarily with STM32Cube IDE and FreeRTOS for building deterministic firmware. Most of my builds have gone through Arduino IDE as well, and Tera Term for serial validation during development." },
    { category: "PROTOCOLS", title: "Communication Protocols", body: "I've integrated CAN and LIN protocols into embedded builds for automotive and industrial use — handling arbitration logic, frame filtering, and bus debugging with hardware analyzers." },
    { category: "LINUX", title: "Embedded Linux", body: "Kernel configuration, driver integration, and system tuning for embedded Linux targets. I've worked on customizing distributions for resource-constrained platforms and SBCs." }
  ],
  hardware: [
    { category: "PROTOTYPING", title: "Board-Level Development", body: "I've prototyped systems with Arduino Mega, STM32 dev boards, BeagleBone AI, and Raspberry Pi — covering sensor integration, I/O expansion, and real-time data acquisition pipelines." },
    { category: "MCUs", title: "Microcontroller Platforms", body: "Worked extensively with MSP430FR6989 and Tiva C Series — ADC/DAC interfacing, peripheral bus configuration, and low-power operating mode tuning." },
    { category: "DEBUGGING", title: "Hardware Validation", body: "Oscilloscopes, logic analyzers, and simulation tools are part of my regular debugging workflow. I validate signal integrity and timing constraints before final hardware sign-off." }
  ],
  design: [
    { category: "VISUAL", title: "Canva & Photoshop", body: "Quick turnaround design for presentations, social media assets, and organizational branding. Photoshop for compositing, retouching, and print-grade output." },
    { category: "UX", title: "Figma", body: "Wireframes and interactive prototypes for UI/UX flows. I use Figma for both low-fidelity sketching and component-based design handoffs." },
    { category: "VIDEO", title: "Filmora", body: "Video editing for professional project presentations and event documentation — cutting, pacing, voiceover integration, and export for multiple delivery formats." },
    { category: "WEB", title: "WordPress", body: "Custom theme development and plugin configuration for responsive sites — used for organizational pages and personal web presence builds." }
  ],
  prompt: [
    { category: "WORKFLOW", title: "Prompt Workflow Design", body: "I build structured prompt chains using Flowise and AgentFlows for multi-step automation — email drafting, HR communication workflows, and context-aware manager-level responses. The goal is always predictable, auditable output, not open-ended generation." },
    { category: "AUTOMATION", title: "LLM Task Automation", body: "Task-specific prompt engineering for resume analysis (ResumeIQ), security checks (SecureCheck Pro), and job application tracking (JobVault). I've pushed each of these into production deployments accessible publicly." },
    { category: "AGENTIC FLOWS", title: "Conversational Agents", body: "Designed multi-turn LinkedIn messaging flows for professional networking and outreach, built with context persistence and tone calibration for different seniority levels and domains." }
  ]
};

export const writing = [
  {
    tag: 'Embedded Systems',
    title: 'Getting Started with FreeRTOS on STM32 — A Practical Guide',
    excerpt: 'RTOS fundamentals, task scheduling, and your first real-time project on STM32 without the usual toolchain pain.',
    date: 'Medium — 2025',
    link: 'https://medium.com/@Arisudan'
  },
  {
    tag: 'AI & Automation',
    title: 'How I Built an AI Resume Analyzer with ATS Scoring',
    excerpt: 'The architecture behind ResumeIQ — from prompt engineering to DOCX export, and what I learned about ATS systems along the way.',
    date: 'Medium — 2025',
    link: 'https://medium.com/@Arisudan'
  },
  {
    tag: 'Prompt Engineering',
    title: 'Designing Multi-Step Prompt Flows with Flowise',
    excerpt: 'Moving beyond single-prompt ChatGPT use to building structured, auditable automation workflows with Flowise and AgentFlows.',
    date: 'Medium — 2025',
    link: 'https://medium.com/@Arisudan'
  }
];

export const defaultPortfolioData = {
  personalInfo,
  education,
  experience,
  softSkills,
  achievements,
  projects,
  skills,
  writing
};

