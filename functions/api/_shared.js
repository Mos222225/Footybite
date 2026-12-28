function slugify(value) {
return String(value || "")
.toLowerCase()
.normalize("NFKD")
.replace(/[\u0300-\u036f]/g, "")
.replace(/[^a-z0-9]+/g, "-")
.replace(/^-|-$/g, "");
}

export function normalizeEvents(payload) {
const categories = Array.isArray(payload?.streams)
? payload.streams
: [];

const rows = categories.flatMap(category =>
(Array.isArray(category.streams) ? category.streams : [])
.map(stream => ({
...stream,
category_name: stream.category_name || category.category
}))
);

return rows
.filter(m => m.category_name === "Football")
.map(m => {
const name = String(m.name || "");
const parts = name.split(/\s+vs.?\s+|\s+v\s+|\s+at\s+/i);

  const home = parts[0]?.trim() || name;
  const away = parts[1]?.trim() || "";

  const start = Number(m.starts_at || 0);
  const end = Number(m.ends_at || 0);
  const now = Math.floor(Date.now() / 1000);

  let status = "SCHEDULED";

  if (start && start <= now && (!end || now <= end)) {
    status = "LIVE";
  } else if (end && now > end) {
    status = "FINISHED";
  }

  return {
    id: String(m.id),
    slug: slugify(`${home}-vs-${away}`) || String(m.id),
    home,
    away,
    competition: m.tag || m.category_name || "Football",
    kickoff: start ? new Date(start * 1000).toISOString() : "",
    status,
    homeLogo: "",
    awayLogo: "",
    score: null,
    embedUrl: m.iframe || "",
    poster: m.poster || "",
    sourceTag: m.source_tag || "",
    viewers: m.viewers || "0"
  };
});
}

export async function getEvents(env) {
if (!env.EVENTS_API_URL) {
throw new Error("EVENTS_API_URL is missing from Cloudflare settings");
}

let url;

try {
url = new URL(env.EVENTS_API_URL);
} catch {
throw new Error("EVENTS_API_URL must be a valid URL");
}

if (url.protocol !== "https:") {
throw new Error("EVENTS_API_URL must use HTTPS");
}

const headers = {
Accept: "application/json"
};

if (env.EVENTS_API_KEY) {
const prefix = env.EVENTS_API_KEY_PREFIX ?? "Bearer ";
headers[env.EVENTS_API_KEY_HEADER || "Authorization"] =
${prefix}${env.EVENTS_API_KEY};
}

const response = await fetch(url.toString(), {
headers,
cf: {
cacheTtl: 30,
cacheEverything: true
}
});

if (!response.ok) {
throw new Error(PPV API returned HTTP ${response.status});
}

const payload = await response.json();

if (!Array.isArray(payload?.streams)) {
throw new Error("Unexpected PPV API response: streams not found");
}

return {
demo: false,
events: normalizeEvents(payload)
};
}
