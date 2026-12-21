// Shared sets for the 4·5급 study guide: a small Cloudflare Worker in front of a D1 database.
//
// Every request needs the class password (secret SHARE_PASSWORD) as "Authorization: Bearer <password>".
// The password is checked here on the server, never in the site's JavaScript, which anyone can read.
//
//   GET    /api/check                        password check, {ok:true}
//   GET    /api/sets?mode=read&lv=5&ch=6     list for one chapter and tab, newest first (no set contents)
//   GET    /api/sets/<id>                    one set with its contents
//   POST   /api/sets                         share a set: {mode, lv, ch, by, set}; answers {id, token}
//   DELETE /api/sets/<id>                    by the sharer (header X-KLI-Token: the token from POST)
//                                            or the site owner (header X-KLI-Admin: secret ADMIN_PASSWORD)

const MODES = ["read", "listen", "write"];
const MAX_BYTES = 200_000;   // one generated set is usually around 20 KB
const LIST_LIMIT = 100;
const NAME_MAX = 40;

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    try {
      return await route(request, env, cors);
    } catch (e) {
      return json({ error: "server error" }, 500, cors);
    }
  },
};

async function route(request, env, cors) {
  const url = new URL(request.url);
  const parts = url.pathname.replace(/\/+$/, "").split("/").filter(Boolean); // ["api","sets","<id>"]
  if (parts[0] !== "api") return json({ error: "not found" }, 404, cors);

  if (!env.SHARE_PASSWORD) return json({ error: "SHARE_PASSWORD is not set" }, 500, cors);
  const auth = request.headers.get("Authorization") || "";
  const pass = auth.startsWith("Bearer ") ? auth.slice(7) : "";
  if (!(await same(pass, env.SHARE_PASSWORD))) return json({ error: "wrong password" }, 401, cors);

  if (parts[1] === "check" && parts.length === 2 && request.method === "GET") return json({ ok: true }, 200, cors);
  if (parts[1] !== "sets") return json({ error: "not found" }, 404, cors);

  if (parts.length === 2 && request.method === "GET") {
    const mode = url.searchParams.get("mode"), lv = int(url.searchParams.get("lv")), ch = int(url.searchParams.get("ch"));
    if (!MODES.includes(mode) || lv == null || ch == null) return json({ error: "mode, lv and ch are needed" }, 400, cors);
    const { results } = await env.DB.prepare(
      "SELECT id, title, kind, by_name, created_at FROM sets WHERE mode = ? AND lv = ? AND ch = ? ORDER BY created_at DESC LIMIT ?"
    ).bind(mode, lv, ch, LIST_LIMIT).run();
    return json({ sets: results.map(r => ({ id: r.id, title: r.title, kind: r.kind, by: r.by_name, at: r.created_at })) }, 200, cors);
  }

  if (parts.length === 2 && request.method === "POST") {
    const raw = await request.text();
    if (raw.length > MAX_BYTES) return json({ error: "too big" }, 413, cors);
    let b;
    try { b = JSON.parse(raw); } catch (e) { return json({ error: "not JSON" }, 400, cors); }
    const lv = int(b.lv), ch = int(b.ch), by = String(b.by || "").trim().slice(0, NAME_MAX);
    const set = b.set;
    if (!MODES.includes(b.mode) || lv == null || ch == null || !by || !set || typeof set !== "object" || !set.item || typeof set.item !== "object")
      return json({ error: "mode, lv, ch, by and set are needed" }, 400, cors);
    const data = JSON.stringify(set);
    const hash = await sha256(b.mode + "|" + lv + "|" + ch + "|" + data);
    const old = await env.DB.prepare("SELECT id FROM sets WHERE hash = ?").bind(hash).first();
    if (old) return json({ id: old.id, already: true }, 200, cors);
    const id = crypto.randomUUID(), token = crypto.randomUUID();
    const title = String(set.item.title || "").slice(0, 120), kind = String(set.item.kind || set.item.task || "").slice(0, 40);
    await env.DB.prepare(
      "INSERT INTO sets (id, mode, lv, ch, title, kind, by_name, created_at, hash, token_hash, data) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
    ).bind(id, b.mode, lv, ch, title, kind, by, Date.now(), hash, await sha256(token), data).run();
    return json({ id, token }, 201, cors);
  }

  if (parts.length === 3) {
    const id = parts[2];
    if (request.method === "GET") {
      const r = await env.DB.prepare("SELECT id, mode, lv, ch, by_name, created_at, data FROM sets WHERE id = ?").bind(id).first();
      if (!r) return json({ error: "not found" }, 404, cors);
      return json({ id: r.id, mode: r.mode, lv: r.lv, ch: r.ch, by: r.by_name, at: r.created_at, set: JSON.parse(r.data) }, 200, cors);
    }
    if (request.method === "DELETE") {
      const r = await env.DB.prepare("SELECT token_hash FROM sets WHERE id = ?").bind(id).first();
      if (!r) return json({ error: "not found" }, 404, cors);
      const admin = request.headers.get("X-KLI-Admin"), token = request.headers.get("X-KLI-Token");
      const ok = (admin && env.ADMIN_PASSWORD && (await same(admin, env.ADMIN_PASSWORD))) ||
                 (token && (await same(await sha256(token), r.token_hash)));
      if (!ok) return json({ error: "only the person who shared it or the site owner can delete it" }, 403, cors);
      await env.DB.prepare("DELETE FROM sets WHERE id = ?").bind(id).run();
      return json({ ok: true }, 200, cors);
    }
  }
  return json({ error: "not found" }, 404, cors);
}

function corsHeaders(request, env) {
  const origin = request.headers.get("Origin") || "";
  const allowed = String(env.ALLOWED_ORIGINS || "").split(",").map(s => s.trim()).filter(Boolean);
  const h = {
    "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "Authorization, Content-Type, X-KLI-Token, X-KLI-Admin",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
  if (allowed.includes(origin)) h["Access-Control-Allow-Origin"] = origin;
  return h;
}
function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json; charset=utf-8" } });
}
function int(v) { const n = Number(v); return Number.isInteger(n) && n >= 0 && n < 1000 ? n : null; }
async function sha256(s) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(x => x.toString(16).padStart(2, "0")).join("");
}
// compares two secrets without leaking how much of them matched
async function same(a, b) {
  const [x, y] = await Promise.all([sha256(String(a)), sha256(String(b))]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}
