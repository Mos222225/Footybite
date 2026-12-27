import { onRequest as events } from "../functions/api/events.js";
import { onRequest as health } from "../functions/api/health.js";
import { onRequest as embedCheck } from "../functions/api/embed-check.js";

const routes = {
  "/api/events": events,
  "/api/health": health,
  "/api/embed-check": embedCheck
};

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    const handler = routes[pathname];
    if (handler) return handler({ request, env });
    if (pathname.startsWith("/api/")) return Response.json({ error: "Not found" }, { status: 404 });
    return env.ASSETS.fetch(request);
  }
};
