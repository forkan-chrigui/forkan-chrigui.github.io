(function(){
  var lang = 'fr';
  try { var s = localStorage.getItem('lang'); if (s==='en'||s==='fr') lang = s; } catch(e){}
  var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function(s){return document.querySelector(s)};
  var T = function(k){return (UI[lang]&&UI[lang][k])||k};
  var esc = function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var MAIN = PROJECTS.filter(function(p){return p.cat!=='stage'});
  var STAGES = PROJECTS.filter(function(p){return p.cat==='stage'});

  /* ---------- ciel étoilé ---------- */
  (function sky(){
    var c = $('#sky'), x = c.getContext('2d'), W, H, stars = [], shoot = null, nextShoot = 3000, dpr = Math.min(window.devicePixelRatio||1,2);
    var cols = ['255,255,255','190,220,255','220,205,255','255,235,200'];
    function size(){
      W = window.innerWidth; H = window.innerHeight;
      c.width = W*dpr; c.height = H*dpr; x.setTransform(dpr,0,0,dpr,0,0);
      var n = Math.min(260, Math.round(W*H/6500)); stars = [];
      for (var i=0;i<n;i++) stars.push({x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.5+.3, a:Math.random()*6.28, s:Math.random()*.03+.006, c:cols[(Math.random()*cols.length)|0]});
    }
    function draw(t){
      x.clearRect(0,0,W,H);
      var sy = window.scrollY||0;
      for (var i=0;i<stars.length;i++){
        var s = stars[i]; s.a += s.s;
        var al = reduced ? .8 : .35 + .65*Math.abs(Math.sin(s.a));
        var y = ((s.y - sy*s.r*.06) % H + H) % H;
        x.fillStyle = 'rgba('+s.c+','+al.toFixed(3)+')';
        x.beginPath(); x.arc(s.x, y, s.r, 0, 6.283); x.fill();
        if (s.r > 1.2){ x.fillStyle = 'rgba('+s.c+','+(al*.18).toFixed(3)+')'; x.beginPath(); x.arc(s.x, y, s.r*3.2, 0, 6.283); x.fill(); }
      }
      if (!reduced){
        if (!shoot && t > nextShoot){ shoot = {x:Math.random()*W*.8+W*.1, y:Math.random()*H*.4, vx:7+Math.random()*4, vy:3+Math.random()*2, life:1}; nextShoot = t + 5000 + Math.random()*6000; }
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
  function restartTyping(){ clearTimeout(typeTimer); typeIdx = 0; typeCh = 0; typeDel = false; typeLoop(); }

  /* ---------- rendu ---------- */
  function thumbHtml(p, cls){
    return p.img
      ? '<div class="thumb'+(cls||'')+'"><img src="'+p.img+'" alt="'+esc(p.alt?p.alt[lang]:p.title[lang])+'" loading="lazy" draggable="false"></div>'
      : '<div class="thumb noimg" aria-hidden="true"><div>CNC<br><small>CATIA V5</small></div></div>';
  }
  function tags(p){ return p.tags.map(function(t){return '<span>'+esc(t)+'</span>'}).join(''); }
  function card(p, clone){
    return '<button class="card c-'+p.cat+'" type="button" data-id="'+p.id+'"'+(clone?' aria-hidden="true" tabindex="-1"':'')+'>'+thumbHtml(p)+
      '<div class="body"><div class="meta"><span class="cat">'+T('cat.'+p.cat)+'</span><span>'+esc(p.period)+'</span></div>'+
      '<h3>'+esc(p.title[lang])+'</h3><p class="fig">'+esc(p.fig[lang])+'</p>'+
      '<div class="more"><p class="sum">'+esc(p.sum[lang])+'</p><div class="tg">'+tags(p)+'</div></div>'+
      '<span class="go">'+T('detail')+' →</span></div></button>';
  }
  function stage(p){
    return '<button class="stg c-'+p.cat+'" type="button" data-id="'+p.id+'">'+thumbHtml(p, p.id==='sndp'?' diag':'')+
      '<div class="body"><div class="meta"><span class="cat">'+T('cat.'+p.cat)+'</span><span>'+esc(p.period)+'</span></div>'+
      '<h3>'+esc(p.title[lang])+'</h3><p class="fig">'+esc(p.fig[lang])+'</p><p class="sum">'+esc(p.sum[lang])+'</p>'+
      '<div class="tg">'+tags(p)+'</div><span class="go">'+T('detail')+' →</span></div></button>';
  }
  function renderProjects(){
    var set = MAIN.map(function(p){return card(p,false)}).join('');
    var clone = MAIN.map(function(p){return card(p,true)}).join('');
    $('#row').innerHTML = set + clone + clone;
    measure();
  }
  function renderStatic(){
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function(el){ el.textContent = T(el.getAttribute('data-i18n')); });
    if (window.matchMedia && matchMedia('(hover: none)').matches){ var ps = document.querySelector('[data-i18n="sec.projects.sub"]'); if (ps) ps.textContent = T('sec.projects.sub.touch'); }
    document.querySelectorAll('#lang span').forEach(function(s){ s.classList.toggle('on', s.getAttribute('data-l')===lang); });
    $('#year').textContent = new Date().getFullYear();
    document.title = lang==='fr' ? 'Forkan Chrigui · Portfolio d’ingénieur' : 'Forkan Chrigui · Engineering portfolio';
    var md = document.querySelector('meta[name=description]'); if (md) md.setAttribute('content', lang==='fr' ? 'Portfolio de Forkan Chrigui, élève ingénieur en génie mécanique, spécialité productique (ENSIT, Tunis).' : 'Portfolio of Forkan Chrigui, mechanical engineering student specialising in production engineering (ENSIT, Tunis).');
    $('#prev').setAttribute('aria-label', T('prev')); $('#next').setAttribute('aria-label', T('next'));
    $('#interests').innerHTML = INTERESTS[lang].map(function(t){return '<li>'+esc(t)+'</li>'}).join('');
    $('#good').innerHTML = STRENGTHS[lang].map(function(s){return '<li><div><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div></li>'}).join('');
    $('#timeline').innerHTML = TIMELINE[lang].map(function(t){
      return '<li class="tl" data-id="'+t.go+'" tabindex="0"><p class="when">'+esc(t.when)+'</p><h3>'+esc(t.title)+'</h3><p class="school">'+esc(t.school)+'</p><p class="d">'+esc(t.desc)+'</p></li>';
    }).join('');
    $('#langs').textContent = LANGS[lang];
    $('#stages-list').innerHTML = STAGES.map(stage).join('');
    $('#skills').innerHTML = SKILLS[lang].map(function(s){
      return '<div class="sk reveal '+s[2]+'"><h3>'+esc(s[0])+'</h3><ul>'+s[1].map(function(i){return '<li>'+esc(i)+'</li>'}).join('')+'</ul></div>';
    }).join('');
    var m = $('#mail-btn'), l = $('#in-btn');
    if (CONFIG.email){ m.hidden=false; m.href='mailto:'+CONFIG.email; m.textContent=CONFIG.email; }
    if (CONFIG.linkedin){ l.hidden=false; l.href=CONFIG.linkedin; }
    renderProjects(); observe(); restartTyping();
  }

  /* ---------- apparition au défilement ---------- */
  var io;
  function observe(){
    if (!('IntersectionObserver' in window)){ document.querySelectorAll('.reveal,.tl').forEach(function(e){e.classList.add('in')}); return; }
    if (!io) io = new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }) },{threshold:.15});
    document.querySelectorAll('.reveal:not(.in),.tl:not(.in)').forEach(function(e,i){ e.style.transitionDelay = ((i%4)*80)+'ms'; io.observe(e); });
  }

  /* ---------- ligne de projets qui défile ---------- */
  var row = $('#row'), setW = 0, pos = 0, last = null, hoverPause = false, holdUntil = 0, SPEED = 38;
  function measure(){
    var cards = row.querySelectorAll('.card'); if (cards.length <= MAIN.length) return;
    setW = cards[MAIN.length].offsetLeft - cards[0].offsetLeft;
    pos = setW + 1; row.scrollLeft = pos;
  }
  function hold(ms){ holdUntil = performance.now() + ms; }
  function tick(t){
    if (last == null) last = t; var dt = Math.min((t-last)/1000, .1); last = t;
    if (setW){
      if (Math.abs(row.scrollLeft - pos) > 2) pos = row.scrollLeft;
      if (!reduced && !hoverPause && t > holdUntil) pos += SPEED*dt;
      if (pos >= 2*setW) pos -= setW;
      if (pos <= 1) pos += setW;
      if (Math.abs(row.scrollLeft - pos) > .01) row.scrollLeft = pos;
    }
    requestAnimationFrame(tick);
  }
  row.addEventListener('mouseenter', function(){ hoverPause = true; });
  row.addEventListener('mouseleave', function(){ hoverPause = false; });
  row.addEventListener('focusin', function(){ hoverPause = true; });
  row.addEventListener('focusout', function(){ hoverPause = false; });
  row.addEventListener('touchstart', function(){ hold(5000); }, {passive:true});
  row.addEventListener('wheel', function(){ hold(3000); }, {passive:true});
  // glisser à la souris
  var drag = null, moved = false;
  row.addEventListener('pointerdown', function(e){ if (e.pointerType==='mouse'){ drag = {x:e.clientX, s:row.scrollLeft}; moved = false; } });
  window.addEventListener('pointermove', function(e){ if (!drag) return; var dx = e.clientX - drag.x; if (Math.abs(dx) > 5){ moved = true; row.classList.add('drag'); } if (moved) row.scrollLeft = drag.s - dx; });
  window.addEventListener('pointerup', function(){ if (drag){ drag = null; row.classList.remove('drag'); hold(2500); } });
  row.addEventListener('click', function(e){ if (moved){ e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  $('#prev').addEventListener('click', function(){ hold(3000); row.scrollBy({left:-520, behavior:'smooth'}); });
  $('#next').addEventListener('click', function(){ hold(3000); row.scrollBy({left:520, behavior:'smooth'}); });
  window.addEventListener('resize', function(){ measure(); });
  window.addEventListener('load', function(){ measure(); });

  /* ---------- fiche détail ---------- */
  function openProject(id){
    var p = PROJECTS.filter(function(x){return x.id===id})[0]; if(!p) return;
    var img = p.img ? '<div class="dl-img"><img src="'+p.img+'" alt="'+esc(p.alt?p.alt[lang]:p.title[lang])+'"></div>' : '';
    var gal = (p.gallery&&p.gallery.length) ? '<div class="gal">'+p.gallery.map(function(g){return '<img src="'+g+'" alt="" loading="lazy">'}).join('')+'</div>' : '';
    $('#dlg-body').innerHTML = img+
      '<div class="dl-body c-'+p.cat+'"><div class="meta"><span class="cat">'+T('cat.'+p.cat)+'</span><span>'+esc(p.period)+'</span></div>'+
      '<h3 id="dlg-title">'+esc(p.title[lang])+'</h3><p class="fig">'+esc(p.fig[lang])+'</p>'+
      '<ul>'+p.more[lang].map(function(l){return '<li>'+esc(l)+'</li>'}).join('')+'</ul>'+
      '<div class="tg">'+tags(p)+'</div>'+
      '<p class="src">'+T('source')+' : '+esc(p.src[lang])+'</p></div>'+gal;
    var d = $('#dlg');
    if (d.showModal) d.showModal(); else d.setAttribute('open','');
    d.scrollTop = 0;
  }
  document.addEventListener('click', function(e){
    var c = e.target.closest('.card,.stg,.tl'); if (c){ openProject(c.getAttribute('data-id')); return; }
    if (e.target.closest('#lang')){ lang = lang==='fr'?'en':'fr'; try{localStorage.setItem('lang',lang)}catch(x){} renderStatic(); return; }
    if (e.target.id==='dlg-close'){ $('#dlg').close(); return; }
    if (e.target.id==='dlg'){ $('#dlg').close(); }
  });
  document.addEventListener('keydown', function(e){ if ((e.key==='Enter'||e.key===' ') && e.target.classList && e.target.classList.contains('tl')){ e.preventDefault(); openProject(e.target.getAttribute('data-id')); } });

  /* compteur du premier chiffre + lueur qui suit la souris */
  function countUp(){
    var el = document.querySelector('[data-count]'); if (!el || reduced) return;
    var end = +el.getAttribute('data-count'), t0 = null;
    new IntersectionObserver(function(es, ob){ if (es[0].isIntersecting){ ob.disconnect(); requestAnimationFrame(function f(t){ if(!t0)t0=t; var k=Math.min((t-t0)/1200,1); el.textContent=Math.round(end*k); if(k<1) requestAnimationFrame(f); }); } }).observe(el);
  }

  // Bouton CV : visible seulement si cv.pdf est présent dans le dépôt
  fetch('cv.pdf',{method:'HEAD'}).then(function(r){ if(r.ok) $('#cv-btn').hidden=false; }).catch(function(){});

  renderStatic(); countUp(); requestAnimationFrame(tick);
})();
