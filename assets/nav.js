(function(){
  var toggle = document.querySelector('.navbar-toggle');
  var nav = document.querySelector('.navbar-nav');
  if (!toggle || !nav) return;

  function setOpen(open){
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function(){
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.querySelectorAll('a').forEach(function(link){
    link.addEventListener('click', function(){ setOpen(false); });
  });

  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') setOpen(false);
  });
})();

// Split the name into letters so CSS can give each one its own color on hover.
(function(){
  var mark = document.querySelector('.navbar-mark');
  if (!mark) return;
  var text = mark.textContent.trim();
  mark.setAttribute('aria-label', text);
  mark.textContent = '';
  var n = 0;
  text.split('').forEach(function(ch){
    if (ch === ' ') { mark.appendChild(document.createTextNode(' ')); return; }
    var s = document.createElement('span');
    s.className = 'ch';
    s.setAttribute('aria-hidden', 'true');
    s.style.setProperty('--i', n++);
    s.textContent = ch;
    mark.appendChild(s);
  });
})();
