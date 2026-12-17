/* Elvara theme: solid top bar after scrolling */
(function () {
  "use strict";
  function onScroll() {
    document.body.classList.toggle('scrolled', window.scrollY > 40);
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('load', onScroll);
  onScroll();
})();
