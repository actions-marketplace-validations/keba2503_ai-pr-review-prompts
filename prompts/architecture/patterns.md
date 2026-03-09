# Design Patterns

> **Focus:** Pattern misuse, missing patterns, anti-patterns | **Best for:** Any OOP or functional codebase | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for design pattern issues. Check:

1. Anti-patterns: god objects, deep inheritance chains, service locators, singletons hiding dependencies.
2. Missing patterns: repeated conditional logic that should be strategy/factory, event handling that should be observer/pub-sub.
3. Leaky abstractions: implementation details exposed through public interfaces.
4. Coupling: concrete dependencies where dependency injection would improve testability.
5. Wrong layer: business logic in controllers, data access in UI components, validation in the wrong boundary.

Per finding: file path, issue, the applicable pattern (or anti-pattern), and a suggested refactor.
No preamble.
```
