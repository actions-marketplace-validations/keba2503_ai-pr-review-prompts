export type ReviewType =
  | "full"
  | "frontend"
  | "backend"
  | "security"
  | "security-auth"
  | "security-api"
  | "performance"
  | "performance-react"
  | "performance-database"
  | "performance-api"
  | "typescript"
  | "python"
  | "go"
  | "rust"
  | "general"
  | "architecture"
  | "architecture-solid"
  | "architecture-patterns"
  | "architecture-complexity"
  | "testing"
  | "testing-coverage"
  | "testing-quality"
  | "accessibility"
  | "naming"
  | "documentation";

const PROMPT_MAP: Record<ReviewType, string> = {
  full: [
    "Review the diff I'm sharing across all dimensions. For each issue found, categorize it under the appropriate section:",
    "",
    "**Type Safety** — type errors, implicit any, missing annotations, unsafe casts.",
    "**Security** — secrets exposure, injection vectors, missing auth, insecure dependencies.",
    "**Performance** — N+1 queries, unnecessary re-renders, missing caching, sync bottlenecks.",
    "**Architecture** — SOLID violations, wrong layer, tight coupling, premature abstractions.",
    "**Testing** — missing tests for new code paths, weak assertions, flaky patterns.",
    "",
    "Format per issue: [CATEGORY] file path → issue → suggested fix.",
    "Prioritize by severity: critical first, then high, medium, low.",
    "End with a summary table: category | count | top priority fix.",
    "No preamble.",
  ].join("\n"),

  frontend: [
    "Review the diff I'm sharing as a frontend-focused review. Check all of the following:",
    "",
    "**Type Safety** — implicit any, untyped props, missing generics, unsafe assertions.",
    "**React Performance** — unnecessary re-renders, missing memoization, heavy imports without lazy loading, inline object creation in JSX.",
    "**Accessibility** — missing ARIA labels, non-semantic HTML, keyboard navigation gaps, color-only information.",
    "",
    "Format per issue: [CATEGORY] file path → component/element → issue → fix.",
    "Group by file. No preamble.",
  ].join("\n"),

  backend: [
    "Review the diff I'm sharing as a backend-focused review. Check all of the following:",
    "",
    "**Security** — input validation, auth checks, secrets exposure, injection vectors, CORS configuration.",
    "**Database** — N+1 queries, missing indexes, unbounded queries, SELECT *, long-held transactions.",
    "**API Design** — over-fetching, missing pagination, sequential calls that should be parallel, missing error handling.",
    "",
    "Format per issue: [CATEGORY] file path → endpoint/query → issue → fix.",
    "Group by file. No preamble.",
  ].join("\n"),

  security: [
    "Review the diff I'm sharing for security vulnerabilities. Check:",
    "1. Secrets, API keys, or credentials hardcoded or exposed in client-side code.",
    "2. User input used without validation or sanitization (SQL injection, XSS, command injection).",
    "3. New endpoints or routes missing authentication or authorization checks.",
    "4. Insecure cryptographic practices (weak hashing, plaintext storage, predictable tokens).",
    "5. Dependencies with known CVEs or suspicious newly added packages.",
    "",
    "List each finding with: file path, location, severity (critical/high/medium/low), and remediation.",
    "No preamble.",
  ].join("\n"),

  "security-auth": [
    "Review the diff I'm sharing for authentication and authorization issues. Check:",
    "1. Authentication bypasses — routes or handlers reachable without valid credentials.",
    "2. Broken access control — users able to access or modify resources they don't own.",
    "3. JWT/session issues: missing expiration, weak signing, tokens in URLs or logs.",
    "4. Password handling: plaintext storage, weak hashing, missing rate limiting on login.",
    "5. OAuth/SSO misconfigurations: missing state parameter, open redirects, token leakage.",
    "",
    "List each finding with: file path, location, severity (critical/high/medium/low), and remediation.",
    "No preamble.",
  ].join("\n"),

  "security-api": [
    "Review the diff I'm sharing for API security issues. Check:",
    "1. Missing input validation or schema enforcement on request bodies and parameters.",
    "2. Over-exposed data in responses — returning fields the client doesn't need.",
    "3. Missing or misconfigured rate limiting on public or sensitive endpoints.",
    "4. CORS misconfigurations that allow unintended origins.",
    "5. Verbose error messages leaking internal details (stack traces, query strings, file paths).",
    "",
    "List each finding with: file path, location, severity (critical/high/medium/low), and remediation.",
    "No preamble.",
  ].join("\n"),

  performance: [
    "Review the diff I'm sharing for performance issues. Flag:",
    "1. N+1 queries or missing batching in database/API calls.",
    "2. Synchronous operations that should be async or parallelized.",
    "3. Missing caching for expensive or repeated computations.",
    "4. Large payloads transferred without pagination or streaming.",
    "5. Resource leaks — unclosed connections, file handles, or event listeners.",
    "",
    "Per finding: file path, location, and a brief fix.",
    "No preamble.",
  ].join("\n"),

  "performance-react": [
    "Review the diff I'm sharing for React performance issues. Flag:",
    "1. Components re-rendering unnecessarily — missing React.memo, useMemo, or useCallback where measurably impactful.",
    "2. State updates triggering cascading re-renders across unrelated subtrees.",
    "3. Heavy imports that should use dynamic import or lazy loading.",
    "4. Inline object/array/function creation in JSX causing child re-renders.",
    "5. Missing or incorrect dependency arrays in useEffect/useMemo/useCallback.",
    "",
    "Per finding: file path, component/hook, and a brief fix.",
    "No preamble.",
  ].join("\n"),

  "performance-database": [
    "Review the diff I'm sharing for database performance issues. Flag:",
    "1. N+1 query patterns — loops issuing individual queries instead of batch/join.",
    "2. Missing indexes on columns used in WHERE, JOIN, or ORDER BY clauses.",
    "3. SELECT * or fetching columns not needed by the caller.",
    "4. Unbounded queries missing LIMIT/pagination that could return unlimited rows.",
    "5. Transactions held open longer than necessary or spanning external calls.",
    "",
    "Per finding: file path, query/location, and a brief fix.",
    "No preamble.",
  ].join("\n"),

  "performance-api": [
    "Review the diff I'm sharing for API performance issues. Flag:",
    "1. Sequential external API calls that could be parallelized.",
    "2. Missing response caching (HTTP headers, in-memory, or CDN) for stable data.",
    "3. Over-fetching: endpoints returning more data than clients consume.",
    "4. Missing pagination on list endpoints.",
    "5. Expensive computations in the request path that should be offloaded to a queue or background job.",
    "",
    "Per finding: file path, endpoint/location, and a brief fix.",
    "No preamble.",
  ].join("\n"),

  typescript: [
    "Review the diff I'm sharing with a focus on TypeScript type safety. Report:",
    "1. Type errors or unsound types (e.g., unsafe casts, incorrect generics).",
    "2. Implicit or explicit `any` — suggest the narrowest correct type.",
    "3. Component props or function parameters missing type annotations.",
    "4. Nullable values used without proper narrowing or guards.",
    "5. Incorrect use of type assertions (`as`) that bypass the compiler.",
    "",
    "Format: file path → issue → suggested fix.",
    "Keep it concise. No preamble.",
  ].join("\n"),

  python: [
    "Review the diff I'm sharing with a focus on Python code quality. Report:",
    "1. Missing or incorrect type hints on function signatures and return types.",
    "2. Use of mutable default arguments (e.g., `def f(x=[])`).",
    "3. Bare `except` clauses or overly broad exception handling.",
    "4. Non-idiomatic patterns where a Pythonic alternative exists.",
    "5. f-string or format usage inconsistencies.",
    "",
    "Format: file path → issue → suggested fix.",
    "Keep it concise. No preamble.",
  ].join("\n"),

  go: [
    "Review the diff I'm sharing with a focus on Go code quality. Report:",
    "1. Errors that are silently discarded or ignored without justification.",
    "2. Goroutine leaks — goroutines launched without proper cancellation or cleanup.",
    "3. Missing or incorrect use of `context.Context` propagation.",
    "4. Data races from shared state without synchronization.",
    "5. Non-idiomatic patterns (e.g., unnecessary interfaces, stuttering names like `user.UserService`).",
    "",
    "Format: file path → issue → suggested fix.",
    "Keep it concise. No preamble.",
  ].join("\n"),

  rust: [
    "Review the diff I'm sharing with a focus on Rust code quality. Report:",
    "1. Unnecessary `unsafe` blocks or unsound `unsafe` usage.",
    "2. Incorrect lifetime annotations or unnecessary cloning.",
    "3. Unhandled `Result`/`Option` values — unwrap in non-test code.",
    "4. Missing or incorrect `Send`/`Sync` bounds in async contexts.",
    "5. Non-idiomatic patterns (e.g., manual iteration where iterators suffice).",
    "",
    "Format: file path → issue → suggested fix.",
    "Keep it concise. No preamble.",
  ].join("\n"),

  general: [
    "Review the diff I'm sharing for general code quality issues. Report:",
    "1. Functions doing too much — suggest how to split by responsibility.",
    "2. Duplicated logic that should be extracted.",
    "3. Dead code, unreachable branches, or unused variables/imports.",
    "4. Inconsistent naming conventions within the changed files.",
    "5. Magic numbers or strings that should be named constants.",
    "",
    "Format: file path → issue → suggested fix.",
    "Keep it concise. No preamble.",
  ].join("\n"),

  architecture: [
    "Review the diff I'm sharing for SOLID principle violations. Check:",
    "1. Single Responsibility: classes or modules handling unrelated concerns.",
    "2. Open/Closed: changes requiring modification of existing code instead of extension.",
    "3. Liskov Substitution: subtypes that break parent contract expectations.",
    "4. Interface Segregation: interfaces forcing implementors to depend on methods they don't use.",
    "5. Dependency Inversion: high-level modules directly depending on concrete implementations.",
    "",
    "Per violation: file path, principle violated, why it matters, and a suggested refactor.",
    "No preamble.",
  ].join("\n"),

  "architecture-solid": [
    "Review the diff I'm sharing for SOLID principle violations. Check:",
    "1. Single Responsibility: classes or modules handling unrelated concerns.",
    "2. Open/Closed: changes requiring modification of existing code instead of extension.",
    "3. Liskov Substitution: subtypes that break parent contract expectations.",
    "4. Interface Segregation: interfaces forcing implementors to depend on methods they don't use.",
    "5. Dependency Inversion: high-level modules directly depending on concrete implementations.",
    "",
    "Per violation: file path, principle violated, why it matters, and a suggested refactor.",
    "No preamble.",
  ].join("\n"),

  "architecture-patterns": [
    "Review the diff I'm sharing for design pattern issues. Check:",
    "1. Anti-patterns: god objects, deep inheritance chains, service locators, singletons hiding dependencies.",
    "2. Missing patterns: repeated conditional logic that should be strategy/factory, event handling that should be observer/pub-sub.",
    "3. Leaky abstractions: implementation details exposed through public interfaces.",
    "4. Coupling: concrete dependencies where dependency injection would improve testability.",
    "5. Wrong layer: business logic in controllers, data access in UI components, validation in the wrong boundary.",
    "",
    "Per finding: file path, issue, the applicable pattern (or anti-pattern), and a suggested refactor.",
    "No preamble.",
  ].join("\n"),

  "architecture-complexity": [
    "Review the diff I'm sharing for unnecessary complexity. Flag:",
    "1. High cyclomatic complexity: deeply nested conditionals or switch statements that should be simplified.",
    "2. Long functions (>30 lines of logic) that should be decomposed.",
    "3. Tight coupling between modules that limits independent testing or reuse.",
    "4. Premature abstractions: indirection added for a single use case.",
    "5. Clever code: non-obvious constructs where a simpler, more readable alternative exists.",
    "",
    "Per finding: file path, location, complexity concern, and a concrete simplification.",
    "No preamble.",
  ].join("\n"),

  testing: [
    "Review the diff I'm sharing for test coverage gaps. Flag:",
    "1. New public functions, methods, or endpoints without corresponding tests.",
    "2. Changed logic paths (new branches, conditions) not covered by existing tests.",
    "3. Edge cases not tested: empty inputs, nulls, boundary values, error conditions.",
    "4. Integration points (DB calls, external APIs) tested only with unit tests — missing integration coverage.",
    "5. Deleted or weakened assertions that reduce confidence in existing tests.",
    "",
    "Per finding: file path, untested code/path, and a brief test suggestion.",
    "No preamble.",
  ].join("\n"),

  "testing-coverage": [
    "Review the diff I'm sharing for test coverage gaps. Flag:",
    "1. New public functions, methods, or endpoints without corresponding tests.",
    "2. Changed logic paths (new branches, conditions) not covered by existing tests.",
    "3. Edge cases not tested: empty inputs, nulls, boundary values, error conditions.",
    "4. Integration points (DB calls, external APIs) tested only with unit tests — missing integration coverage.",
    "5. Deleted or weakened assertions that reduce confidence in existing tests.",
    "",
    "Per finding: file path, untested code/path, and a brief test suggestion.",
    "No preamble.",
  ].join("\n"),

  "testing-quality": [
    "Review the diff I'm sharing for test quality issues. Flag:",
    "1. Flaky tests: time-dependent logic, shared mutable state, or non-deterministic ordering.",
    "2. Weak assertions: testing only for truthiness instead of specific values or structures.",
    "3. Tests coupled to implementation details instead of behavior — brittle on refactor.",
    "4. Missing test isolation: tests depending on execution order or shared global state.",
    "5. Test duplication: multiple tests verifying the same behavior without additional value.",
    "",
    "Per finding: file path, test name/location, and a concrete improvement.",
    "No preamble.",
  ].join("\n"),

  accessibility: [
    "Review the diff I'm sharing for web accessibility issues. Check:",
    "1. Interactive elements (buttons, links, inputs) missing accessible labels or ARIA attributes.",
    "2. Images without meaningful alt text or decorative images missing alt=\"\".",
    "3. Non-semantic HTML: divs/spans used where native elements (button, nav, main, section) should be.",
    "4. Color contrast issues or information conveyed by color alone.",
    "5. Keyboard navigation: interactive elements unreachable via Tab, missing focus indicators, or focus traps.",
    "",
    "Per finding: file path, element/location, WCAG criterion, and a brief fix.",
    "No preamble.",
  ].join("\n"),

  naming: [
    "Review the diff I'm sharing for naming and readability issues. Flag:",
    "1. Ambiguous names: single-letter variables (outside loops), generic names (data, info, item, result, handler).",
    "2. Inconsistent conventions: mixing camelCase/snake_case within the same scope or file.",
    "3. Misleading names: functions whose name doesn't match their behavior or return value.",
    "4. Boolean naming: missing is/has/should prefix making conditions hard to read.",
    "5. Abbreviations or acronyms that reduce clarity for new contributors.",
    "",
    "Per finding: file path, current name, why it's unclear, and a suggested replacement.",
    "No preamble.",
  ].join("\n"),

  documentation: [
    "Review the diff I'm sharing for documentation issues. Flag:",
    "1. Public functions, classes, or modules with changed signatures but no updated documentation.",
    "2. New public APIs missing usage examples or parameter descriptions.",
    "3. README or doc references that are now stale due to the changes in this diff.",
    "4. Complex business logic without any explanation of the \"why\" behind the approach.",
    "5. Outdated or misleading inline comments that contradict the current code.",
    "",
    "Per finding: file path, location, what's missing or wrong, and a brief suggestion.",
    "No preamble.",
  ].join("\n"),
};

export function getPrompt(reviewType: string): string {
  const prompt = PROMPT_MAP[reviewType as ReviewType];
  if (!prompt) {
    const available = Object.keys(PROMPT_MAP).join(", ");
    throw new Error(`Unknown review type: "${reviewType}". Available: ${available}`);
  }
  return prompt;
}

export function getAvailableTypes(): string[] {
  return Object.keys(PROMPT_MAP);
}
