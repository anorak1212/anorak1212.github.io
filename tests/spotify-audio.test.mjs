// Ejecutar: node tests/spotify-audio.test.mjs
import fs from "node:fs";
import vm from "node:vm";

let fail = 0;
const t = (name, ok, extra = "") => { if (!ok) { fail++; console.log("FALLO:", name, extra); } else console.log("ok   ", name); };

const code = fs.readFileSync(new URL("../assets/js/spotify-audio.js", import.meta.url), "utf8");

function eventsFor(data, opts = {}) {
  const source = { id: "spotify" };
  const frame = opts.noFrame ? null : { contentWindow: source };
  const events = [];
  let handler;
  const win = {
    addEventListener(type, fn) { if (type === "message") handler = fn; },
    dispatchEvent(ev) { events.push(ev.type); }
  };
  const doc = { querySelector(sel) { return sel === ".spotify iframe" ? frame : null; } };
  const sandbox = {
    window: win, document: doc,
    CustomEvent: function (type) { this.type = type; },
    JSON, console
  };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(code, sandbox);
  handler({
    origin: opts.origin === undefined ? "https://open.spotify.com" : opts.origin,
    source: opts.source === "other" ? {} : source,
    data
  });
  return events;
}

t("isPaused=false sin playingURI enciende", eventsFor({ type: "playback_update", payload: { isPaused: false, playingURI: "" } }).join(",") === "invitacion:spotify-playing");
t("isPaused=true apaga aunque haya URI", eventsFor({ type: "playback_update", payload: { isPaused: true, playingURI: "spotify:track:1" } }).join(",") === "invitacion:spotify-stopped");
t("update sin isPaused no apaga", eventsFor({ type: "playback_update", payload: { playingURI: "" } }).length === 0);
t("playback_started enciende", eventsFor({ type: "playback_started" }).join(",") === "invitacion:spotify-playing");
t("payload como JSON", eventsFor(JSON.stringify({ type: "playback_update", payload: { isPaused: false } })).join(",") === "invitacion:spotify-playing");
t("origen ajeno se ignora", eventsFor({ type: "playback_started" }, { origin: "https://evil.example" }).length === 0);
t("source ajeno se ignora", eventsFor({ type: "playback_started" }, { source: "other" }).length === 0);
t("sin iframe acepta origen válido", eventsFor({ type: "playback_started" }, { noFrame: true }).length === 1);

console.log(fail ? fail + " fallos" : "todo bien");
process.exit(fail ? 1 : 0);
