// Mishkah content worker - one document, its own key, its own passcode.
//
//   GET  /           -> tiny service description
//   GET  /content    -> the Mishkah content document (public read)
//   POST /save       -> replaces that one document (needs the x-key passcode)
//   OPTIONS *        -> CORS preflight, same shape as the channel's worker
//
// Only one document exists here and the write path refuses anything that is not
// it, so this can never touch the channel's content or its site overrides.

const DOC = "mishkah";
const KEY = "mishkah:content";

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-headers": "content-type,x-key",
  "access-control-allow-methods": "GET,POST,OPTIONS",
  "access-control-max-age": "86400",
};

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...CORS,
    },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS });
    }

    if (url.pathname === "/" || url.pathname === "/health") {
      return json({ ok: 1, service: "mishkah-content", document: DOC, routes: ["/content", "/save"] });
    }

    if (url.pathname === "/content" && request.method === "GET") {
      const raw = await env.MISH.get(KEY);
      if (!raw) return json({ ok: 1, document: DOC, empty: true, content: null });
      return new Response(raw, {
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "no-store",
          ...CORS,
        },
      });
    }

    if (url.pathname === "/save") {
      if (request.method !== "POST") return json({ ok: 0, error: "method_not_allowed" }, 405);

      const key = request.headers.get("x-key") || "";
      if (!env.MISH_KEY || key !== env.MISH_KEY) {
        return json({ ok: 0, error: "unauthorized" }, 401);
      }

      let doc;
      try {
        doc = JSON.parse(await request.text());
      } catch (e) {
        return json({ ok: 0, error: "bad_json" }, 400);
      }
      if (!doc || typeof doc !== "object" || Array.isArray(doc) || doc.document !== DOC) {
        return json({ ok: 0, error: "wrong_document", expected: DOC }, 400);
      }

      const at = new Date().toISOString();
      const body = JSON.stringify({ ...doc, document: DOC, updated: at });
      await env.MISH.put(KEY, body);
      return json({ ok: 1, saved: true, document: DOC, at: at, bytes: body.length });
    }

    return json({ ok: 0, error: "not_found" }, 404);
  },
};
