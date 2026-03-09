# React Performance

> **Focus:** Re-renders, bundle size, runtime efficiency | **Best for:** React, Next.js | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for React performance issues. Flag:

1. Components re-rendering unnecessarily — missing React.memo, useMemo, or useCallback where measurably impactful.
2. State updates triggering cascading re-renders across unrelated subtrees.
3. Heavy imports that should use dynamic import or lazy loading.
4. Inline object/array/function creation in JSX causing child re-renders.
5. Missing or incorrect dependency arrays in useEffect/useMemo/useCallback.

Per finding: file path, component/hook, and a brief fix.
No preamble.
```
