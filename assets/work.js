// Work grid: grouped type filter, one row by default, "See N more" for the rest.
// Tiles carry data-group (b2b|apps|websites); see index.html.
(function(){
  var grid = document.getElementById('workGrid');
  var more = document.getElementById('workMore');
  if (!grid || !more) return;
  var tiles = [].slice.call(grid.querySelectorAll('.work-tile'));
  var pills = [].slice.call(document.querySelectorAll('.work-pill'));
  var phone = window.matchMedia('(max-width:700px)');
  var state = {group:'all', expanded:false};

  pills.forEach(function(p){
    var g = p.getAttribute('data-filter');
    p.querySelector('.work-pill-count').textContent =
      tiles.filter(function(t){ return g === 'all' || t.dataset.group === g; }).length;
  });

  function render(){
    var rowSize = phone.matches ? 3 : 2;   // desktop: one row of two; phone: first three
    var limit = state.expanded ? Infinity : rowSize;
    var shown = 0, matching = 0;
    tiles.forEach(function(t){
      var ok = (state.group === 'all' || t.dataset.group === state.group);
      if (ok) matching++;
      var show = ok && shown < limit;
      if (show) shown++;
      t.hidden = !show;
    });
    var left = matching - shown;
    more.parentNode.hidden = left <= 0;
    more.textContent = 'See ' + left + ' more';
  }

  pills.forEach(function(p){
    p.addEventListener('click', function(){
      state.group = p.getAttribute('data-filter');
      pills.forEach(function(q){ q.setAttribute('aria-pressed', String(q === p)); });
      state.expanded = false;   // a new filter starts back at one row
      render();
    });
  });
  more.addEventListener('click', function(){ state.expanded = true; more.setAttribute('aria-expanded', 'true'); render(); });
  (phone.addEventListener ? phone.addEventListener('change', render) : phone.addListener(render));
  render();
})();
