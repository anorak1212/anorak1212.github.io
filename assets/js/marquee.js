(function () {
  var P = window.INV.PHRASES;
  var SPEED = window.INV.SPEED;
  var TOP_UNIT = window.INV.TOP_UNIT;
  var STORE_KEY = "invitacion_frase_idx";
  var currentPhrase = "", resizeTimer;

  function el(id) { return document.getElementById(id); }
  function setMarquee(node, unit, direction) {
    node.textContent = unit;
    var unitW = node.getBoundingClientRect().width || 1;
    var reps = Math.ceil((innerWidth + 240) / unitW) + 1;
    var half = unit.repeat(reps);
    node.textContent = half + half;
    if (node._anim) { node._anim.cancel(); node._anim = null; }
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var duration = (node.getBoundingClientRect().width / 2 / SPEED) * 1000;
    node._anim = node.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      { duration: duration, iterations: Infinity, easing: "linear", direction: direction || "reverse" }
    );
  }
  function readIndex() {
    try { var v = parseInt(localStorage.getItem(STORE_KEY), 10); return isNaN(v) ? -1 : v; }
    catch (e) { return -1; }
  }
  function saveIndex(i) { try { localStorage.setItem(STORE_KEY, String(i)); } catch (e) {} }
  function pickPhrase() {
    var i = (readIndex() + 1) % P.length;
    saveIndex(i);
    return P[i] + " ✦ ";
  }
  function init() {
    currentPhrase = pickPhrase();
    setMarquee(el("m1"), TOP_UNIT);
    setMarquee(el("m2"), currentPhrase, "normal");
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(init);
  else init();
  addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      setMarquee(el("m1"), TOP_UNIT);
      if (currentPhrase) setMarquee(el("m2"), currentPhrase, "normal");
    }, 150);
  });
})();
