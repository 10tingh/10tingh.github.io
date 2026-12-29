// Work grid: grouped type filter, six tiles by default, "See N more" for the rest.
// Products = any tile not in the websites group; AI-powered = any tile with the AI tag.
// data-group (b2b|apps|websites) also sets the tile's under-layer color in style.css.
(function(){
  var grid = document.getElementById('workGrid');
  var more = document.getElementById('workMore');
  if (!grid || !more) return;
  var tiles = [].slice.call(grid.querySelectorAll('.work-tile'));
  var pills = [].slice.call(document.querySelectorAll('.work-pill'));
  var state = {group:'all', expanded:false};

  function inFilter(t, g){
    if (g === 'all') return true;
    if (g === 'ai') return !!t.querySelector('.work-tag');
    if (g === 'products') return t.dataset.group !== 'websites';
    return t.dataset.group === g;
  }

  pills.forEach(function(p){
    var g = p.getAttribute('data-filter');
    p.querySelector('.work-pill-count').textContent =
      tiles.filter(function(t){ return inFilter(t, g); }).length;
  });

  function render(){
    var limit = state.expanded ? Infinity : 6;
    var shown = 0, matching = 0;
    tiles.forEach(function(t){
      var ok = inFilter(t, state.group);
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
      state.expanded = false;   // a new filter starts back at six
      render();
    });
  });
  more.addEventListener('click', function(){ state.expanded = true; more.setAttribute('aria-expanded', 'true'); render(); });
  render();
})();
