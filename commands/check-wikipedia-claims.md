---
name: check-wikipedia-claims
description: Fact-check 1-10 claims against current English Wikipedia with exact revision proof.
---

# Fact-check claims against Wikipedia

Verify the user's claim(s) against current English Wikipedia using WikiVectors.

If the user has not provided any claims or text yet, ask for the claims to check
before calling any tool.

## Steps

1. Split the user's input into atomic factual claims (up to 10 claims per call).
2. Call `answer_question` using the `checks` array, choosing the most exact
   `type` for each claim (`yes_no`, `number`, `choice` with `options`, or
   `text`).
3. Present a concise verdict table with columns:
   `Claim | Verdict | Evidence | Source`
   where Verdict is `Supported`, `Contradicted`, or `Not stated in Wikipedia`,
   and Source links to the exact revision `permalink` (`[Title](permalink)`).
4. Ground every verdict strictly in the returned passages. When a check returns
   `answered: false`, mark it `Not stated in Wikipedia` rather than guessing.
5. Include Wikipedia **CC BY-SA 4.0** attribution.
