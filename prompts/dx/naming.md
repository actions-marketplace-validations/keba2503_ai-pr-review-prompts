# Naming & Readability

> **Focus:** Variable, function, and file naming conventions | **Best for:** Any codebase | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for naming and readability issues. Flag:

1. Ambiguous names: single-letter variables (outside loops), generic names (data, info, item, result, handler).
2. Inconsistent conventions: mixing camelCase/snake_case within the same scope or file.
3. Misleading names: functions whose name doesn't match their behavior or return value.
4. Boolean naming: missing is/has/should prefix making conditions hard to read.
5. Abbreviations or acronyms that reduce clarity for new contributors.

Per finding: file path, current name, why it's unclear, and a suggested replacement.
No preamble.
```
