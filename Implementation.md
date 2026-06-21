
---

**FINAL ANTIGRAVITY AGENT PROMPT — ARISUDAN TH PORTFOLIO (DEFINITIVE BUILD):**

---

Build a complete personal portfolio website for **Arisudan TH**, an Embedded Engineer and AI Prompt Engineer based in Salem, Tamil Nadu. The site must feel professionally handcrafted — not AI-generated. It is a single-page application with smooth section navigation, but structured so each major area (About, Projects, Writing, Contact) feels like its own distinct space with dedicated visual identity. Every section must have a clear purpose and enough room to breathe. Nothing should be crammed or rushed.

---

**PRIVACY RULES — NON-NEGOTIABLE:**

These rules apply across the entire website without exception:

1. The phone number `+91 94871 84356` must NEVER appear anywhere on the website — not in contact, not in footer, not in any hidden field, not in metadata. Remove it completely. No masking, no toggle reveal, no placeholder. It simply does not exist on this site.
2. Email `arisudant@gmail.com` may be displayed plainly. No masking needed.
3. LinkedIn is the PRIMARY contact method. LinkedIn link `https://www.linkedin.com/in/arisudanth/` must appear in Navbar, Hero, Contact section, and Footer.
4. No WhatsApp link, no phone icon, no call button anywhere on the site.

---

**DESIGN SYSTEM — APPLY GLOBALLY:**

Background: `#0A0A0A`
Surface: `#111111`
Surface Elevated: `#1A1A1A`
Primary Accent: `#7C3AED` (electric violet — used sparingly: active states, one CTA per section, one highlight per view)
Secondary Accent: `#06B6D4` (cyan — for tags, inline labels, secondary links)
Text Primary: `#F1F5F9`
Text Muted: `#6B7280`
Separator: `#1F1F1F`
Hover Surface: `#141414`

Display Font: **Space Grotesk** (Google Fonts) — all headings, name. Weight 700.
Body Font: **Inter** (Google Fonts) — all paragraphs, descriptions. Weight 400/500.
Mono Font: **JetBrains Mono** (Google Fonts) — dates, tags, labels, code. Weight 500.

Card border-radius: 16px. Button border-radius: 8px. Tag border-radius: 999px.
Default card border: `1px solid #1F1F1F`. On hover: `1px solid #2D2D2D`, `box-shadow: 0 8px 32px rgba(0,0,0,0.4)`. Violet glow (`box-shadow: 0 0 24px rgba(124,58,237,0.25)`) used ONLY on the primary hero CTA button and on hovered project cards. Nothing else glows.

Max content width: 1200px centered. Section padding: 5rem top/bottom (3rem on mobile). `scroll-behavior: smooth`. `scroll-padding-top: 80px`. Respect `prefers-reduced-motion` throughout.

---

**SECTION 1 — NAVBAR:**

Fixed top. Height 70px, shrinks to 56px on scroll. Transparent on load. After 60px scroll: `background: rgba(10,10,10,0.88)`, `backdrop-filter: blur(20px)`, `border-bottom: 1px solid #1F1F1F`.

Left: Logo text `</> Arisudan TH` — `</>` in violet `#7C3AED`, rest in white Space Grotesk bold. Static — no hover animation on the logo itself.

Right nav links (Inter medium, `#6B7280` inactive, `#F1F5F9` on hover/active, color transition 0.2s, no underline slides):
`About` → `#about`
`Skills` → `#skills`
`Projects` → `#projects`
`Writing` → `#writing`
`Experience` → `#experience`
`Achievements` → `#achievements`
`Contact` → `#contact`

Far right: `LinkedIn ↗` button. Solid white background `#F1F5F9`, dark text `#0A0A0A`, font-weight 600, padding `0.4rem 1rem`, border-radius 6px. On hover: `background: #E2E8F0`. Links to `https://www.linkedin.com/in/arisudanth/`, opens `target="_blank"`. No glow, no violet, no transform.

Mobile below 768px: Hamburger (3 bars → X, 0.25s transition). Opens full-screen overlay `background: #0A0A0A`, z-index 50. Nav links stack vertically, left-aligned, `px-8 pt-24`, gap `2rem`, `font-size: 1.5rem`. `LinkedIn ↗` button appears at the bottom of the menu, full-width. Close on any link click.

Active section tracking: IntersectionObserver on each section. Active nav link turns `#F1F5F9` (white). No underlines, no filled pills.

---

**SECTION 2 — HERO:**

Full viewport height `100vh`. Background `#0A0A0A` with a single radial gradient: `background: radial-gradient(ellipse 600px 500px at 68% 38%, rgba(124,58,237,0.06) 0%, transparent 70%)`. Nothing else — no particles, no patterns.

Desktop layout: asymmetric 12-column grid. Text column `md:col-span-7`, image column `md:col-span-5`. Image wrapper shifts right with `lg:translate-x-10` to bleed past content edge.

