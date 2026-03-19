If we break down a coding agent into core sub-agents based on your examples (UI, API, Evaluator), here are several other critical components that typically make a complete system:

*   **Planner / Orchestrator**: Acts as the brain. It analyzes the user's request, breaks it down into sub-tasks, and decides which sub-agent should perform which task.
*   **Code Generator / Writer**: The specialized agent responsible for writing the actual source code based on instructions or generated logic. (Distinct from the API agent which handles integration).
*   **Debugger / Linter**: Scans the generated code for syntax errors, logical bugs, performance issues, or style violations before execution.
*   **Tester**: Writes unit tests, integration tests, or end-to-end scenarios to verify the correctness of the code, often working alongside the Evaluator.
*   **Refiner / Optimizer**: Takes the working code and attempts to improve it for readability, performance, or security without changing its core functionality.
*   **Documentation**: Generates and updates READMEs, API docs, and inline comments to keep the codebase maintainable.
*   **Environment Manager**: Handles the setup, teardown, and configuration of the runtime environment (e.g., installing dependencies, setting up containers).
*   **Feedback Loop Agent**: Monitors the output of the Evaluator and Tester, interprets the feedback, and feeds it back to the Planner or Generator to trigger iterations.

In a robust system, these agents often communicate in a loop:
**Planner** → **Generator** → **Debugger** → **Tester** → **Evaluator** → (Feedback) → **Refiner** → ...

Here is the structured checklist broken down by the sub-agents defined in **Phase 2**. Each agent is given the context needed from the `plan.md` files to execute their specific task without requiring a full reread of the entire history.

---

### **1. Planner & Orchestrator Agent**
**Role:** Analyzes requirements, defines the task flow, and assigns work to sub-agents.
**Context Needed:** Features List, User Stories, Tech Stack (from `plan.md`)
**Task:**
- [ ] **Deconstruct Project:** Break down "OuiRise AI Agency Portfolio" into 4 core modules: `Agent Catalog`, `Benchmark Dashboard`, `Prompt Builder`, `Learning Center`.
- [ ] **Define Workflow:** Create a dependency map (e.g., Benchmark Dashboard requires data from the API agent, which requires MongoDB).
- [ ] **Assign Tasks:**
  - ⬅️ **UI Agent:** Design the layout and theme logic (Dark/Light toggle).
  - ⬅️ **API Agent:** Build endpoints for benchmark stats and agent config.
  - ⬅️ **Content Agent:** Process markdown files in `content/` into renderable HTML.
  - ⬅️ **Doc Agent:** Generate the `issues.md` and `README.md`.

---

### **2. UI Agent**
**Role:** Builds the frontend interface, handles state, and ensures design compliance.
**Context Needed:** Design Guide (Colors, Typography), Tech Stack (Next.js, Tailwind, shadcn/ui), Launch Date
**Task:**
- [ ] **Setup Environment:** Initialize Next.js App Router with Tailwind and shadcn/ui.
- [ ] **Implement Theme System:**
  - Create a context provider for Theme State (Light: `#ffffff`/`#193cb8` | Dark: `#0a0a0a`/`#800000`).
  - Apply CSS variables for `--surface`, `--signal`, `--mid-dark` based on mode.
- [ ] **Build Core Components:**
  - **Navbar:** Responsive, includes logo, theme toggle, and links to sections.
  - **Cards:** For displaying agent cards and benchmarks (using `8px` spacing, `16px` border-radius).
  - **Buttons:** High contrast, `1.5x` stroke weight icons (Lucide/Heroicons).
- [ ] **Responsive Layout:** Ensure mobile-first grid/flex layouts work on tablets and phones.

---

### **3. API Agent**
**Role:** Handles server-side logic, database operations, and data retrieval.
**Context Needed:** Features List (Benchmarks, Agent Config), Database (MongoDB + Supabase), Code Structure
**Task:**
- [ ] **Design DB Schema:** Define collections for `Agents`, `Benchmarks`, `UserConfigs`.
- [ ] **Build Endpoints:**
  - `GET /api/benchmarks`: Fetch performance stats and completion rates from MongoDB.
  - `POST /api/agent-config`: Save/Update `config.yaml` files (stored in MongoDB or Supabase).
  - `GET /api/prompts`: Fetch categorized prompt list (filtered by difficulty).
- [ ] **Markdown Processing API:**
  - Create `/api/parse` endpoint that uses the `remark` library to ingest raw markdown from `content/` and serve rendered HTML.
- [ ] **Validation:** Ensure all inputs (e.g., benchmark scores, config syntax) are validated before saving.

---

### **4. Content & Doc Agent**
**Role:** Manages text content, documentation generation, and issue tracking.
**Context Needed:** Branding & Constraints, Bug Tracking Format, Markdown-Enabled Content requirement
**Task:**
- [ ] **Generate Documentation:**
  - Write `README.md` summarizing the platform, target audience, and tech stack.
  - Create `CHANGELOG.md` for the launch.
- [ ] **Issue Tracking Setup:**
  - Generate the initial `issues.md` file with the required severity levels (Critical, High, Medium, Low).
  - Include the status workflow (Open → In Progress → Testing → Resolved).
- [ ] **Content Ingestion:**
  - Parse and validate all markdown files in the `content/`, `agents/`, and `guides/` directories.
  - Ensure all links (e.g., `continue.dev`, `Anthropic`) are accessible and correctly formatted.

---

### **5. Tester & Evaluator Agent**
**Role:** Validates functionality, runs automated tests, and ensures quality standards.
**Context Needed:** Testing Guidelines (Jest, Playwright), Code Structure, Bug Tracking Format
**Task:**
- [ ] **Run Unit Tests:** Execute Jest on core API routes (`/api/benchmarks`, `/api/agent-config`) targeting 80% coverage.
- [ ] **E2E Testing:** Use Playwright to test critical paths:
  - Theme toggle switch from Light to Dark.
  - Agent card rendering and "Learn More" link functionality.
  - Agent configuration form submission.
- [ ] **Markdown Validation:** Run `remark` locally to check all content files for syntax errors.
- [ ] **Log Issues:** Any failures are logged to `issues.md` with the appropriate severity level (e.g., "API Endpoint timeout" = High).

---

### **6. Refiner & Optimizer Agent**
**Role:** Polishes the product for performance, security, and code quality.
**Context Needed:** Bug Tracking (Low severity tasks), Code Structure, Design Constraints
**Task:**
- [ ] **Performance Optimization:** Minimize bundle size, optimize Next.js images, and ensure fast load times on the Dashboard.
- [ ] **Code Review:** Check for security vulnerabilities in API routes and ensure all inputs are sanitized.
- [ ] **Design Compliance Audit:** Verify all new code strictly adheres to OuiRise's color palette and typography (e.g., no unauthorized hex codes).
- [ ] **Documentation Updates:** Add inline comments and update `README.md` if new features or constraints are implemented.

---

### **Launch & Deployment Checklist**
**Executed by:** All Agents (final handoff)
**Deadline:** Today
- [ ] **CI/CD Pipeline:** Verify GitHub Actions builds successfully and deploys to Vercel.
- [ ] **Final QA:** Confirm all features work in both Light and Dark modes.
- [ ] **User Story Validation:**
  - [ ] Developer can view agents/prompts.
  - [ ] Data Engineer can view benchmarks.
  - [ ] Non-technical user can learn to build projects via guides.
- [ ] **Handoff:** Archive final `issues.md` (with all bugs resolved) and `config.yaml` for future agents.