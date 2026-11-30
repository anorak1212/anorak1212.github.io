(function () {
  var C = (window.INV && window.INV.CONFIG) || {};
  var trigger = document.getElementById("map");
  if (!trigger || typeof C.lat !== "number" || typeof C.lng !== "number") return;

  var ua = navigator.userAgent;
  var android = /Android/i.test(ua);
  var apple = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var mobile = android || apple;
  var ll = C.lat + "," + C.lng, label = C.title || "Ubicación";

  // Enlaces universales: en el teléfono abren la app directamente si está instalada.
  var OPTIONS = {
    chooser: { text: "Elegir app de mapas", note: "Tu teléfono te pregunta con cuál abrirlo", href: "geo:" + ll + "?q=" + ll + "(" + encodeURIComponent(label) + ")" },
    apple: { text: "Apple Maps", href: "https://maps.apple.com/?ll=" + ll + "&q=" + encodeURIComponent(label) },
    google: { text: "Google Maps", href: "https://www.google.com/maps/search/?api=1&query=" + ll },
    waze: { text: "Waze", href: "https://waze.com/ul?ll=" + ll + "&navigate=yes" },
    osm: { text: "OpenStreetMap", href: "https://www.openstreetmap.org/?mlat=" + C.lat + "&mlon=" + C.lng + "#map=17/" + C.lat + "/" + C.lng }
  };
  var order = android ? ["chooser", "google", "waze"] : apple ? ["apple", "google", "waze"] : ["google", "waze", "osm"];

  var backdrop = document.createElement("div"), panel = document.createElement("div");
  backdrop.className = "rsvp-backdrop"; backdrop.hidden = true;
  panel.className = "rsvp-panel map-panel"; panel.hidden = true;
  panel.setAttribute("role", "dialog"); panel.setAttribute("aria-modal", "true"); panel.setAttribute("aria-labelledby", "mapPickTitle");

  var close = document.createElement("button");
  close.type = "button"; close.className = "rsvp-close"; close.setAttribute("aria-label", "Cerrar selector de mapas"); close.textContent = "×";
  var h = document.createElement("h2"); h.id = "mapPickTitle"; h.textContent = "Abrir con…";
  var p = document.createElement("p"); p.className = "rsvp-label"; p.textContent = "Elige dónde quieres ver el mapa";
  var list = document.createElement("div"); list.className = "map-opts";
  panel.appendChild(close); panel.appendChild(h); panel.appendChild(p); panel.appendChild(list);

  var focusables = [close];
  order.forEach(function (k) {
    var o = OPTIONS[k], a = document.createElement("a");
    a.className = "btn"; a.href = o.href; a.textContent = o.text;
    if (!mobile) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    if (o.note) a.setAttribute("aria-description", o.note);
    a.addEventListener("click", function () { setTimeout(closePanel, 300); });
    list.appendChild(a); focusables.push(a);
    if (o.note) { var n = document.createElement("small"); n.className = "map-note-opt"; n.textContent = o.note; list.appendChild(n); }
  });
  var copy = document.createElement("button"); copy.type = "button"; copy.className = "btn alt"; copy.textContent = "Copiar coordenadas";
  var msg = document.createElement("p"); msg.className = "rsvp-sub"; msg.setAttribute("role", "status"); msg.hidden = true;
  copy.addEventListener("click", function () {
    var done = function (t) { msg.textContent = t; msg.hidden = false; };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ll).then(function () { done("Coordenadas copiadas: " + ll); }, function () { done("No se pudo copiar. Coordenadas: " + ll); });
    else done("Coordenadas: " + ll);
  });
  list.appendChild(copy); list.appendChild(msg); focusables.push(copy);

  var lastFocus = null;
  function openPanel(ev) {
    ev.preventDefault(); lastFocus = trigger; msg.hidden = true;
    backdrop.hidden = false; panel.hidden = false; document.body.classList.add("rsvp-open");
    window.requestAnimationFrame(function () { (focusables[1] || close).focus(); });
  }
  function closePanel() {
    if (panel.hidden) return;
    panel.hidden = true; backdrop.hidden = true; document.body.classList.remove("rsvp-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function trap(ev) {
    if (panel.hidden) return;
    if (ev.key === "Escape") { closePanel(); return; }
    if (ev.key !== "Tab") return;
    var first = focusables[0], last = focusables[focusables.length - 1];
    if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
  }
  document.body.appendChild(backdrop); document.body.appendChild(panel);
  trigger.addEventListener("click", openPanel);   // sin JS, el enlace original sigue funcionando
  close.addEventListener("click", closePanel); backdrop.addEventListener("click", closePanel);
  document.addEventListener("keydown", trap);
})();
