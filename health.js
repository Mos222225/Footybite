export async function onRequest() {
  return Response.json({ ok: true, service: "Footybite Pages Functions", time: new Date().toISOString() }, {
    headers: { "Cache-Control": "no-store" }
  });
}
