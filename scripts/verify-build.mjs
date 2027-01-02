import { readFile, access } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");

const skills = [
  ["gtm-outbound", "b2b-outbound"],
  ["gtm-outbound", "pricing-strategy"],
  ["research-intel", "b2b-research"],
  ["research-intel", "competitor-profiling"],
  ["research-intel", "competitive-win-loss-analysis"],
  ["ops-decision-making", "grilling"],
  ["founders-office", "copy-editing"],
  ["gtm-outbound", "linkedin-content-10x"],
  ["founders-office", "linkedin-media-and-visuals"],
  ["research-intel", "firecrawl-buying-signal-scraper"],
  ["ops-decision-making", "firecrawl-pricing-changelog-monitor"],
  ["founders-office", "board-deck-prep"],
  ["founders-office", "investor-update-writer"],
  ["research-intel", "competitor-battlecard"],
  ["founders-office", "hiring-scorecard-builder"],
  ["gtm-outbound", "qbr-one-pager"],
  ["gtm-outbound", "sales-call-debrief"],
  ["ops-decision-making", "vendor-negotiation-playbook"],
  ["research-intel", "customer-discovery-synthesis"],
  ["founders-office", "weekly-exec-digest"],
  ["ops-decision-making", "okr-cascade-planner"],
  ["ops-decision-making", "model-eval-sla-router"],
  ["gtm-outbound", "outbound-objection-analyzer"],
];

const guides = [
  "guides/ai-skills-for-founders-office-and-eir/index.html",
  "compare/cursor-skills-vs-claude-skills-for-operators/index.html",
  "compare/mcp-servers-vs-markdown-skills/index.html",
];

const indexNowKey = "9c4dc16e91e10ca4fef7c9967cffbc92";

const required = [
  "index.html",
  "notes/index.html",
  "llms.txt",
  "llms-full.txt",
  "sitemap.xml",
  "og.png",
  "og.svg",
  `${indexNowKey}.txt`,
  ...guides,
  ...skills.flatMap(([category, slug]) => [
    `skills/${category}/${slug}/index.html`,
    `raw/${category}/${slug}.md`,
  ]),
];

async function exists(rel) {
  await access(path.join(dist, rel), constants.R_OK);
}

const missing = [];
for (const rel of required) {
  try {
    await exists(rel);
  } catch {
    missing.push(rel);
  }
}

