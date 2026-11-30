/* Filtro de nombres. UNA sola fuente: la usan el navegador y el Worker. */
(function (root, factory) {
  var api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else { root.INV = root.INV || {}; root.INV.nameFilter = api; }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var MSG = {
    empty: "Escribe tu nombre para confirmar.",
    short: "El nombre es demasiado corto. Escribe al menos dos letras.",
    long: "El nombre es demasiado largo. Usa 40 caracteres como máximo.",
    letters: "Usa letras en tu nombre, sin solo números o símbolos.",
    chars: "Usa solo letras, espacios, guion y apóstrofo en tu nombre.",
    bad: "Ese nombre no es válido. Usa tu nombre real, sin groserías.",
    filler: "Ese nombre no es válido. Escribe tu nombre, no una muletilla."
  };
  var MSG_SUR = {
    empty: "Escribe tu apellido para confirmar.",
    short: "El apellido es demasiado corto. Escribe al menos dos letras.",
    long: "El apellido es demasiado largo. Usa 40 caracteres como máximo.",
    letters: "Usa letras en tu apellido, sin solo números o símbolos.",
    chars: "Usa solo letras, espacios, guion y apóstrofo en tu apellido.",
    bad: "Ese apellido no es válido. Usa tu apellido real, sin groserías.",
    filler: "Ese apellido no es válido. Escribe tu apellido, no una muletilla."
  };

  // Palabras completas (se comparan ya normalizadas). Sin raíces cortas: así no se bloquea Concha, Cazorla, Fodor, Viadero...
  var EXACT = ["puto","puta","putos","putas","puteria","putada","cabron","cabrona","cabrones","pendejo","pendeja","pendejos","pendejas","pendejada","chinga","chingar","chingada","chingado","chingon","chingona","chingue","mierda","mierdas","idiota","idiotez","estupido","estupida","imbecil","joder","jodido","jodida","carajo","carajos","verga","vergas","pija","marica","maricon","culero","culera","zorra","ramera","perra","pedo","fuck","fucker","fucking","fucked","shit","shitty","shithead","bitch","cunt","bastard","asshole","dickhead","pussy","whore","slut","nigger","nigga","faggot","merda","caralho","bosta","viado","buceta","foda","fodase","cazzo","stronzo","puttana","coglione","merde","putain","connard","encule","salope","bordel","couille","scheisse","arsch","arschloch","fick","ficken","hurensohn","wichser","hostia","hostias","hostiazo"];
  // Prefijos de 5+ letras que casi nunca aparecen en nombres reales.
  var ROOTS = ["pendej","mierd","chinga","fucki","fucke","cabron","estupid","imbecil","puteri","culero","stronz","puttan","coglion","connard","encul","couill","scheis","hurens","arschl","wichse","motherf"];
  var PHRASES = ["hijodeputa","hijadeputa","chingatumadre","chingadamadre","putamadre","vetealcarajo","vetealamierda","sonofabitch","motherfucker","fuckyou","fuckoff","eatshit","goddamn","filhodaputa","fodase","vaatecaralho","niquetamere","vafairechier","vafanculo","arschloch"];
  var FILLER = ["eh","m","mm","mmm","uh","um","hmm","osea","tipo","digamos","guey","wey","neta","orale","yeah","like","ummm"];

  function strip(s) { return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, ""); }
  function leet(t, vToU) {
    t = t.replace(/@/g, "a").replace(/\$/g, "s").replace(/[!|1]/g, "i").replace(/0/g, "o")
         .replace(/3/g, "e").replace(/4/g, "a").replace(/5/g, "s").replace(/7/g, "t").replace(/8/g, "b");
    return vToU ? t.replace(/v/g, "u") : t;
  }
  function collapse(w) { return w.replace(/([a-z])\1+/g, "$1"); }
  // Normaliza una palabra o frase en una lista de palabras comparables.
  function words(value, vToU) {
    var t = leet(strip(value).toLowerCase().replace(/ß/g, "ss"), vToU);
    t = t.replace(/([a-z])[^a-z\s]+(?=[a-z])/g, "$1");
    var list = t.replace(/[^a-z\s]/g, " ").split(/\s+/).filter(Boolean), out = [], run = [];
    list.forEach(function (w) {
      if (w.length === 1) { run.push(w); return; }
      if (run.length >= 3) out.push(run.join("")); else out = out.concat(run);
      run = []; out.push(w);
    });
    if (run.length >= 3) out.push(run.join("")); else out = out.concat(run);
    return out.map(collapse);
  }
  var EX = {}, RT = ROOTS.map(collapse), PH = PHRASES.map(collapse);
  EXACT.forEach(function (w) { EX[collapse(w)] = 1; });

  function isBad(raw) {
    var variants = [false, true], v, ws, i, j, w, packed, forms;
    for (v = 0; v < variants.length; v++) {
      ws = words(raw, variants[v]);
      for (i = 0; i < ws.length; i++) {
        w = ws[i]; if (w.length < 3) continue;
        forms = [w]; if (/es$/.test(w)) forms.push(w.slice(0, -2)); if (/s$/.test(w)) forms.push(w.slice(0, -1));
        for (j = 0; j < forms.length; j++) if (EX[forms[j]]) return true;
        for (j = 0; j < RT.length; j++) if (w.indexOf(RT[j]) === 0) return true;
      }
      packed = ws.join("");
      for (i = 0; i < PH.length; i++) if (packed.indexOf(PH[i]) !== -1) return true;
    }
    return false;
  }
  function isFiller(raw) {
    var ws = words(raw, false); var f = FILLER.map(collapse);
    return ws.length > 0 && ws.every(function (x) { return f.indexOf(x) !== -1; });
  }
  // Nombre tal como se registra y se dibuja: sin acentos, mayúsculas, espacios simples.
  function display(value) { return strip(String(value || "").trim().replace(/\s+/g, " ")).toUpperCase(); }
  // Devuelve null si es válido, o el mensaje en español.
  function validate(value, field) {
    var M = field === "apellido" ? MSG_SUR : MSG;
    var raw = String(value == null ? "" : value).trim().replace(/\s+/g, " ");
    if (!raw) return M.empty;
    if (raw.length < 2) return M.short;
    if (raw.length > 40) return M.long;
    if (isBad(raw)) return M.bad;
    var d = display(raw);
    if (/[^A-Z '.\-]/.test(d)) return M.chars;
    if ((d.match(/[A-Z]/g) || []).length < 2) return M.letters;
    if (isFiller(raw)) return M.filler;
    return null;
  }
  return { validate: validate, display: display, isBad: isBad, MESSAGES: MSG, MESSAGES_APELLIDO: MSG_SUR };
});
