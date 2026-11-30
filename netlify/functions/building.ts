// GET /api/building?slug=<buildingId>
//
// Returns one building's guest-facing data, selected by the `slug` query
// param — how the multi-property sub-URLs (/:buildingSlug/*) pick their
// building. Each building's booklet is a fixed, public URL: no login, no link.
//
// The content is edited in the JORO client app (admin › « Livrets d'accueil »)
// and read here, server-side, from its `GET /api/welcome-books/<slug>` with the
// shared secret WELCOME_BOOK_READ_KEY. Env vars (Netlify site settings):
//   CLIENTS_APP_URL        e.g. https://clients.asgard-pilotage.com
//   WELCOME_BOOK_READ_KEY  same value as the client app's Worker secret
//
// Fallback: `_data/buildings.json`, the last Notion snapshot, frozen since the
// move. It is served when the client app is not configured, does not answer, or
// has no booklet for that slug yet — so the booklet never goes blank.
import buildings from "./_data/buildings.json";

const DEFAULT_BUILDING_ID = "lamartine";
const TIMEOUT_MS = 5000;

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

/** The booklet from the client app; `null` when it has none or cannot be reached. */
async function fromClientsApp(slug: string): Promise<object | null> {
  const base = process.env.CLIENTS_APP_URL?.replace(/\/+$/, "");
  const key = process.env.WELCOME_BOOK_READ_KEY;
  if (!base || !key) return null;
  try {
    const res = await fetch(`${base}/api/welcome-books/${encodeURIComponent(slug)}`, {
      headers: { "x-welcome-book-key": key },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (res.ok) return (await res.json()) as object;
    if (res.status !== 404) console.warn(`[building] client app answered ${res.status} for ${slug}, serving the snapshot`);
  } catch (error) {
    console.warn(`[building] client app unreachable for ${slug}, serving the snapshot`, error);
  }
  return null;
}

export default async (req: Request) => {
  const slug = new URL(req.url).searchParams.get("slug");
  const buildingId = slug || DEFAULT_BUILDING_ID;
  // Same shape as the client app's slugs; keeps anything path-like out of its URL.
  if (!/^[a-z0-9](?:[a-z0-9-]{0,62}[a-z0-9])?$/.test(buildingId)) return json(404, { error: "building_not_found" });

  const data =
    (await fromClientsApp(buildingId)) ??
    ((buildings as Record<string, unknown>)[buildingId] as object | undefined);
  if (!data) return json(404, { error: "building_not_found" });

  return json(200, data);
};
