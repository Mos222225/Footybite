const demoEvents = [
  {
    id: "demo-001",
    slug: "demo-real-vs-demo-barca",
    home: "Real Madrid",
    away: "Barcelona",
    competition: "Demo fixture — replace with live API data",
    kickoff: "",
    status: "SCHEDULED",
    homeLogo: "",
    awayLogo: "",
    embedUrl: ""
  },
  {
    id: "demo-002",
    slug: "demo-arsenal-vs-demo-chelsea",
    home: "Arsenal",
    away: "Chelsea",
    competition: "Demo fixture — replace with live API data",
    kickoff: "",
    status: "SCHEDULED",
    homeLogo: "",
    awayLogo: "",
    embedUrl: ""
  }
];

export function normalizeEvents(payload) {
  const rows = Array.isArray(payload) ? payload
    : Array.isArray(payload?.events) ? payload.events
    : Array.isArray(payload?.matches) ? payload.matches
    : Array.isArray(payload?.results) ? payload.results
    : Array.isArray(payload?.data) ? payload.data
    : Array.isArray(payload?.data?.events) ? payload.data.events
    : Array.isArray(payload?.data?.matches) ? payload.data.matches
    : [];

  return rows.map((m, i) => {
    const home = m.home ?? m.homeTeam ?? m.teams?.home?.name ?? m.participants?.[0]?.name ?? "Home team";
    const away = m.away ?? m.awayTeam ?? m.teams?.away?.name ?? m.participants?.[1]?.name ?? "Away team";
    const id = String(m.id ?? m.fixture?.id ?? i + 1);
    const slug = String(m.slug ?? `${home}-vs-${away}`)
      .toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    return {
      id, slug,
      home: typeof home === "string" ? home : home.name ?? "Home team",
      away: typeof away === "string" ? away : away.name ?? "Away team",
      competition: m.competition?.name ?? m.competition ?? m.league?.name ?? "Football",
      kickoff: m.kickoff ?? m.date ?? m.fixture?.date ?? "",
      status: m.status?.short ?? m.status ?? m.fixture?.status?.short ?? "SCHEDULED",
      homeLogo: m.homeLogo ?? m.teams?.home?.logo ?? "",
      awayLogo: m.awayLogo ?? m.teams?.away?.logo ?? "",
      score: m.score ?? null,
      embedUrl: m.embedUrl ?? m.embed_url ?? ""
    };
  });
}

export async function getEvents(env) {
  if (!env.EVENTS_API_URL) return { demo: true, events: demoEvents };
  let url;
  try { url = new URL(env.EVENTS_API_URL); }
  catch { throw new Error("EVENTS_API_URL must be a valid URL"); }
  if (url.protocol !== "https:") throw new Error("EVENTS_API_URL must use HTTPS");

  const headers = { "Accept": "application/json" };
  if (env.EVENTS_API_KEY) {
    const header = env.EVENTS_API_KEY_HEADER || "Authorization";
    const prefix = env.EVENTS_API_KEY_PREFIX === undefined ? "Bearer " : env.EVENTS_API_KEY_PREFIX;
    headers[header] = `${prefix}${env.EVENTS_API_KEY}`;
  }
  const response = await fetch(url.toString(), { headers, cf: { cacheTtl: 30, cacheEverything: true } });
  if (!response.ok) throw new Error(`Upstream events API returned HTTP ${response.status}`);
  const payload = await response.json();
  return { demo: false, events: normalizeEvents(payload) };
}
