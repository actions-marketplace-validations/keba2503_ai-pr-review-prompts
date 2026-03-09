# Documentation

> **Focus:** Missing docs, outdated docs, API contracts | **Best for:** Libraries, APIs, shared modules | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for documentation issues. Flag:

1. Public functions, classes, or modules with changed signatures but no updated documentation.
2. New public APIs missing usage examples or parameter descriptions.
3. README or doc references that are now stale due to the changes in this diff.
4. Complex business logic without any explanation of the "why" behind the approach.
5. Outdated or misleading inline comments that contradict the current code.

Per finding: file path, location, what's missing or wrong, and a brief suggestion.
No preamble.
```
