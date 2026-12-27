export async function onRequest({ request }) {
  const url = new URL(request.url);
  const candidate = url.searchParams.get("url") || "";
  try {
    const parsed = new URL(candidate);
    const ok = ["https:", "http:"].includes(parsed.protocol);
    return Response.json({ ok, host: ok ? parsed.host : null, message: ok ? "URL syntax is valid; actual embedding permission must be confirmed with the provider." : "Only HTTP(S) URLs are accepted." });
  } catch {
    return Response.json({ ok: false, message: "Provide a valid HTTP(S) embed URL." }, { status: 400 });
  }
}
