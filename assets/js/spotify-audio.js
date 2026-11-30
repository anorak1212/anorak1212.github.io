(function () {
  var frame = document.querySelector(".spotify iframe");
  window.addEventListener("message", function (e) {
    if (e.origin !== "https://open.spotify.com") return;
    if (frame && e.source !== frame.contentWindow) return;
    var data = e.data;
    if (typeof data === "string") {
      try { data = JSON.parse(data); }
      catch (err) { return; }
    }
    if (!data || typeof data !== "object") return;
    var payload = data.payload || {};
    if (data.type === "playback_started" || (data.type === "playback_update" && payload.isPaused === false)) {
      window.dispatchEvent(new CustomEvent("invitacion:spotify-playing"));
      return;
    }
    if (data.type === "playback_update" && payload.isPaused === true) {
      window.dispatchEvent(new CustomEvent("invitacion:spotify-stopped"));
    }
  });
})();
