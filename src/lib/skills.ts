import { readFile } from "node:fs/promises";
import { getCollection, type CollectionEntry } from "astro:content";
import {
  SITE,
  absoluteUrl,
  rawSkillPath,
  skillPath,
} from "./site";

export type SkillEntry = CollectionEntry<"skills">;

export async function getSkills(): Promise<SkillEntry[]> {
  const skills = await getCollection("skills");
  return skills.sort((a, b) => a.data.title.localeCompare(b.data.title));
}

export async function getPublishedNotes() {
  const notes = await getCollection("notes", ({ data }) => data.draft !== true);
  return notes.sort((a, b) => b.data.date.localeCompare(a.data.date));
}

export async function readSkillMarkdown(skill: SkillEntry): Promise<string> {
  if (!skill.filePath) {
    throw new Error(`Missing filePath for skill ${skill.id}`);
  }
  return readFile(skill.filePath, "utf8");
}

export function skillCanonical(skill: SkillEntry): string {
  return absoluteUrl(skillPath(skill.data.category, skill.data.slug));
}

export function skillRawUrl(skill: SkillEntry): string {
  return absoluteUrl(rawSkillPath(skill.data.category, skill.data.slug));
}

type HowToStep = {
  name: string;
  text: string;
};

export function extractHowToSteps(markdown: string): HowToStep[] {
  const body = markdown.replace(/^---[\s\S]*?---\s*/, "");
  const sections = body.split(/^## /m).slice(1);
  const steps: HowToStep[] = [];

  for (const section of sections) {
    const newline = section.indexOf("\n");
    const name = (newline === -1 ? section : section.slice(0, newline)).trim();
    const text = (newline === -1 ? "" : section.slice(newline + 1))
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/[#*_`]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 400);

    if (!name || name.toLowerCase() === "when to use") continue;
    steps.push({
      name,
      text: text || name,
    });
  }

  return steps;
}

export function buildSkillJsonLd(skill: SkillEntry, markdown: string) {
  const url = skillCanonical(skill);
  const steps = extractHowToSteps(markdown);
  const licenseUrl =
    skill.data.license.toUpperCase() === "MIT"
      ? "https://opensource.org/licenses/MIT"
      : skill.data.license;

  const howTo = {
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name: skill.data.title,
    description: skill.data.summary,
    dateModified: skill.data.last_verified,
    inLanguage: "en",
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      url: `${url}#${slugifyHeading(step.name)}`,
    })),
  };

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: skill.data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const software = {
    "@type": "SoftwareSourceCode",
    "@id": `${url}#source`,
    name: skill.data.title,
    description: skill.data.summary,
    url,
    codeRepository: skill.data.github_url ?? skillRawUrl(skill),
    programmingLanguage: "Markdown",
    license: licenseUrl,
    dateModified: skill.data.last_verified,
    author: {
      "@type": "Person",
      name: SITE.byline,
    },
    isAccessibleForFree: true,
  };

  return {
    "@context": "https://schema.org",
    "@graph": [howTo, faqPage, software],
  };
}

export function slugifyHeading(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function skillSearchBlob(skill: SkillEntry): string {
  return [
    skill.data.title,
    skill.data.summary,
    skill.data.proof,
    skill.data.category,
    skill.data.source_type,
    skill.data.author,
    ...skill.data.use_cases,
    ...skill.data.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ]
    .join(" ")
    .toLowerCase();
}
