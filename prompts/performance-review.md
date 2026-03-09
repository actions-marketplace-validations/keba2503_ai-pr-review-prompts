Review the diff I'm sharing for performance issues. Flag:
1. N+1 queries or missing batching (DB/API).
2. Unnecessary re-renders in React (missing memo/useMemo/useCallback where it matters).
3. Heavy imports without lazy/dynamic loading.
4. Sync calls that should be async or parallelized.
Per finding: file, line/area, and a brief fix. No preamble.