Mobile: profile image appears above text, centered. Image diameter: 200px mobile, 260px tablet, 320px desktop.

**Text content (left column):**

Eyebrow line (JetBrains Mono, `#06B6D4`, 0.8rem, letter-spacing 0.12em, uppercase): `// EMBEDDED ENGINEER & AI ENTHUSIAST`

H1 (Space Grotesk, bold, `clamp(3rem,7vw,5.5rem)`, white, mixed case): `Arisudan TH`

Below H1 — static subtitle (Inter, font-weight 300, `#6B7280`, 1.15rem): `Embedded Engineer. AI Enthusiast.`

Below that — typewriter line (Space Grotesk medium, `#7C3AED`, 1.3rem): cycles through `"Real-Time Systems Developer"` → `"FreeRTOS & STM32 Specialist"` → `"AI Prompt Engineer"` endlessly. Random typing interval `Math.floor(Math.random() * 46) + 45` ms per character (45–90ms, varies per keystroke, not per word). Random delete interval `Math.floor(Math.random() * 21) + 30` ms per character. Pause between strings: 2200ms. Cursor: blinking `|` in violet via CSS `@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }` at 1s infinite.

Body paragraph (Inter, 1rem, `#6B7280` for first sentence then `#F1F5F9` for rest, line-height 1.8, max-width 520px):
`"1+ years building real-time firmware using FreeRTOS, STM32, and ESP32. I bridge hardware and software to deliver efficient, reliable embedded solutions — with a growing edge in AI-assisted engineering and prompt automation workflows."`

Two CTA buttons, horizontal row, gap 1rem:
Button 1 (primary): `Explore My Work ↓` — `background: #7C3AED`, white text, hover: `background: #6D28D9`. No glow, no scale. Smooth color transition 0.2s. Scrolls to `#projects`.
Button 2 (secondary): `Download Resume` — `border: 1.5px solid #7C3AED`, violet text, transparent bg. On hover: `background: #7C3AED`, white text, 0.2s. Links to: `https://arisudan.github.io/portfolio/assets/files/24MU01-ArisudanTHResume.pdf`, `target="_blank"`.

Below buttons — three static stat items in a horizontal row separated by `1px solid #1F1F1F` vertical dividers:
`1+` Years Experience | `9+` Projects Built | `5+` Certifications
Number: Space Grotesk bold, `1.75rem`, white. Label: Inter, `0.75rem`, `#6B7280`, mono. No count-up animation. Static display.

**Image (right column):**
Source: `https://arisudan.github.io/portfolio/assets/images/img-20230811-wa0009-removebg-preview-503x496.png`
Circular clip. Border: `3px solid rgba(241,245,249,0.12)`. No violet ring. Continuous float animation: `@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }` 4s ease-in-out infinite.

**Hero load animation:** Entire left column and image fade in together at `opacity: 0 → 1` over 0.5s on mount. No stagger, no sequence. Just one clean fade-in.

---

**SECTION 3 — ABOUT:**

ID: `about`. No eyebrow label.

Two-column editorial layout. Desktop: Left 40%, Right 60%. Mobile: stacked.

Left column: Large heading `Who I Am` Space Grotesk bold `clamp(2.2rem,4vw,3rem)` white. Below it, 4 info items stacked vertically (not pills, not cards). Each item: icon (24px, `#06B6D4`) + value text (Inter, `#F1F5F9`, 0.95rem). No borders, no backgrounds. Just clean typography.

Info items:
📍 `Salem, Tamil Nadu, India`
🎓 `M.E — PSG College of Technology (2024–2026)`
💼 `Open to Embedded & AI Roles`
📧 `arisudant@gmail.com`

Below the email, one social link as plain underlined text: `Connect on LinkedIn →` linking to `https://www.linkedin.com/in/arisudanth/`. Violet text, underline on hover.

Right column: Biographical paragraph. First sentence rendered in `#6B7280`, remaining text in `#F1F5F9`. Inter, 1.05rem, line-height 1.85.

Text: `"I'm an Embedded Engineer currently pursuing my M.E in Embedded and Real-Time Systems at PSG College of Technology, Coimbatore. My core focus lies in building deterministic, resource-efficient systems — from writing FreeRTOS firmware for STM32 microcontrollers to crafting kernel modules on Linux. Beyond hardware, I've developed a strong interest in AI prompt engineering and intelligent automation, combining embedded systems thinking with modern AI tooling to solve complex, real-world engineering problems. I also write about embedded systems and AI on Medium."`

No scroll animation on this section. It simply appears as the user scrolls. One quiet editorial section in the site.

---

**SECTION 4 — EDUCATION:**

ID: `education`. No eyebrow label. Heading: `Education` — Space Grotesk, left-aligned, large, white.

Table-style layout. Two rows separated by `1px solid #1F1F1F`. No card backgrounds, no box-shadows.

