---
name: search-wikipedia
description: Search current English Wikipedia paragraphs by keyword and meaning with exact revision links.
---

# Search Wikipedia

Search current English Wikipedia paragraphs using WikiVectors.

If the user has not provided a query yet, ask what topic or question they want
to search before calling any tool.

## Steps

1. Call `search_wikipedia` with `query` set to the user's query (use `limit: 5`
   by default; pass `max_age_days` when the user asks only for recently edited
   articles).
2. Summarize the relevant findings from the returned paragraphs, grouping by
   article title and section heading.
3. Quote exact figures, dates, or definitions faithfully from the returned
   passages without adding facts from memory.
4. Link each source using its exact revision `permalink` (`[Title](permalink)`)
   and include Wikipedia **CC BY-SA 4.0** attribution.
5. If no passages match, retry once with simpler terms or tell the user clearly
   that Wikipedia had no close match.
