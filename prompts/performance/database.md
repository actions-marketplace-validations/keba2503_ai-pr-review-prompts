# Database Performance

> **Focus:** Queries, indexes, data access patterns | **Best for:** SQL, ORMs, NoSQL | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for database performance issues. Flag:

1. N+1 query patterns — loops issuing individual queries instead of batch/join.
2. Missing indexes on columns used in WHERE, JOIN, or ORDER BY clauses.
3. SELECT * or fetching columns not needed by the caller.
4. Unbounded queries missing LIMIT/pagination that could return unlimited rows.
5. Transactions held open longer than necessary or spanning external calls.

Per finding: file path, query/location, and a brief fix.
No preamble.
```
