(function () {
  var intro = document.getElementById("intro");
  var btn = document.getElementById("enter");
  if (!intro || !btn) return;
  var root = document.documentElement;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  root.classList.add("intro-open");
  document.body.classList.add("intro-open");
  window.scrollTo(0, 0);

  function keepTop() {
    if (root.classList.contains("intro-open") && window.scrollY !== 0) window.scrollTo(0, 0);
  }
  window.addEventListener("scroll", keepTop, { passive: true });
  try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); }

  function finish() {
    if (!intro || intro.dataset.done !== "1" || !intro.parentNode) return;
    window.removeEventListener("scroll", keepTop);
    window.scrollTo(0, 0);
    intro.parentNode.removeChild(intro);
    root.classList.remove("intro-open");
    document.body.classList.remove("intro-open");
    window.scrollTo(0, 0);
    var sound = document.getElementById("sound");
    if (sound && !sound.hidden) {
      try { sound.focus({ preventScroll: true }); } catch (e) { sound.focus(); }
    }
  }

  btn.addEventListener("click", function () {
    if (intro.dataset.done === "1") return;
    intro.dataset.done = "1";
    document.dispatchEvent(new CustomEvent("invitacion:entrar"));
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { finish(); return; }
    intro.classList.add("is-leaving");
    intro.addEventListener("animationend", finish, { once: true });
    window.setTimeout(finish, 10700);
  });
})();
