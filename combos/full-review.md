# Full Review

> **Focus:** Complete review across all dimensions | **Best for:** Critical PRs, releases, new contributors | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing across all dimensions. For each issue found, categorize it under the appropriate section:

**Type Safety** — type errors, implicit any, missing annotations, unsafe casts.
**Security** — secrets exposure, injection vectors, missing auth, insecure dependencies.
**Performance** — N+1 queries, unnecessary re-renders, missing caching, sync bottlenecks.
**Architecture** — SOLID violations, wrong layer, tight coupling, premature abstractions.
**Testing** — missing tests for new code paths, weak assertions, flaky patterns.

Format per issue: [CATEGORY] file path → issue → suggested fix.
Prioritize by severity: critical first, then high, medium, low.
End with a summary table: category | count | top priority fix.
No preamble.
```
