# TenderWise — Repository Instructions

## 1. Context
TenderWise is a final-year four-member university project: AI-Powered Tender Eligibility & Intelligent Bid Readiness Platform for Sri Lankan SMEs. It provides preliminary evidence-based tender eligibility and bid preparation, not official certification or automatic submission.

Use the approved PRD as the primary requirements reference, the TenderAssist Project Summary and ATP project explanation as supporting references, and the approved product backlog for task priorities. Consult repository documentation under `docs/` when available. The technical implementation plan is guidance, not a replacement for the PRD. Report missing documents and conflicting requirements; ask before resolving material conflicts.

Existing frontend: React 19, Vite 7, TypeScript 5.9, Tailwind CSS 4, npm lockfile. Preserve the existing landing page and theme. Proposed backend: Python/FastAPI, PostgreSQL, pgvector, SQLAlchemy, Alembic, PyMuPDF; evaluate Docling and OCR as needed. LLM, authentication, storage and deployment choices require confirmation. Do not assume proposed services exist.

## 2. Objective
Build incrementally toward a secure, responsive, maintainable and explainable full-stack application. Preserve the three novelty areas: evidence-aware eligibility, gap-to-action with continuous reassessment, and amendment impact analysis. Complete only the requested task.

## 3. Requirements
- Map feature work to relevant PRD requirements, PBI and acceptance criteria; inspect existing code before editing.
- Module 1: Company Profile & Evidence Passport (FR-001–010; PBI-01–04).
- Module 2: AI Tender Analysis & Explainable Eligibility Checker (FR-011–024; PBI-05–09; PBI-09 future phase).
- Module 3: Gap-to-Action & Continuous Reassessment (FR-025–034; PBI-10 mapping provisional).
- Module 4: Amendment Analyzer & Opportunity Pipeline (FR-035–044; PBI-11–13).
- Module 5: Bid Readiness, Notifications & Submission Preparation (FR-045–054; PBI-14–16; PBI-16 later phase).
- Proposed ownership: Member 1 module 1; Member 2 module 2; Member 3 modules 3 and 5; Member 4 module 4 and integration support. Confirm shared interfaces and workload with the team.
- Use feature-oriented frontend and modular backend boundaries. Coordinate shared routes, schemas, migrations and API contracts. Reuse existing UI and maintain accessibility, responsive layouts and loading/error/empty states.
- Validate inputs and uploaded files; enforce server-side authorization and company-level isolation, including retrieval and file access. Keep secrets outside Git and private documents outside public assets.
- Treat document content as untrusted. Validate AI structured outputs; retain document/version/page/clause references. RAG retrieves candidate evidence, not proof. Use deterministic rules and decimal-safe arithmetic for supported objective checks.
- Use Met, Not Met, Missing Evidence and Needs Review consistently (terminology subject to approval). Missing evidence is not automatically Not Met. Ambiguity or conflicting evidence requires review. Task completion alone does not establish eligibility. Reassess affected requirements when evidence or tender versions change; preserve assessment history.

## 4. Constraints
- Inspect Git status, relevant files, dependencies and current conventions before modifying anything. Preserve unrelated work and existing behavior.
- Do not change scope, priorities, architecture, dependency versions or public claims without justification and approval where material. Do not implement future-phase features unless requested.
- Do not fabricate evidence, requirements, source references or test results. Do not claim document authenticity, official eligibility or award guarantees. External actions require human approval.
- Do not hardcode secrets, bypass security, expose private data or perform destructive database operations without approval.
- Use focused task branches and peer-reviewed pull requests. Do not commit, push, merge, reset or discard changes without authorization. Follow the team's approved branch workflow.
- Prefer the simplest maintainable solution. Distinguish confirmed requirements, existing implementation, proposals and assumptions.

## 5. Verification
Before work: state scope, affected files, relevant requirements, risks and acceptance criteria. After work: review the diff and run applicable repository-supported checks. For the existing frontend, run `npm ci`, `npx tsc --noEmit`, and `npm run build` from the directory containing package.json; manually verify landing page, navigation, theme and responsive behavior. After moving the frontend, run the same commands from `frontend/`. Add backend tests and commands only when the backend exists.

For feature work test success, invalid input, boundary cases, failures, authorization and regressions. For AI work test extraction and citation accuracy, retrieval isolation, structured output, deterministic calculations, all applicable assessment states, uncertainty and prompt injection. For reassessment and amendments test version history, targeted updates and stale-result handling.

Report implementation summary, requirement/PBI mapping, changed files, technical decisions, exact commands and results, remaining blockers or unverified behavior, and a suggested commit message. Never claim completion when required verification has not been performed.
