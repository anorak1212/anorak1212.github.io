(function () {
  var C = (window.INV && window.INV.CONFIG) || {};
  var NF = window.INV && window.INV.nameFilter;
  var $ = function (id) { return document.getElementById(id); };
  var rsvp = $("rsvp"), panel = $("rsvpPanel"), backdrop = $("rsvpBackdrop"), closeBtn = $("rsvpClose"),
      doneClose = $("rsvpDoneClose"), form = $("rsvpForm"), receipt = $("rsvpReceipt"), input = $("rsvpName"),
      surname = $("rsvpSurname"), errorBox = $("rsvpError"), submitBtn = $("rsvpSubmit"), nameDisplay = $("rsvpNameDisplay"), sub = $("rsvpSub"),
      idBox = $("rsvpId"), preview = $("rsvpPreview"), imgNote = $("rsvpImgNote"), download = $("rsvpDownload"), hp = $("rsvpWebsite");
  if (!(rsvp && panel && backdrop && closeBtn && doneClose && form && receipt && input && surname && errorBox && submitBtn && NF)) return;

  var STORE = "invitacion_rsvp_confirmado", NAME_STORE = "invitacion_rsvp_nombre", ID_STORE = "invitacion_rsvp_id", CID_STORE = "invitacion_rsvp_cid";
  var SUBMIT_LABEL = submitBtn.textContent, lastFocus = null, busy = false, blobUrl = "", memCid = "";
  var MSG_NO_ENDPOINT = "La confirmación todavía no está disponible. Inténtalo más tarde.";
  var MSG_NET = "No hay conexión con el servidor. Revisa tu internet e inténtalo otra vez.";
  var MSG_GENERIC = "No se pudo registrar. Intenta otra vez.";

  function lsGet(k) { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function confirmed() { return lsGet(STORE) === "1" && !!lsGet(ID_STORE) && !!lsGet(NAME_STORE); }

  // clientId: se conserva para que un reintento no duplique el registro.
  function newId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(b);
    return Array.prototype.map.call(b, function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
  }
  function clientId() {
    var v = lsGet(CID_STORE) || memCid;
    if (!/^[A-Za-z0-9-]{16,64}$/.test(v)) { v = newId(); }
    memCid = v; lsSet(CID_STORE, v); return v;
  }
  function endpoint() {
    var u = String(C.rsvpEndpoint || "").trim();
    return /^https:\/\//.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(u) ? u : "";
  }

  function paintButton() {
    if (!confirmed()) return;
    rsvp.classList.add("is-confirmed");
    rsvp.textContent = "Asistencia confirmada";
    rsvp.setAttribute("aria-label", "Asistencia confirmada. Pulsa para ver tu invitación.");
  }
  function showError(msg, field) {
    errorBox.textContent = msg; errorBox.hidden = false;
    (field || input).setAttribute("aria-invalid", "true");
  }
  function clearError() {
    errorBox.hidden = true; errorBox.textContent = "";
    input.removeAttribute("aria-invalid"); surname.removeAttribute("aria-invalid");
  }
  function setBusy(on) {
    busy = on; submitBtn.disabled = on; input.readOnly = on; surname.readOnly = on;
    submitBtn.setAttribute("aria-busy", on ? "true" : "false");
    submitBtn.textContent = on ? "Enviando…" : SUBMIT_LABEL;
  }

  function revokePreview() {
    if (blobUrl) { URL.revokeObjectURL(blobUrl); blobUrl = ""; }
    preview.removeAttribute("src"); preview.hidden = true; download.hidden = true; download.onclick = null;
    imgNote.hidden = true; imgNote.textContent = "";
  }
  function slug(n) { return String(n).replace(/[^A-Z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "INVITADO"; }

  /* ---------- PNG 1200×675, lienzo interno a 2x ---------- */
  function cssVar(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function fontsReady() {
    var ok = true;
    return Promise.all([document.fonts.load("48px DTMF"), document.fonts.load("800 40px Montserrat")]).then(function () {
      if (!document.fonts.check("48px DTMF")) throw new Error("DTMF no disponible");
    }).catch(function (e) { ok = false; console.warn("Invitación: DTMF no cargó; se usa Anton/Impact.", e); }).then(function () { return ok; });
  }
  var cardAssets = null;
  function loadImage(src) {
    return new Promise(function (ok) {
      var im = new Image();
      im.crossOrigin = "anonymous";
      im.onload = function () { ok(im); };
      im.onerror = function () { ok(null); };
      im.src = src;
    });
  }
  function loadCardAssets() {
    if (!cardAssets) {
      var base = "assets/img/card/";
      cardAssets = Promise.all([
        loadImage(base + "card-sol.png"),
        loadImage(base + "card-palmeras.png"),
        loadImage(base + "card-snoopy.png"),
        loadImage(base + "card-pulpo.png"),
        loadImage(base + "card-tortuga.png"),
        loadImage(base + "card-tiburon.png"),
        loadImage(base + "card-camaras.png"),
        loadImage(base + "card-medusa.png")
      ]);
    }
    return cardAssets;
  }
  function roundPath(ctx, x, y, w, h, r) {
    var k = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + k, y);
    ctx.lineTo(x + w - k, y); ctx.quadraticCurveTo(x + w, y, x + w, y + k);
    ctx.lineTo(x + w, y + h - k); ctx.quadraticCurveTo(x + w, y + h, x + w - k, y + h);
    ctx.lineTo(x + k, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - k);
    ctx.lineTo(x, y + k); ctx.quadraticCurveTo(x, y, x + k, y);
    ctx.closePath();
  }
  function halftone(ctx, W, H) {
    ctx.save();
    ctx.fillStyle = "rgba(16,45,59,.14)";
    for (var y = 0; y < H; y += 7) for (var x = 0; x < W; x += 7) { ctx.beginPath(); ctx.arc(x, y, 1, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = "rgba(254,245,219,.12)";
    for (var y2 = 4; y2 < H; y2 += 11) for (var x2 = 3; x2 < W; x2 += 11) { ctx.beginPath(); ctx.arc(x2, y2, 1.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();
  }
  function drawFit(ctx, im, cx, cy, maxW, maxH) {
    if (!im) return;
    var s = Math.min(maxW / im.width, maxH / im.height), w = im.width * s, h = im.height * s;
    ctx.drawImage(im, cx - w / 2, cy - h / 2, w, h);
  }
  function ribbonPath(ctx, x, y, w, h) {
    var n = 16, m = h / 2;
    ctx.beginPath();
    ctx.moveTo(x + n, y); ctx.lineTo(x + w - n, y); ctx.lineTo(x + w, y + m);
    ctx.lineTo(x + w - n, y + h); ctx.lineTo(x + n, y + h); ctx.lineTo(x, y + m);
    ctx.closePath();
  }
  function trackedWidth(ctx, text, spacing) {
    var chars = String(text).split(""), total = 0;
    for (var i = 0; i < chars.length; i++) total += ctx.measureText(chars[i]).width;
    return total + Math.max(0, chars.length - 1) * spacing;
  }
  function paintTracked(ctx, text, x, y, spacing, mode) {
    var chars = String(text).split(""), widths = [], total = 0, i;
    for (i = 0; i < chars.length; i++) { widths.push(ctx.measureText(chars[i]).width); total += widths[i]; }
    total += Math.max(0, chars.length - 1) * spacing;
    var cursor = x - total / 2;
    for (i = 0; i < chars.length; i++) {
      if (mode === "stroke") ctx.strokeText(chars[i], cursor, y); else ctx.fillText(chars[i], cursor, y);
      cursor += widths[i] + spacing;
    }
  }
  function fitTracked(ctx, text, maxW, startSize, family, spacing) {
    var size = startSize;
    while (size > 32) {
      ctx.font = size + "px " + family;
      if (trackedWidth(ctx, text, spacing) <= maxW) break;
      size -= 4;
    }
    ctx.font = size + "px " + family;
    return size;
  }
  function drawCard(name, id, dtmf, assets) {
    var SCALE = 2, LW = 1200, LH = 675, W = LW * SCALE, H = LH * SCALE;
    var hi = document.createElement("canvas"); hi.width = W; hi.height = H;
    var ctx = hi.getContext("2d"); ctx.scale(SCALE, SCALE);
    var blue = cssVar("--blue"), black = cssVar("--black"), navy = cssVar("--navy"), yellow = cssVar("--yellow"), cream = cssVar("--cream");
    var ribbonRed = "#FF0A36";
    var D = dtmf ? "DTMF, Anton, Impact, sans-serif" : "Anton, Impact, sans-serif", M = "Montserrat, Arial, sans-serif";
    ctx.fillStyle = blue; ctx.fillRect(0, 0, LW, LH);
    halftone(ctx, LW, LH);

    ctx.save();
    ctx.lineWidth = 12; ctx.strokeStyle = cream; roundPath(ctx, 12, 12, LW - 24, LH - 24, 30); ctx.stroke();
    ctx.lineWidth = 3; ctx.strokeStyle = navy; roundPath(ctx, 27, 27, LW - 54, LH - 54, 24); ctx.stroke();
    ctx.restore();

    var sides = [
      { im: assets[3], cx: 120, cy: 245, w: 190, h: 190, rot: -0.10 },
      { im: assets[4], cx: 96, cy: 435, w: 180, h: 180, rot: 0.08 },
      { im: assets[5], cx: 205, cy: 555, w: 150, h: 150, rot: -0.06 },
      { im: assets[6], cx: 1078, cy: 235, w: 190, h: 160, rot: 0.09 },
      { im: assets[7], cx: 1105, cy: 425, w: 180, h: 180, rot: -0.08 }
    ];
    for (var i = 0; i < sides.length; i++) {
      var s = sides[i]; ctx.save(); ctx.translate(s.cx, s.cy); ctx.rotate(s.rot); drawFit(ctx, s.im, 0, 0, s.w, s.h); ctx.restore();
    }

    ctx.save();
    ctx.translate(5, 5); ribbonPath(ctx, (LW - 430) / 2, 52, 430, 52); ctx.fillStyle = navy; ctx.fill(); ctx.restore();
    ribbonPath(ctx, (LW - 430) / 2, 52, 430, 52); ctx.fillStyle = ribbonRed; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = navy; ctx.stroke();
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
    ctx.font = "800 24px " + M;
    ctx.fillStyle = navy; paintTracked(ctx, "FIESTA DE CUMPLEAÑOS", LW / 2 + 3, 87, 3, "fill");
    ctx.fillStyle = cream; paintTracked(ctx, "FIESTA DE CUMPLEAÑOS", LW / 2, 84, 3, "fill");

    drawFit(ctx, assets[1], 600, 315, 600, 350);
    drawFit(ctx, assets[0], 600, 285, 390, 390);

    var person = String(name || "").toUpperCase();
    var nameSize = fitTracked(ctx, person, 560, 104, D, 4);
    ctx.lineJoin = "round"; ctx.lineWidth = 10; ctx.strokeStyle = navy;
    ctx.fillStyle = black; paintTracked(ctx, person, LW / 2 + 6, 307 + 6, 4, "fill");
    paintTracked(ctx, person, LW / 2, 307, 4, "stroke");
    ctx.fillStyle = cream; paintTracked(ctx, person, LW / 2, 307, 4, "fill");

    var dateText = String(C.whenText || "").toUpperCase();
    fitTracked(ctx, dateText, 620, 46, D, 2);
    ctx.lineWidth = 7; ctx.strokeStyle = navy;
    ctx.fillStyle = black; paintTracked(ctx, dateText, LW / 2 + 4, 404 + 4, 2, "fill");
    paintTracked(ctx, dateText, LW / 2, 404, 2, "stroke");
    ctx.fillStyle = cream; paintTracked(ctx, dateText, LW / 2, 404, 2, "fill");

    drawFit(ctx, assets[2], 600, 540, 190, 170);

    var out = document.createElement("canvas"); out.width = LW; out.height = LH;
    var finalCtx = out.getContext("2d");
    finalCtx.imageSmoothingEnabled = true; finalCtx.imageSmoothingQuality = "high";
    finalCtx.drawImage(hi, 0, 0, LW, LH);
    return new Promise(function (ok, no) { out.toBlob(function (b) { b ? ok(b) : no(new Error("toBlob")); }, "image/png"); });
  }
  function buildPreview(name, id) {
    revokePreview();
    return Promise.all([fontsReady(), loadCardAssets()]).then(function (r) { return drawCard(name, id, r[0], r[1]); }).then(function (blob) {
      if (panel.hidden || receipt.hidden) return;
      blobUrl = URL.createObjectURL(blob);
      preview.alt = "Invitación de cumpleaños para " + name;
      preview.src = blobUrl; preview.hidden = false; download.hidden = false;
      download.onclick = function () {
        var a = document.createElement("a"); a.href = blobUrl; a.download = "invitacion-" + slug(name) + ".png";
        document.body.appendChild(a); a.click(); a.remove();
      };
    }).catch(function (e) {
      console.error(e);
      imgNote.textContent = "Tu asistencia quedó registrada, pero no se pudo crear la imagen. Cierra y vuelve a abrir esta ventana para intentarlo otra vez.";
      imgNote.hidden = false;
    });
  }

  /* ---------- panel ---------- */
  function showForm() {
    revokePreview(); form.hidden = false; receipt.hidden = true;
    panel.setAttribute("aria-labelledby", "rsvpTitle"); clearError(); input.value = ""; surname.value = ""; setBusy(false);
    window.requestAnimationFrame(function () { input.focus(); });
  }
  function showReceipt(name, id) {
    form.hidden = true; receipt.hidden = false;
    panel.setAttribute("aria-labelledby", "rsvpReceiptTitle");
    nameDisplay.textContent = name; sub.textContent = C.whenText || ""; idBox.textContent = "ID de registro: " + id;
    window.requestAnimationFrame(function () { doneClose.focus(); });
    return buildPreview(name, id);
  }
  function openPanel(ev) {
    if (ev) ev.preventDefault();
    lastFocus = rsvp; panel.hidden = false; backdrop.hidden = false; document.body.classList.add("rsvp-open");
    if (confirmed()) showReceipt(lsGet(NAME_STORE), lsGet(ID_STORE)); else showForm();
  }
  function closePanel() {
    panel.hidden = true; backdrop.hidden = true; document.body.classList.remove("rsvp-open");
    revokePreview();
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function apiMessage(status, data) {
    if (data && typeof data.error === "string" && data.error) return data.error;
    if (status === 429) return "Demasiados intentos. Intenta de nuevo en unos minutos.";
    if (status === 400) return "Revisa tu nombre y apellido e inténtalo otra vez.";
    return MSG_GENERIC;
  }
  function submit(ev) {
    if (ev) ev.preventDefault();
    if (busy) return;
    clearError();
    var problem = NF.validate(input.value);
    if (problem) { showError(problem, input); input.focus(); return; }
    problem = NF.validate(surname.value, "apellido");
    if (problem) { showError(problem, surname); surname.focus(); return; }
    var url = endpoint();
    if (!url) { showError(MSG_NO_ENDPOINT, input); return; }
    setBusy(true);
    var ctl = new AbortController(), timer = setTimeout(function () { ctl.abort(); }, 12000);
    fetch(url, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: ctl.signal, credentials: "omit", referrerPolicy: "no-referrer",
      body: JSON.stringify({ name: NF.display(input.value), surname: NF.display(surname.value), clientId: clientId(), whenText: C.whenText || "", ts: Date.now(), website: hp ? hp.value : "" })
    }).then(function (res) {
      return res.json().catch(function () { return null; }).then(function (data) { return { status: res.status, data: data }; });
    }).then(function (r) {
      var d = r.data;
      if ((r.status === 200 || r.status === 201) && d && d.ok === true && typeof d.id === "string" && typeof d.name === "string" && typeof d.surname === "string") {
        var full = d.name + " " + d.surname;
        lsSet(NAME_STORE, full); lsSet(ID_STORE, d.id); lsSet(STORE, "1");
        paintButton(); setBusy(false);
        if (!panel.hidden) showReceipt(full, d.id);
      } else {
        setBusy(false); showError(apiMessage(r.status, d), input); input.focus();
      }
    }).catch(function () {
      setBusy(false); showError(MSG_NET, input); input.focus();
    }).then(function () { clearTimeout(timer); });
  }

  function trapFocus(ev) {
    if (panel.hidden) return;
    if (ev.key === "Escape") { closePanel(); return; }
    if (ev.key !== "Tab") return;
    var items = [closeBtn, input, surname, submitBtn, download, doneClose].filter(function (el) { return el && !el.hidden && !el.disabled && el.offsetParent !== null; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
    else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
  }

  paintButton();
  rsvp.addEventListener("click", openPanel);
  submitBtn.addEventListener("click", submit);
  input.addEventListener("keydown", function (ev) { if (ev.key === "Enter") submit(ev); });
  surname.addEventListener("keydown", function (ev) { if (ev.key === "Enter") submit(ev); });
  closeBtn.addEventListener("click", closePanel);
  doneClose.addEventListener("click", closePanel);
  backdrop.addEventListener("click", closePanel);
  document.addEventListener("keydown", trapFocus);
})();
