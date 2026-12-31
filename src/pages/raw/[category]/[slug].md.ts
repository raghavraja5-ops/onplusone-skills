import type { APIRoute } from "astro";
import { getSkills, readSkillMarkdown } from "../../../lib/skills";

export async function getStaticPaths() {
  const skills = await getSkills();
  return skills.map((skill) => ({
    params: {
      category: skill.data.category,
      slug: skill.data.slug,
    },
    props: { skill },
  }));
}

export const GET: APIRoute = async ({ props }) => {
  const skill = props.skill as Awaited<ReturnType<typeof getSkills>>[number];
  const markdown = await readSkillMarkdown(skill);
  return new Response(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
    },
  });
};