if (missing.length) {
  console.error("Missing build outputs:\n" + missing.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}

const home = await readFile(path.join(dist, "index.html"), "utf8");
const llms = await readFile(path.join(dist, "llms.txt"), "utf8");
const sitemap = await readFile(path.join(dist, "sitemap.xml"), "utf8");

const checks = [
  [home.includes("OnPlusOne Skills"), "homepage site name"],
  [home.includes("AI skills for EIR &amp; Founder's Office") || home.includes("AI skills for EIR & Founder's Office"), "homepage EIR audience title"],
  [home.includes("Raghav Raja — 0-to-1 GTM &amp; AI Operator") || home.includes("Raghav Raja — 0-to-1 GTM & AI Operator"), "homepage byline"],
  [home.includes("Fast Forward"), "homepage newsletter"],
  [home.includes("https://onplusoneskills.substack.com/subscribe"), "homepage substack subscribe"],
  [home.includes("Subscribe on Substack"), "homepage substack link"],
  [home.includes(">Newsletter<"), "homepage footer newsletter"],
  [!home.includes("Fast Forward signup opens once the newsletter endpoint is connected."), "homepage no newsletter placeholder"],
  [home.includes("Try the live copy checker"), "homepage checker jump"],
  [home.includes("llms.txt"), "homepage llms.txt link"],
  [home.includes("All (23)"), "homepage all filter count"],
  [home.includes("Lived Skills (17)"), "homepage lived lane"],
  [home.includes("Curated (6)"), "homepage curated lane"],
  [home.includes("/guides/ai-skills-for-founders-office-and-eir/"), "homepage guide link"],
  [home.includes("/compare/cursor-skills-vs-claude-skills-for-operators/"), "homepage cursor compare link"],
  [home.includes("/compare/mcp-servers-vs-markdown-skills/"), "homepage mcp compare link"],
  [home.includes("4 pre-send gates · 7.0+ score bar"), "homepage outbound proof"],
  [home.includes("5-tool routing · multi-source email check"), "homepage research proof"],
  [home.includes("Observed vs. Inferred split"), "homepage competitor proof"],
  [home.includes("5 sweeps + AI-tell table"), "homepage copy-editing proof"],
  [home.includes("3–5 question frontier rounds"), "homepage grilling proof"],
  [home.includes("3 pricing axes · staged price-increase rollout"), "homepage pricing proof"],
  [home.includes("9-type objection taxonomy · 2-of-3 smokescreen rule"), "homepage objection proof"],
  [home.includes("11-step evidence workflow · buyer vs rep reason split"), "homepage win-loss proof"],
  [home.includes("3-question proof intake · 5-angle hooks · 10/10 gate"), "homepage linkedin content proof"],
  [home.includes("2-second 4:5 cards · max 4 blocks · PNG audit"), "homepage linkedin media proof"],
  [home.includes("map→scrape→search · ATS fallback · redirect guard"), "homepage buying-signal proof"],
  [home.includes("dated Markdown diffs · JS pricing · strict credit cap"), "homepage pricing-monitor proof"],
  [home.includes('property="og:image"'), "homepage og:image"],
  [home.includes("https://skills.onplusone.in/og.png"), "homepage absolute og:image"],
  [home.includes('name="twitter:card"'), "homepage twitter card"],
  [home.includes('property="og:title"'), "homepage og:title"],
  [home.includes('property="og:description"'), "homepage og:description"],
  [llms.startsWith("# OnPlusOne Skills"), "llms.txt heading"],
  [sitemap.includes("/skills/gtm-outbound/b2b-outbound/"), "sitemap skill URL"],
];

const llmsFull = await readFile(path.join(dist, "llms-full.txt"), "utf8");
for (const [category, slug] of skills) {
  checks.push(
    [llms.includes(`/raw/${category}/${slug}.md`), `llms.txt ${slug}`],
    [llmsFull.includes(`slug: "${slug}"`), `llms-full.txt ${slug}`],
    [sitemap.includes(`/skills/${category}/${slug}/`), `sitemap ${slug}`],
    [sitemap.includes(`/raw/${category}/${slug}.md`), `sitemap raw ${slug}`],
  );
}

for (const guide of [
  "/guides/ai-skills-for-founders-office-and-eir/",
  "/compare/cursor-skills-vs-claude-skills-for-operators/",
  "/compare/mcp-servers-vs-markdown-skills/",
]) {
  checks.push(
    [sitemap.includes(guide), `sitemap ${guide}`],
    [llms.includes(guide), `llms.txt ${guide}`],
    [llmsFull.includes(guide), `llms-full.txt ${guide}`],
  );
}

for (const rel of guides) {
  const html = await readFile(path.join(dist, rel), "utf8");
  checks.push(
    [html.includes("Direct answer"), `${rel} direct answer`],
    [html.includes("<table"), `${rel} comparison table`],
    [html.includes("FAQPage"), `${rel} FAQ schema`],
    [html.includes("Article"), `${rel} Article schema`],
    [html.includes("Fast Forward"), `${rel} newsletter`],
    [html.includes("https://onplusoneskills.substack.com/subscribe"), `${rel} substack subscribe`],
  );
}

const keyFile = await readFile(path.join(dist, `${indexNowKey}.txt`), "utf8");
checks.push([keyFile.trim() === indexNowKey, "indexnow key file"]);

for (const [category, slug] of skills) {
  const html = await readFile(
    path.join(dist, `skills/${category}/${slug}/index.html`),
    "utf8",
  );
  const raw = await readFile(path.join(dist, `raw/${category}/${slug}.md`), "utf8");
  const whenToUseCount = (html.match(/When to use/gi) ?? []).length;
  checks.push(
    [html.includes("Direct answer"), `${slug} answer box`],
    [html.includes("Copy SKILL.md"), `${slug} copy button`],
    [html.includes("When to use"), `${slug} when to use`],
    [whenToUseCount === 2, `${slug} single when to use heading plus toc`],
    [!html.includes("Use this when"), `${slug} no duplicate use-this-when`],
    [html.includes("<details"), `${slug} FAQ details`],
    [html.includes("FAQPage"), `${slug} FAQ schema`],
    [html.includes("HowTo"), `${slug} HowTo schema`],
    [html.includes("SoftwareSourceCode"), `${slug} SoftwareSourceCode schema`],
    [html.includes("https://skills.onplusone.in/og.png"), `${slug} og:image`],
    [html.includes("Before vs. After Sample Run"), `${slug} sample run`],
    [html.includes("Raw Input") && html.includes("Skill Output"), `${slug} sample split`],
    [html.includes("Test in Claude"), `${slug} Claude deep link`],
    [html.includes("Test in ChatGPT"), `${slug} ChatGPT deep link`],
    [html.includes("https://claude.ai/new?q="), `${slug} Claude URL`],
    [html.includes("https://chatgpt.com/?q="), `${slug} ChatGPT URL`],
    [html.includes("Fast Forward"), `${slug} newsletter`],
    [html.includes("https://onplusoneskills.substack.com/subscribe"), `${slug} substack subscribe`],
    [html.includes("Subscribe on Substack"), `${slug} substack link`],
    [html.includes(">Newsletter<"), `${slug} footer newsletter`],
    [!html.includes("Fast Forward signup opens once the newsletter endpoint is connected."), `${slug} no newsletter placeholder`],
    [raw.includes(`slug: "${slug}"`) || raw.includes(`slug: ${slug}`), `${slug} raw markdown`],
  );
  if (slug === "b2b-outbound" || slug === "copy-editing" || slug === "linkedin-content-10x") {
    checks.push(
      [html.includes("Live Copy &amp; LinkedIn Note Checker") || html.includes("Live Copy & LinkedIn Note Checker"), `${slug} live checker`],
      [html.includes("Load sample draft"), `${slug} sample draft button`],
    );
  }
}

const failed = checks.filter(([ok]) => !ok).map(([, label]) => label);
if (failed.length) {
  console.error("Verification failed:\n" + failed.map((item) => `- ${item}`).join("\n"));
  process.exit(1);
}

const banned = [
  /job[- ]search/i,
  /open to work/i,
  /looking for (a |my )?next role/i,
  /\bKarbon\b/i,
  /Ai Accountant/i,
  /\bclients?\b/i,
  /restaurant accounting/i,
  /Raghav Raja.{0,80}\bEIR\b/i,
  /\bEIR\b.{0,40}Raghav/i,
  /Entrepreneur[- ]in[- ]Residence/i,
];

const publicFiles = [
  "index.html",
  "notes/index.html",
  "llms.txt",
  "llms-full.txt",
  ...skills.map(([category, slug]) => `skills/${category}/${slug}/index.html`),
  ...guides,
];

for (const rel of publicFiles) {
  const text = await readFile(path.join(dist, rel), "utf8");
  for (const pattern of banned) {
    if (pattern.test(text)) {
      console.error(`Banned phrase ${pattern} found in ${rel}`);
      process.exit(1);
    }
  }
}

console.log(`Verified ${required.length} build outputs and ${checks.length} content checks.`);
