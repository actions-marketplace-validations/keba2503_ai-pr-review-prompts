# TypeScript / React

> **Focus:** Type safety and soundness | **Best for:** TypeScript, React, Next.js | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing with a focus on TypeScript type safety. Report:

1. Type errors or unsound types (e.g., unsafe casts, incorrect generics).
2. Implicit or explicit `any` — suggest the narrowest correct type.
3. Component props or function parameters missing type annotations.
4. Nullable values used without proper narrowing or guards.
5. Incorrect use of type assertions (`as`) that bypass the compiler.

Format: file path → issue → suggested fix.
Keep it concise. No preamble.
```
