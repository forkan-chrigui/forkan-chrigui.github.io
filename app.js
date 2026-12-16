(function(){
  var lang = 'fr';
  try { var s = localStorage.getItem('lang'); if (s==='en'||s==='fr') lang = s; } catch(e){}
  var filter = 'all';
  var $ = function(s){return document.querySelector(s)};
  var T = function(k){return (UI[lang]&&UI[lang][k])||k};
  var esc = function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};

  function applyStatic(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = T(el.getAttribute('data-i18n')); });
    $('#lang').textContent = lang==='fr' ? 'EN' : 'FR';
    $('#year').textContent = new Date().getFullYear();
    document.title = lang==='fr' ? 'Forkan Chrigui · Portfolio d’ingénieur' : 'Forkan Chrigui · Engineering portfolio';
  }

  function card(p){
    var thumb = p.img
      ? '<div class="thumb"><img src="'+p.img+'" alt="'+esc(p.alt?p.alt[lang]:p.title[lang])+'" loading="lazy"></div>'
      : '<div class="thumb noimg" aria-hidden="true"><div>CNC<br><small>CATIA V5</small></div></div>';
    return '<button class="card c-'+p.cat+'" type="button" data-id="'+p.id+'">'+thumb+
      '<div class="body"><div class="meta"><span class="cat">'+T('cat.'+p.cat)+'</span><span>'+esc(p.period)+'</span></div>'+
      '<h3>'+esc(p.title[lang])+'</h3><p class="fig">'+esc(p.fig[lang])+'</p><p class="sum">'+esc(p.sum[lang])+'</p>'+
      '<div class="tg">'+p.tags.map(function(t){return '<span>'+esc(t)+'</span>'}).join('')+'</div>'+
      '<span class="more">'+T('detail')+' →</span></div></button>';
  }

  function renderFilters(){
    var cats = ['all','opt','prod','sim','ent'];
    $('#filters').innerHTML = cats.map(function(c){
      return '<button class="chip" role="tab" type="button" data-f="'+c+'" aria-selected="'+(filter===c)+'">'+(c==='all'?T('all'):T('cat.'+c))+'</button>';
    }).join('');
  }
  function renderGrids(){
    $('#grid').innerHTML = PROJECTS.filter(function(p){return p.cat!=='stage' && (filter==='all'||p.cat===filter)}).map(card).join('');
    $('#grid-stages').innerHTML = PROJECTS.filter(function(p){return p.cat==='stage'}).map(card).join('');
  }
  function renderSkills(){
    $('#skills').innerHTML = SKILLS[lang].map(function(s){return '<div class="sk"><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p></div>'}).join('');
  }

  function openProject(id){
    var p = PROJECTS.filter(function(x){return x.id===id})[0]; if(!p) return;
    var img = p.img ? '<div class="dl-img c-'+p.cat+'"><img src="'+p.img+'" alt="'+esc(p.alt?p.alt[lang]:p.title[lang])+'"></div>' : '';
    var gal = (p.gallery&&p.gallery.length) ? '<div class="gal">'+p.gallery.map(function(g){return '<img src="'+g+'" alt="" loading="lazy">'}).join('')+'</div>' : '';
    $('#dlg-body').innerHTML = img+
      '<div class="dl-body c-'+p.cat+'"><div class="meta"><span class="cat">'+T('cat.'+p.cat)+'</span><span>'+esc(p.period)+'</span></div>'+
      '<h3 id="dlg-title">'+esc(p.title[lang])+'</h3><p class="fig">'+esc(p.fig[lang])+'</p>'+
      '<ul>'+p.more[lang].map(function(l){return '<li>'+esc(l)+'</li>'}).join('')+'</ul>'+
      '<div class="tg">'+p.tags.map(function(t){return '<span>'+esc(t)+'</span>'}).join('')+'</div>'+
      '<p class="src">'+T('source')+' : '+esc(p.src[lang])+'</p></div>'+gal.replace('class="gal"','class="gal" style="padding-bottom:32px"');
    var d = $('#dlg');
    if (d.showModal) d.showModal(); else d.setAttribute('open','');
    d.scrollTop = 0;
  }

  function renderAll(){ applyStatic(); renderFilters(); renderGrids(); renderSkills(); contact(); }
  function contact(){
    var m = $('#mail-btn'), l = $('#in-btn');
    if (CONFIG.email){ m.hidden=false; m.href='mailto:'+CONFIG.email; m.textContent=CONFIG.email; }
    if (CONFIG.linkedin){ l.hidden=false; l.href=CONFIG.linkedin; }
  }

  document.addEventListener('click', function(e){
    var c = e.target.closest('.card'); if (c){ openProject(c.getAttribute('data-id')); return; }
    var f = e.target.closest('.chip'); if (f){ filter=f.getAttribute('data-f'); renderFilters(); renderGrids(); return; }
    if (e.target.id==='lang'){ lang = lang==='fr'?'en':'fr'; try{localStorage.setItem('lang',lang)}catch(x){} renderAll(); return; }
    if (e.target.id==='dlg-close'){ $('#dlg').close(); return; }
    if (e.target.id==='dlg'){ $('#dlg').close(); }
  });

  // Bouton CV : visible seulement si cv.pdf est présent dans le dépôt
  fetch('cv.pdf',{method:'HEAD'}).then(function(r){ if(r.ok) $('#cv-btn').hidden=false; }).catch(function(){});

  renderAll();
})();
