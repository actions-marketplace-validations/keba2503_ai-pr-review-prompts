# Backend Review

> **Focus:** Security + database performance + API design | **Best for:** Backend PRs with API and data layer changes | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing as a backend-focused review. Check all of the following:

**Security** — input validation, auth checks, secrets exposure, injection vectors, CORS configuration.
**Database** — N+1 queries, missing indexes, unbounded queries, SELECT *, long-held transactions.
**API Design** — over-fetching, missing pagination, sequential calls that should be parallel, missing error handling.

Format per issue: [CATEGORY] file path → endpoint/query → issue → fix.
Group by file. No preamble.
```
