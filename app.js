(function(){
  var lang = 'fr';
  try { var s = localStorage.getItem('lang'); if (s==='en'||s==='fr') lang = s; } catch(e){}
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s){return document.querySelector(s)};
  var T = function(k){return (UI[lang]&&UI[lang][k])||k};
  var esc = function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var FIRST = ['erp','logistique-inverse'];
  var MAIN = PROJECTS.filter(function(p){return p.cat!=='stage'}).sort(function(a,b){var i=FIRST.indexOf(a.id), j=FIRST.indexOf(b.id); i=i<0?99:i; j=j<0?99:j; return i-j;});
  var STAGES = PROJECTS.filter(function(p){return p.cat==='stage'});

  /* ---------- ciel étoilé + réseau ---------- */
  (function sky(){
    var c = $('#sky'), x = c.getContext('2d'), W, H, stars = [], nodes = [], mouse = {x:-999,y:-999}, shoot = null, nextShoot = 3000, dpr = Math.min(window.devicePixelRatio||1,2);
    var cols = ['255,255,255','165,200,255','255,205,150','255,190,215'];
    function size(){
      W = window.innerWidth; H = window.innerHeight;
      c.width = W*dpr; c.height = H*dpr; x.setTransform(dpr,0,0,dpr,0,0);
      var n = Math.min(220, Math.round(W*H/8000)); stars = [];
      for (var i=0;i<n;i++) stars.push({x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.4+.3, a:Math.random()*6.28, s:Math.random()*.03+.006, c:cols[(Math.random()*cols.length)|0]});
      var m = Math.min(80, Math.round(W*H/17000)); nodes = [];
      for (var j=0;j<m;j++) nodes.push({x:Math.random()*W, y:Math.random()*H, vx:(Math.random()-.5)*.3, vy:(Math.random()-.5)*.3});
    }
    function draw(t){
      x.clearRect(0,0,W,H);
      var sy = window.scrollY||0, i, j;
      for (i=0;i<stars.length;i++){
        var s = stars[i]; s.a += s.s;
        var al = reduced ? .8 : .3 + .7*Math.abs(Math.sin(s.a));
        var y = ((s.y - sy*s.r*.05) % H + H) % H;
        x.fillStyle = 'rgba('+s.c+','+al.toFixed(3)+')';
        x.beginPath(); x.arc(s.x, y, s.r, 0, 6.283); x.fill();
        if (s.r > 1.1){ x.fillStyle = 'rgba('+s.c+','+(al*.16).toFixed(3)+')'; x.beginPath(); x.arc(s.x, y, s.r*3.4, 0, 6.283); x.fill(); }
      }
      // réseau de points reliés
      for (i=0;i<nodes.length;i++){
        var p = nodes[i];
        if (!reduced){ p.x += p.vx; p.y += p.vy; if (p.x<0||p.x>W) p.vx*=-1; if (p.y<0||p.y>H) p.vy*=-1; }
        for (j=i+1;j<nodes.length;j++){
          var q = nodes[j], dx = p.x-q.x, dy = p.y-q.y, d = Math.sqrt(dx*dx+dy*dy);
          if (d < 150){ x.strokeStyle = 'rgba(240,140,175,'+((1-d/150)*.26).toFixed(3)+')'; x.lineWidth = 1; x.beginPath(); x.moveTo(p.x,p.y); x.lineTo(q.x,q.y); x.stroke(); }
        }
        var mx = p.x-mouse.x, my = p.y-mouse.y, md = Math.sqrt(mx*mx+my*my);
        if (md < 190){ x.strokeStyle = 'rgba(255,170,205,'+((1-md/190)*.5).toFixed(3)+')'; x.beginPath(); x.moveTo(p.x,p.y); x.lineTo(mouse.x,mouse.y); x.stroke(); }
        x.fillStyle = 'rgba(255,175,205,.75)'; x.beginPath(); x.arc(p.x, p.y, 1.7, 0, 6.283); x.fill();
      }
      if (!reduced){
        if (!shoot && t > nextShoot){ shoot = {x:Math.random()*W*.8+W*.1, y:Math.random()*H*.4, vx:7+Math.random()*4, vy:3+Math.random()*2, life:1}; nextShoot = t + 6000 + Math.random()*6000; }
        if (shoot){
          var g = x.createLinearGradient(shoot.x, shoot.y, shoot.x-shoot.vx*9, shoot.y-shoot.vy*9);
          g.addColorStop(0,'rgba(255,255,255,'+shoot.life+')'); g.addColorStop(1,'rgba(255,255,255,0)');
          x.strokeStyle = g; x.lineWidth = 1.6; x.beginPath(); x.moveTo(shoot.x, shoot.y); x.lineTo(shoot.x-shoot.vx*9, shoot.y-shoot.vy*9); x.stroke();
          shoot.x += shoot.vx; shoot.y += shoot.vy; shoot.life -= .012;
          if (shoot.life <= 0 || shoot.x > W+60 || shoot.y > H+60) shoot = null;
        }
        requestAnimationFrame(draw);
      }
    }
    window.addEventListener('pointermove', function(e){ mouse.x = e.clientX; mouse.y = e.clientY; });
    size(); window.addEventListener('resize', size);
    reduced ? draw(0) : requestAnimationFrame(draw);
  })();

  /* ---------- texte qui s’écrit ---------- */
  var typeTimer, typeIdx = 0, typeCh = 0, typeDel = false;
  function typeLoop(){
    var words = TYPED[lang], w = words[typeIdx % words.length], el = $('#typed');
    if (reduced){ el.textContent = words[0]; return; }
    typeCh += typeDel ? -1 : 1;
    el.textContent = w.slice(0, typeCh);
    var d = typeDel ? 35 : 70;
    if (!typeDel && typeCh === w.length){ typeDel = true; d = 1600; }
    else if (typeDel && typeCh === 0){ typeDel = false; typeIdx++; d = 350; }
    typeTimer = setTimeout(typeLoop, d);
  }
  /* réserve la hauteur de la plus longue phrase : la page ne saute plus quand le texte passe à la ligne */
  function lockEyebrow(){
    var eb = document.querySelector('.eyebrow'), el = $('#typed'); if (!eb || !el) return;
    eb.style.minHeight = ''; var h = 0, words = TYPED[lang];
    for (var i=0;i<words.length;i++){ el.textContent = words[i]; h = Math.max(h, eb.offsetHeight); }
    el.textContent = ''; eb.style.minHeight = h+'px';
  }
  var lockT; window.addEventListener('resize', function(){ clearTimeout(lockT); lockT = setTimeout(function(){ var t=$('#typed').textContent; lockEyebrow(); $('#typed').textContent = t; }, 150); });
  function restartTyping(){ clearTimeout(typeTimer); lockEyebrow(); typeIdx = 0; typeCh = 0; typeDel = false; typeLoop(); }

  /* ---------- rendu ---------- */
  var LIGHTIMG = /^(chart-|sndp-synoptique|iso-carto)/;
  function thumbHtml(p, cls){
    return p.img
      ? '<div class="thumb'+(cls||'')+(LIGHTIMG.test(p.img)?' chart':'')+'" style="--im:url(\''+p.img+'\')"><img src="'+p.img+'" alt="'+esc(p.alt?p.alt[lang]:p.title[lang])+'" loading="lazy" draggable="false"></div>'
      : '<div class="thumb noimg" aria-hidden="true"><div>CNC<br><small>CATIA V5</small></div></div>';
  }
  function tags(p){ return p.tags.map(function(t){return '<span>'+esc(t)+'</span>'}).join(''); }
  function card(p, clone){
    var kick = T('cat.'+p.cat)+' · '+(p.cat==='stage' ? p.period : p.tags[0]);
    return '<button class="card c-'+p.cat+'" type="button" data-id="'+p.id+'"'+(clone?' aria-hidden="true" tabindex="-1"':'')+'>'+thumbHtml(p)+
      '<div class="body"><p class="kick">'+esc(kick)+'</p>'+
      '<h3>'+esc(p.title[lang])+'</h3><p class="fig">'+esc(p.fig[lang])+'</p>'+
      '<div class="more"><p class="sum">'+esc(p.sum[lang])+'</p><div class="tg">'+tags(p)+'</div></div>'+
      '<span class="go">'+T('detail')+' →</span></div></button>';
  }
  function renderStatic(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = T(el.getAttribute('data-i18n')); });
    document.querySelectorAll('[data-i18n-html]').forEach(function(el){ el.innerHTML = T(el.getAttribute('data-i18n-html')); });
    if (window.matchMedia && matchMedia('(hover: none)').matches){ var rh = $('#rowhint'); if (rh) rh.textContent = T('row.hint.touch'); }
    document.querySelectorAll('#lang span').forEach(function(s){ s.classList.toggle('on', s.getAttribute('data-l')===lang); });
    $('#year').textContent = new Date().getFullYear();
    document.title = lang==='fr' ? 'Forkan Chrigui · Portfolio d’ingénieur' : 'Forkan Chrigui · Engineering portfolio';
    var md = document.querySelector('meta[name=description]'); if (md) md.setAttribute('content', lang==='fr' ? 'Portfolio de Forkan Chrigui, élève ingénieur en génie mécanique, spécialité productique (ENSIT, Tunis).' : 'Portfolio of Forkan Chrigui, mechanical engineering student specialising in production engineering (ENSIT, Tunis).');
    ['prev','next','prev2','next2'].forEach(function(id){ var b = document.getElementById(id); if (b) b.setAttribute('aria-label', T(id.indexOf('prev')===0?'prev':'next')); });
    $('#interests').innerHTML = INTERESTS[lang].map(function(t){return '<li>'+esc(t)+'</li>'}).join('');
    $('#good').innerHTML = STRENGTHS[lang].map(function(s){return '<li><div><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div></li>'}).join('');
    $('#langs').textContent = LANGS[lang];
    $('#skills').innerHTML = SKILLS[lang].map(function(s){
      return '<div class="sk reveal '+s[2]+'"><h3>'+esc(s[0])+'</h3><ul>'+s[1].map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ul></div>';
    }).join('');
    var m = $('#mail-btn'), l = $('#in-btn');
    if (CONFIG.email){ m.hidden=false; m.href='mailto:'+CONFIG.email; m.textContent=CONFIG.email; }
    if (CONFIG.linkedin){ l.hidden=false; l.href=CONFIG.linkedin; }
    scrollers.forEach(function(s){ s.render(); }); observe(); restartTyping();
  }

  /* ---------- apparition au défilement ---------- */
  var io;
  function observe(){
    if (!('IntersectionObserver' in window)){ document.querySelectorAll('.reveal,.tl').forEach(function(e){e.classList.add('in')}); return; }
    if (!io) io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }) },{threshold:.15});
    document.querySelectorAll('.reveal:not(.in),.tl:not(.in)').forEach(function(e,i){ e.style.transitionDelay = ((i%4)*80)+'ms'; io.observe(e); });
  }

  /* ---------- rangées qui défilent (projets, stages) ---------- */
  var scrollers = [];
  function makeScroller(rowId, prevId, nextId, items){
    var row = $('#'+rowId), prev = $('#'+prevId), next = $('#'+nextId), ctrl = row.parentNode.parentNode.querySelector('.row-ctrl');
    var S = {row:row, items:items, auto:false, loop:false, setW:0, pos:0, target:null, hover:false, holdUntil:0, track:null, shown:null, drag:false};
    S.hold = function(ms){ S.holdUntil = performance.now() + ms; };
    S.apply = function(){
      if (!S.track) return;
      var v = Math.round(S.pos*100)/100;
      if (v === S.shown) return;
      S.shown = v; S.track.style.transform = v ? 'translate3d('+(-v)+'px,0,0)' : '';
    };
    S.render = function(){
      var set = items.map(function(p){return card(p,false)}).join('');
      row.innerHTML = '<div class="track">'+set+'</div>';
      S.track = row.firstChild; S.shown = null; S.pos = 0; S.target = null;
      var cards = row.querySelectorAll('.card'), cw = cards.length ? cards[0].offsetWidth + 20 : 300;
      var overflow = cw*items.length > row.clientWidth - 40;
      S.loop = !reduced && overflow && items.length > 2;
      S.auto = S.loop;
      ctrl.style.display = overflow ? '' : 'none';
      if (S.loop){
        var clone = items.map(function(p){return card(p,true)}).join('');
        S.track.innerHTML = set + clone + clone;
      }
      S.measure();
    };
    S.measure = function(){
      if (!S.loop){ S.setW = 0; S.pos = 0; S.apply(); return; }
      var cards = row.querySelectorAll('.card');
      S.setW = cards[items.length].offsetLeft - cards[0].offsetLeft;
      S.pos = S.setW + 1; S.target = null; S.shown = null; S.apply();
    };
    S.wrap = function(){
      if (S.loop && S.setW){
        while (S.pos >= 2*S.setW){ S.pos -= S.setW; if (S.target!=null) S.target -= S.setW; }
        while (S.pos < S.setW){ S.pos += S.setW; if (S.target!=null) S.target += S.setW; }
      } else if (S.track){
        var max = Math.max(0, S.track.scrollWidth - row.clientWidth);
        S.pos = Math.min(max, Math.max(0, S.pos));
      }
    };
    S.tick = function(t, dt){
      if (!S.track) return;
      if (S.target != null){
        var d = S.target - S.pos;
        if (Math.abs(d) < .4){ S.pos = S.target; S.target = null; }
        else S.pos += d * Math.min(1, dt*9);
      } else if (S.loop && !S.hover && !S.drag && t > S.holdUntil){
        S.pos += SPEED*dt;
      }
      S.wrap(); S.apply();
    };
    row.addEventListener('mouseenter', function(){ S.hover = true; });
    row.addEventListener('mouseleave', function(){ S.hover = false; });
    row.addEventListener('focusin', function(){ S.hover = true; });
    row.addEventListener('focusout', function(){ S.hover = false; });
    row.addEventListener('wheel', function(e){
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)){ e.preventDefault(); S.target = null; S.pos += e.deltaX; S.hold(3000); }
      else S.hold(1500);
    }, {passive:false});
    var drag = null, moved = false;
    row.addEventListener('pointerdown', function(e){
      if (e.pointerType==='mouse' && e.button!==0) return;
      drag = {x:e.clientX, p:S.pos, id:e.pointerId}; moved = false;
    });
    window.addEventListener('pointermove', function(e){
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (!moved && Math.abs(dx) > 6){ moved = true; S.drag = true; S.target = null; row.classList.add('drag'); }
      if (moved){ S.pos = drag.p - dx; }
    });
    function endDrag(){ if (drag){ drag = null; S.drag = false; row.classList.remove('drag'); if (moved) S.hold(2500); } }
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);
    row.addEventListener('click', function(e){ if (moved){ e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
    function go(dx){ S.hold(3000); S.target = (S.target!=null ? S.target : S.pos) + dx; }
    prev.addEventListener('click', function(){ go(-300); });
    next.addEventListener('click', function(){ go(300); });
    scrollers.push(S); return S;
  }
  var SPEED = 38, last = null;
  makeScroller('row','prev','next', MAIN);
  makeScroller('row2','prev2','next2', STAGES);
  function tick(t){
    if (last == null) last = t; var dt = Math.min((t-last)/1000, .1); last = t;
    scrollers.forEach(function(s){ s.tick(t, dt); });
    requestAnimationFrame(tick);
  }
  window.addEventListener('resize', function(){ scrollers.forEach(function(s){ s.render(); }); });
  window.addEventListener('load', function(){ scrollers.forEach(function(s){ s.measure(); }); });

  /* ---------- fiche détail ---------- */
  var gal = null;
  function initGallery(root){
    var track = root.querySelector('.gal-track'); if (!track) { gal = null; return; }
    var slides = track.children, n = slides.length, cur = 0;
    var cnt = root.querySelector('.gal-count'), dots = root.querySelectorAll('.gal-dot');
    function go(i){
      cur = (i + n) % n;
      track.style.transform = 'translateX(' + (-100 * cur) + '%)';
      for (var k = 0; k < n; k++) slides[k].setAttribute('aria-hidden', k === cur ? 'false' : 'true');
      if (cnt) cnt.textContent = (cur + 1) + ' ' + T('d.of') + ' ' + n;
      for (var j = 0; j < dots.length; j++) dots[j].classList.toggle('on', j === cur);
    }
    var pv = root.querySelector('.gal-prev'), nx = root.querySelector('.gal-next');
    if (pv) pv.addEventListener('click', function(){ go(cur - 1); });
    if (nx) nx.addEventListener('click', function(){ go(cur + 1); });
    for (var j = 0; j < dots.length; j++) (function(j){ dots[j].addEventListener('click', function(){ go(j); }); })(j);
    var x0 = null, stage = root.querySelector('.gal-stage');
    stage.addEventListener('touchstart', function(ev){ x0 = ev.touches[0].clientX; }, {passive:true});
    stage.addEventListener('touchend', function(ev){
      if (x0 === null) return; var dx = ev.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40 && n > 1) go(cur + (dx < 0 ? 1 : -1));
    }, {passive:true});
    go(0);
    gal = n > 1 ? { prev:function(){ go(cur - 1); }, next:function(){ go(cur + 1); } } : null;
  }
  document.addEventListener('keydown', function(ev){
    var d = $('#dlg'); if (!gal || !d || !d.open) return;
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); gal.prev(); }
    else if (ev.key === 'ArrowRight') { ev.preventDefault(); gal.next(); }
  });
  function openProject(id){
    var p = PROJECTS.filter(function(x){return x.id===id})[0]; if(!p) return;
    var D = (window.DETAILS||{})[id];
    var imgs = []; if (p.img) imgs.push(p.img);
    ((window.GALLERY||{})[id]||p.gallery||[]).forEach(function(g){ if (imgs.indexOf(g)<0) imgs.push(g); });
    var alt = esc(p.alt?p.alt[lang]:p.title[lang]), ttl = esc(p.title[lang]);
    var LITE = /^(li-|fs-|smed-|abq-energie|tamis-plan|tamis-pieuvre|pao-.*plan|iso-|sndp-|steg-)/;
    var many = imgs.length > 1;
    var left = imgs.length ? '<div class="dl-left"><div class="gal'+(many?'':' one')+'">'+
      '<div class="gal-stage" aria-roledescription="carousel" aria-label="'+ttl+'"><div class="gal-track">'+imgs.map(function(g,i){
        return '<figure class="slide'+(LIGHTIMG.test(g)||LITE.test(g)?' lite':'')+'"><img src="'+g+'" alt="'+(i?ttl+' ('+(i+1)+'/'+imgs.length+')':alt)+'" draggable="false"></figure>';
      }).join('')+'</div>'+
      (many?'<button type="button" class="gal-btn gal-prev" aria-label="'+T('d.prevI')+'">‹</button><button type="button" class="gal-btn gal-next" aria-label="'+T('d.nextI')+'">›</button><span class="gal-count" aria-live="polite"></span>':'')+
      '</div>'+
      (many?'<div class="gal-dots">'+imgs.map(function(g,i){return '<button type="button" class="gal-dot" aria-label="'+(i+1)+' / '+imgs.length+'"></button>'}).join('')+'</div>':'')+
      '</div></div>' : '';
    function list(a){ return '<ul>'+a.map(function(l){return '<li>'+esc(l)+'</li>'}).join('')+'</ul>'; }
    function chips(arr,cls){ return '<div class="'+cls+'">'+arr.map(function(t){return '<span>'+esc(t)+'</span>'}).join('')+'</div>'; }
    var txt;
    if (D && D.meth) txt =
      '<h4>'+T('d.prob')+'</h4><p>'+esc(D.prob[lang])+'</p>'+
      '<h4>'+T('d.mt')+'</h4><p class="sub">'+T('d.meth')+'</p>'+chips(D.meth[lang],'badges')+
      (D.tools[lang].length?'<p class="sub">'+T('d.tools')+'</p>'+chips(D.tools[lang],'badges tool'):'')+
      '<h4>'+T('d.kw')+'</h4>'+chips(D.kw[lang],'tg kw')+
      '<h4>'+T('d.res')+'</h4><div class="kpis">'+D.kpi[lang].map(function(k){return '<div class="kpi"><b>'+esc(k[0])+'</b><span>'+esc(k[1])+'</span></div>'}).join('')+'</div>'+
      '<p class="note"><b>'+T('d.note')+' · </b>'+esc(D.note[lang])+'</p>'+
      '<details class="more-d"><summary>'+T('d.more')+'</summary><h5>'+T('d.app')+'</h5>'+list(D.app[lang])+'<h5>'+T('d.res')+'</h5>'+list(D.res[lang])+'</details>'+
      (D.link?'<a class="repo" href="'+D.link+'" target="_blank" rel="noopener">'+T('d.repo')+' ↗</a>':'');
    else txt = list(p.more[lang])+'<div class="tg">'+tags(p)+'</div>';
    $('#dlg-body').innerHTML =
      '<div class="dl c-'+p.cat+(imgs.length?'':' noimg')+'">'+left+
      '<div class="dl-body"><div class="meta"><span class="cat">'+T('cat.'+p.cat)+'</span><span>'+esc(p.period)+'</span></div>'+
      '<h3 id="dlg-title">'+ttl+'</h3><p class="fig">'+esc(p.fig[lang])+'</p>'+txt+'</div></div>';
    initGallery($('#dlg-body'));
    var d = $('#dlg');
    if (d.showModal) d.showModal(); else d.setAttribute('open','');
    d.scrollTop = 0;
  }
  document.addEventListener('click', function(e){
    var c = e.target.closest('.card'); if (c){ openProject(c.getAttribute('data-id')); return; }
    if (e.target.closest('#lang')){ lang = lang==='fr'?'en':'fr'; try{localStorage.setItem('lang',lang)}catch(x){} renderStatic(); return; }
    if (e.target.id==='dlg-close'){ $('#dlg').close(); return; }
    if (e.target.id==='dlg'){ $('#dlg').close(); }
  });

  // Bouton CV : visible seulement si cv.pdf est présent dans le dépôt
  fetch('cv.pdf',{method:'HEAD'}).then(function(r){ if(r.ok){ $('#cv-btn').hidden=false; $('#cv-dl').hidden=false; } }).catch(function(){});

  renderStatic(); requestAnimationFrame(tick);
})();
