import { GUIDES } from "./guides";
import { SITE, absoluteUrl, rawSkillPath, skillPath } from "./site";
import {
  getPublishedNotes,
  getSkills,
  readSkillMarkdown,
  skillRawUrl,
} from "./skills";

export async function buildLlmsTxt(): Promise<string> {
  const skills = await getSkills();
  const notes = await getPublishedNotes();

  const skillLines = skills.map((skill) => {
    const raw = rawSkillPath(skill.data.category, skill.data.slug);
    return `- [${skill.data.title}](${raw}): ${skill.data.summary}`;
  });

  const htmlLines = skills.map((skill) => {
    const href = skillPath(skill.data.category, skill.data.slug);
    return `- [${skill.data.title}](${href}): Canonical HTML page with summary, metadata, and FAQ.`;
  });

  const noteLines =
    notes.length === 0
      ? ["- [Notes index](/notes/): Field notes and operator teardowns will be listed here."]
      : notes.map(
          (note) =>
            `- [${note.data.title}](/notes/${note.data.slug}/): ${note.data.summary}`,
        );

  const guideLines = GUIDES.map(
    (guide) => `- [${guide.title}](${guide.path}): ${guide.directAnswer}`,
  );

  return `# ${SITE.name}

> ${SITE.description}

Base URL: ${SITE.url}/

Byline: ${SITE.byline}, ${SITE.role}.

Each skill has a canonical HTML page and a raw Markdown file for agents. Prefer the raw Markdown links below when you need the full procedure.

## Skills (Markdown)

${skillLines.join("\n")}

## Skills (HTML)

${htmlLines.join("\n")}

## Guides

${guideLines.join("\n")}

## Notes

${noteLines.join("\n")}

## Agent files

- [llms-full.txt](/llms-full.txt): Full Markdown of every published skill.
- [sitemap.xml](/sitemap.xml): All indexable URLs on this hub.
- [Notes](/notes/): Index of operator teardowns and field notes.
`;
}

export async function buildLlmsFullTxt(): Promise<string> {
  const skills = await getSkills();
  const chunks = await Promise.all(
    skills.map(async (skill) => {
      const markdown = await readSkillMarkdown(skill);
      return [
        `# ${skill.data.title}`,
        "",
        `Canonical: ${absoluteUrl(skillPath(skill.data.category, skill.data.slug))}`,
        `Raw: ${skillRawUrl(skill)}`,
        "",
        markdown.trim(),
      ].join("\n");
    }),
  );

  const guideChunks = GUIDES.map((guide) =>
    [
      `# ${guide.title}`,
      "",
      `Canonical: ${absoluteUrl(guide.path)}`,
      "",
      guide.directAnswer,
      "",
      "## FAQ",
      ...guide.faqs.flatMap((faq) => [`- ${faq.question}`, `  ${faq.answer}`]),
    ].join("\n"),
  );

  return `# ${SITE.name}

> ${SITE.description}

Base URL: ${SITE.url}/

This file concatenates every published skill, including YAML frontmatter, for agent consumption.

${chunks.join("\n\n---\n\n")}

---

# Guides

${guideChunks.join("\n\n---\n\n")}
`;
}

export async function buildSitemapXml(): Promise<string> {
  const skills = await getSkills();
  const notes = await getPublishedNotes();
  const today = new Date().toISOString().slice(0, 10);

  const urls: Array<{ loc: string; lastmod: string }> = [
    { loc: absoluteUrl("/"), lastmod: today },
    { loc: absoluteUrl("/notes/"), lastmod: today },
    { loc: absoluteUrl("/llms.txt"), lastmod: today },
    { loc: absoluteUrl("/llms-full.txt"), lastmod: today },
    ...GUIDES.map((guide) => ({ loc: absoluteUrl(guide.path), lastmod: today })),
  ];

  for (const skill of skills) {
    urls.push({
      loc: absoluteUrl(skillPath(skill.data.category, skill.data.slug)),
      lastmod: skill.data.last_verified,
    });
    urls.push({
      loc: absoluteUrl(rawSkillPath(skill.data.category, skill.data.slug)),
      lastmod: skill.data.last_verified,
    });
  }

  for (const note of notes) {
    urls.push({
      loc: absoluteUrl(`/notes/${note.data.slug}/`),
      lastmod: note.data.date,
    });
  }

  const body = urls
    .map(
      (url) => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
  </url>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`;
}
