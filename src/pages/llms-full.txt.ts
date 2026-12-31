import type { APIRoute } from "astro";
import { buildLlmsFullTxt } from "../lib/feeds";

export const GET: APIRoute = async () => {
  const body = await buildLlmsFullTxt();
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
