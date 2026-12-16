# Data model

> **Stub.** Issue #8 designs the full schema and ER diagram, then writes it in `server/prisma/schema.prisma`.

## Tables

| Table              | Purpose                                                                                         |
| ------------------ | ----------------------------------------------------------------------------------------------- |
| `users`            | Everyone who can log in.                                                                        |
| `domains`          | Chapter domains such as Web Dev, Cloud, AI/ML. Created by the admin, never hardcoded.           |
| `memberships`      | Links a user to a domain with a role (`user_id`, `domain_id`, `role`). A user can have several. |
| `tasks`            | Work items: title, description, domain, deadline, priority, status, links.                      |
| `task_assignees`   | Which users are assigned to which task (a task can have several assignees).                     |
| `task_comments`    | Comments on a task.                                                                             |
| `task_attachments` | Links and files attached to a task.                                                             |
| `events`           | Chapter events and meetings.                                                                    |
| `event_rsvps`      | RSVPs and volunteer sign-ups for an event.                                                      |
| `attendance`       | Who actually attended an event or meeting.                                                      |
| `transactions`     | Finance ledger entries: income or expense, category, date, optional event link.                 |
| `reimbursements`   | Reimbursement requests from members, with approval status.                                      |
| `announcements`    | Chapter-wide or per-domain announcements.                                                       |
| `notifications`    | In-app notifications for a user.                                                                |
| `activity_logs`    | Audit trail of important actions (especially finance and role changes).                         |

## Task status flow

```
To Do → In Progress → In Review → Done
```

Only a lead or admin can approve a move to **Done**.

## ER diagram

_To be added by issue #8._
