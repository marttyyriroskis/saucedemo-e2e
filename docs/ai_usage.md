# AI Usage

AI assisted in this project with overarching architecture and code reviews. Some trickier functionality was implemented with the help of AI, like the receipt PDF download and text extraction methods in `checkout-page.ts`, or the way beforeEach waits for the login field to be visible in `fixtures.ts` before using the page.

AI also suggested adding a component layer. I used a two-layer architecture at first with only flows and pages, but grew unhappy with it when I noticed the same locators being used across several pages. In the end, this suggestions was implemented.

GitHub Copilot was used as a reviewer on pull requests to catch small hiccups early.
