# Test Coverage

> **Focus:** Missing tests, untested paths, edge cases | **Best for:** Any codebase with tests | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for test coverage gaps. Flag:

1. New public functions, methods, or endpoints without corresponding tests.
2. Changed logic paths (new branches, conditions) not covered by existing tests.
3. Edge cases not tested: empty inputs, nulls, boundary values, error conditions.
4. Integration points (DB calls, external APIs) tested only with unit tests — missing integration coverage.
5. Deleted or weakened assertions that reduce confidence in existing tests.

Per finding: file path, untested code/path, and a brief test suggestion.
No preamble.
```
