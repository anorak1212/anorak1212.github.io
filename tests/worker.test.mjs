
// Ejecutar: node tests/worker.test.mjs   (prueba el Worker real con Telegram simulado)
import worker from "../worker/worker.js";
const ORIGIN = "https://invitacion.example";
const env = () => ({ TELEGRAM_BOT_TOKEN: "T", TELEGRAM_CHAT_ID: "1", ALLOWED_ORIGIN: ORIGIN });
let sent = [], tgFail = false, fail = 0;
globalThis.fetch = async (url, o) => { if (tgFail) return new Response("x", { status: 502 }); sent.push(JSON.parse(o.body).text); return new Response("{}", { status: 200 }); };
const uuid = () => crypto.randomUUID();
const post = (body, { origin = ORIGIN, ip = "1.1.1.1", raw } = {}) => worker.fetch(new Request("https://w.example/", { method: "POST", headers: { "Content-Type": "application/json", Origin: origin, "CF-Connecting-IP": ip }, body: raw ?? JSON.stringify(body) }), E);
let E = env();
const t = (n, ok, extra = "") => { if (!ok) { fail++; console.log("FALLO:", n, extra); } else console.log("ok   ", n); };

let cid = uuid(), r = await post({ name: "  José   ", surname: "  Núñez  ", clientId: cid, whenText: "11 de diciembre · 3:00 PM", ts: Date.now() });
let j = await r.json();
t("válido -> 201 con id, nombre y apellido normalizados", r.status === 201 && j.ok && j.name === "JOSE" && j.surname === "NUNEZ" && /^[A-Z2-9]{6}$/.test(j.id) && j.whenText.startsWith("11 de"), JSON.stringify(j));
t("CORS limitado al origen", r.headers.get("Access-Control-Allow-Origin") === ORIGIN);
t("mensaje a Telegram con nombre, apellido, ID, fecha y hora", sent.length === 1 && sent[0].includes("Nombre: JOSE") && sent[0].includes("Apellido: NUNEZ") && sent[0].includes(j.id) && /\d{2}\/\d{2}\/\d{4} \d{2}:\d{2}:\d{2}/.test(sent[0]), sent[0]);
const id1 = j.id;
r = await post({ name: "José", surname: "Núñez", clientId: cid }); j = await r.json();
t("mismo clientId -> 200, mismo ID, sin segundo mensaje", r.status === 200 && j.id === id1 && sent.length === 1);

r = await post({ name: "Concha", surname: "Cazorla", clientId: uuid() }, { ip: "2.2.2.2" });
t("nombre legítimo (Concha Cazorla) pasa", r.status === 201);
for (const n of ["puto", "hijodeputa", "p.u.t.o", "<b>Ana</b>", "", "x"]) { r = await post({ name: n, surname: "Prueba", clientId: uuid() }, { ip: "3.3.3." + n.length }); j = await r.json(); t("inválido «" + n + "» -> 400 con mensaje y CORS", r.status === 400 && !j.ok && j.error.length > 10 && r.headers.get("Access-Control-Allow-Origin") === ORIGIN, JSON.stringify(j)); }
r = await post({ name: "Ana", surname: "puto", clientId: uuid() }, { ip: "4.4.4.4" }); j = await r.json(); t("apellido inválido -> 400 con mensaje de apellido", r.status === 400 && /apellido/.test(j.error), JSON.stringify(j));
r = await post({ name: "Ana", surname: "Pérez", clientId: "corto" }, { ip: "4.4.4.41" }); t("clientId inválido -> 400", r.status === 400);
r = await post(null, { raw: "{no json", ip: "4.4.4.5" }); t("JSON roto -> 400", r.status === 400);
r = await post({ name: "Ana", surname: "Pérez", clientId: uuid() }, { origin: "https://malo.example", ip: "4.4.4.6" }); t("origen ajeno -> 403 sin CORS", r.status === 403 && !r.headers.get("Access-Control-Allow-Origin"));
const pre = await worker.fetch(new Request("https://w.example/", { method: "OPTIONS", headers: { Origin: ORIGIN } }), E); t("preflight OPTIONS -> 204", pre.status === 204);

tgFail = true; cid = uuid(); const before = sent.length;
r = await post({ name: "Luis", surname: "Pérez", clientId: cid }, { ip: "5.5.5.5" }); j = await r.json();
t("Telegram caído -> 500 con mensaje claro", r.status === 500 && j.error === "No se pudo registrar. Intenta otra vez.");
tgFail = false;
r = await post({ name: "Luis", surname: "Pérez", clientId: cid }, { ip: "5.5.5.5" }); j = await r.json();
t("reintento con el mismo clientId -> 201 y se envía", r.status === 201 && sent.length === before + 1);

r = await post({ name: "Bot", surname: "Pérez", clientId: uuid(), website: "http://spam" }, { ip: "6.6.6.6" }); const n0 = sent.length; j = await r.json();
t("honeypot -> 200 pero no envía", r.status === 200 && sent.length === n0);
let last; for (let i = 0; i < 8; i++) last = await post({ name: "Ana", surname: "Pérez", clientId: uuid() }, { ip: "7.7.7.7" });
j = await last.json(); t("rate limit -> 429", last.status === 429 && j.error === "Demasiados intentos. Intenta de nuevo en unos minutos.");
E = { ...env(), TELEGRAM_BOT_TOKEN: "" }; r = await post({ name: "Ana", surname: "Pérez", clientId: uuid() }, { ip: "8.8.8.8" }); t("sin secretos configurados -> 500", r.status === 500);
console.log(fail ? fail + " fallos" : "Worker: todo bien"); process.exit(fail ? 1 : 0);
