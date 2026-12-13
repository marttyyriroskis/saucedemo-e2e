# AI Usage

AI assisted in this project with overarching architecture and code reviews. Some trickier functionality was implemented with the help of AI, like the receipt PDF download and text extraction methods in `checkout-page.ts`.

AI also suggested adding a component layer, and moving assertions from flows into test cases. I used a two-layer architecture at first with only flows and pages, but grew unhappy with it when I noticed the same locators being used across several pages. Similarly, having assertions live far down the chain felt counterintuitive. In the end, both of these suggestions were implemented.

GitHub Copilot was used as a reviewer on pull requests to catch small hiccups early.