Each row — desktop: 4-column flex layout:
COL 1 (15%): Duration in JetBrains Mono, `#6B7280`, 0.8rem.
COL 2 (5%): Small dot — `8px` circle. Violet for M.E, cyan for B.E.
COL 3 (45%): Degree name (Space Grotesk medium, white, 1.1rem) + Institution below it (Inter, `#6B7280`, 0.9rem).
COL 4 (35%): Right-aligned: tag pills (`background: #1A1A1A`, `color: #6B7280`, mono, 0.7rem, no colored borders) + CGPA below in muted mono.

Row hover: background shifts to `#141414`. Transition 0.2s. Nothing else.

Mobile: COL 1 collapses above COL 3. COL 2 hidden. Full-width stacked layout.

Row 1: `2024 – 2026` | violet dot | `M.E — Embedded and Real-Time Systems` / `PSG College of Technology` | Tags: `FreeRTOS` `Embedded Linux` `Python` `RTOS` / CGPA: `8.37*`

Row 2: `2020 – 2024` | cyan dot | `B.E — Electrical and Electronics Engineering` / `St. Joseph's College of Engineering` | Tags: `Embedded Systems` `Circuit Design` `IEEE` / CGPA: `8.47`

Animation: Row 1 slides in from left (`translateX(-40px)` → 0, opacity 0→1, 0.5s). Row 2 slides from right (same values, 100ms delay). Triggered by IntersectionObserver.

---

**SECTION 5 — TECHNICAL SKILLS:**

ID: `skills`. Eyebrow: `// TECHNICAL SKILLS` (JetBrains Mono, `#06B6D4`, 0.8rem, uppercase, letter-spacing 0.1em). Heading: `What I Work With` — Space Grotesk, left-aligned, white.

Tab bar: plain text underline style. Labels: `Embedded Software` | `Embedded Hardware` | `Graphic Designing` | `Prompt Engineering`. Inactive: `#6B7280` text, no bg. Active: `#F1F5F9` text + `2px solid #7C3AED` bottom border. Tab switch: crossfade content 200ms. No filled pill backgrounds.

Tab bar constrained to 1200px. Card grids stretch full width with `px-4 md:px-12` outer padding. Horizontal scroll on mobile if tabs overflow.

Cards: `background: #111111`, `border: 1px solid #1F1F1F`. Hover: `background: #161616`, `border-color: #2D2D2D`. No violet glow. Padding 1.5rem. Border-radius 12px.

Card header: uppercase mono label in `#7C3AED` small (e.g. `FIRMWARE`, `PROTOCOLS`) sitting above the card title. No icon.

**Tab 1 — Embedded Software:** 3-column desktop grid.

Card A: Label `FIRMWARE` | Title: `Firmware Development` | Body: `"I work primarily with STM32Cube IDE and FreeRTOS for building deterministic firmware. Most of my builds have gone through Arduino IDE as well, and Tera Term for serial validation during development."`

Card B: Label `PROTOCOLS` | Title: `Communication Protocols` | Body: `"I've integrated CAN and LIN protocols into embedded builds for automotive and industrial use — handling arbitration logic, frame filtering, and bus debugging with hardware analyzers."`

Card C: Label `LINUX` | Title: `Embedded Linux` | Body: `"Kernel configuration, driver integration, and system tuning for embedded Linux targets. I've worked on customizing distributions for resource-constrained platforms and SBCs."`

**Tab 2 — Embedded Hardware:** 3-column desktop grid.

Card A: Label `PROTOTYPING` | Title: `Board-Level Development` | Body: `"I've prototyped systems with Arduino Mega, STM32 dev boards, BeagleBone AI, and Raspberry Pi — covering sensor integration, I/O expansion, and real-time data acquisition pipelines."`

Card B: Label `MCUs` | Title: `Microcontroller Platforms` | Body: `"Worked extensively with MSP430FR6989 and Tiva C Series — ADC/DAC interfacing, peripheral bus configuration, and low-power operating mode tuning."`

Card C: Label `DEBUGGING` | Title: `Hardware Validation` | Body: `"Oscilloscopes, logic analyzers, and simulation tools are part of my regular debugging workflow. I validate signal integrity and timing constraints before final hardware sign-off."`

**Tab 3 — Graphic Designing:** 2-column desktop grid of wider cards.

Card A: Label `VISUAL` | Title: `Canva & Photoshop` | Body: `"Quick turnaround design for presentations, social media assets, and organizational branding. Photoshop for compositing, retouching, and print-grade output."`

Card B: Label `UX` | Title: `Figma` | Body: `"Wireframes and interactive prototypes for UI/UX flows. I use Figma for both low-fidelity sketching and component-based design handoffs."`

Card C: Label `VIDEO` | Title: `Filmora` | Body: `"Video editing for professional project presentations and event documentation — cutting, pacing, voiceover integration, and export for multiple delivery formats."`

Card D: Label `WEB` | Title: `WordPress` | Body: `"Custom theme development and plugin configuration for responsive sites — used for organizational pages and personal web presence builds."`

