import { getEvents } from "./_shared.js";
export async function onRequest({ env }) {
  try {
    const result = await getEvents(env);
    return Response.json(result, {
      headers: { "Cache-Control": result.demo ? "no-store" : "public, max-age=20, s-maxage=30" }
    });
  } catch (error) {
    return Response.json({ error: "Could not load match data", detail: error.message }, { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
