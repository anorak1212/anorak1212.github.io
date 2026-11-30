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

  /* ---------- PNG 1200×675 ---------- */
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
      im.onload = function () { ok(im); };
      im.onerror = function () { ok(null); };
      im.src = src;
    });
  }
  function loadCardAssets() {
    if (!cardAssets) {
      cardAssets = Promise.all([
        loadImage("assets/img/fondo-escritorio.png"),
        loadImage("assets/img/palmera-recortada.png"),
        loadImage("assets/img/estrella-amarilla.png")
      ]);
    }
    return cardAssets;
  }
  function drawCover(ctx, im, W, H, alpha) {
    if (!im) return;
    var s = Math.max(W / im.width, H / im.height), w = im.width * s, h = im.height * s;
    ctx.save(); ctx.globalAlpha = alpha; ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h); ctx.restore();
  }
  function drawPalm(ctx, im, mirror, W, x, y, w, h) {
    if (!im) return;
    ctx.save();
    if (mirror) { ctx.translate(W, 0); ctx.scale(-1, 1); }
    ctx.drawImage(im, x, y, w, h);
    ctx.restore();
  }
  function drawSun(ctx, im, W, H) {
    if (!im) return;
    var side = Math.max(W, H) * 1.18;
    ctx.drawImage(im, (W - side) / 2, (H - side) / 2, side, side);
  }
  function drawCard(name, id, dtmf, assets) {
    var W = 1200, H = 675, cv = document.createElement("canvas"); cv.width = W; cv.height = H;
    var ctx = cv.getContext("2d"), blue = cssVar("--blue"), black = cssVar("--black"), navy = cssVar("--navy"), yellow = cssVar("--yellow"), cream = cssVar("--cream");
    var D = dtmf ? "DTMF, Anton, Impact, sans-serif" : "Anton, Impact, sans-serif", M = "Montserrat, Arial, sans-serif";
    ctx.fillStyle = blue; ctx.fillRect(0, 0, W, H);
    drawCover(ctx, assets[0], W, H, 0.92);
    drawSun(ctx, assets[2], W, H);
    drawPalm(ctx, assets[1], false, W, 230, 88, 360, 451);
    drawPalm(ctx, assets[1], true, W, 230, 88, 360, 451);
    ctx.lineWidth = 12; ctx.strokeStyle = navy; ctx.strokeRect(6, 6, W - 12, H - 12);
    ctx.lineWidth = 3; ctx.strokeStyle = cream; ctx.strokeRect(16, 16, W - 32, H - 32);
    ctx.textAlign = "center"; ctx.textBaseline = "alphabetic";
    ctx.font = "800 54px " + M;
    ctx.fillStyle = navy; ctx.fillText("ASISTENCIA CONFIRMADA", W / 2 - 3, 126);
    ctx.fillStyle = yellow; ctx.fillText("ASISTENCIA CONFIRMADA", W / 2, 123);
    ["--blue", "--cream", "--yellow", "--red", "--navy"].forEach(function (v, i) {
      ctx.fillStyle = cssVar(v); ctx.fillRect(W / 2 - 150 + i * 60, 158, 54, 14);
      ctx.lineWidth = 2; ctx.strokeStyle = black; ctx.strokeRect(W / 2 - 150 + i * 60, 158, 54, 14);
    });
    ctx.fillStyle = "rgba(16,45,59,0.88)"; ctx.fillRect(W / 2 - 400, 218, 800, 170);
    ctx.lineWidth = 3; ctx.strokeStyle = cream; ctx.strokeRect(W / 2 - 400, 218, 800, 170);
    var label = name, size = 132; ctx.font = size + "px " + D;
    var tw = ctx.measureText(label).width; if (tw > 720) { size = Math.max(36, Math.floor(size * 720 / tw)); ctx.font = size + "px " + D; }
    ctx.fillStyle = navy; ctx.fillText(label, W / 2 + 5, 337);
    ctx.fillStyle = cream; ctx.fillText(label, W / 2, 332);
    ctx.font = "800 40px " + M;
    ctx.fillStyle = navy; ctx.fillText(String(C.title || "").toUpperCase(), W / 2 + 3, 452);
    ctx.fillStyle = yellow; ctx.fillText(String(C.title || "").toUpperCase(), W / 2, 449);
    ctx.font = "700 32px " + M;
    ctx.fillStyle = navy; ctx.fillText(String(C.whenText || "").toUpperCase(), W / 2 + 3, 511);
    ctx.fillStyle = cream; ctx.fillText(String(C.whenText || "").toUpperCase(), W / 2, 508);
    ctx.font = "600 26px " + M;
    ctx.fillStyle = navy; ctx.fillText("ID DE REGISTRO · " + id, W / 2 + 3, 576);
    ctx.fillStyle = cream; ctx.fillText("ID DE REGISTRO · " + id, W / 2, 573);
    return new Promise(function (ok, no) { cv.toBlob(function (b) { b ? ok(b) : no(new Error("toBlob")); }, "image/png"); });
  }
  function buildPreview(name, id) {
    revokePreview();
    return Promise.all([fontsReady(), loadCardAssets()]).then(function (r) { return drawCard(name, id, r[0], r[1]); }).then(function (blob) {
      if (panel.hidden || receipt.hidden) return;
      blobUrl = URL.createObjectURL(blob);
      preview.alt = "Invitación confirmada de " + name + ", ID " + id;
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
