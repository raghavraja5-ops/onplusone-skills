export type GuideFaq = {
  question: string;
  answer: string;
};

export type GuidePage = {
  path: string;
  title: string;
  description: string;
  directAnswer: string;
  faqs: GuideFaq[];
};

export const GUIDES: GuidePage[] = [
  {
    path: "/guides/ai-skills-for-founders-office-and-eir/",
    title: "Best AI Skills for Founder's Office, EIR & Chief of Staff Operators",
    description:
      "Answer-first guide to the AI skills Founder's Office, EIR, and Chief of Staff operators should run first.",
    directAnswer:
      "The best AI skills for Founder's Office, EIR, and Chief of Staff operators are SKILL.md playbooks with inputs, gates, and failure modes. Start with weekly exec digest, board deck prep, investor updates, hiring scorecards, and OKR cascade planning, then add GTM skills when the operator owns pipeline work.",
    faqs: [
      {
        question: "Which AI skill should a Founder's Office operator install first?",
        answer:
          "Start with Weekly Exec Digest if the founder needs a Friday brief, or Board Deck Prep if a board meeting is the next hard deadline.",
      },
      {
        question: "Are these skills only for EIR or Chief of Staff titles?",
        answer:
          "No. The hub is written for operators who do Founder's Office, EIR, and Chief of Staff work, including GTM and research owners who support the founder.",
      },
      {
        question: "How should an operator use a SKILL.md file?",
        answer:
          "Copy the raw Markdown into Claude, ChatGPT, or Cursor and ask the model to follow it as the operating procedure for the current task.",
      },
    ],
  },
  {
    path: "/compare/cursor-skills-vs-claude-skills-for-operators/",
    title: "Cursor Skills vs. Claude Skills for GTM & Ops Operators",
    description:
      "Compare Cursor skills and Claude skills for GTM and ops operators, including when to use each.",
    directAnswer:
      "Cursor skills and Claude skills can run the same SKILL.md procedure. Use Cursor when the operator needs the skill beside repo files, diffs, and local tools. Use Claude when the work is a document, transcript, or memo and the operator wants a long-context review without opening a codebase.",
    faqs: [
      {
        question: "Can the same SKILL.md run in Cursor and Claude?",
        answer:
          "Yes. The raw Markdown is the procedure. Cursor loads it as a project skill or rule. Claude follows it after the operator pastes the file or opens the raw URL.",
      },
      {
        question: "When is Cursor the better default?",
        answer:
          "Use Cursor when the skill must read local files, keep a changelog, or edit a repo. The skill stays next to the source of truth.",
      },
      {
        question: "When is Claude the better default?",
        answer:
          "Use Claude when the input is a transcript, board pack, or investor note and the operator needs a careful rewrite or debrief without a coding workspace.",
      },
    ],
  },
  {
    path: "/compare/mcp-servers-vs-markdown-skills/",
    title: "MCP Servers vs. Markdown SKILL.md Files: When to Use Each",
    description:
      "Compare MCP servers and Markdown SKILL.md files, and when operators should use each.",
    directAnswer:
      "Use a Markdown SKILL.md file when the job is a repeatable procedure: inputs, steps, gates, and a quality bar. Use an MCP server when the agent must call a live system, such as search, a CRM, or a browser. Workflows need the skill first, then MCP for the live lookup.",
    faqs: [
      {
        question: "Does a SKILL.md replace an MCP server?",
        answer:
          "No. A SKILL.md tells the agent how to work. An MCP server gives the agent a live tool. A research skill can still require a search or scrape tool.",
      },
      {
        question: "When should an operator start with a Markdown skill?",
        answer:
          "Start with a Markdown skill when the failure mode is judgment: unverified claims, missing gates, or a weak brief. The procedure can run even if no live tool is connected.",
      },
      {
        question: "When is an MCP server required?",
        answer:
          "Use an MCP server when the task needs current external data or an action in another system. Keep the skill as the procedure that decides when to call that tool.",
      },
    ],
  },
];

export function guideByPath(path: string): GuidePage {
  const guide = GUIDES.find((item) => item.path === path);
  if (!guide) {
    throw new Error(`Unknown guide path: ${path}`);
  }
  return guide;
}

export function buildGuideJsonLd(guide: GuidePage) {
  const url = `https://skills.onplusone.in${guide.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${url}#article`,
        headline: guide.title,
        description: guide.description,
        url,
        inLanguage: "en",
        author: {
          "@type": "Person",
          name: "Raghav Raja",
        },
        publisher: {
          "@type": "Organization",
          name: "OnPlusOne Skills",
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        mainEntity: guide.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}
