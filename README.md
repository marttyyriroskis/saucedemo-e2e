<a id="readme-top"></a>

<!-- ABOUT THE PROJECT -->

# Saucedemo E2E Test Suite

End-to-end tests for the core user journey on [SauceDemo](https://www.saucedemo.com).

## Built With

- [![Playwright][Playwright.dev]][playwright-url]
- [![Typescript][Typescriptlang.org]][typescript-url]

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- TABLE OF CONTENTS -->

<details>
  <summary>Table of Contents</summary>
  <ol>
    <li>
      <a href="#getting-started">Getting Started</a>
      <ul>
        <li><a href="#prerequisites">Prerequisites</a></li>
        <li><a href="#setup">Setup</a></li>
      </ul>
    </li>
    <li><a href="#run-tests">Run Tests</a></li>
    <li><a href="#project-structure">Project Structure</a></li>
  </ol>
</details>

<!-- GETTING STARTED -->

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/download) version `v26.13.1` or higher
  - npm version `12.2.3` or higher
- (Optional) [Git](https://git-scm.com/)
- (Optional) An IDE, e.g. [VS Code](https://code.visualstudio.com/)

### Setup

Install the project dependencies and Playwright's Chromium browser:

```bash
npm ci
npx playwright install chromium
```

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- RUN TESTS -->

## Run Tests

```bash
npx playwright test
```

Tests run headlessly in Chromium. Playwright prints results to the terminal and retains a trace under `test-results/` when a test fails.

The test architecture and coverage approach are described in the [test design document](docs/test_design.md).

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- PROJECT STRUCTURE -->

## Project Structure

- `tests/` — end-to-end scenarios
- `fixtures/` — shared Playwright fixtures for the test flows
- `ui/flows/` — user-level workflows
- `ui/pages/` — page interactions
- `ui/components/` — reusable UI elements and locators
- `domain/` — test data and domain models
- `docs/` — test design and AI usage notes

<p align="right">(<a href="#readme-top">back to top</a>)</p>

<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
<!-- https://github.com/inttter/md-badges -->

[Playwright.dev]: https://custom-icon-badges.demolab.com/badge/Playwright-2EAD33?logo=playwright&logoColor=fff
[playwright-url]: https://playwright.dev/
[typescript-url]: https://www.typescriptlang.org/
[Typescriptlang.org]: https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff
