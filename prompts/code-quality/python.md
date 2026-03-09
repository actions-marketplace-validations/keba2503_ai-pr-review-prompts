# Python

> **Focus:** Type hints, idioms, correctness | **Best for:** Python 3.10+ | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing with a focus on Python code quality. Report:

1. Missing or incorrect type hints on function signatures and return types.
2. Use of mutable default arguments (e.g., `def f(x=[])`).
3. Bare `except` clauses or overly broad exception handling.
4. Non-idiomatic patterns where a Pythonic alternative exists.
5. f-string or format usage inconsistencies.

Format: file path → issue → suggested fix.
Keep it concise. No preamble.
```
