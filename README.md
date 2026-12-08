# AgriChain — SDET Assignment

This repository contains the complete solution for the **AgriChain SDET Assignment**:

- **Problem 1:** Python implementation (with unit tests) to find the length of the longest substring without repeating characters.
- **Problem 2:** Comprehensive test cases (categorised into **Manual** and **Automation**) plus a **Playwright + TypeScript** Page Object Model (POM) web automation framework.

---

## Repository Structure

```text
agrichain-sdet-assignment/
├── README.md
├── .gitignore
├── problem1_longest_substring/
│   ├── longest_unique_substring.py            # O(n) sliding-window solution + CLI runner
│   └── test_longest_unique_substring.py       # Built-in unittest test suite
└── problem2_web_testing/
    ├── test_cases/
    │   └── agrichain_test_cases.md            # 36 test cases (24 Automation, 12 Manual)
    └── automation_framework/                  # Playwright + TypeScript POM framework
        ├── package.json
        ├── tsconfig.json
        ├── playwright.config.ts               # Browser initialization, baseURL, retries, reports
        ├── src/
        │   ├── config/
        │   │   └── env.ts                     # Centralized base URL & route constants
        │   ├── pages/
        │   │   ├── BasePage.ts                # Shared header elements & actions
        │   │   ├── InputPage.ts               # /qa/input page elements & actions
        │   │   └── ResultPage.ts              # /qa/result page elements & actions
        │   ├── fixtures/
        │   │   └── pageFixtures.ts            # Custom Playwright fixtures injecting Page Objects
        │   ├── data/
        │   │   └── substringTestData.ts       # Typed data-driven test scenarios
        │   └── utils/
        │       └── mockAgrichainApp.ts        # Optional local route mock (USE_MOCK_APP=true)
        └── tests/
            └── longestSubstring.spec.ts       # End-to-end automated test scenarios
```

---

## Problem 1 — Longest Substring Without Repeating Characters (Python)

### Approach & Complexity
- **Algorithm:** Sliding window with a dictionary (`last_seen_index`) tracking the most recent index of each character. Whenever a repeated character falls inside the active window, the start pointer jumps directly past its previous index.
- **Time Complexity:** `O(n)`
- **Space Complexity:** `O(min(n, k))`, where `k` is the character set size.

### Run Solution & Unit Tests
```bash
cd problem1_longest_substring

# Run interactively or with a string argument
python longest_unique_substring.py "abcabcbb"
python longest_unique_substring.py "bbbbb"

# Run full unit test suite
python -m unittest discover -v
```

---

## Problem 2 — Test Cases & Web Automation Framework (Playwright + TypeScript)

### 1. Test Cases (Manual vs. Automation)
All 36 test cases—covering functional, data-driven, negative/boundary, navigation, security (XSS/SQLi), error handling, visual/UI, responsive, cross-browser, accessibility, and exploratory scenarios—are documented in:
- [`problem2_web_testing/test_cases/agrichain_test_cases.md`](problem2_web_testing/test_cases/agrichain_test_cases.md)

### 2. High-Level Automation Framework Architecture

| Layer / Directory | Responsibility |
| :--- | :--- |
| `playwright.config.ts` | **Browser Initialization & Execution Config** — Configures Chromium/Firefox/WebKit projects, viewport, timeouts, retries, `baseURL`, HTML/list reporters, and screenshots/traces on failure. |
| `src/config/env.ts` | **Environment & Routing** — Stores `BASE_URL` and route paths (`/qa/input`, `/qa/result`, `/login`, `/register`) in one place for multi-environment execution. |
| `src/pages/` | **Web Elements & Page Objects (POM)** — Encapsulates assumed locators and page actions:<br>• `BasePage.ts`: Shared header (`logoImage`, `brandHeading`, `loginLink`, `registerLink`)<br>• `InputPage.ts`: `/qa/input` (`stringInput`, `submitButton`, `validationError`)<br>• `ResultPage.ts`: `/qa/result` (`outputLabel`, `outputValue`, `backToHomeButton`) |
| `src/fixtures/pageFixtures.ts` | **Dependency Injection** — Extends Playwright's `test` fixture to supply initialized `inputPage` and `resultPage` instances to each test cleanly. |
| `src/data/substringTestData.ts` | **Test Data Layer** — Decouples input datasets and expected outputs from test scripts for scalable data-driven testing. |
| `tests/longestSubstring.spec.ts` | **Test Scenarios** — Clean, readable end-to-end tests (`TC_AUTO_01`, data-driven functional cases, `TC_AUTO_14` Back to Home flow, `TC_AUTO_19` Enter-key submission, and `TC_AUTO_22` XSS sanitization). |
| `src/utils/mockAgrichainApp.ts` | **Optional Local Mock Mode** — Since `https://agrichain.com/qa/input` is a wireframe-only URL, setting `USE_MOCK_APP=true` intercepts `/qa/*` routes with an HTML replica of the screenshots so the test suite can be executed and verified locally end-to-end. |

### 3. Setup & Execution

```bash
cd problem2_web_testing/automation_framework

# Install dependencies
npm install

# Install Playwright browser binaries (Chromium)
npx playwright install chromium

# Type-check TypeScript files
npm run typecheck

# Run tests against the live configured URL (https://agrichain.com/qa/input)
npm test

# Run tests locally against the built-in wireframe mock app to verify end-to-end execution
npm run test:mock

# Open HTML test report
npm run report
```
