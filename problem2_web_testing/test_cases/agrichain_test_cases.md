# AgriChain Web Application — Test Cases (Problem 2)

## 1. Application Under Test (AUT) Overview

Based on the provided wireframes:

| Page | URL | Key UI Elements |
| :--- | :--- | :--- |
| **Home / Input Page** | `https://agrichain.com/qa/input` | Brand logo, `"Agrichain"` title, `"Login"` link, `"Register"` link, text input (placeholder: `"Enter String Input..."`), `"Submit"` button |
| **Output / Result Page** | `https://agrichain.com/qa/result` | Brand logo, `"Agrichain"` title, `"Login"` link, `"Register"` link, `"Output is:"` heading, computed result value, `"Back to Home"` button |

### Assumptions & Clarifications to Confirm with Product
1. **Output format:** Problem 1 asks for the *length* of the longest substring without repeating characters, and the Result page mockup displays a numeric value (`123`). Test cases assume the output displays the integer length. *(In a real sprint, QA would confirm whether the substring itself should also be displayed.)*
2. **Case sensitivity & whitespace:** Characters are treated case-sensitively (`'a'` != `'A'`) and spaces count as valid characters unless business rules specify trimming or ignoring whitespace.
3. **Authentication scope:** `"Login"` and `"Register"` appear in the shared header; test cases verify guest access to `/qa/input` as well as header navigation.

---

## 2. Automation vs. Manual Categorisation Strategy

- **Automation Candidates (`AUTO`)**: Deterministic, repeatable, high-ROI scenarios ideal for CI/CD regression runs—core algorithm validation (data-driven), boundary/negative inputs, page navigation flows, keyboard submit, security sanitization (XSS/SQLi), and error-state handling.
- **Manual Candidates (`MANUAL`)**: Subjective, exploratory, or human-judgment areas—pixel/visual alignment against mockups, responsive aesthetics across devices, cross-browser visual glitches, screen-reader/accessibility nuances, copy/branding review, and ad-hoc exploratory interactions.

---

## 3. Automated Test Cases

| TC ID | Area | Test Scenario | Test Data / Steps | Expected Result | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_AUTO_01** | Functional | Standard string with repeating characters | 1. Open `/qa/input`<br>2. Enter `"abcabcbb"`<br>3. Click **Submit** | Navigates to `/qa/result`; `"Output is:"` displays `3` | P0 |
| **TC_AUTO_02** | Functional | String with all identical characters | Submit `"bbbbb"` on `/qa/input` | Navigates to `/qa/result`; output displays `1` | P0 |
| **TC_AUTO_03** | Functional | String with all unique characters | Submit `"agrichn"` on `/qa/input` | Navigates to `/qa/result`; output displays `7` | P0 |
| **TC_AUTO_04** | Functional | Repeating characters in middle/end (sliding window edge cases) | Data-driven submit: `"pwwkew"`, `"dvdf"`, `"abba"`, `"tmmzuxt"` | Displays `3`, `3`, `2`, `5` respectively | P0 |
| **TC_AUTO_05** | Functional | Single-character string | Submit `"a"` | Navigates to `/qa/result`; output displays `1` | P1 |
| **TC_AUTO_06** | Functional | Case sensitivity check | Submit `"aAbBcC"` and `"AaAa"` | Displays `6` and `2` respectively (case-sensitive) | P1 |
| **TC_AUTO_07** | Functional | Numeric characters only | Submit `"12312345"` | Displays `5` | P1 |
| **TC_AUTO_08** | Functional | Special characters and symbols | Submit `"a!@#a$%^"` | Displays `7` without encoding corruption | P1 |
| **TC_AUTO_09** | Functional | String containing spaces | Submit `"a b c"` | Displays `3` (or expected value per whitespace spec) | P1 |
| **TC_AUTO_10** | Functional | Unicode / international characters | Submit `"caféé"` and `"αβγδαβ"` | Displays `4` and `4` respectively | P2 |
| **TC_AUTO_11** | Negative / Validation | Empty input submission | Leave input empty `""` and click **Submit** | Either displays inline validation message (e.g., *"Please enter a string"*) and stays on `/qa/input`, OR displays `0` on `/qa/result` per spec—must not crash | P0 |
| **TC_AUTO_12** | Negative / Validation | Whitespace-only input | Submit `"     "` | Displays `1` (if spaces allowed) or validation error (if trimmed); no unhandled exception | P1 |
| **TC_AUTO_13** | Boundary / Performance | Very long input string (e.g., 10,000 chars) | Submit `"abcdefghij"` repeated 1,000 times | Completes within SLA (< 2s) and displays `10`, or enforces documented max-length validation gracefully | P1 |
| **TC_AUTO_14** | Navigation | `"Back to Home"` button flow | 1. Submit `"abcabcbb"`<br>2. On `/qa/result`, click **Back to Home** | Navigates back to `/qa/input`; input box is visible, enabled, and reset/empty | P0 |
| **TC_AUTO_15** | Navigation | Sequential multiple submissions | Submit `"abcabcbb"` -> click **Back to Home** -> submit `"bbbbb"` | Second result displays `1` (no stale state from first submission) | P1 |
| **TC_AUTO_16** | Navigation | Direct URL access to `/qa/result` | Open `https://agrichain.com/qa/result` directly in a fresh session | Gracefully redirects to `/qa/input` or displays an informative empty-state message (no 500/blank crash) | P1 |
| **TC_AUTO_17** | Navigation | Browser Back and Forward buttons | Submit `"abcabcbb"` -> click browser Back -> click browser Forward | Browser history transitions cleanly without broken UI or duplicate submission errors | P2 |
| **TC_AUTO_18** | Navigation | Page reload (F5) on `/qa/result` | Submit `"abcabcbb"` -> refresh `/qa/result` | Output `3` persists (if URL/session backed) or redirects cleanly to `/qa/input` | P2 |
| **TC_AUTO_19** | Usability / Keyboard | Form submission via `Enter` key | Type `"abcabcbb"` in input box and press `Enter` | Submits form and navigates to `/qa/result` displaying `3` | P1 |
| **TC_AUTO_20** | Header / Elements | Shared header visibility & links on both pages | Verify Logo, `"Agrichain"` title, `"Login"`, and `"Register"` links on `/qa/input` and `/qa/result` | All header elements are visible and `"Login"`/`"Register"` navigate to valid auth routes | P1 |
| **TC_AUTO_21** | Reliability | Rapid double-click on `"Submit"` | Enter `"abcabcbb"` and rapidly double-click **Submit** | Handled idempotently; navigates cleanly once to `/qa/result` with output `3` | P2 |
| **TC_AUTO_22** | Security | XSS payload sanitization | Submit `<script>alert('xss')</script>` and `<img src=x onerror=alert(1)>` | No JavaScript executes (no alert dialog); treated purely as text and returns valid integer length | P0 |
| **TC_AUTO_23** | Security | SQL injection payload handling | Submit `' OR '1'='1'; DROP TABLE users;--` | Handled safely as plain text; returns valid numeric output with no server/DB error | P0 |
| **TC_AUTO_24** | Error Handling | Backend 500 / network failure on Submit | Simulate HTTP 500 or offline error during submission (via network interception) | Displays a user-friendly error message without exposing stack traces; user can retry | P1 |

