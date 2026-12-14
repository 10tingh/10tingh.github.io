// Native page scroll; this only keeps the nav, progress bar and viewport
// metrics in sync with where the visitor is.
(function(){
  var navbar = document.querySelector('.navbar');
  var pages = Array.prototype.slice.call(document.querySelectorAll('.page'));
  if (!navbar || !pages.length) return;

  var root = document.documentElement;
  var navMark = document.querySelector('.navbar-mark');
  var navLinks = document.querySelectorAll('.navbar-nav a');
  var progressBar = document.querySelector('.scroll-progress-bar');

  function setMetrics(){
    var h = navbar.getBoundingClientRect().height;
    root.style.setProperty('--nav-h', h + 'px');
    root.style.setProperty('--page-h', (window.innerHeight - h) + 'px');
  }
  setMetrics();
  window.addEventListener('resize', setMetrics);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setMetrics);

  function updateProgress(){
    var range = root.scrollHeight - window.innerHeight;
    var f = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    progressBar.style.transform = 'scaleX(' + f + ')';
  }
  if (progressBar) {
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    updateProgress();
  }

  // Active section = whichever one crosses the middle of the viewport.
  function setActive(id){
    document.body.setAttribute('data-active-section', id);
    navLinks.forEach(function(a){
      a.classList.toggle('active', a.getAttribute('href') === '#' + id);
    });
    if (navMark) navMark.classList.toggle('active', id === 'top');
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-50% 0px -50% 0px' });
  pages.forEach(function(p){ io.observe(p); });
})();