**Tab 4 — Prompt Engineering:** 1-column layout, full narrative cards.

Card A: Label `WORKFLOW` | Title: `Prompt Workflow Design` | Body: `"I build structured prompt chains using Flowise and AgentFlows for multi-step automation — email drafting, HR communication workflows, and context-aware manager-level responses. The goal is always predictable, auditable output, not open-ended generation."`

Card B: Label `AUTOMATION` | Title: `LLM Task Automation` | Body: `"Task-specific prompt engineering for resume analysis (ResumeIQ), security checks (SecureCheck Pro), and job application tracking (JobVault). I've pushed each of these into production deployments accessible publicly."`

Card C: Label `AGENTIC FLOWS` | Title: `Conversational Agents` | Body: `"Designed multi-turn LinkedIn messaging flows for professional networking and outreach, built with context persistence and tone calibration for different seniority levels and domains."`

---

**SECTION 6 — PROJECTS:**

ID: `projects`. Eyebrow: `// PROJECTS` (same style as skills eyebrow). Heading: `Things I've Built` — left-aligned. Subtext (Inter, `#6B7280`, 0.95rem): `"Side projects, embedded builds, and deployed tools — all with public repos."`

**Search bar:** Plain text input, full width on mobile, max-width 360px on desktop, right-aligned above the filter row. `background: #111111`, `border: 1px solid #1F1F1F`, `border-radius: 8px`, `color: #F1F5F9`, placeholder text `#6B7280`. On focus: `border-color: #7C3AED`. Searches project titles and descriptions in real time. This is inspired by Saravana's project search.

**Filter row:** Plain text labels separated by `/`: `All / Web & AI / Embedded / Hardware`. Active: white text, underlined. Inactive: `#6B7280`. No backgrounds, no pills.

**Masonry layout:** CSS columns. `columns-1 md:columns-2 lg:columns-3`, `column-gap: 1.5rem`. Each card: `break-inside: avoid; margin-bottom: 1.5rem`. Cards vary in height based on content — do NOT enforce uniform card heights.

**Card structure:**
- Category badge overlaid top-left of image: `background: rgba(10,10,10,0.8)`, `backdrop-filter: blur(4px)`, white mono text, 0.7rem, border-radius 4px, padding `2px 8px`.
- Year overlaid top-right, same treatment.
- Image area: full card width, 160px fixed height, `object-fit: cover`, `border-radius: 12px 12px 0 0`. Filter: `grayscale(20%) contrast(1.05)` default. On card hover: `grayscale(0%) contrast(1)`. Transition 0.3s.
- Bottom gradient on image: `linear-gradient(to top, rgba(10,10,10,0.85) 0%, transparent 60%)`. Card title sits overlapping the bottom of the image on this gradient.
- Card body (padding `1.25rem`): Description text (Inter, `#6B7280`, 0.9rem, 3 lines max then truncated). Tech tag row below description.
- Card footer (border-top `1px solid #1F1F1F`, padding `0.75rem 1.25rem`): action links on one row. `GitHub ↗` links to the repo. `Live Site ↗` links to the deployment (only if one exists). Both are plain text links, `#6B7280` default, `#F1F5F9` on hover, `font-size: 0.85rem`, mono font. A divider `|` in `#2D2D2D` between them if both exist.
- On card hover: title shifts from white to `#7C3AED`. `box-shadow: 0 0 24px rgba(124,58,237,0.2)`. `translateY(-4px)`. Border shifts to `#2D2D2D`. Transition 0.3s.

**Clicking a card title or a dedicated "Details" area opens a modal** with full project description, complete tech tag list, and all available links (GitHub + Live Site). Modal: `background: #111111`, border `1px solid #1F1F1F`, max-width 640px, centered, `border-radius: 16px`, padding `2rem`. Close button top-right (×). Overlay background: `rgba(0,0,0,0.75)`. Modal opens with `opacity 0→1`, `scale 0.96→1`, 0.2s. Pressing Escape or clicking overlay closes it.

**9 Project Cards:**

Card 1:
Title: `QuickSplit Pro`
Category: `Web & AI`
Year: `2024`
Image: Use placeholder image or a screenshot-style card with a split-bill icon illustration on dark background. If no real image, render a styled dark card with the project title as the "image" area using large muted text.
Description: `"A premium client-side bill-splitting utility with glassmorphic UI, speech recognition for voice input, OCR camera receipt scanning, and a greedy debt-simplification algorithm for group settlements."`
Tech tags: `JavaScript` `OCR` `Speech API` `CSS Glassmorphism` `Client-Side`
Filter: Web & AI
GitHub: `https://github.com/Arisudan/QuickSplit-Pro`
Live Site: `https://quick-split-pro-kappa.vercel.app/`

