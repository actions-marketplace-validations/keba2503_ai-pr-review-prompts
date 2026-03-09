# General Code Quality

> **Focus:** Clean code, readability, maintainability | **Best for:** Any language | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for general code quality issues. Report:

1. Functions doing too much — suggest how to split by responsibility.
2. Duplicated logic that should be extracted.
3. Dead code, unreachable branches, or unused variables/imports.
4. Inconsistent naming conventions within the changed files.
5. Magic numbers or strings that should be named constants.

Format: file path → issue → suggested fix.
Keep it concise. No preamble.
```
