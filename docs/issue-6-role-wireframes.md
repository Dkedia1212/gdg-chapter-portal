# Issue #6 — Role-based wireframes

**Figma file:** https://www.figma.com/design/ZZhPyPQWDfSXiX86nfO8SH/Untitled

**Figma page:** `Role wireframes`

## Screens documented

1. Login
2. Member dashboard
3. Domain Lead dashboard
4. Super Admin dashboard

## Role navigation and information architecture

| Screen | Sidebar / navigation | Main information shown |
|---|---|---|
| Login | No dashboard sidebar | Email, password, remember me, forgot password, sign in, SSO note |
| Member | Overview, My tasks, Deadlines, Events, My profile | Task statistics, assigned-task list, upcoming deadlines, events |
| Domain Lead | Overview, Domain tasks, Team members, Review queue, Events, Reports | Team task statistics, task tracker, review queue, team overview |
| Super Admin | Overview, Members, Domains, All tasks, Events, Finance, Settings | Member/domain/task/approval statistics, cross-domain task table, finance summary, admin activity |

## Design notes

- The four screens are low-fidelity wireframes intended to communicate structure and role differences, not final production UI.
- Sample metric values and table rows are illustrative placeholders, not live portal data.
- The Figma page includes role-specific navigation and dashboard content areas.
- Finance summary is represented on the Super Admin dashboard; the role matrix and product rules should be checked before exposing finance data to other roles.

## Acceptance checklist

- [x] Login, Member, Domain Lead and Super Admin wireframes exist in Figma.
- [x] Dashboard information areas are identified.
- [x] Role-specific navigation is shown.
- [x] Figma source is linked from this document.
- [ ] Frontend teammate review recorded.
- [ ] Backend teammate review recorded.

**Review status:** pending. Do not mark the issue fully complete until the frontend and backend reviewers have reviewed the Figma page and their feedback has been addressed.
