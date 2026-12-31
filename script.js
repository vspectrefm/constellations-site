'use strict';
const $=(sel,root=document)=>root.querySelector(sel);
const $$=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const portrait=c=>`assets/portraits/${c.id}_REFERENCE.webp`;
const field=c=>`assets/field/${c.id}_COMBAT.webp`;
const fieldMissing=new Set();
const factionOf=id=>FACTIONS.find(f=>f.key===id);
const ORDERED=FACTIONS.flatMap(f=>CHARACTERS.filter(c=>c.group===f.key));
const ZODIAC=['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
const GLYPHS=['♈','♉','♊','♋','♌','♍','♎','♏','♐','♑','♒','♓'];
const crest=f=>`<span class="house-crest" aria-hidden="true"><svg viewBox="0 0 100 110" fill="none"><path d="M50 3L95 22V66Q86 92 50 107Q14 92 5 66V22Z" stroke="currentColor" stroke-width="1.5"/><path d="M50 10L88 26V63Q78 86 50 99Q22 86 12 63V26Z" stroke="currentColor" opacity=".45"/><circle cx="50" cy="52" r="26" opacity=".55" stroke="currentColor"/><path d="M50 15v10M50 79v12M17 52h9M74 52h9" stroke="currentColor"/></svg><span>${f.symbol}</span></span>`;
function loadImage(el,src){
 const img=new Image();el.dataset.want=src;el.classList.remove('has-img');
 img.onload=()=>{if(el.dataset.want!==src)return;el.style.setProperty('--img',`url("${src}")`);el.style.backgroundImage=`url("${src}")`;el.classList.add('has-img')};
 img.src=src;
}
function renderCharacters(){
 const root=$('#roster');
 root.innerHTML=FACTIONS.map(f=>{
  const members=ORDERED.filter(c=>c.group===f.key);
  return `<section class="faction reveal" id="house-${f.key}" style="--f:${f.color}"><header class="faction-head"><span class="fline"></span><div class="faction-id">${crest(f)}<h3>${f.name}</h3><p>${f.element} • ${f.tagline}</p></div><span class="fline right"></span></header><div class="roster-grid">${members.map((c,i)=>`<button class="char-card reveal" type="button" style="--d:${i*65}ms;--tint:${f.color}" data-person="${c.id}" aria-label="Open profile: ${c.name}"><span class="char-art"><img src="${portrait(c)}" alt="" loading="lazy"><span class="char-cover"><span>${c.mantle}</span><small>View profile ✦</small></span></span><span class="char-constellation">${c.mantle}</span><span class="char-name">${c.name}</span><span class="char-position">${c.title}</span></button>`).join('')}</div></section>`
 }).join('');
 $$('.char-card',root).forEach(b=>b.addEventListener('click',()=>openCharacter(ORDERED.findIndex(c=>c.id===b.dataset.person))));
}
function renderHouses(){
 $('#houses').innerHTML=FACTIONS.slice(0,4).map(f=>`<button class="house-banner reveal" type="button" style="--f:${f.color}" data-house="${f.key}">${crest(f)}<span class="eyebrow">${f.element}</span><h3>${f.name}</h3><span class="house-leaders">Prefect: ${f.prefect}<br>Mentor: ${f.mentor}</span><span class="house-link">View roster →</span></button>`).join('');
 $$('[data-house]').forEach(b=>b.addEventListener('click',()=>{goTo('characters');setTimeout(()=>$('#house-'+b.dataset.house).scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'}),100)}));
}
function renderRoutes(){
 $('#routes').innerHTML=ROUTES.map(r=>`<article class="route-card reveal"><span class="route-number">${r.number}</span><span class="route-symbol" aria-hidden="true">${r.symbol}</span><p class="eyebrow">${r.badge}</p><h3>${r.title}</h3><p>${r.copy}</p><button class="btn ghost small" type="button" data-route="${r.id}">Read play guide</button></article>`).join('');
 $$('[data-route]').forEach(b=>b.addEventListener('click',()=>{let r=ROUTES.find(x=>x.id===b.dataset.route);$('#route-badge').textContent=r.badge;$('#route-name').textContent=r.title;$('#route-copy').textContent=r.copy;$('#route-guide').textContent=r.guide;$('#route-modal').showModal()}));
 $('#route-close').onclick=$('#route-done').onclick=()=>$('#route-modal').close();
 $('#route-modal').addEventListener('click',e=>{if(e.target===$('#route-modal'))$('#route-modal').close()});
 $('#choose-route').addEventListener('click',()=>$('#routes-heading').scrollIntoView({behavior:reduceMotion?'auto':'smooth'}));
}
function wheel(el,interactive){
 const ring=ZODIAC.map((z,i)=>{let a=(i*30-90)*Math.PI/180,x=50+38*Math.cos(a),y=50+38*Math.sin(a);return interactive?`<button class="wheel-sign" data-zodiac="${z}" style="--x:${x}%;--y:${y}%" aria-label="${z}">${GLYPHS[i]}</button>`:`<span class="wheel-sign" style="--x:${x}%;--y:${y}%" title="${z}">${GLYPHS[i]}</span>`}).join('');
 el.innerHTML=`<div class="wheel-face"><svg viewBox="0 0 400 400" aria-hidden="true"><g stroke="#c9a86f" fill="none"><circle cx="200" cy="200" r="192" opacity=".65"/><circle cx="200" cy="200" r="168" opacity=".42"/><circle cx="200" cy="200" r="126" opacity=".5"/><circle cx="200" cy="200" r="75" opacity=".7"/><path d="M200 16L200 384M16 200H384M70 70L330 330M70 330L330 70" opacity=".26"/><path d="M200 62L269 320L80 131L320 131L131 320Z" opacity=".45"/></g><path d="M200 139L212 188L261 200L212 212L200 261L188 212L139 200L188 188Z" fill="#e4c68b" opacity=".9"/></svg>${ring}</div>`;
 $$('[data-zodiac]',el).forEach(b=>b.onclick=()=>openCharacter(ORDERED.findIndex(c=>c.heir&&c.mantle===b.dataset.zodiac)));
}
function renderLocations(){
 $('#locations').innerHTML=LOCATIONS.map(l=>`<article class="location reveal"><div class="loc-art" role="img" aria-label="Illustration of ${l.name}" style="--img:url('assets/locations/${l.id}.webp')"><img src="assets/locations/${l.id}.webp" loading="lazy" alt=""></div><div class="loc-text"><p class="eyebrow">${l.region}</p><h3>${l.name}</h3>${l.text.map(p=>`<p>${p}</p>`).join('')}<ul class="chips">${l.notable.map(n=>`<li>${n}</li>`).join('')}</ul></div></article>`).join('')
}
function renderMisc(){
 $('#accordion').innerHTML=ACCORDION.map(a=>`<details class="acc-item reveal"><summary>${a.title}</summary><div class="acc-body">${a.body.map(p=>`<p>${p}</p>`).join('')}</div></details>`).join('');
 $('#glossary').innerHTML=GLOSSARY.map(g=>`<div class="gloss reveal"><dt>${g.term}</dt><dd>${g.def}</dd></div>`).join('')
}
function renderNocturne(){
 $('#nocturne-domains').innerHTML=`<header class="section-head reveal"><p class="eyebrow">Celestial fieldcraft</p><h2 id="nocturne-heading">Nocturne threat classes</h2>${DOMAIN_INTRO.map(p=>`<p class="lede">${p}</p>`).join('')}</header><div class="noc-grid">${NOCTURNE_CLASSES.map((n,i)=>`<article class="noc-card reveal" style="--t:${i/7}"><div class="rank-mark"><span class="rank-disc" style="--phase:${i}"></span><span>${n.mark}</span></div><div class="noc-body"><h3>${n.name}</h3><p class="noc-domain">${n.domain}</p><p>${n.text}</p></div></article>`).join('')}</div><div class="field-gallery reveal"><h3>Field training</h3><p>Different affinities, different methods. Nocturne forms are not fixed.</p><div class="field-gallery-grid">${['NADIA','MINA','DECLAN','CRESSIDA','ZAHRA','ZOFIA'].map(id=>{const c=ORDERED.find(x=>x.id===id);return `<button class="field-card" data-field-person="${id}"><img loading="lazy" src="${field(c)}" alt="${c.name} in a Nocturne encounter"><span>${c.name} • ${c.mantle}</span></button>`}).join('')}</div></div>`;
 $$('[data-field-person]').forEach(b=>b.onclick=()=>{openCharacter(ORDERED.findIndex(c=>c.id===b.dataset.fieldPerson));showArt(true)})
}
const modal=$('#char-modal');let currentIndex=0;
function showArt(combat){
 let c=ORDERED[currentIndex];combat=combat&&!fieldMissing.has(c.id);
 $('#m-casual').setAttribute('aria-pressed',String(!combat));$('#m-ceremonial').setAttribute('aria-pressed',String(combat));$('#m-ceremonial').hidden=fieldMissing.has(c.id);
 $('#m-portrait').classList.toggle('field-view',combat);$('#m-portrait').setAttribute('aria-label',c.name+(combat?' in the field':' character portrait'));
 loadImage($('#m-portrait'),combat?field(c):portrait(c))
}
function fillModal(i){
 currentIndex=(i+ORDERED.length)%ORDERED.length;const c=ORDERED[currentIndex],f=factionOf(c.group);
 $('.modal-card',modal).style.setProperty('--f',f.color);$('#m-faction').textContent=f.name;$('#m-name').textContent=c.name;$('#m-title').textContent=c.title;$('#m-constellation').textContent=`✦ ${c.mantle} · Age ${c.age}`;$('#m-power').textContent=c.role;$('#m-initial').textContent=c.name[0];$('#m-status').textContent=c.faculty?'Faculty':c.heir?'Zodiac lineage':'Student';$('#m-bio').innerHTML=c.bio.map(p=>`<p>${p}</p>`).join('');showArt(false);
 const info=$('.m-info',modal);info.classList.remove('m-swap');void info.offsetWidth;info.classList.add('m-swap');
}
function openCharacter(i){if(i<0)return;fillModal(i);if(!modal.open)modal.showModal()}
$('#m-casual').onclick=()=>showArt(false);$('#m-ceremonial').onclick=()=>showArt(true);$('#m-close').onclick=()=>modal.close();$('#m-prev').onclick=()=>fillModal(currentIndex-1);$('#m-next').onclick=()=>fillModal(currentIndex+1);
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')fillModal(currentIndex-1);if(e.key==='ArrowRight')fillModal(currentIndex+1)});
/* ---------- Tabs ---------- */
const TABS = ['premise', 'characters', 'world', 'misc'];

/* Shrink long names so every card's name stays on one line. */
function fitNames() {
  $$('.char-card .char-name').forEach(el => {
    el.style.fontSize = '';
    if (!el.clientWidth) return;                 // hidden tab: measured later
    let size = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth && size > 9) { size -= 0.5; el.style.fontSize = size + 'px'; }
  });
}
window.addEventListener('resize', fitNames);

function showTab(id) {
  if (!TABS.includes(id)) id = 'premise';
  TABS.forEach(t => {
    const on = t === id;
    const tab = $(`#tab-${t}`);
    tab.setAttribute('aria-selected', String(on));
    tab.tabIndex = on ? 0 : -1;
    $(`#panel-${t}`).hidden = !on;
  });
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  if (id === 'characters') fitNames();
}

function goTo(id) {
  if (location.hash.slice(1) === id) showTab(id);
  else location.hash = id;              // triggers hashchange -> showTab
}

window.addEventListener('hashchange', () => showTab(location.hash.slice(1)));

$$('.tab').forEach(tab => tab.addEventListener('click', () => goTo(tab.dataset.tab)));
$$('[data-goto]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); goTo(el.dataset.goto); }));

$('.tabs').addEventListener('keydown', e => {
  const i = TABS.findIndex(t => $(`#tab-${t}`).getAttribute('aria-selected') === 'true');
  let n = null;
  if (e.key === 'ArrowRight') n = (i + 1) % TABS.length;
  if (e.key === 'ArrowLeft')  n = (i - 1 + TABS.length) % TABS.length;
  if (n !== null) { e.preventDefault(); goTo(TABS[n]); $(`#tab-${TABS[n]}`).focus(); }
});

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const items = $$('.reveal');
  if (!('IntersectionObserver' in window) || reduceMotion) {
    items.forEach(el => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach(el => io.observe(el));
}

/* ---------- Header shadow on scroll ---------- */
window.addEventListener('scroll', () => {
  $('#site-header').classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });


(function starfield() {
  const canvas = $('#starfield');
  const ctx = canvas.getContext('2d');
  let w = 0, h = 0, stars = [], shooters = [], sparks = [];
  let mx = 0.5, my = 0.5, tx = 0.5, ty = 0.5, nextShooter = 2500;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(Math.round((w * h) / 5200), 420);
    stars = Array.from({ length: count }, () => {
      const r = Math.random();
      return {
        x: Math.random() * w, y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.002 + 0.0006,
        hue: r < 0.12 ? 45 : r < 0.24 ? 200 : 235
      };
    });
    if (reduceMotion) draw(0);
  }

  function spawnShooter() {
    const fromLeft = Math.random() < 0.5;
    const speed = 0.5 + Math.random() * 0.5;
    shooters.push({
      x: fromLeft ? Math.random() * w * 0.5 : w * 0.5 + Math.random() * w * 0.5,
      y: Math.random() * h * 0.4,
      vx: (fromLeft ? 1 : -1) * speed, vy: speed * 0.55,
      life: 1
    });
  }

  function burst(x, y) {
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2, s = 0.05 + Math.random() * 0.2;
      sparks.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1 });
    }
  }

  let last = performance.now();
  function draw(now) {
    const dt = Math.min(now - last, 50); last = now;
    mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      s.phase += s.speed * dt;
      const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase * 6));
      const px = s.x + (mx - 0.5) * s.z * 28;
      const py = s.y + (my - 0.5) * s.z * 28;
      ctx.fillStyle = `hsla(${s.hue}, 85%, ${s.hue === 235 ? 92 : 75}%, ${a * s.z + 0.1})`;
      ctx.beginPath(); ctx.arc(px, py, s.z * 1.5, 0, Math.PI * 2); ctx.fill();
    }

    for (let i = shooters.length - 1; i >= 0; i--) {
      const s = shooters[i];
      s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt * 0.0006;
      const tail = 140 * s.life;
      const g = ctx.createLinearGradient(s.x, s.y, s.x - s.vx * tail, s.y - s.vy * tail);
      g.addColorStop(0, `rgba(255, 245, 210, ${s.life})`);
      g.addColorStop(1, 'rgba(255, 245, 210, 0)');
      ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - s.vx * tail, s.y - s.vy * tail); ctx.stroke();
      if (s.life <= 0 || s.x < -200 || s.x > w + 200 || s.y > h + 200) shooters.splice(i, 1);
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt * 0.0016;
      if (p.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(245, 200, 106, ${p.life})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, 1 + p.life * 2, 0, Math.PI * 2); ctx.fill();
    }

    if (!reduceMotion) {
      nextShooter -= dt;
      if (nextShooter <= 0) { spawnShooter(); nextShooter = 3000 + Math.random() * 6000; }
      requestAnimationFrame(draw);
    }
  }

  window.addEventListener('resize', resize);
  if (!reduceMotion) {
    window.addEventListener('pointermove', e => { tx = e.clientX / w; ty = e.clientY / h; }, { passive: true });
    window.addEventListener('pointerdown', e => burst(e.clientX, e.clientY), { passive: true });
  }
  resize();
  if (!reduceMotion) requestAnimationFrame(draw);
})();

/* Boot the Academy archive */
document.title=CONFIG.title+': '+CONFIG.subtitle;
$('#hero-title').firstChild.textContent=CONFIG.title;const [subtitleLead,...subtitleRest]=CONFIG.subtitle.split(' '); $('#hero-subtitle').replaceChildren(Object.assign(document.createElement('span'),{className:'subtitle-lead',textContent:subtitleLead}),document.createTextNode(' '),Object.assign(document.createElement('span'),{className:'subtitle-rest',textContent:subtitleRest.join(' ')}));$('#hero-tagline').textContent=CONFIG.tagline;
renderRoutes();renderHouses();renderCharacters();renderLocations();renderNocturne();renderMisc();wheel($('#premise-wheel'),false);wheel($('#world-wheel'),true);
$('#zodiac-marquee').innerHTML=[...ZODIAC,...ZODIAC].map(z=>`<span>${z}</span>`).join('');
initReveal();showTab(location.hash.slice(1));
if(document.fonts?.ready)document.fonts.ready.then(fitNames);
