# ai-pr-review-prompts

**[Español](README.es.md)** | English

Copy-paste prompts for AI-powered pull request reviews. No setup, no dependencies, no config. Just grab a prompt, paste it with your diff, and get actionable feedback in seconds.

Works with **Cursor**, **Claude Code**, **GitHub Copilot**, **ChatGPT**, or any AI assistant that accepts text input.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

## Quick Start

1. Open your PR diff (GitHub → Files changed)
2. Copy a prompt from the table below
3. Paste it into your AI assistant along with the diff
4. Get structured feedback: `file → issue → fix`

That's it. No CLI, no extension, no API key.

## Prompts

### Code Quality

| Prompt | Focus | Best For |
|--------|-------|----------|
| [TypeScript](prompts/code-quality/typescript.md) | Type safety, `any` detection, unsound casts | TypeScript, React, Next.js |
| [Python](prompts/code-quality/python.md) | Type hints, idioms, mutable defaults | Python 3.10+ |
| [Go](prompts/code-quality/go.md) | Error handling, goroutine leaks, context propagation | Go |
| [Rust](prompts/code-quality/rust.md) | Unsafe blocks, ownership, unwrap in non-test code | Rust |
| [General](prompts/code-quality/general.md) | Dead code, duplication, naming, magic numbers | Any language |

### Security

| Prompt | Focus | Best For |
|--------|-------|----------|
| [General](prompts/security/general.md) | Secrets, injection, CVEs, hardcoded credentials | Any stack |
| [Auth](prompts/security/auth.md) | Auth bypasses, broken access control, JWT/session issues | Backend |
| [API](prompts/security/api.md) | Input validation, CORS, rate limiting, data exposure | REST, GraphQL |

### Performance

| Prompt | Focus | Best For |
|--------|-------|----------|
| [General](prompts/performance/general.md) | N+1 queries, sync bottlenecks, resource leaks | Any stack |
| [React](prompts/performance/react.md) | Re-renders, memoization, bundle size, lazy loading | React, Next.js |
| [Database](prompts/performance/database.md) | Query optimization, indexes, unbounded selects | SQL, ORMs |
| [API](prompts/performance/api.md) | Latency, caching, pagination, over-fetching | REST, GraphQL, gRPC |

### Architecture

| Prompt | Focus | Best For |
|--------|-------|----------|
| [SOLID](prompts/architecture/solid.md) | SRP, OCP, LSP, ISP, DIP violations | OOP codebases |
| [Patterns](prompts/architecture/patterns.md) | Anti-patterns, missing patterns, leaky abstractions | Any codebase |
| [Complexity](prompts/architecture/complexity.md) | Cyclomatic complexity, coupling, cognitive load | Any codebase |

### Testing

| Prompt | Focus | Best For |
|--------|-------|----------|
| [Coverage](prompts/testing/coverage.md) | Missing tests, untested paths, edge cases | Any test suite |
| [Quality](prompts/testing/quality.md) | Flaky tests, weak assertions, implementation coupling | Any test suite |

### Accessibility

| Prompt | Focus | Best For |
|--------|-------|----------|
| [Web](prompts/accessibility/web.md) | ARIA, semantic HTML, keyboard nav, contrast | Frontend |

### Developer Experience

| Prompt | Focus | Best For |
|--------|-------|----------|
| [Naming](prompts/dx/naming.md) | Ambiguous names, inconsistent conventions | Any codebase |
| [Documentation](prompts/dx/documentation.md) | Missing docs, stale references, undocumented APIs | Libraries, APIs |

## Combos

Multi-concern prompts that review across several dimensions at once.

| Combo | What It Covers |
|-------|---------------|
| [Full Review](combos/full-review.md) | Type safety + security + performance + architecture + testing |
| [Frontend Review](combos/frontend-review.md) | TypeScript + React performance + accessibility |
| [Backend Review](combos/backend-review.md) | Security + database performance + API design |

## Example Output

See what the AI produces when you use these prompts:

- [TypeScript review](examples/typescript-review.md) — 5 type safety issues in a Next.js PR
- [Security review](examples/security-review.md) — 4 vulnerabilities in an Express API
- [Full review](examples/full-review.md) — Multi-concern combo on a feature PR

## Why This Exists

AI assistants are good at code review, but only if you ask the right questions. Vague prompts produce vague feedback. These prompts are specific, structured, and tested to produce actionable results.

Each prompt:
- Targets one specific concern (security, types, performance, etc.)
- Requests a structured format (`file → issue → fix`)
- Eliminates filler with "No preamble"
- Works identically across all major AI assistants

## Project Structure

```
prompts/
  code-quality/    Language-specific type safety and idioms
  security/        Vulnerability detection and secure coding
  performance/     Latency, throughput, resource optimization
  architecture/    SOLID, patterns, complexity, coupling
  testing/         Test coverage and test quality
  accessibility/   WCAG, semantic HTML, screen readers
  dx/              Naming, readability, documentation
combos/            Multi-concern review prompts
examples/          Real output samples
```

## Contributing

New prompts welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for the template and guidelines.

## License

[MIT](LICENSE)

---

Created by [Karen Borrero](https://karenborrero.dev) · [@karenborrerodev](https://x.com/karenborrerodev)
