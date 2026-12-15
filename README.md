# WikiVectors Cursor Plugin

Official [Cursor](https://cursor.com) plugin for [WikiVectors](https://wikivectors.com) — current English Wikipedia for AI apps, kept fresh within the hour with exact revision permalinks and CC BY-SA 4.0 attribution.

## What's included

- **Hosted Streamable HTTP MCP server** (`https://wikivectors.com/mcp/connect`, OAuth 2.1 + Dynamic Client Registration, zero API key pasting) exposing all **11 Wikipedia MCP tools**:
  - `search_wikipedia` — hybrid keyword + meaning paragraph search
  - `answer_question` — short cited answers or batch fact-checking of 1–10 typed claims (`checks`)
  - `get_pages` — fetch 1–20 pages by title, Wikidata ID, page ID, or Wikipedia URL (optional `full`, `as_of`)
  - `get_page_facts` — structured infobox facts (`born`, `died`, `office`, `founders`, `population`, etc.)
  - `get_page_tables` — structured wikitables with merged cells resolved
  - `identify` — disambiguate namesakes (`sure` + `candidates`)
  - `find_titles` — list titles by prefix or wildcard pattern
  - `find_similar` — find related Wikipedia pages by meaning
  - `changes_since` — recent edits, moves, and deletes (last 30 days) with paragraph diffs
  - `watch_page` — register HTTPS webhook callbacks for edits (asks confirmation first)
  - `get_key` — email-approved free API key flow (asks confirmation first)
- **Citation rule** (`rules/wikivectors-citations.mdc`) enforcing grounding in returned passages, exact revision permalinks, CC BY-SA 4.0 attribution, and saying "no answer" instead of guessing.
- **Agent Skill** (`skills/wikivectors/SKILL.md`) teaching Cursor when to look up facts, which tool to pick, and how to cite revisions.
- **Five slash commands** (`commands/`):
  - `/ask-wikipedia` — short cited answer from current Wikipedia
  - `/search-wikipedia` — search Wikipedia paragraphs with revision links
  - `/check-wikipedia-claims` — fact-check 1–10 claims in a verdict table
  - `/wikipedia-facts` — structured infobox facts (with disambiguation)
  - `/wikipedia-changes` — recent Wikipedia edits and diff links

## Install

### Option 1: From GitHub in Cursor

1. Open **Cursor Settings → Plugins → Add from GitHub** (or **Customize → Plugins**).
2. Enter `https://github.com/wikivectors/wikivectors-cursor-plugin`.
3. When prompted, sign in with your email via OAuth (1,000 free searches/month, no credit card).

### Option 2: Local plugin folder

Clone into Cursor's local plugins directory:

```bash
git clone https://github.com/wikivectors/wikivectors-cursor-plugin.git ~/.cursor/plugins/local/wikivectors
```

Then reload Cursor and approve the email sign-in prompt on first use.

### Option 3: MCP server only (one-click or manual `~/.cursor/mcp.json`)

Use the **Add to Cursor** button on https://wikivectors.com/docs/mcp#cursor-plugin, or configure `~/.cursor/mcp.json` directly:

```json
{
  "mcpServers": {
    "wikivectors": {
      "type": "http",
      "url": "https://wikivectors.com/mcp/connect"
    }
  }
}
```

For headless environments with an API key (`wv_live_…`), point at `https://wikivectors.com/mcp` with `headers: { "Authorization": "Bearer wv_live_…" }`, or run keyless free tries (500/hour) via `npx -y wikivectors`.

## Testing

```bash
node --test tests/plugin.test.mjs
```

## Links

- Documentation: https://wikivectors.com/docs/mcp#cursor-plugin
- Privacy policy: https://wikivectors.com/privacy
- Terms of service: https://wikivectors.com/terms
- Official MCP Registry: `com.wikivectors/search`

## License

MIT — see [LICENSE](LICENSE). Wikipedia text returned by the API is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
