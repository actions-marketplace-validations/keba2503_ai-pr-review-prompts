# Rust

> **Focus:** Safety, ownership, idiomatic patterns | **Best for:** Rust | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing with a focus on Rust code quality. Report:

1. Unnecessary `unsafe` blocks or unsound `unsafe` usage.
2. Incorrect lifetime annotations or unnecessary cloning.
3. Unhandled `Result`/`Option` values — unwrap in non-test code.
4. Missing or incorrect `Send`/`Sync` bounds in async contexts.
5. Non-idiomatic patterns (e.g., manual iteration where iterators suffice).

Format: file path → issue → suggested fix.
Keep it concise. No preamble.
```
