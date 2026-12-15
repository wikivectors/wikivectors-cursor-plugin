import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const KEY_PATTERN = /wv_(live|test)_[A-Za-z0-9]{8,}/;

const ALLOWED_PLUGIN_KEYS = new Set([
  "name",
  "displayName",
  "description",
  "version",
  "minClientVersions",
  "author",
  "publisher",
  "homepage",
  "repository",
  "license",
  "logo",
  "keywords",
  "category",
  "tags",
  "commands",
  "agents",
  "skills",
  "rules",
  "hooks",
  "variables",
  "mcpServers",
]);

const VALID_MCP_TOOLS = new Set([
  "search_wikipedia",
  "answer_question",
  "get_pages",
  "get_page_facts",
  "get_page_tables",
  "identify",
  "find_titles",
  "find_similar",
  "changes_since",
  "watch_page",
  "get_key",
]);

function readRel(rel) {
  const text = readFileSync(join(root, rel), "utf8");
  assert.equal(KEY_PATTERN.test(text), false, `${rel} must not contain a real API key`);
  return text;
}

function parseFrontmatter(content) {
  const normalized = content.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) return null;
  const end = normalized.indexOf("\n---\n", 4);
  if (end === -1) return null;
  const fields = {};
  for (const line of normalized.slice(4, end).split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const sep = line.indexOf(":");
    if (sep === -1) continue;
    fields[line.slice(0, sep).trim()] = line.slice(sep + 1).trim();
  }
  return fields;
}

test(".cursor-plugin/plugin.json conforms strictly to Cursor plugin schema", () => {
  const plugin = JSON.parse(readRel(".cursor-plugin/plugin.json"));
  for (const key of Object.keys(plugin)) {
    assert.ok(ALLOWED_PLUGIN_KEYS.has(key), `unexpected plugin.json key: ${key}`);
  }
  assert.equal(plugin.name, "wikivectors");
  assert.match(plugin.name, /^[a-z0-9]([a-z0-9.-]*[a-z0-9])?$/);
  assert.equal(plugin.displayName, "WikiVectors");
  assert.match(plugin.version, /^\d+\.\d+\.\d+$/);
  assert.equal(typeof plugin.description, "string");
  assert.ok(plugin.description.trim().length >= 30);
  assert.equal(plugin.author?.name, "WikiVectors");
  assert.ok(plugin.author?.email?.includes("@"));
  assert.equal(plugin.license, "MIT");
  assert.equal(plugin.homepage, "https://wikivectors.com/docs/mcp#cursor-plugin");
  assert.equal(plugin.repository, "https://github.com/wikivectors/wikivectors-cursor-plugin");
  assert.equal(plugin.logo, "assets/logo.png");
  assert.equal(plugin.category, "integrations");
  assert.equal(plugin.mcpServers, "./mcp.json");
  assert.ok(Array.isArray(plugin.keywords) && plugin.keywords.length >= 3);
  assert.ok(Array.isArray(plugin.tags) && plugin.tags.length >= 3);

  const logoPath = join(root, plugin.logo);
  assert.ok(existsSync(logoPath), "assets/logo.png must exist");
  const logoBytes = readFileSync(logoPath);
  assert.deepEqual([...logoBytes.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  assert.equal(
    existsSync(join(root, ".cursor-plugin/marketplace.json")),
    false,
    "single-plugin repo should omit .cursor-plugin/marketplace.json",
  );
});

test("mcp.json points at the Streamable HTTP OAuth MCP server", () => {
  const mcp = JSON.parse(readRel("mcp.json"));
  assert.ok(mcp.mcpServers && mcp.mcpServers.wikivectors);
  const srv = mcp.mcpServers.wikivectors;
  assert.equal(srv.type, "http");
  assert.equal(srv.url, "https://wikivectors.com/mcp/connect");
});

test("rule, core skill, README, CHANGELOG, and LICENSE are valid", () => {
  const rule = readRel("rules/wikivectors-citations.mdc");
  const ruleFm = parseFrontmatter(rule);
  assert.ok(ruleFm && ruleFm.description, "rule missing description frontmatter");
  assert.ok(ruleFm.alwaysApply !== undefined, "rule missing alwaysApply frontmatter");
  for (const token of ["permalink", "CC BY-SA 4.0", "answered: false"]) {
    assert.ok(rule.includes(token), `rule missing ${token}`);
  }

  const skill = readRel("skills/wikivectors/SKILL.md");
  const skillFm = parseFrontmatter(skill);
  assert.equal(skillFm?.name, "wikivectors");
  assert.ok(skillFm?.description, "skill missing description frontmatter");
  for (const token of [
    "CC BY-SA 4.0",
    "permalink",
    "search_wikipedia",
    "answer_question",
    "get_page_facts",
    "get_page_tables",
    "changes_since",
  ]) {
    assert.ok(skill.includes(token), `skills/wikivectors/SKILL.md missing ${token}`);
  }

  const readme = readRel("README.md");
  assert.ok(readme.includes("https://github.com/wikivectors/wikivectors-cursor-plugin"));
  assert.ok(readme.includes("https://wikivectors.com/docs/mcp#cursor-plugin"));
  assert.ok(readme.includes("https://wikivectors.com/mcp/connect"));

  const changelog = readRel("CHANGELOG.md");
  assert.ok(changelog.includes("0.1.0"));

  const license = readRel("LICENSE");
  assert.ok(license.includes("MIT License"));
});

test("all five slash commands have valid frontmatter and reference real MCP tools", () => {
  const expected = {
    "ask-wikipedia": "answer_question",
    "search-wikipedia": "search_wikipedia",
    "check-wikipedia-claims": "answer_question",
    "wikipedia-facts": "get_page_facts",
    "wikipedia-changes": "changes_since",
  };

  for (const [name, tool] of Object.entries(expected)) {
    assert.ok(VALID_MCP_TOOLS.has(tool));
    const raw = readRel(`commands/${name}.md`);
    const fm = parseFrontmatter(raw);
    assert.equal(fm?.name, name, `commands/${name}.md frontmatter name mismatch`);
    assert.ok(fm?.description, `commands/${name}.md missing description frontmatter`);
    assert.ok(raw.includes(tool), `commands/${name}.md missing MCP tool ${tool}`);
    assert.ok(raw.includes("permalink"), `commands/${name}.md missing permalink`);
    assert.ok(raw.includes("CC BY-SA 4.0"), `commands/${name}.md missing CC BY-SA 4.0`);
  }
});
