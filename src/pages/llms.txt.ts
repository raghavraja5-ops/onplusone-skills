import type { APIRoute } from "astro";
import { buildLlmsTxt } from "../lib/feeds";

export const GET: APIRoute = async () => {
  const body = await buildLlmsTxt();
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
