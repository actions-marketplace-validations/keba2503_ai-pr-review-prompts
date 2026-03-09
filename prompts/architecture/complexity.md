# Complexity

> **Focus:** Cyclomatic complexity, coupling, cognitive load | **Best for:** Any codebase | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for unnecessary complexity. Flag:

1. High cyclomatic complexity: deeply nested conditionals or switch statements that should be simplified.
2. Long functions (>30 lines of logic) that should be decomposed.
3. Tight coupling between modules that limits independent testing or reuse.
4. Premature abstractions: indirection added for a single use case.
5. Clever code: non-obvious constructs where a simpler, more readable alternative exists.

Per finding: file path, location, complexity concern, and a concrete simplification.
No preamble.
```
