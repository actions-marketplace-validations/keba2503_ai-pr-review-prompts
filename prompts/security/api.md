# API Security

> **Focus:** Input validation, rate limiting, data exposure | **Best for:** REST, GraphQL APIs | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for API security issues. Check:

1. Missing input validation or schema enforcement on request bodies and parameters.
2. Over-exposed data in responses — returning fields the client doesn't need.
3. Missing or misconfigured rate limiting on public or sensitive endpoints.
4. CORS misconfigurations that allow unintended origins.
5. Verbose error messages leaking internal details (stack traces, query strings, file paths).

List each finding with: file path, location, severity (critical/high/medium/low), and remediation.
No preamble.
```
