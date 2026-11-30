(function () {
  var nodes = document.querySelectorAll(".reveal");
  function showAll() {
    nodes.forEach(function (el) { el.setAttribute("data-visible", ""); });
  }
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-visible", "");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    nodes.forEach(function (el) { io.observe(el); });
  } else {
    showAll();
  }
})();
