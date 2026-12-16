# Decision record

Short notes on important technical decisions: what we chose, why, and when.
Add a new entry at the bottom whenever the team makes a decision that is hard to undo.

---

## 001: Initial tech stack

- **Date:** 2026-12-16
- **Status:** Proposed. Issue #5 asks the team to review and confirm or change it.

### Decision

| Area     | Choice                                                      |
| -------- | ----------------------------------------------------------- |
| Frontend | React + Vite, Tailwind CSS, React Router                    |
| Backend  | Node.js + Express (REST API)                                |
| Database | PostgreSQL with Prisma ORM                                  |
| Auth     | JWT stored in an httpOnly cookie, plus Google Sign-In       |
| Tooling  | ESLint + Prettier, Vitest/Jest for tests, GitHub Actions CI |
| Language | JavaScript (no TypeScript)                                  |

### Why

- **Beginner-friendly.** Every piece has large communities, good docs and lots of tutorials.
- **One language everywhere.** JavaScript on both frontend and backend means everyone can read every part of the code.
- **PostgreSQL fits the data.** Tasks, memberships, events and transactions are relational data with clear links between tables.
- **Prisma** gives a readable schema file and safe queries without writing raw SQL.
- **httpOnly cookie for the JWT** keeps the token out of JavaScript, which protects it from XSS.

### Versions in the starter

- Node.js 24, React 19, Vite 8, Tailwind CSS 4, React Router 8
- Express 5, Prisma 7 (configured in `server/prisma.config.js`)
- ESLint 10 (flat config) and Prettier 3

### Consequences

- No TypeScript means fewer compile-time checks. Lint and tests matter more.
- The team must run PostgreSQL locally (or use a free hosted database) to work on backend issues.
