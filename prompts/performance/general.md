# General Performance

> **Focus:** Latency, throughput, resource usage | **Best for:** Any stack | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for performance issues. Flag:

1. N+1 queries or missing batching in database/API calls.
2. Synchronous operations that should be async or parallelized.
3. Missing caching for expensive or repeated computations.
4. Large payloads transferred without pagination or streaming.
5. Resource leaks — unclosed connections, file handles, or event listeners.

Per finding: file path, location, and a brief fix.
No preamble.
```
