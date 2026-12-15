---
name: wikipedia-changes
description: Check recent Wikipedia edits, paragraph diffs, moves, and deletes for pages, prefixes, or wildcard patterns.
---

# Recent Wikipedia changes

Check recent edits on English Wikipedia (up to the last 30 days) using
WikiVectors.

If the user has not specified any pages, title prefix, or wildcard pattern yet,
ask what they want to monitor before calling any tool.

## Steps

1. Call `changes_since` using:
   - `pages` for specific article titles (resolve ambiguous names with
     `identify` first if needed),
   - `prefix` for title prefixes (for example `"2026 in "`), or
   - `pattern` for wildcard matches (for example `"* in AI"`).
   Pass `since` (RFC 3339 or `YYYY-MM-DD`) when the user asks for a time window.
2. Highlight substantive edits (`text_changed: true`) first, showing the article
   title, edit timestamp, section, and concise paragraph diff.
3. Link both the Wikipedia `diff_url` and exact revision `permalink` for every
   cited article, and include Wikipedia **CC BY-SA 4.0** attribution.
4. If no matching changes occurred in the window, report that clearly along with
   the checked time range.
