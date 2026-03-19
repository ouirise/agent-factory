## Phase 1: Planning & Discovery ✅

### Project Overview
**Project Name:** OuiRise AI Agency Portfolio, Dashboard, & Documentation Platform  
**Purpose:** Serve as a living documentation site for OuiRise AI Agency, showcasing agents, prompts, benchmarks, and educational resources for data scientists, developers, and non-technical users interested in agentic engineering.

### Target Audience
1. **Developers:** View agent and prompt catalogs, explore architecture.
2. **Data Engineers:** Monitor agent performance via benchmarks and real-world task completion stats.
3. **Non-technical Users:** Learn how to develop and deploy full-stack projects using AI agents via guides and architecture docs.

### User Stories
1. As a developer, I want to view a catalog of agents and prompts to understand the capabilities and configurations available.
2. As a data engineer, I want to see performance metrics (benchmarks and real-world completion rates) for each agent to evaluate quality and reliability.
3. As a non-technical user, I want to learn how to build and ship a full-stack project using AI agents through interactive guides and clear documentation.

### Features List
1. **Prompt Library:** A curated collection of prompts organized by category and difficulty.
2. **Agent & Skills Builder:** Interface to create or edit custom `config.yaml` files for agent configuration.
3. **Learning Center:** Guides and documentation links for tools such as `continue.dev`, `shadcn-ui`, `Next.js`, `MongoDB`, `Stripe`, `Ollama`, and specific Anthropic guides.
4. **Agent Benchmarking:** Dashboard showing performance stats and completion rates for agents.
5. **Markdown-Enabled Content:** All content should be structured in markdown to allow agents to read and process the site content.

### Platform & Design Requirements
- **Platform:** Web application (responsive across desktop, tablet, mobile)
- **Design Reference:** [ouirise.github.io](https://ouirise.github.io/)
  - Color Scheme & Typography only
  - Clean and professional aesthetic
- **Theme Toggle:** Light theme (white background, blue) | Dark theme (deep maroon background,blue accents)
- **Navigation:** Responsive navbar with theme toggle functionality

### Timeline & Launch Date
- **Launch Date:** Today (immediate deployment)

### Branding & Constraints
- **No Direct Competitors:** Reference large companies as inspiration, not competitors.
- **Design Constraints:** Adhere strictly to OuiRise’s color palette and typography; avoid copying content.
</think>

Great! **Phase 1 is now complete**. We have captured all the essential details about your project:

✅ **User Stories** – Developed, Engineering, and Learning user journeys  
✅ **Features List** – Prompt library, agent builder, learning center, benchmarks, markdown-enabled content  
✅ **Design & Branding** – OuiRise-inspired colors/typography, theme toggle, responsive web app  
✅ **Launch Date** – Today  
✅ **Constraints** – No competitors, reference only large companies  

---

## Phase 2: Design & Style

### Color Themes

#### Dark Theme
- **Backgrounds:** `--void` (#0a0a0a), `--tactical` (#141414), `--mid-dark` (#151515)
- **Surface:** `--surface` (#1f1f1f)
- **Primary Accent:** `--maroon` (#800000), `--bright-maroon` (#a50000)
- **Text:** `--signal` (#f5f5f5)
- **Secondary Text:** `--ghost` → `#555555` (new secondary text color)

#### Light Theme
- **Backgrounds:** White (#ffffff), Light Grey (#f8f9fa)
- **Surface:** Light Grey (#e9ecef)
- **Primary Accent:** Blue (#193cb8)
- **Secondary Accent:** Deep Maroon (#800000) (for consistent branding across themes)
- **Text:** Dark Grey (#212529)

### Typography
- **Headings:** 'Inter', sans-serif (Bold/Extra Bold)
- **Body:** 'Inter', sans-serif (Regular)
- **Code Blocks:** 'JetBrains Mono', monospace
- **Font Size:** 16px base, 1.5x line-height

### Style Guide
- **Spacing System:** 8px base unit (multiples: 8px, 16px, 24px, 32px)
- **Border Radius:** 8px (primary), 4px (secondary/buttons)
- **Shadows:** Subtle, low opacity (0.5–0.8) for elevation, no harsh shadows
- **Icons:** Lucide or Heroicons (line style, 1.5x stroke weight)

### Components Library
- **Framework:** shadcn/ui with TailwindCSS styling utilizing grid and flexbox for dynamic layouts
- **Priority Components:** Header, Footer, Sections, Cards, Buttons, Modals, Forms (with dark/light mode variants)

## Phase 3: Implementation

### Tech Stack
- **Frontend Framework:** Next.js (App Router)
- **Styling:** TailwindCSS with shadcn/ui components
- **Backend/API:** Next.js API Routes
- **Database:** MongoDB (primary) + Supabase (secondary/storage)
- **Markdown Processing:** `remark` library for rendering and parsing
- **CI/CD Pipeline:** GitHub Actions → Vercel

### Code Structure
- **Project Layout:** Standard Next.js directory structure
  - `app/`: Client-side routes and components
  - `app/api/`: Server-side API routes for agents/benchmarks
  - `lib/`: Utility functions and configurations (e.g., `config.yaml` logic)
- **Content Organization:**
  - Markdown files stored in `content/` directory for agent ingestion
  - Separate sections for `agents/`, `prompts/`, and `guides/`
- **State Management:** React Context for theme and UI state


## Phase 4: Testing and Quality Guidelines

### Testing Guidelines
- **Unit Testing:** Jest (coverage target: 80%)
- **E2E Testing:** Playwright (with Playwright MCP Server for agent behavior validation)
- **Markdown Validation:** Verify `remark` renders correctly across all content types

### Bug Tracking
- **Format:** `issues.md` file (Markdown-based)
- **Severity Levels:**
  - `Critical` (Site downtime, core functionality broken)
  - `High` (Major features affected)
  - `Medium` (Minor functionality issues)
  - `Low` (Cosmetic, UX improvements)
- **Status Workflow:** Open → In Progress → Testing → Resolved