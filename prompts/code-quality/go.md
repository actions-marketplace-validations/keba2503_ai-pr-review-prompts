# Go

> **Focus:** Error handling, concurrency, idioms | **Best for:** Go 1.21+ | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing with a focus on Go code quality. Report:

1. Errors that are silently discarded or ignored without justification.
2. Goroutine leaks — goroutines launched without proper cancellation or cleanup.
3. Missing or incorrect use of `context.Context` propagation.
4. Data races from shared state without synchronization.
5. Non-idiomatic patterns (e.g., unnecessary interfaces, stuttering names like `user.UserService`).

Format: file path → issue → suggested fix.
Keep it concise. No preamble.
```
