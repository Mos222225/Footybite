# Footybite — Cloudflare Pages starter

A static Footybite frontend with Cloudflare Pages Functions. Every match has a clean URL at `/match/<slug>`; the same app renders the selected match based on the URL.

## Upload to GitHub
1. Create a repository named `footybite`.
2. Upload the **contents of this folder** (not the ZIP file itself). Keep `functions/` and `public/` at the repository root.
3. In Cloudflare: Workers & Pages → Create → Pages → Connect to Git.
4. Set:
   - Framework preset: `None`
   - Build command: leave empty (or `exit 0` if the dashboard requires one)
   - Build output directory: `public`
   - Root directory: `/`
5. Deploy.

## Configure a real match API
The provider endpoint and response format were not supplied/verified when this starter was prepared. Do not assume a third-party endpoint works.

In Cloudflare Pages → Settings → Variables and Secrets, add:
- `EVENTS_API_URL` = the provider's documented HTTPS endpoint that returns match data.
- `EVENTS_API_KEY` = optional secret if the provider requires a key.
- `EVENTS_API_KEY_HEADER` = optional header name; defaults to `Authorization`.
- `EVENTS_API_KEY_PREFIX` = optional prefix; defaults to `Bearer ` (set empty if the provider expects the raw key).

The function accepts common response shapes (`events`, `matches`, `results`, or `data`). If your provider uses a different schema, its response needs a small adapter in `functions/api/_shared.js`.

Until `EVENTS_API_URL` is configured, `/api/events` returns clearly labelled demo fixtures. These are not live fixtures and must not be presented as real schedules.

## Add video embeds
The player only displays an iframe when a match object returned by your API includes an `embedUrl` using `https://` or `http://`. Only use streams you own or have permission to embed. The project does not host or relay video.

## Add AdCash
The AdCash integration is deliberately left unconfigured. Paste your approved AdCash Banner and Popunder snippets into `public/ads-config.js` only after receiving the official code from your AdCash account. Follow AdCash policies; no forced clicks or deceptive overlays. Popunder availability is controlled by AdCash/browser rules and is not guaranteed on every click.

## Test after deployment
- `/`
- `/api/health`
- `/api/events`
- `/match/demo-real-vs-demo-barca`

The demo match page is only a layout test. Live schedules, embed playback, and ad delivery require valid provider data and approved embed/ad codes.
