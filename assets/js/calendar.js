(function () {
  var C = window.INV.CONFIG, ICS = window.INV.ics;
  var CAL_STORE = "invitacion_eventos_agendados_v2";
  var btn = document.getElementById("addCal");
  if (!btn || !ICS) return;
  var ev = ICS.event(C);
  var FILE = "assets/docs/" + ev.id + ".ics";

  function getSaved() {
    try { var v = JSON.parse(localStorage.getItem(CAL_STORE) || "[]"); return v && v.length ? v : []; }
    catch (e) { return []; }
  }
  function paintSaved(on) {
    btn.classList.toggle("is-saved", on);
    btn.setAttribute("aria-label", on ? "Ya agendaste este evento. Pulsa para agregarlo otra vez." : "Agendar en calendario");
    var l = btn.querySelector(".cal-label");
    if (l) l.textContent = on ? "Ya agendado ✓" : "Agendar";
  }
  function markSaved() {
    var a = getSaved();
    if (a.indexOf(ev.id) < 0) a.push(ev.id);
    try { localStorage.setItem(CAL_STORE, JSON.stringify(a)); } catch (e) {}
    paintSaved(true);
  }
  function isApple() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function paintError() {
    btn.classList.remove("is-saved");
    btn.setAttribute("aria-label", "No se pudo agendar. Pulsa para intentar otra vez.");
    var l = btn.querySelector(".cal-label");
    if (l) l.textContent = "No se pudo agendar";
  }
  function downloadBlob() {
    var url = URL.createObjectURL(new Blob([ICS.build(ev)], { type: "text/calendar;charset=utf-8" }));
    var a = document.createElement("a");
    a.href = url; a.download = ev.id + ".ics";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }
  // iPhone/iPad: abrir el .ics desde una URL real hace que el sistema muestre su hoja "Agregar al calendario".
  // Android y escritorio: el navegador descarga el evento y el sistema lo abre en el calendario.
  // No se escribe "Ya agendado" hasta confirmar la entrega del archivo; en iOS el sistema decide si acepta el evento.
  function add() {
    if (!isApple()) { downloadBlob(); markSaved(); return; }
    fetch(FILE, { method: "HEAD", cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("ICS no disponible");
      window.location.href = FILE;
    }).catch(function () { downloadBlob(); paintError(); });
  }

  paintSaved(getSaved().indexOf(ev.id) > -1);
  btn.addEventListener("click", add);
})();
