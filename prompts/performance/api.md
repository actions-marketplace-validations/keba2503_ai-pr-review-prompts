# API Performance

> **Focus:** Latency, payload efficiency, caching | **Best for:** REST, GraphQL, gRPC | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for API performance issues. Flag:

1. Sequential external API calls that could be parallelized.
2. Missing response caching (HTTP headers, in-memory, or CDN) for stable data.
3. Over-fetching: endpoints returning more data than clients consume.
4. Missing pagination on list endpoints.
5. Expensive computations in the request path that should be offloaded to a queue or background job.

Per finding: file path, endpoint/location, and a brief fix.
No preamble.
```
