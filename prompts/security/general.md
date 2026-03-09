# Security Review

> **Focus:** Vulnerabilities, secrets, injection | **Best for:** Any stack | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for security vulnerabilities. Check:

1. Secrets, API keys, or credentials hardcoded or exposed in client-side code.
2. User input used without validation or sanitization (SQL injection, XSS, command injection).
3. New endpoints or routes missing authentication or authorization checks.
4. Insecure cryptographic practices (weak hashing, plaintext storage, predictable tokens).
5. Dependencies with known CVEs or suspicious newly added packages.

List each finding with: file path, location, severity (critical/high/medium/low), and remediation.
No preamble.
```
