Review the diff I'm sharing for security issues. Check:
1. Env vars or secrets exposed in client code or logs.
2. User inputs used without validation/sanitization.
3. New endpoints missing authentication or authorization.
4. Dependencies with known CVEs or suspicious new packages.
List each finding with file/location and a short remediation. No preamble.
