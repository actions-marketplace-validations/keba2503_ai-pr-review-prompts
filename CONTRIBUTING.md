# Contributing

Thanks for your interest in contributing! This project thrives on community-submitted prompts.

## Adding a New Prompt

1. Fork the repo and create a branch: `feat/add-<category>-<name>-prompt`
2. Create a new `.md` file in the appropriate `prompts/<category>/` directory
3. Follow the prompt template below
4. Add an example output in `examples/` (optional but encouraged)
5. Update the prompt index table in `README.md`
6. Open a pull request

## Prompt Template

Every prompt file must follow this structure:

```markdown
# [Title]

> **Focus:** what it checks | **Best for:** languages/frameworks | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

\```text
[The prompt — ready to copy-paste]
\```
```

## Guidelines

- **One concern per prompt.** A prompt should review one specific dimension (e.g., security, performance). Use `combos/` for multi-concern reviews.
- **Structured output.** Every prompt must request a specific output format (file → issue → fix).
- **No preamble.** Every prompt must end with "No preamble." to keep AI responses focused.
- **Tool-agnostic.** Prompts must work with any AI assistant, not just one specific tool.
- **Tested.** Run your prompt against a real diff before submitting. Include an example if possible.

## Categories

| Directory | Purpose |
|-----------|---------|
| `prompts/code-quality/` | Language-specific type safety and idioms |
| `prompts/security/` | Vulnerability detection and secure coding |
| `prompts/performance/` | Latency, throughput, and resource optimization |
| `prompts/architecture/` | SOLID, patterns, complexity, coupling |
| `prompts/testing/` | Test coverage and test quality |
| `prompts/accessibility/` | WCAG, semantic HTML, screen readers |
| `prompts/dx/` | Naming, readability, documentation |
| `combos/` | Multi-concern prompts combining categories |

## Commit Convention

Use [Conventional Commits](https://www.conventionalcommits.org/):

- `feat: add Python code quality prompt`
- `fix: improve Go prompt error handling checks`
- `docs: add example output for security review`