---

## 4. Manual Test Cases

| TC ID | Area | Test Scenario | Test Steps | Expected Result | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC_MAN_01** | Visual / UI | Input page layout matches wireframe | Inspect `/qa/input` on standard desktop resolution (1440×900) | Logo on left, `"Agrichain"` centered in header, `"Login"` stacked above `"Register"` on right, input box with `"Enter String Input..."` placeholder centered above `"Submit"` button | P1 |
| **TC_MAN_02** | Visual / UI | Result page layout matches wireframe | Submit valid input and inspect `/qa/result` | Header matches `/qa/input`; `"Output is:"` label, prominent numeric output, and `"Back to Home"` button are centered and well-proportioned | P1 |
| **TC_MAN_03** | Visual / UI | Placeholder & input field polish | Focus input, type text, clear text, type text longer than box width | Placeholder disappears cleanly on input, returns when cleared, and long text scrolls horizontally inside input without breaking layout | P2 |
| **TC_MAN_04** | Responsive | Mobile & tablet viewport rendering | Open both pages on mobile (375×812), tablet (768×1024), and ultrawide (1920×1080) | No overlapping header items, clipped buttons, or unintended horizontal page scroll | P1 |
| **TC_MAN_05** | Cross-Browser | Visual & behavioral parity across browsers | Execute core submit & back flow manually on Chrome, Firefox, Edge, and Safari | Consistent fonts, spacing, button styling, and navigation across all supported browsers | P1 |
| **TC_MAN_06** | Accessibility | Keyboard-only tab order & focus states | Navigate `/qa/input` and `/qa/result` using only `Tab`, `Shift+Tab`, `Enter`, and `Space` | Logical tab order (Logo -> Login -> Register -> Input -> Submit); visible focus ring on every interactive control | P1 |
| **TC_MAN_07** | Accessibility | Screen reader & WCAG color contrast | Inspect pages with NVDA/VoiceOver and contrast checker | Logo has meaningful `alt` text, input has accessible label/aria-label, output is announced clearly, and text/button contrast meets WCAG 2.1 AA (≥ 4.5:1) | P2 |
| **TC_MAN_08** | Exploratory | Copy-paste with newlines / rich text | Copy multi-line text or formatted text from a Word doc/webpage and paste into the input box | Pasted cleanly as plain text; newlines stripped or handled consistently without UI distortion | P2 |
| **TC_MAN_09** | Exploratory | Right-to-left (RTL) & emoji grapheme clusters | Paste Arabic/Hebrew strings and compound emojis (e.g., `👨‍👩‍👧‍👦`) | Input renders cleanly without breaking layout; output length matches expected character counting rules | P3 |
| **TC_MAN_10** | Exploratory / Network | Slow network (3G throttling) UX | Throttle browser network to Slow 3G and submit an input | Loading indicator or disabled Submit button prevents user confusion while waiting for `/qa/result` | P2 |
| **TC_MAN_11** | Exploratory | Multi-tab session isolation | Open `/qa/input` in Tab A and Tab B; submit `"abcabcbb"` in Tab A and `"bbbbb"` in Tab B | Tab A displays `3` and Tab B displays `1` without cross-tab state leakage | P2 |
| **TC_MAN_12** | Usability / Copy | Spelling, branding & browser tab titles | Inspect page headings, button labels, favicon, and browser `<title>` on both pages | No typos (`Agrichain`, `Enter String Input...`, `Submit`, `Output is:`, `Back to Home`); descriptive page titles and favicon present | P3 |

---

## 5. Summary Breakdown

- **Total Test Cases:** 36
  - **Automation:** 24 test cases (Functional, Data-Driven, Boundary/Negative, Navigation, Security, Error Handling)
  - **Manual:** 12 test cases (Visual/UI, Responsive, Cross-Browser, Accessibility, Exploratory, Usability)
