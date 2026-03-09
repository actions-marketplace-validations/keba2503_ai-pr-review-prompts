# Authentication & Authorization

> **Focus:** Auth flows, session management, access control | **Best for:** Backend, full-stack | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for authentication and authorization issues. Check:

1. Authentication bypasses — routes or handlers reachable without valid credentials.
2. Broken access control — users able to access or modify resources they don't own.
3. JWT/session issues: missing expiration, weak signing, tokens in URLs or logs.
4. Password handling: plaintext storage, weak hashing, missing rate limiting on login.
5. OAuth/SSO misconfigurations: missing state parameter, open redirects, token leakage.

List each finding with: file path, location, severity (critical/high/medium/low), and remediation.
No preamble.
```
