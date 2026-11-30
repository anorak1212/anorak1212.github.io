// Genera assets/docs/<eventId>.ics desde assets/js/config.js (necesario para iPhone). Uso: node tools/make-ics.mjs
import fs from "node:fs"; import vm from "node:vm"; import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const win = {}; win.window = win; vm.runInNewContext(fs.readFileSync(new URL("../assets/js/config.js", import.meta.url), "utf8"), win);
const ICS = require("../assets/js/ics.js"); const C = win.INV.CONFIG, ev = ICS.event(C);
const out = new URL("../assets/docs/" + ev.id + ".ics", import.meta.url);
fs.writeFileSync(out, ICS.build(ev, new Date()), "utf8"); console.log("Escrito", out.pathname);
