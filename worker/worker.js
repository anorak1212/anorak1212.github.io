
// Worker de Cloudflare: recibe la confirmación, la valida y la envía a Telegram.
// Secretos (solo aquí, nunca en la página): TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
// Variables: ALLOWED_ORIGIN (origen exacto de la invitación), TIMEZONE (opcional).
// Opcional: binding KV "RSVP_KV" para deduplicar y limitar por IP como best-effort (sin operaciones atómicas).
import filter from "../assets/js/name-filter.js";

const MAX_BODY = 2048;
const RATE_MAX = 6;          // intentos por IP
const RATE_WINDOW = 600;     // segundos (10 min)
const mem = { seen: new Map(), hits: new Map() }; // respaldo si no hay KV (best-effort)

const E400 = (m, C) => json(400, { ok: false, error: m }, C);

function cors(origin, env) {
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "600",
    "Vary": "Origin"
  };
}
function json(status, body, extra) {
  return new Response(JSON.stringify(body), {
    status,
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }, extra || {})
  });
}
async function shortId(clientId) {
  const d = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("rsvp:" + clientId)));
  const A = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"; // sin 0/O/1/I/L
  let s = ""; for (let i = 0; i < 6; i++) s += A[d[i] % A.length];
  return s;
}
function stamp(env) {
  const tz = env.TIMEZONE || "America/Mexico_City";
  const f = new Intl.DateTimeFormat("es-MX", { timeZone: tz, day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  return f.format(new Date()).replace(",", "") + " (" + tz + ")";
}
async function limited(env, ip) {
  const bucket = "rl:" + ip + ":" + Math.floor(Date.now() / 1000 / RATE_WINDOW);
  if (env.RSVP_KV) {
    const n = parseInt((await env.RSVP_KV.get(bucket)) || "0", 10) + 1;
    await env.RSVP_KV.put(bucket, String(n), { expirationTtl: RATE_WINDOW * 2 });
    return n > RATE_MAX;
  }
  const n = (mem.hits.get(bucket) || 0) + 1; mem.hits.set(bucket, n);
  if (mem.hits.size > 5000) mem.hits.clear();
  return n > RATE_MAX;
}
async function getSeen(env, clientId) {
  if (env.RSVP_KV) { const v = await env.RSVP_KV.get("id:" + clientId); return v ? JSON.parse(v) : null; }
  return mem.seen.get(clientId) || null;
}
async function putSeen(env, clientId, rec) {
  if (env.RSVP_KV) await env.RSVP_KV.put("id:" + clientId, JSON.stringify(rec), { expirationTtl: 60 * 60 * 24 * 90 });
  else { if (mem.seen.size > 5000) mem.seen.clear(); mem.seen.set(clientId, rec); }
}
async function telegram(env, text) {
  const r = await fetch("https://api.telegram.org/bot" + env.TELEGRAM_BOT_TOKEN + "/sendMessage", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text, disable_web_page_preview: true }), // texto plano: el nombre no se interpreta como HTML
    signal: AbortSignal.timeout(8000)
  });
  if (!r.ok) throw new Error("telegram " + r.status);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = env.ALLOWED_ORIGIN && origin === env.ALLOWED_ORIGIN;
    const C = allowed ? cors(origin, env) : {};
    if (request.method === "OPTIONS") return allowed ? new Response(null, { status: 204, headers: C }) : json(403, { ok: false, error: "Origen no permitido." });
    if (request.method !== "POST") return json(405, { ok: false, error: "Método no permitido." }, C);
    if (!allowed) return json(403, { ok: false, error: "Origen no permitido." });
    if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) return json(500, { ok: false, error: "No se pudo registrar. Intenta otra vez." }, C);

    try {
      const ip = request.headers.get("CF-Connecting-IP") || "local";
      if (await limited(env, ip)) return json(429, { ok: false, error: "Demasiados intentos. Intenta de nuevo en unos minutos." }, C);

      const raw = await request.text();
      if (raw.length > MAX_BODY) return E400("La solicitud es demasiado grande.", C);
      let b; try { b = JSON.parse(raw); } catch (e) { return E400("La solicitud no es válida.", C); }
      if (!b || typeof b !== "object" || typeof b.name !== "string" || typeof b.surname !== "string" || typeof b.clientId !== "string") return E400("Faltan datos. Escribe tu nombre y apellido e inténtalo otra vez.", C);
      if (!/^[A-Za-z0-9-]{16,64}$/.test(b.clientId)) return E400("La solicitud no es válida. Recarga la página e inténtalo otra vez.", C);

      const problem = filter.validate(b.name);
      if (problem) return E400(problem, C);
      const surnameProblem = filter.validate(b.surname, "apellido");
      if (surnameProblem) return E400(surnameProblem, C);
      const name = filter.display(b.name);
      const surname = filter.display(b.surname);
      const whenText = typeof b.whenText === "string" ? b.whenText.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, 80) : "";
      const id = await shortId(b.clientId);

      if (typeof b.website === "string" && b.website.trim()) return json(200, { ok: true, id, name, surname, whenText }, C); // honeypot: no se envía nada

      const seen = await getSeen(env, b.clientId);
      if (seen) return json(200, { ok: true, id: seen.id, name: seen.name, surname: seen.surname, whenText: seen.whenText }, C);

      await telegram(env, "✅ Asistencia confirmada\nNombre: " + name + "\nApellido: " + surname + "\nID: " + id + "\nFecha: " + stamp(env) + (whenText ? "\nEvento: " + whenText : ""));
      await putSeen(env, b.clientId, { id, name, surname, whenText });
      return json(201, { ok: true, id, name, surname, whenText }, C);
    } catch (e) {
      return json(500, { ok: false, error: "No se pudo registrar. Intenta otra vez." }, C);
    }
  }
};