Card 2:
Title: `Lane Detection — YOLO V8`
Category: `AI & ML`
Year: `2024`
Image: Placeholder dark card with a road/lane icon.
Description: `"Real-time lane detection pipeline using YOLO V8. Trained and deployed for highway lane boundary identification with frame-level inference and annotation overlay."`
Tech tags: `Python` `YOLOv8` `Computer Vision` `OpenCV`
Filter: Web & AI
GitHub: `https://github.com/Arisudan/Lane-Detection-YOLO-V8`
Live Site: none

Card 3:
Title: `ASTER — Voice Infotainment System`
Category: `Embedded / Software`
Year: `2024`
Image: Placeholder dark card.
Description: `"A Windows OS-based voice-controlled infotainment system. Built for hands-free interaction with system controls, media, and information retrieval through natural language voice commands."`
Tech tags: `Python` `Speech Recognition` `Windows OS` `NLP` `Automation`
Filter: Embedded
GitHub: `https://github.com/Arisudan/ASTER-Final-Project`
Live Site: none

Card 4:
Title: `JobVault`
Category: `Web & AI`
Year: `2025`
Image: Placeholder dark card.
Description: `"A repository and workflow for tracking and applying to multiple jobs efficiently. Structured for organizing job targets, application statuses, and follow-ups in one place."`
Tech tags: `Automation` `Job Tracking` `Productivity`
Filter: Web & AI
GitHub: `https://github.com/Arisudan/JobVault`
Live Site: none

Card 5:
Title: `SecureCheck Pro v3.5.0`
Category: `Web & AI`
Year: `2025`
Image: Placeholder dark card with a shield icon.
Description: `"An elite client-side website security analyzer built for real-time vulnerability detection and security anomaly identification. Designed for total data autonomy — all analysis runs in-browser with no server calls."`
Tech tags: `JavaScript` `Client-Side` `Security` `Digital Forensics`
Filter: Web & AI
GitHub: `https://github.com/Arisudan/SecureCheck-Pro`
Live Site: `https://arisudan.github.io/SecureCheck-Pro/`

Card 6:
Title: `ResumeIQ — AI Resume Optimizer`
Category: `Web & AI`
Year: `2025`
Image: Placeholder dark card.
Description: `"Full-stack AI web app that analyzes resume-to-JD relevance, estimates ATS compatibility, identifies missing keywords, rewrites resume content using AI, and exports an optimized resume as a DOCX file."`
Tech tags: `AI` `Python` `DOCX Export` `ATS` `NLP`
Filter: Web & AI
GitHub: `https://github.com/Arisudan/ResumeIQ`
Live Site: `https://arisudan.github.io/ResumeIQ/`

Card 7:
Title: `Arduino Using Python`
Category: `Embedded`
Year: `2023`
Image: Placeholder dark card.
Description: `"Demonstrates controlling Arduino components from Python via pyFirmata — LED blink and servo motor control. Uses StandardFirmata firmware to enable direct Python-hardware communication without writing custom Arduino C code."`
Tech tags: `Python` `Arduino` `pyFirmata` `Hardware`
Filter: Embedded
GitHub: `https://github.com/Arisudan/Arduino-Using-Python`
Live Site: none

Card 8:
Title: `STM32 Using Python — MicroPython`
Category: `Embedded`
Year: `2023`
Image: Placeholder dark card.
Description: `"Flashing MicroPython firmware on STM32F407 and F411RE boards to enable Python scripting directly on hardware. Serial communication setup, LED control, and getting started without complex toolchains."`
Tech tags: `MicroPython` `STM32` `Serial` `Firmware` `Python`
Filter: Embedded
GitHub: `http://github.com/Arisudan/STM32-Using-Python`
Live Site: none

Card 9:
Title: `IoT Projects Collection`
Category: `Embedded`
Year: `2022–2024`
Image: Placeholder dark card.
Description: `"A curated collection of IoT builds — sensor integrations, microcontroller automation, and connected hardware projects spanning my undergraduate engineering years."`
Tech tags: `IoT` `Arduino` `Sensors` `Embedded C` `Hardware`
Filter: Embedded / Hardware
GitHub: `https://github.com/Arisudan/IOT-Projects`
Live Site: none

Grid animation: fade-in on scroll only. No per-card stagger. Filter transitions: `opacity 0→1, scale 0.97→1` on show, reverse on hide. 200ms.

---

**SECTION 7 — WRITING (Medium Blog):**

ID: `writing`. No eyebrow. Heading: `Writing` — Space Grotesk, left-aligned, large, white.

Subtext (Inter, `#6B7280`, 0.95rem): `"I write about embedded systems, AI workflows, and engineering on Medium. These are my recent articles."`

This section takes inspiration from Saravana's blog integration — it gives the portfolio a living, active dimension beyond just listed projects.

