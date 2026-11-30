(function () {
  var date = new Date(window.INV.CONFIG.date);
  var timer = document.querySelector(".timer");
  var seg = document.getElementById("s");
  var tickTimer = null;
  var HOUR = 36e5;
  var DAY = 864e5;
  var STATES = ["timer--soon", "timer--urgent", "timer--live"];

  function p(n) { return String(n).padStart(2, "0"); }
  function set(id, value) { document.getElementById(id).textContent = value; }

  function stateFor(diff) {
    if (diff <= 0) return "timer--live";
    if (diff < HOUR) return "timer--urgent";
    if (diff < DAY) return "timer--soon";
    return "";
  }

  function paintState(diff) {
    if (!timer) return;
    var next = stateFor(diff);
    STATES.forEach(function (name) { timer.classList.remove(name); });
    if (next) timer.classList.add(next);
  }

  function pulseSeconds() {
    if (!seg || !seg.parentNode) return;
    var cell = seg.parentNode;
    if (tickTimer) clearTimeout(tickTimer);
    cell.classList.remove("cell--tick");
    void cell.offsetWidth;
    cell.classList.add("cell--tick");
    tickTimer = setTimeout(function () { cell.classList.remove("cell--tick"); }, 160);
  }

  function tick() {
    var diff = date - new Date();
    if (isNaN(diff)) return;
    paintState(diff);
    if (diff <= 0) {
      clearInterval(iv);
      ["d", "h", "m", "s"].forEach(function (id) { set(id, "00"); });
      return;
    }
    set("d", p(Math.floor(diff / DAY)));
    set("h", p(Math.floor(diff / HOUR) % 24));
    set("m", p(Math.floor(diff / 6e4) % 60));
    set("s", p(Math.floor(diff / 1e3) % 60));
    pulseSeconds();
  }
  var iv = setInterval(tick, 1000);
  tick();
})();
