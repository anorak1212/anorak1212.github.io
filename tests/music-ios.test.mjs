// Ejecutar: node tests/music-ios.test.mjs
// Simula iOS: Audio.volume devuelve siempre 1 y el setter no hace nada.
import fs from "node:fs";
import vm from "node:vm";

let fail = 0;
const t = (name, ok, extra = "") => { if (!ok) { fail++; console.log("FALLO:", name, extra); } else console.log("ok   ", name); };

const cfg = fs.readFileSync(new URL("../assets/js/config.js", import.meta.url), "utf8");
t("config usa volumen objetivo 0.6", /volume:\s*0\.6\b/.test(cfg));

const code = fs.readFileSync(new URL("../assets/js/music.js", import.meta.url), "utf8");
for (const token of ["audio.volume = 0.5", "Date.now() - started > 1200", "spotifyPlaying && !spotifyOverride", "!wantsMuted && !spotifyPlaying", "resumeAfterSpotify = audio.currentTime > 0"]) {
  t("music.js conserva " + token, code.includes(token));
}

function scenario(settable, opts = {}) {
  const audio = {
    _volume: 0.6, paused: true,
    currentTime: opts.currentTime === undefined ? 5 : opts.currentTime,
    preload: "", muted: false, loop: false, src: "",
    load() {}, addEventListener() {},
    play() { this.paused = false; return Promise.resolve(); },
    pause() { this.paused = true; }
  };
  Object.defineProperty(audio, "volume", {
    configurable: true,
    get() { return settable ? this._volume : 1; },
    set(v) {
      if (!settable) return;
      if (opts.stickyBelow !== undefined && v <= opts.stickyBelow) return;
      this._volume = v;
    }
  });
  const btn = {
    hidden: false, attrs: {}, classList: { toggle() {} },
    setAttribute(k, v) { this.attrs[k] = v; },
    contains() { return false; },
    addEventListener(type, fn) { this._on = this._on || {}; this._on[type] = fn; }
  };
  const doc = {
    hidden: false,
    getElementById(id) { return id === "sound" ? btn : null; },
    addEventListener(type, fn) { this._on = this._on || {}; this._on[type] = fn; },
    removeEventListener(type) { if (this._on) delete this._on[type]; }
  };
  const win = {
    INV: { MUSIC: { tracks: ["assets/audio/musica-01.mp3"], volume: 0.6 } },
    addEventListener(type, fn) { this._on = this._on || {}; this._on[type] = fn; },
    dispatchEvent(ev) { if (this._on && this._on[ev.type]) this._on[ev.type](ev); }
  };
  const store = {};
  let clock = 0, timerId = 0;
  const timers = new Map();
  const fakeSetInterval = (fn, ms) => { const id = ++timerId; timers.set(id, { fn, ms, next: clock + ms }); return id; };
  const fakeClearInterval = (id) => { timers.delete(id); };
  const advance = (total) => {
    for (let elapsed = 0; elapsed < total; elapsed += 40) {
      clock += 40;
      for (const timer of [...timers.values()]) {
        if (timer.next <= clock) { timer.next = clock + timer.ms; timer.fn(); }
      }
    }
  };
  const sandbox = {
    window: win, document: doc, Audio: function () { return audio; },
    localStorage: {
      getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
      setItem(k, v) { store[k] = String(v); },
      removeItem(k) { delete store[k]; }
    },
    setInterval: opts.fakeTimers ? fakeSetInterval : setInterval,
    clearInterval: opts.fakeTimers ? fakeClearInterval : clearInterval,
    setTimeout, clearTimeout, Math, Promise, console,
    Date: opts.fakeTimers ? { now: () => clock } : Date
  };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(code, sandbox);
  return { audio, btn, doc, win, advance };
}

const s = scenario(false);
s.doc._on["invitacion:entrar"]();
t("entrar reproduce", !s.audio.paused);
s.btn._on.click();
t("silenciar pausa en iOS", s.audio.paused && s.btn.attrs["aria-pressed"] === "false", JSON.stringify(s.btn.attrs));
s.btn._on.click();
t("reactivar reanuda en iOS", !s.audio.paused && s.btn.attrs["aria-pressed"] === "true", JSON.stringify(s.btn.attrs));
s.win.dispatchEvent({ type: "invitacion:spotify-playing" });
t("Spotify pausa en iOS", s.audio.paused);
s.win.dispatchEvent({ type: "invitacion:spotify-stopped" });
t("Spotify stopped reanuda si no estaba silenciada", !s.audio.paused);

const early = scenario(false, { currentTime: 0 });
early.doc._on["invitacion:entrar"]();
early.win.dispatchEvent({ type: "invitacion:spotify-playing" });
t("Spotify pausa aunque la pista apenas empieza", early.audio.paused);
early.win.dispatchEvent({ type: "invitacion:spotify-stopped" });
t("Spotify stopped no reanuda pista que no sonaba", early.audio.paused);

const blocked = scenario(false);
blocked.win.dispatchEvent({ type: "invitacion:spotify-playing" });
blocked.doc._on["invitacion:entrar"]();
t("Spotify impide iniciar la música local", blocked.audio.paused);
blocked.btn._on.click();
blocked.btn._on.click();
t("el botón puede forzar música con Spotify activo", !blocked.audio.paused && blocked.btn.attrs["aria-pressed"] === "true");

const stuck = scenario(true, { stickyBelow: 0.2, fakeTimers: true });
stuck.doc._on["invitacion:entrar"]();
stuck.btn._on.click();
t("fade con volumen atascado no pausa de inmediato", !stuck.audio.paused);
stuck.advance(1300);
t("watchdog pausa si el volumen no baja", stuck.audio.paused && stuck.btn.attrs["aria-pressed"] === "false");

console.log(fail ? fail + " fallos" : "todo bien");
process.exit(fail ? 1 : 0);