Display 3 writing placeholder cards (since Medium articles can't be fetched at build time without an API, use static placeholder cards with a note). If the Antigravity agent can fetch RSS from `https://medium.com/feed/@Arisudan`, use real article data. Otherwise, use these 3 placeholder cards:

Each writing card: `background: #111111`, `border: 1px solid #1F1F1F`, `border-radius: 12px`, padding `1.5rem`. Hover: `background: #161616`, `border-color: #2D2D2D`. No glow.

Card structure: Tag (e.g. `Embedded Systems` or `AI & Automation`) in cyan mono small at top. Article title in white Space Grotesk medium `1.05rem`. Short excerpt in muted Inter `0.9rem`. Publication date in mono muted small. Bottom: `Read on Medium →` as a plain underlined violet text link.

Placeholder Card 1:
Tag: `Embedded Systems`
Title: `Getting Started with FreeRTOS on STM32 — A Practical Guide`
Excerpt: `"RTOS fundamentals, task scheduling, and your first real-time project on STM32 without the usual toolchain pain."`
Date: `Medium — 2025`
Link: `https://medium.com/@Arisudan`

Placeholder Card 2:
Tag: `AI & Automation`
Title: `How I Built an AI Resume Analyzer with ATS Scoring`
Excerpt: `"The architecture behind ResumeIQ — from prompt engineering to DOCX export, and what I learned about ATS systems along the way."`
Date: `Medium — 2025`
Link: `https://medium.com/@Arisudan`

Placeholder Card 3:
Tag: `Prompt Engineering`
Title: `Designing Multi-Step Prompt Flows with Flowise`
Excerpt: `"Moving beyond single-prompt ChatGPT use to building structured, auditable automation workflows with Flowise and AgentFlows."`
Date: `Medium — 2025`
Link: `https://medium.com/@Arisudan`

Below the 3 cards, a single centered text link: `View all articles on Medium →` linking to `https://medium.com/@Arisudan`, violet text, underline on hover. Mono font, 0.9rem.

Note to agent: These are placeholder articles. Replace with real fetched content if Medium RSS is accessible. Real article titles and excerpts should be used when available.

---

**SECTION 8 — WORK EXPERIENCE:**

ID: `experience`. No eyebrow. Heading: `Experience` — Space Grotesk, left-aligned, large, white.

Vertical timeline. Left vertical line: `2px solid #1F1F1F`. Timeline dot: `8px` solid circle, `background: #7C3AED`. No pulse, no glow.

Card: `background: #0F0F0F`, `border: 1px solid #1F1F1F`. Hover: `background: #131313`. No left accent bar. Role title in `#7C3AED` (violet text signals attention without a decorative element).

Item 1:
Date (JetBrains Mono, `#6B7280`, 0.8rem): `Jan 2025 – Jun 2025`
Role (violet `#7C3AED`, Space Grotesk, 1.15rem): `AI & Prompt Engineering Intern`
Company (white Inter): `Self-Initiated & Certification-Based`
Type badge: `Internship` — plain muted text in mono, no pill bg.
Bullets (Inter, `#94A3B8`, 0.9rem, line-height 1.7):
• `Specialized in AI prompt design using Flowise for structured automation — email generation, HR workflows, and manager-level communications.`
• `Developed agent-based pipelines and intelligent automation solutions through tool-chain integration and iterative prompt refinement.`
• `Applied real-time systems thinking to AI task orchestration and multi-step agentic workflow design.`
Tags (comma-separated, mono, `#6B7280`, 0.8rem, no pills): `Flowise AI, Prompt Engineering, AgentFlows, Python`

Timeline line draws in as user scrolls in (height 0→100%, 0.8s, triggered by IntersectionObserver). Cards appear with `opacity 0→1, translateX(20px)→0`, 0.5s, triggered on scroll.

---

**SECTION 9 — SOFT SKILLS:**

ID: `softskills`. No eyebrow. Heading: `Beyond the Code` — Space Grotesk, left-aligned, large, white.

4-column desktop grid (2×2 on tablet, 1 column mobile). No glassmorphism, no card backgrounds, no borders.

Each block: Ghost number (01, 02, 03, 04) in Space Grotesk `4.5rem`, `color: #1F1F1F`, positioned behind the title text (absolute positioned, z-index 0). Title (Space Grotesk, `#F1F5F9`, 1.1rem, bold, z-index 1, relative) sits on top of the number. Body text (Inter, `#6B7280`, 0.9rem, line-height 1.7) below.

Hover: ghost number shifts from `#1F1F1F` to `rgba(124,58,237,0.12)`. Transition 0.25s.

Block 1: `01` / `Quick Learner` / `"I pick up new tools and concepts fast. When I started with FreeRTOS, I had my first task running within a day. That speed of uptake is consistent across domains."`
Block 2: `02` / `Time Management` / `"Managing coursework, projects, and IEEE responsibilities simultaneously taught me to prioritize ruthlessly and deliver on time without losing quality."`
Block 3: `03` / `Adaptable` / `"I've shifted from hardware debugging to AI prompt engineering without friction. New environments don't slow me down — they sharpen my thinking."`
Block 4: `04` / `Communication` / `"Whether presenting to IEEE panels or documenting embedded systems for non-technical peers, I adjust my register to match the audience."`

Animation: all 4 blocks fade in together on scroll enter. No stagger.

---

**SECTION 10 — ACHIEVEMENTS:**

ID: `achievements`. No eyebrow. Heading: `Milestones` — Space Grotesk, left-aligned, large, white.

Accordion list. One item can be open at a time. First item open on load.

Row styling (closed): `background: #0A0A0A`, `border-bottom: 1px solid #1F1F1F`, padding `1.1rem 1.5rem`, cursor pointer. Left: category badge (plain muted mono text in a small pill `background: #1A1A1A`, `color: #6B7280`) + title (Inter medium, `#6B7280`). Right: date in muted mono + `+` character in `#6B7280`.

Row styling (open): `background: #141414`. Title shifts to `#F1F5F9`. `+` changes to `−`. No left accent bar, no color bar, no rotation animation. Just background + text color change.

Expanded content: smooth max-height transition `0 → 500px`, 0.35s ease. Inner padding `1rem 1.5rem 1.5rem`. Content in Inter `#94A3B8` `0.9rem`.

7 Accordion Items:

Item 1 (open by default):
Badge: `IEEE` | Title: `IEEE Contributions & Leadership` | Date: `2023 – 2024`
Content:
— Best Volunteer Award — IEEE Madras Section (2023)
— Top 10 Finalist — IEEE Eureka 2023, Pune Section
— Graphic Designer — IEEE PES Young Professionals Team (2024)
— Past Chairperson — SJCE IEEE SIGHT Chapter (2024)
— Past Graphic Designer — IEEE SJCE Student Branch Chapter

Item 2: Badge: `Certification` | Title: `TATA AI Virtual Internship — Forage` | Date: `June 2025`
Content: `"Simulation-based internship covering AI in manufacturing, data analysis, and ML model deployment using Python. Conducted via the Forage platform in collaboration with TATA."`

Item 3: Badge: `Certification` | Title: `SocialEagle AI Upskill Challenge` | Date: `June 2025`
Content: `"Intensive 3-day challenge covering core AI/ML concepts, real-world implementation, and prompt-based model tasks with industry expert mentorship."`

Item 4: Badge: `Certified` | Title: `AI Engineer Certification — OneRoadmap` | Date: `June 2025`
Content: `"Passed the AI Engineer assessment validating core ML fundamentals and practical problem-solving skills. Certified by OneRoadmap."`

Item 5: Badge: `Certified` | Title: `Python Skill Certification — OneRoadmap` | Date: `June 2025`
Content: `"Certified in core Python programming by OneRoadmap. Certified by CEO & Founder Gaurav Ghai."`

Item 6: Badge: `Workshop` | Title: `AI Sustainability Workshop — PSG Tech` | Date: `April 24, 2025`
Content: `"Pre-conference workshop: 'Driving Sustainability through AI: From Concept to Impact' — focused on AI's role in sustainable engineering innovation."`

Item 7: Badge: `NVIDIA` | Title: `NVIDIA DLI — AI for Satellite Imagery` | Date: `April 2025`
Content: `"Deep learning certification from NVIDIA Deep Learning Institute on applying ML to satellite imagery for disaster risk assessment and geospatial analysis."`

Accordion items animate on scroll enter: entire list fades in at once. No per-item stagger.

---

**SECTION 11 — CONTACT:**

ID: `contact`. Eyebrow: `// CONTACT` (JetBrains Mono, cyan, uppercase). Heading: `Let's Connect` — centered, white.

Subtext (Inter, `#6B7280`, centered, max-width 520px): `"I'm open to embedded engineering roles, AI collaboration, and freelance projects. Best way to reach me is LinkedIn — I check it daily."`

Two-column layout desktop (5 col info / 7 col form). Mobile: form first (order-1), info below (order-2).

**Left column — Contact Info:**

Plain typographic block. No card, no border, no icons row. Just text lines:

Line 1 (Inter, `#F1F5F9`, 1rem): `arisudant@gmail.com`
Line 2 (Inter, `#6B7280`, 0.85rem, mono): `Email — preferred for detailed enquiries`

Gap 1.5rem

Line 3 (Inter, `#F1F5F9`, 1rem): `Salem, Tamil Nadu, India`
Link below: `View on Maps →` — plain underlined text, `#7C3AED` color, links to `https://www.google.com/maps/search/Seelanayakanpatty,+Salem`, opens in new tab.

Gap 1.5rem

Social row — three plain underlined text links on one line, separated by a single space, Inter 0.95rem:
`LinkedIn` → `https://www.linkedin.com/in/arisudanth/` (violet, bold — this is primary)
`GitHub` → `https://github.com/Arisudan`
`Medium` → `https://medium.com/@Arisudan`

Each link: `color: #F1F5F9`, underline on hover, turns `#7C3AED` on hover. LinkedIn link starts in `#7C3AED` to visually signal it as primary. Transition 0.2s.

**ABSOLUTE RULE: No phone number, no WhatsApp link, no mobile number in any form in this section or anywhere on the page.**

**Right column — Contact Form:**

Form container: `background: #111111`, `border: 1px solid #1F1F1F`, `border-radius: 16px`, padding `2rem`.

Fields (label above in JetBrains Mono `#6B7280` 0.75rem uppercase, field below):
- `Full Name` — text input
- `Email Address` — email input
- `Subject` — text input
- `Message` — textarea, min-height 120px

Input/textarea styling: `background: #0A0A0A`, `border: 1px solid #1F1F1F`, `border-radius: 8px`, `color: #F1F5F9`, padding `0.75rem 1rem`. On focus: `border-color: #7C3AED`. No outer glow ring. Transition 0.2s.

Submit button: full width, `background: #7C3AED`, white Inter medium, padding `0.85rem`. Hover: `background: #6D28D9`. No glow, no scale, no shadow. On click: button text → `Sending...`. On success: button `background: #16A34A`, text → `Sent ✓`. On error: button `background: #DC2626`, text → `Failed — Try Again`. Inline state changes only, no SVG loaders, no toast popups.

On success: below the button, a single line appears with `opacity 0→1, 0.4s`: `"✓ Got it — I'll get back to you within 24 hours."` in `#4ADE80`, Inter small.

Wire form to Formspree. Set `action` to Formspree endpoint in the `fetch()` call. No mock fallback on production.

---

**SECTION 12 — FOOTER:**

`background: #080808`, `border-top: 1px solid #1F1F1F`. Padding `1.75rem`. Single line, centered:

`Arisudan TH — Built from scratch, 2025`

Inter, `#6B7280`, 0.85rem. Nothing else. No logo repeat, no nav links, no social icons in footer.

---

**SCROLL-TO-TOP BUTTON:**

Appears (fade-in 0.3s) when `scrollY > 400`. Fixed, bottom-right, `2rem` from edges. `background: #1A1A1A`, `border: 1px solid #2D2D2D`, `border-radius: 8px`, `40px × 40px`. White up-arrow `↑` centered, `1rem` mono. On hover: `border-color: #7C3AED`, `color: #7C3AED`. No scale, no glow. On click: smooth scroll to top.

---

**SEO & META:**

```
<title>Arisudan TH — Embedded Engineer & AI Prompt Engineer</title>
<meta name="description" content="Portfolio of Arisudan TH — Embedded Systems Engineer specializing in FreeRTOS, STM32, ESP32, and AI Prompt Engineering. Salem, Tamil Nadu." />
<meta name="keywords" content="Arisudan, Embedded Engineer, FreeRTOS, STM32, AI Prompt Engineering, Salem, Tamil Nadu" />
<meta property="og:title" content="Arisudan TH — Embedded Engineer" />
<meta property="og:description" content="Real-time systems, embedded Linux, and AI automation." />
<meta name="theme-color" content="#7C3AED" />
<link rel="canonical" href="[deployed URL]" />
```

---

**GLOBAL INTERACTION RULES:**

All links: `target="_blank" rel="noopener noreferrer"` for external URLs. Internal anchors scroll smoothly with 80px offset.
All transitions: `transition: all 0.2s ease` on interactive elements unless specified otherwise.
All images below the fold: `loading="lazy"`.
`prefers-reduced-motion`: wrap all `@keyframes`, `transition`, and `transform` declarations in `@media (prefers-reduced-motion: no-preference)`.
No custom cursor. No particle background. No magnetic buttons. No glassmorphism anywhere.

---

**FINAL PRODUCTION CHECKLIST:**

- Phone number `+91 94871 84356` appears NOWHERE on the site — search the entire codebase before delivery
- LinkedIn `https://www.linkedin.com/in/arisudanth/` appears in: Navbar button, Hero (below stats or as a social line), Contact info column, and Footer excluded (footer is plain text only)
- All 9 project GitHub links are real and verified. QuickSplit Pro and SecureCheck Pro and ResumeIQ have Live Site links — confirm they appear in card footer
- Medium link `https://medium.com/@Arisudan` appears in: Writing section (all 3 cards + view all link) and Contact info social row
- Writing section uses placeholder articles — clearly noted in code comments so they can be replaced
- Formspree endpoint is wired and tested (not mocked)
- Tailwind v4 only — `tailwind.config.js` deleted, all tokens in `@theme {}` inside `index.css`
- Site tested at 375px, 768px, 1280px
- No placeholder emails, no placeholder phone numbers, no `info@site.com`, no `(800) 123 45 67`
- Footer reads exactly: `Arisudan TH — Built from scratch, 2025`
- Resume PDF link confirmed working: `https://arisudan.github.io/portfolio/assets/files/24MU01-ArisudanTHResume.pdf`
- `prefers-reduced-motion` suppresses all animations
- Page load under 2.5 seconds with lazy loading active

---

That is your complete, final, production-ready Antigravity prompt. Every section is fully specified with real data, real links, real copy, and zero placeholder contact information beyond what you've approved.