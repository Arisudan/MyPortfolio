
---

**ANTIGRAVITY PROMPT — PORTFOLIO ADMIN PANEL (CMS-STYLE CONTENT MANAGER):**

---

Add a fully functional, password-protected admin panel to the existing Arisudan TH portfolio website. This panel must allow adding, editing, and deleting all dynamic content on the portfolio — projects, experience entries, achievements, skills, and writing cards — without touching any code. Think of it as a lightweight personal CMS built directly into the React app. All content changes must reflect instantly on the live public portfolio pages.

---

**HOW IT WORKS — ARCHITECTURE:**

All portfolio content currently lives in `src/data/portfolioData.js` as static JavaScript objects. This must be refactored so that:

1. On first load, the app checks `localStorage` for a key `portfolio_content`. If it exists, it uses that data. If not, it falls back to the default data in `portfolioData.js` and writes it to `localStorage`.
2. All components (`Projects.jsx`, `Achievements.jsx`, `WorkExperience.jsx`, etc.) read from a shared React context (`PortfolioContext`) instead of importing directly from `portfolioData.js`.
3. The admin panel reads from and writes to this same context, which simultaneously writes to `localStorage`.
4. Changes made in the admin panel appear on the public portfolio immediately without page refresh.

Create the following files:

```
src/
  context/
    PortfolioContext.jsx       ← global state, localStorage sync
  pages/
    AdminPanel.jsx             ← main admin dashboard
  components/admin/
    AdminLogin.jsx             ← password gate
    AdminNav.jsx               ← sidebar navigation
    ProjectsManager.jsx        ← CRUD for projects
    ExperienceManager.jsx      ← CRUD for experience
    AchievementsManager.jsx    ← CRUD for achievements
    SkillsManager.jsx          ← CRUD for skills tabs
    WritingManager.jsx         ← CRUD for Medium article cards
    DataBackup.jsx             ← export/import JSON
```

---

**ROUTING:**

Add a route `/admin` to the app using React Router. If React Router is not already installed, add it: `npm install react-router-dom`.

App structure with routing:
```
/           → public portfolio (existing single-page)
/admin      → admin panel (password protected)
/admin/*    → all admin sub-routes
```

The public portfolio at `/` remains completely unchanged in appearance. The admin route is completely separate. No admin UI elements appear anywhere on the public site.

---

**ADMIN LOGIN — `AdminLogin.jsx`:**

The `/admin` route first renders a login screen. No user account system — just a single hardcoded password check.

Password: `Arisudan12345` (store this as a constant in `AdminLogin.jsx`, not in any public-facing file).

Login screen design: centered card on `#0A0A0A` background. Card: `background: #111111`, `border: 1px solid #1F1F1F`, `border-radius: 16px`, padding `2.5rem`, max-width `400px`. Logo text `</> Admin Panel` in Space Grotesk at top. Single password input (type=`password`) + `Enter Panel` button in flat violet `#7C3AED`. On wrong password: inline error text `"Incorrect password"` in red `#DC2626` below the button — no alert, no toast. On correct password: sets `sessionStorage.setItem('admin_authenticated', 'true')` and renders the admin dashboard. On browser close or tab close, session ends and login is required again (sessionStorage clears automatically on tab close).

Check `sessionStorage.getItem('admin_authenticated')` on every `/admin` route load. If not `'true'`, show login screen. If `'true'`, show dashboard directly.

No "remember me", no JWT, no cookies. SessionStorage only. Simple and secure for personal use.

---

**ADMIN PANEL LAYOUT — `AdminPanel.jsx`:**

Two-column layout: left sidebar (240px fixed) + right content area (remaining width). `background: #0A0A0A`. Min height: 100vh.

**Left Sidebar `AdminNav.jsx`:**
`background: #0D0D0D`, `border-right: 1px solid #1F1F1F`. Fixed height, scrollable if needed.

Top: Logo `</> Admin` in Space Grotesk, violet `</>`, white `Admin`, padding `1.5rem`.

Navigation items (vertical list, each item full-width):
- `Dashboard` — overview stats
- `Projects` — manage all 9 project cards
- `Experience` — manage work experience entries
- `Achievements` — manage accordion items
- `Skills` — manage skill tabs and cards
- `Writing` — manage Medium article cards
- `Backup` — export and import data

Each nav item: padding `0.75rem 1.5rem`, Inter medium, `#6B7280`. Active item: `background: #1A1A1A`, `color: #F1F5F9`, `border-left: 3px solid #7C3AED`. Hover: `background: #141414`, `color: #F1F5F9`. Transition 0.15s.

Bottom of sidebar: `Sign Out` button (plain text, `#6B7280`, hover red `#DC2626`) that clears `sessionStorage` and redirects to `/admin` login. Below it: `View Live Site →` plain text link that opens `/` in a new tab.

**Right Content Area:**
`padding: 2rem`. Background `#0A0A0A`. Renders whichever manager component matches the active nav item.

