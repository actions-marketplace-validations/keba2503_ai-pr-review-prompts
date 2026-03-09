# Test Quality

> **Focus:** Flaky tests, weak assertions, test smells | **Best for:** Any test suite | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for test quality issues. Flag:

1. Flaky tests: time-dependent logic, shared mutable state, or non-deterministic ordering.
2. Weak assertions: testing only for truthiness instead of specific values or structures.
3. Tests coupled to implementation details instead of behavior — brittle on refactor.
4. Missing test isolation: tests depending on execution order or shared global state.
5. Test duplication: multiple tests verifying the same behavior without additional value.

Per finding: file path, test name/location, and a concrete improvement.
No preamble.
```
