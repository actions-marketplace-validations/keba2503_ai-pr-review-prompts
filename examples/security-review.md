# Example Output: Security Review (Express API)

Typical AI response when using `prompts/security/general.md` on a PR with API changes.

---

**routes/auth.ts**

- **Line 15** — `CRITICAL` — Database query uses string interpolation instead of parameterized queries: `` `SELECT * FROM users WHERE email = '${email}'` ``.
  *Remediation:* Use parameterized queries: `db.query('SELECT * FROM users WHERE email = $1', [email])`.

- **Line 32** — `HIGH` — Password stored using MD5 hashing.
  *Remediation:* Replace with bcrypt or argon2: `await bcrypt.hash(password, 12)`.

**middleware/cors.ts**

- **Line 8** — `MEDIUM` — CORS origin set to `*` on an authenticated API.
  *Remediation:* Restrict to known origins: `origin: ['https://app.example.com']`.

**lib/token.ts**

- **Line 3** — `CRITICAL` — JWT secret hardcoded as `"my-secret-key"`.
  *Remediation:* Move to environment variable: `process.env.JWT_SECRET`. Add to `.env.example` without the value.

---

## Summary

| Severity | Count | Top Fix |
|----------|-------|---------|
| Critical | 2 | SQL injection in auth route |
| High | 1 | Weak password hashing |
| Medium | 1 | Overly permissive CORS |

**Total: 4.** Fix critical issues before merging.
