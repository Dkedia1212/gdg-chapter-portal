# Roles and permissions

> **Stub.** Issue #9 turns this into a full role-permission matrix (who can do what, per module).

## Roles

| Role                           | Summary                                                                                                         |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| **Super Admin / Chapter Lead** | Sees everything: all domains, tasks, finances and events. Creates domains, assigns domain leads, manages users. |
| **Domain Lead**                | Creates and assigns tasks within their domain, reviews submissions, sees their domain's progress and members.   |
| **Member**                     | Sees their own tasks, updates their status, comments, sees events, views their own profile.                     |
| **Treasurer** (optional)       | Manages finances without full admin rights.                                                                     |

## Roles are per domain

A user can belong to several domains with a **different role in each**. For example: Member in Web Dev, Lead in Cloud.

So the role is **not** a single column on `users`. It lives in a separate `memberships` table:

```
memberships (user_id, domain_id, role)
```

Super Admin and Treasurer are chapter-wide roles, not tied to one domain. Issue #8 decides exactly how to store them.

Domains (Web Dev, Cloud, AI/ML, App Dev, Flutter, ...) are created by the admin in the app. **Never hardcode domain names.**

## Rules worth knowing early

- Only a Domain Lead (of that task's domain) or a Super Admin can move a task to **Done**.
- Finance is restricted to Super Admin and Treasurer. Everyone else sees only a read-only summary.
- Every API route checks role **and** domain (issue #18).

## Permission matrix

_To be filled in by issue #9._

| Action | Super Admin | Domain Lead | Member | Treasurer |
| ------ | ----------- | ----------- | ------ | --------- |
| ...    |             |             |        |           |