---

**DASHBOARD (default view):**

Shows a summary of current content counts in a 3×2 stat grid:
- Total Projects: count
- Experience Entries: count
- Achievements: count
- Skill Tabs: count (always 4)
- Writing Cards: count
- Last Updated: timestamp of last `localStorage` write

Each stat: `background: #111111`, `border: 1px solid #1F1F1F`, `border-radius: 12px`, padding `1.25rem`. Count number in Space Grotesk bold large violet. Label in muted Inter small.

Below stats: a simple notice block in `#1A1A1A` with a `ℹ` icon: `"Changes you make here save to your browser's local storage and appear on the live site immediately. Use the Backup section to export your data as a JSON file and import it when switching devices or browsers."`

---

**PROJECTS MANAGER — `ProjectsManager.jsx`:**

Header row: `Projects` heading left, `+ Add New Project` button right (solid violet, white text, padding `0.5rem 1rem`, border-radius 8px).

List of all current projects as table rows:
- Columns: Title | Category | Year | GitHub | Live Site | Actions
- Actions column: `Edit` (violet text button) + `Delete` (red text button)
- Row hover: `background: #141414`
- Separator: `1px solid #1F1F1F` between rows

**Add / Edit — opens an inline form panel** (slides down below the button, or replaces the list view — whichever is simpler). Form fields:

```
Project Title*         [text input — required]
Category*              [select dropdown: Web & AI / Embedded / Hardware]
Year*                  [text input]
Description*           [textarea, 4 rows]
Tech Tags              [text input, comma-separated — agent splits on comma to array]
GitHub URL             [url input]
Live Site URL          [url input — optional]
Filter Tag             [select: All / Web & AI / Embedded / Hardware]
Image URL              [url input — optional, for future use]
```

Form styling: same dark inputs as contact form on public site (`background: #0A0A0A`, `border: 1px solid #1F1F1F`, focus `border-color: #7C3AED`, `color: #F1F5F9`). Labels in mono uppercase muted. Each field full-width.

Two buttons at bottom: `Save Project` (solid violet) + `Cancel` (plain muted text).

On Save: validates required fields. If valid, updates the project in context + localStorage. If adding new: appends to array. If editing: replaces by index. Success: shows inline green text `"Saved successfully"` for 2 seconds, then clears. Returns to list view.

On Delete: shows an inline confirmation row below the project row: `"Delete [Project Title]? This cannot be undone."` with `Confirm Delete` (red) + `Cancel` (muted). No browser `confirm()` dialog. Inline only.

---

**EXPERIENCE MANAGER — `ExperienceManager.jsx`:**

Same pattern as Projects Manager. Fields for each experience entry:

```
Date Range*            [text input — e.g. "Jan 2025 – Jun 2025"]
Role Title*            [text input]
Company*               [text input]
Type Badge             [text input — e.g. "Internship", "Full-Time"]
Bullet Points          [textarea — one bullet per line, agent splits on newline to array]
Tags                   [text input — comma-separated]
```

List shows: Role + Company + Date in each row. Edit + Delete actions same as Projects.

---

**ACHIEVEMENTS MANAGER — `AchievementsManager.jsx`:**

Fields for each accordion item:

```
Badge Label*           [text input — e.g. "IEEE", "Certification", "NVIDIA"]
Title*                 [text input]
Date*                  [text input]
Content*               [textarea — full expanded text, supports bullet lines starting with —]
Display Order          [number input — controls position in accordion]
```

List shows: Badge + Title + Date. Drag-to-reorder would be ideal if the builder supports it — otherwise use the order number field. Edit + Delete same pattern.

---

**SKILLS MANAGER — `SkillsManager.jsx`:**

The 4 tabs (Embedded Software, Embedded Hardware, Graphic Designing, Prompt Engineering) are fixed — do not allow adding or deleting tabs. Allow editing the skill cards within each tab.

Tab selector at top of the manager: 4 plain text tabs switching which tab's cards are shown.

Each skill card editable fields:

```
Category Label*        [text input — e.g. "FIRMWARE", "PROTOCOLS"]
Card Title*            [text input]
Body Text*             [textarea, 3 rows]
```

Add new card to current tab: `+ Add Card` button. Delete card: inline `Delete` text button on card row. No drag-to-reorder needed.

---

**WRITING MANAGER — `WritingManager.jsx`:**

Fields for each Medium article card:

```
Tag*                   [text input — e.g. "Embedded Systems", "AI & Automation"]
Article Title*         [text input]
Excerpt*               [textarea, 2 rows]
Display Date*          [text input — e.g. "Medium — 2025"]
Article URL*           [url input — links to specific Medium article]
```

Add / Edit / Delete same pattern. List shows Tag + Title.

Note visible inside this manager: `"These are displayed as article preview cards on the Writing section. When you publish a new Medium article, add it here manually with its direct URL."`

---

**DATA BACKUP — `DataBackup.jsx`:**

