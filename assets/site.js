(function () {
  var d = document, de = d.documentElement;
  var els = d.querySelectorAll(".rv");
  if (!("IntersectionObserver" in window) || !els.length) { Array.prototype.forEach.call(els, function (e) { e.classList.add("in"); }); return; }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  Array.prototype.forEach.call(els, function (e) { io.observe(e); });
  Array.prototype.forEach.call(d.querySelectorAll("header.top nav a"), function (a) {
    if (a.pathname === location.pathname) a.setAttribute("aria-current", "page");
  });
})();
