import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";

function nodeText(node) {
  if (!node) return "";
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(nodeText).join("");
}

function rehypeRemoveFirstH1() {
  return (tree) => {
    if (!tree || !Array.isArray(tree.children)) return;
    const index = tree.children.findIndex(
      (node) => node.type === "element" && node.tagName === "h1",
    );
    if (index >= 0) tree.children.splice(index, 1);
  };
}

function rehypeRemoveWhenToUse() {
  return (tree) => {
    if (!tree || !Array.isArray(tree.children)) return;
    const children = tree.children;
    const index = children.findIndex(
      (node) =>
        node.type === "element" &&
        node.tagName === "h2" &&
        nodeText(node).trim().toLowerCase() === "when to use",
    );
    if (index < 0) return;
    let end = index + 1;
    while (end < children.length) {
      const next = children[end];
      if (
        next.type === "element" &&
        (next.tagName === "h1" || next.tagName === "h2")
      ) {
        break;
      }
      end += 1;
    }
    children.splice(index, end - index);
  };
}

export default defineConfig({
  site: "https://skills.onplusone.in",
  trailingSlash: "always",
  output: "static",
  compressHTML: true,
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeRemoveFirstH1, rehypeRemoveWhenToUse],
    }),
  },
  build: {
    format: "directory",
  },
});
