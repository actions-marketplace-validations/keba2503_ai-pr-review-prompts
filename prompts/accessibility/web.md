# Web Accessibility

> **Focus:** WCAG compliance, semantic HTML, screen readers | **Best for:** Frontend, React, Vue, HTML | **Works with:** Cursor, Claude Code, Copilot, ChatGPT

## Prompt

```text
Review the diff I'm sharing for web accessibility issues. Check:

1. Interactive elements (buttons, links, inputs) missing accessible labels or ARIA attributes.
2. Images without meaningful alt text or decorative images missing alt="".
3. Non-semantic HTML: divs/spans used where native elements (button, nav, main, section) should be.
4. Color contrast issues or information conveyed by color alone.
5. Keyboard navigation: interactive elements unreachable via Tab, missing focus indicators, or focus traps.

Per finding: file path, element/location, WCAG criterion, and a brief fix.
No preamble.
```
