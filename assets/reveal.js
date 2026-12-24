(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -12% 0px' });
  document.querySelectorAll('.shot, .row').forEach(function (el) {
    if (el.getBoundingClientRect().top < innerHeight * 0.85) return;
    el.classList.add('reveal'); io.observe(el);
  });
})();
