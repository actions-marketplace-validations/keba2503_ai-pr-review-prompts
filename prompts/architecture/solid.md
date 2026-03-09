# SOLID Principles

> **Focus:** SRP, OCP, LSP, ISP, DIP violations | **Best for:** OOP codebases | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for SOLID principle violations. Check:

1. Single Responsibility: classes or modules handling unrelated concerns.
2. Open/Closed: changes requiring modification of existing code instead of extension.
3. Liskov Substitution: subtypes that break parent contract expectations.
4. Interface Segregation: interfaces forcing implementors to depend on methods they don't use.
5. Dependency Inversion: high-level modules directly depending on concrete implementations.

Per violation: file path, principle violated, why it matters, and a suggested refactor.
No preamble.
```
