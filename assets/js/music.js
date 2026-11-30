(function () {
  var M = (window.INV && window.INV.MUSIC) || {};
  var btn = document.getElementById("sound");
  var tracks = (M.tracks || []).filter(function (s) { return typeof s === "string" && s; });
  if (!btn || !tracks.length) return;

  var OFF_KEY = "invitacion_musica_off";
  var IDX_KEY = "invitacion_musica_idx";
  var target = typeof M.volume === "number" ? M.volume : 0.6;
  var audio = new Audio();
  audio.preload = "auto";
  audio.volume = target;
  audio.muted = false;
  audio.loop = false;

  var index = -1;
  var wantsMuted = false;
  var failed = {};
  var fade = null;
  var armed = false;
  var spotifyPlaying = false;
  var duckedBySpotify = false;
  var resumeAfterSpotify = false;
  var spotifyOverride = false;

  function readNumber(key, fallback) {
    try { var v = parseInt(localStorage.getItem(key), 10); return isNaN(v) ? fallback : v; }
    catch (e) { return fallback; }
  }
  function save(key, value) { try { localStorage.setItem(key, String(value)); } catch (e) {} }
  function remove(key) { try { localStorage.removeItem(key); } catch (e) {} }

  function weightFor(i) {
    var w = M.weights && M.weights[tracks[i]];
    return typeof w === "number" && w > 0 ? w : 1;
  }
  function pickIndex(prev) {
    var available = [];
    for (var i = 0; i < tracks.length; i++) {
      if (!failed[i] && i !== prev) available.push(i);
    }
    if (!available.length) {
      for (var j = 0; j < tracks.length; j++) { if (!failed[j]) available.push(j); }
    }
    if (!available.length) return -1;
    var total = 0;
    for (var k = 0; k < available.length; k++) total += weightFor(available[k]);
    var r = Math.random() * total;
    for (var n = 0; n < available.length; n++) {
      r -= weightFor(available[n]);
      if (r <= 0) return available[n];
    }
    return available[available.length - 1];
  }

  function loadNext() {
    var next = pickIndex(index);
    if (next < 0) { btn.hidden = true; disarm(); return false; }
    index = next;
    save(IDX_KEY, index);
    audio.src = tracks[index];
    audio.load();
    return true;
  }

  function paint() {
    var on = !wantsMuted;
    btn.setAttribute("aria-pressed", on ? "true" : "false");
    btn.setAttribute("aria-label", on ? "Silenciar música" : "Activar música");
    btn.classList.toggle("is-off", !on);
  }

  // iOS/iPadOS ignora audio.volume: medir el elemento real evita un detector optimista.
  var volumeSettable = (function () {
    try {
      var previous = audio.volume;
      audio.volume = 0.5;
      var ok = audio.volume === 0.5;
      audio.volume = previous;
      return ok;
    } catch (e) { return false; }
  })();
  audio.volume = target;
  function stopFade() { if (fade) { clearInterval(fade); fade = null; } }
  function fadeTo(v, done) {
    stopFade();
    if (!volumeSettable) { if (done) done(); return; }
    var started = Date.now();
    fade = setInterval(function () {
      var d = v - audio.volume;
      if (Math.abs(d) < 0.04 || Date.now() - started > 1200) {
        audio.volume = v; stopFade(); if (done) done(); return;
      }
      audio.volume = Math.max(0, Math.min(1, audio.volume + (d > 0 ? 0.04 : -0.06)));
    }, 40);
  }

  function play() {
    if (wantsMuted || (spotifyPlaying && !spotifyOverride)) return Promise.resolve(false);
    audio.muted = false;
    audio.volume = target;
    return audio.play().then(function () { paint(); return true; })
      .catch(function () { paint(); return false; });
  }

  var gestures = ["pointerdown", "touchend", "keydown", "click"];
  function arm() {
    if (armed) return;
    armed = true;
    gestures.forEach(function (t) { document.addEventListener(t, onGesture, true); });
  }
  function disarm() {
    if (!armed) return;
    armed = false;
    gestures.forEach(function (t) { document.removeEventListener(t, onGesture, true); });
  }
  function onGesture(e) {
    if (btn.contains(e.target)) return;
    play().then(function (ok) { if (ok) disarm(); });
  }
  function tryPlay() {
    play().then(function (ok) { if (!ok && !wantsMuted && !spotifyPlaying) arm(); });
  }

  function onSpotifyPlaying() {
    spotifyPlaying = true;
    if (spotifyOverride || duckedBySpotify || wantsMuted || audio.paused) return;
    resumeAfterSpotify = audio.currentTime > 0;
    duckedBySpotify = true;
    stopFade();
    fadeTo(0, function () { audio.pause(); paint(); });
  }

  function onSpotifyStopped() {
    spotifyPlaying = false;
    spotifyOverride = false;
    if (!duckedBySpotify) return;
    duckedBySpotify = false;
    var shouldResume = resumeAfterSpotify && !wantsMuted && !document.hidden;
    resumeAfterSpotify = false;
    if (shouldResume) tryPlay();
    else paint();
  }

  btn.addEventListener("click", function () {
    duckedBySpotify = false;
    resumeAfterSpotify = false;
    if (wantsMuted) {
      wantsMuted = false;
      if (spotifyPlaying) spotifyOverride = true;
      stopFade();
      remove(OFF_KEY);
      disarm();
      audio.muted = false;
      audio.volume = target;
      tryPlay();
      paint();
    } else {
      wantsMuted = true;
      save(OFF_KEY, 1);
      fadeTo(0, function () { audio.pause(); paint(); });
      paint();
    }
  });

  audio.addEventListener("canplay", function () { btn.hidden = false; paint(); }, { once: true });
  audio.addEventListener("error", function () {
    failed[index] = true;
    stopFade();
    audio.volume = wantsMuted ? 0 : target;
    if (!loadNext()) { btn.hidden = true; disarm(); }
    else tryPlay();
  });
  audio.addEventListener("ended", function () {
    if (wantsMuted) return;
    loadNext();
    tryPlay();
  });
  audio.addEventListener("play", paint);
  audio.addEventListener("pause", paint);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { stopFade(); audio.pause(); }
    else if (!wantsMuted && !spotifyPlaying && audio.currentTime > 0) tryPlay();
  });
  window.addEventListener("invitacion:spotify-playing", onSpotifyPlaying);
  window.addEventListener("invitacion:spotify-stopped", onSpotifyStopped);

  try { wantsMuted = localStorage.getItem(OFF_KEY) === "1"; } catch (e) {}
  index = readNumber(IDX_KEY, -1);
  if (index < 0 || index >= tracks.length || failed[index]) index = -1;
  if (!loadNext()) { btn.hidden = true; return; }
  btn.hidden = false;
  paint();
  document.addEventListener("invitacion:entrar", function () {
    stopFade();
    audio.muted = wantsMuted;
    audio.volume = wantsMuted ? 0 : target;
    if (wantsMuted) { audio.pause(); paint(); return; }
    tryPlay();
  });
})();
