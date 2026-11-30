// Ejecutar: node tests/calendar.test.mjs
import fs from "node:fs";
import vm from "node:vm";

let fail = 0;
const t = (name, ok, extra = "") => { if (!ok) { fail++; console.log("FALLO:", name, extra); } else console.log("ok   ", name); };

const code = fs.readFileSync(new URL("../assets/js/calendar.js", import.meta.url), "utf8");
for (const token of ["invitacion_eventos_agendados_v2", "paintError", "downloadBlob(); markSaved();", "if (!r.ok) throw new Error"]) {
  t("calendar.js conserva " + token, code.includes(token));
}

function scenario(opts = {}) {
  const saved = {};
  const label = { textContent: "Agendar" };
  const classes = new Set();
  const btn = {
    hidden: false, attrs: {},
    classList: {
      toggle(c, on) { if (on) classes.add(c); else classes.delete(c); },
      remove(c) { classes.delete(c); },
      add(c) { classes.add(c); }
    },
    setAttribute(k, v) { this.attrs[k] = v; },
    querySelector(sel) { return sel === ".cal-label" ? label : null; },
    addEventListener(type, fn) { this._on = this._on || {}; this._on[type] = fn; },
    click() { this._on.click(); }
  };
  const downloads = [];
  const doc = {
    hidden: false,
    getElementById(id) { return id === "addCal" ? btn : null; },
    createElement() {
      return { href: "", download: "", click() { downloads.push({ href: this.href, download: this.download }); }, remove() {} };
    },
    body: { appendChild() {} }
  };
  const win = {
    INV: { CONFIG: {}, ics: { event: () => ({ id: "el-ultimo-baile" }), build: () => "BEGIN:VCALENDAR" } },
    location: { href: "" }
  };
  const fetchCalls = [];
  const fetchImpl = opts.fetch || (() => Promise.resolve({ ok: true }));
  const sandbox = {
    window: win, document: doc,
    navigator: { userAgent: opts.apple ? "iPhone" : "Android", platform: "", maxTouchPoints: 0 },
    localStorage: {
      getItem(k) { return Object.prototype.hasOwnProperty.call(saved, k) ? saved[k] : null; },
      setItem(k, v) { saved[k] = String(v); },
      removeItem(k) { delete saved[k]; }
    },
    URL: { createObjectURL() { return "blob:ics"; }, revokeObjectURL() {} },
    Blob: function (parts, options) { this.parts = parts; this.type = options && options.type; },
    fetch(url, init) { fetchCalls.push({ url, init }); return fetchImpl(); },
    setTimeout, clearTimeout, Promise, console, JSON
  };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(code, sandbox);
  return { btn, label, classes, downloads, fetchCalls, win, saved };
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

async function main() {
  const desktop = scenario();
  desktop.btn.click();
  await flush();
  t("escritorio descarga y marca agendado", desktop.downloads.length === 1 && desktop.classes.has("is-saved") && desktop.btn.attrs["aria-label"].includes("Ya agendaste"));

  const appleOk = scenario({ apple: true });
  appleOk.btn.click();
  await flush();
  t("iOS navega al ICS estático", appleOk.fetchCalls.length === 1 && appleOk.fetchCalls[0].init.method === "HEAD" && appleOk.win.location.href === "assets/docs/el-ultimo-baile.ics");
  t("iOS no alega agendado sin aceptación del sistema", !appleOk.classes.has("is-saved") && appleOk.label.textContent === "Agendar");

  const appleFail = scenario({ apple: true, fetch: () => Promise.resolve({ ok: false }) });
  appleFail.btn.click();
  await flush();
  t("fallo HEAD usa blob y muestra error", appleFail.downloads.length === 1 && appleFail.label.textContent === "No se pudo agendar" && appleFail.btn.attrs["aria-label"].includes("No se pudo"));
  t("fallo HEAD no guarda falso agendado", Object.keys(appleFail.saved).length === 0);

  const appleReject = scenario({ apple: true, fetch: () => Promise.reject(new Error("red")) });
  appleReject.btn.click();
  await flush();
  t("fetch rechazado cae a blob con error", appleReject.downloads.length === 1 && appleReject.label.textContent === "No se pudo agendar" && Object.keys(appleReject.saved).length === 0);
}

main().then(() => {
  console.log(fail ? fail + " fallos" : "todo bien");
  process.exit(fail ? 1 : 0);
});