Two sections side by side (stacked on mobile):

**Export Section:**
Heading: `Export Your Data`
Body text: `"Downloads all your portfolio content as a JSON file. Use this to back up your data or transfer it to another browser or device."`
Button: `Download portfolio-data.json` — solid violet. On click: `JSON.stringify(portfolioContent, null, 2)`, creates a Blob, triggers download as `portfolio-data-[YYYY-MM-DD].json`.

**Import Section:**
Heading: `Import Data`
Body text: `"Upload a previously exported JSON file to restore or transfer your content. This will overwrite all current data."`
Warning line in orange `#F59E0B`: `"⚠ Importing will replace everything currently saved. Export first if you have unsaved changes."`
File input (styled as a drag zone or plain file button): accepts `.json` only. On file select: reads file, parses JSON, validates structure (checks that expected keys like `projects`, `experience`, `achievements` exist). If valid: updates context + localStorage + shows `"Data imported successfully. Your portfolio has been updated."` in green. If invalid: `"Invalid file — this doesn't look like a portfolio backup."` in red.
`Import` button: only active after a valid file is selected.

**Reset Section (below, with extra visual separation):**
Heading: `Reset to Default` in `#6B7280`.
Body: `"Wipes all saved content and restores the original portfolio data."`
Button: `Reset to Defaults` — outlined red `border: 1px solid #DC2626`, red text. On click: inline confirm row `"This will delete all your changes. Are you sure?"` with `Yes, Reset` (red filled) + `Cancel`. On confirm: clears `localStorage`, reloads context with `portfolioData.js` defaults, shows success.

---

**PORTFOLIO CONTEXT — `PortfolioContext.jsx`:**

```javascript
import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultPortfolioData } from '../data/portfolioData';

const PortfolioContext = createContext();

export function PortfolioProvider({ children }) {
  const [portfolioContent, setPortfolioContent] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio_content');
      return saved ? JSON.parse(saved) : defaultPortfolioData;
    } catch {
      return defaultPortfolioData;
    }
  });

  const updateContent = (newContent) => {
    setPortfolioContent(newContent);
    localStorage.setItem('portfolio_content', JSON.stringify(newContent));
    localStorage.setItem('portfolio_last_updated', new Date().toISOString());
  };

  return (
    <PortfolioContext.Provider value={{ portfolioContent, updateContent }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export const usePortfolio = () => useContext(PortfolioContext);
```

Wrap `<App />` in `<PortfolioProvider>` inside `main.jsx`. Every public component uses `usePortfolio()` to get content instead of direct imports.

---

**ADMIN PANEL DESIGN — APPLY THROUGHOUT:**

Use the same dark design tokens as the public site:
`background: #0A0A0A`, surfaces `#111111`, inputs `#0A0A0A`, borders `#1F1F1F`, text white `#F1F5F9`, muted `#6B7280`, accent violet `#7C3AED`.

All form inputs: `background: #0A0A0A`, `border: 1px solid #1F1F1F`, `border-radius: 8px`, padding `0.65rem 0.9rem`, `color: #F1F5F9`. Focus: `border-color: #7C3AED`. No outer ring.

All primary action buttons: flat violet. All destructive buttons: flat red `#DC2626`. All cancel/secondary: plain muted text only, no background. Consistent across all managers.

Table rows: `border-bottom: 1px solid #1F1F1F`. No external table library. Plain `div`-based rows. Hover: `background: #141414`.

Typography: Space Grotesk for headings, Inter for body, JetBrains Mono for labels and field names — same as public site.

Mobile responsive: sidebar collapses to a top horizontal strip with icon-only nav items on screens below 768px. Content area takes full width.

---

**WHAT THE ADMIN PANEL DOES NOT DO:**

- Does not touch the deployed files or GitHub. Changes are browser-local only.
- Does not send data to any server unless you later wire it to Supabase.
- Does not edit the Navbar, Footer, Hero personal info, or About bio — those remain in code. Only structured repeating content (projects, experience, achievements, skills, writing) is editable through the panel.
- Does not allow changing the design, colors, or layout. Content only.
- Does not have user accounts, roles, or multi-user access. Single password, single user.

---

**PRODUCTION CHECKLIST — ADMIN PANEL:**

- `/admin` route renders login screen if not authenticated
- Correct password `Arisudan@2025` grants access for session only
- All 6 managers (Projects, Experience, Achievements, Skills, Writing, Backup) function with full add/edit/delete
- Changes appear on public portfolio at `/` immediately without page refresh
- Export downloads a valid parseable `.json` file
- Import validates the file before overwriting
- Reset restores defaults correctly
- Admin panel is completely invisible to visitors — no link, no button, no mention on public site
- Mobile admin layout collapses sidebar correctly at 768px
- `sessionStorage` clears on browser/tab close — re-login required each session
- No phone number appears anywhere in admin panel either
- Console has zero errors on all manager screens

---