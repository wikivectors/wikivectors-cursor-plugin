---
name: wikipedia-facts
description: Fetch structured Wikipedia infobox facts (dates, roles, founders, population) for a page or entity.
---

# Wikipedia infobox facts

Fetch structured infobox facts for a person, organization, place, or topic from
current English Wikipedia via WikiVectors.

If the user has not named a page or entity yet, ask which page they want facts
for before calling any tool.

## Steps

1. If the name could refer to multiple Wikipedia articles, call `identify`
   first. Only trust `match` when `sure` is `true`; otherwise list the top
   `candidates` and ask the user which one they mean.
2. Call `get_page_facts` with `title` set to the resolved Wikipedia title (and
   `as_of` if the user asked for a historical date). If the user asked for
   tabular data, also call `get_page_tables`.
3. Present the infobox facts cleanly by section and label, preserving dates and
   values exactly as returned.
4. Cite the exact Wikipedia revision `permalink` (`[Title](permalink)`) and
   include Wikipedia **CC BY-SA 4.0** attribution.
5. If `status` is `none`, say the article has no infobox and offer to read its
   opening paragraph via `get_pages`.
