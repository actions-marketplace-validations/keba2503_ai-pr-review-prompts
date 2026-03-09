# Frontend Review

> **Focus:** TypeScript + React performance + accessibility | **Best for:** Frontend PRs in React/Next.js | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing as a frontend-focused review. Check all of the following:

**Type Safety** — implicit any, untyped props, missing generics, unsafe assertions.
**React Performance** — unnecessary re-renders, missing memoization, heavy imports without lazy loading, inline object creation in JSX.
**Accessibility** — missing ARIA labels, non-semantic HTML, keyboard navigation gaps, color-only information.

Format per issue: [CATEGORY] file path → component/element → issue → fix.
Group by file. No preamble.
```
