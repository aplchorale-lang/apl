/**
 * APL — app.js
 * Rendu dynamique depuis APL (data.js)
 */

// ── Utilitaires ──────────────────────────────────────────
const $ = id => document.getElementById(id);
const year = $("year"); if (year) year.textContent = new Date().getFullYear();

// Navbar scroll
const navbar = $("navbar");
if (navbar) window.addEventListener("scroll", () =>
  navbar.classList.toggle("scrolled", window.scrollY > 50));

// Mobile menu
window.toggleMenu = function () {
  $("mobileMenu").classList.toggle("open");
};

// Scroll reveal
const revealObs = new IntersectionObserver(entries =>
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); revealObs.unobserve(e.target); }}),
  { threshold: 0.1, rootMargin: "0px 0px -28px 0px" });
document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

// Counter animation
window._countersRan = false;
function runCounters() {
  if (window._countersRan) return;
  window._countersRan = true;
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || "";
    let cur = 0;
    const step = Math.ceil(target / 40);
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = cur + suffix;
      if (cur >= target) clearInterval(t);
    }, 40);
  });
}
const statsEl = $("stats");
if (statsEl) new IntersectionObserver(e => { if (e[0].isIntersecting) runCounters(); }, { threshold: 0.5 }).observe(statsEl);

// Hero image
if (APL.config.hero_image) {
  const hb = $("heroBg");
  if (hb) { hb.style.backgroundImage = `url('${APL.config.hero_image}')`; hb.style.opacity = "0.18"; }
}

// ── ALBUMS ───────────────────────────────────────────────
function renderAlbums(id) {
  const el = $(id); if (!el) return;
  const nums = ["I","II","III","IV","V","VI","VII","VIII"];
  el.innerHTML = APL.albums.map(a => {
    const placeholder = `
      <div class="alb-placeholder">
        <span class="alb-note">♬</span>
        <span class="alb-num">${nums[a.numero-1]||a.numero}</span>
        <span class="alb-yr">${a.annee}</span>
      </div>`;
    return `
    <div class="alb-card reveal">
      <div class="alb-cover">
        <img src="${a.image}" alt="Jaquette ${a.titre}" loading="lazy"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
        ${placeholder}
      </div>
      <div class="alb-body">
        <div class="alb-title">${a.titre}</div>
        <div class="alb-fmt">${a.format}</div>
        <div class="alb-desc">${a.description}</div>
        ${a.disponible ? `<div class="alb-where">📍 ${a.disponible}</div>` : ""}
      </div>
    </div>`;
  }).join("");
  el.querySelectorAll(".reveal").forEach(e => revealObs.observe(e));
}

// ── ACTUALITÉS ───────────────────────────────────────────
function renderActus(id, limit) {
  const el = $(id); if (!el) return;
  let list = [...APL.actualites].sort((a,b) => new Date(b.date)-new Date(a.date));
  if (limit) list = list.slice(0, limit);
  el.innerHTML = list.map((a,i) => {
    const orig_i = APL.actualites.indexOf(a);
    const img = a.image
      ? `<div class="ac-img"><img src="${a.image}" alt="${a.titre}" loading="lazy">${a.epingle?'<span class="ac-pin">Épinglé</span>':""}</div>`
      : `<div class="ac-img-ph">${a.categorie==="Concert"?"🎵":a.categorie==="Album"?"💿":"📰"}</div>`;
    return `
    <div class="ac-card${a.epingle?" pinned":""}" onclick="openActu(${orig_i})">
      ${img}
      <div class="ac-body">
        <div class="ac-meta"><span class="ac-cat">${a.categorie}</span><span class="ac-date">${fmtDate(a.date)}</span></div>
        <div class="ac-title">${a.titre}</div>
        <div class="ac-resume">${a.resume}</div>
      </div>
    </div>`;
  }).join("");
}

// Modal actualité
window.openActu = function(idx) {
  const a = APL.actualites[idx]; if (!a) return;
  $("mTitle").textContent = a.titre;
  $("mMeta").textContent = `${a.categorie} · ${fmtDate(a.date)}`;
  const mImg = $("mImg");
  if (a.image) { mImg.src = a.image; mImg.style.display = "block"; }
  else mImg.style.display = "none";
  $("mBody").innerHTML = a.contenu || `<p>${a.resume}</p>`;
  $("actuModal").classList.add("open");
  document.body.style.overflow = "hidden";
};
window.closeActu = function() {
  $("actuModal")?.classList.remove("open");
  document.body.style.overflow = "";
};

// ── CONCERTS ─────────────────────────────────────────────
function renderConcerts(id, filter="all") {
  const el = $(id); if (!el) return;
  let list = [...APL.concerts].sort((a,b) => new Date(b.date)-new Date(a.date));
  if (filter === "upcoming") list = list.filter(c => c.statut === "upcoming");
  else if (filter === "past") list = list.filter(c => c.statut === "past");
  if (!list.length) {
    el.innerHTML = `<div class="empty-msg">Aucun concert pour cette sélection.</div>`;
    return;
  }
  el.innerHTML = list.map(c => {
    const badge = c.statut === "upcoming"
      ? `<span class="cb cb-up">À venir</span>`
      : c.gratuit ? `<span class="cb cb-free">Entrée libre</span>`
      : `<span class="cb cb-past">Passé</span>`;
    const fb = c.lien_fb
      ? `<a href="${c.lien_fb}" target="_blank" class="c-fb">Voir sur Facebook →</a>` : "";
    return `
    <div class="c-row">
      <div class="c-dt"><div class="c-day">${fmtDay(c.date)}</div><div class="c-mon">${fmtMonth(c.date)}</div></div>
      <div class="c-info">
        <h4>${c.titre}</h4>
        <div class="c-dets">
          <span>📍 ${c.lieu}, ${c.ville}</span>
          ${c.heure?`<span>🕐 ${c.heure}</span>`:""}
        </div>
        ${c.description?`<p class="c-desc">${c.description}</p>`:""}
        ${fb}
      </div>
      ${badge}
    </div>`;
  }).join("");
}

// Prochain concert (homepage)
function renderNextConcert() {
  const el = $("nextConcert"); if (!el) return;
  const next = APL.concerts.filter(c => c.statut === "upcoming")
    .sort((a,b) => new Date(a.date)-new Date(b.date))[0];
  if (!next) { el.closest("section")?.remove(); return; }
  el.innerHTML = `
  <div class="next-box">
    <div>
      <div class="s-lbl">Prochain concert</div>
      <h3>${next.titre}</h3>
      <div class="next-dets">
        <span>📅 ${fmtDate(next.date)}${next.heure?" à "+next.heure:""}</span>
        <span>📍 ${next.lieu}</span>
        ${next.gratuit?`<span class="free-tag">✓ Entrée libre</span>`:""}
      </div>
    </div>
    <div class="next-btns">
      <a href="concerts.html" class="btn-g">Tous les concerts</a>
      ${next.lien_fb?`<a href="${next.lien_fb}" target="_blank" class="btn-o">Facebook</a>`:""}
    </div>
  </div>`;
}

// ── GALERIE ──────────────────────────────────────────────
function renderGalerie(id) {
  const el = $(id); if (!el) return;
  const all = APL.galerie.flatMap(a => (a.photos||[]).map(p => ({...p, album: a.titre})));
  if (!all.length) {
    el.innerHTML = `
    <div class="empty-ph">
      <div class="ep-icon">📸</div>
      <p>Les photos arrivent bientôt !</p>
      <p class="ep-sub">Suivez notre <a href="${APL.config.facebook}" target="_blank">page Facebook</a> pour voir nos dernières photos.</p>
      <div class="ep-tip">💡 <strong>Admin :</strong> Allez dans <a href="admin/index.html">Admin → Galerie Photos</a> pour uploader vos photos.</div>
    </div>`;
    return;
  }
  el.innerHTML = all.map(p => `
  <div class="gl-item" onclick="openLightbox('${p.image}','${(p.legende||p.album).replace(/'/g,"\\'")}')">
    <img src="${p.image}" alt="${p.legende||""}" loading="lazy">
    <div class="gl-over"><span>${p.legende||p.album}</span></div>
  </div>`).join("");
}

// Albums galerie (page galerie)
function renderGalerieAlbums(id) {
  const el = $(id); if (!el) return;
  el.innerHTML = APL.galerie.map((album, i) => `
  <div class="gal-section">
    <h3>${album.titre}</h3>
    <p class="gal-sub">${fmtDate(album.date)}${album.description?" · "+album.description:""}</p>
    <div class="gl-grid">
      ${(album.photos||[]).length
        ? album.photos.map(p=>`
          <div class="gl-item" onclick="openLightbox('${p.image}','${(p.legende||"").replace(/'/g,"\\'")}')">
            <img src="${p.image}" alt="${p.legende||""}" loading="lazy">
            <div class="gl-over"><span>${p.legende||""}</span></div>
          </div>`).join("")
        : `<p class="empty-msg">Aucune photo pour cet album — ajoutez-en via <a href="../admin/index.html">l'Admin</a>.</p>`
      }
    </div>
  </div>`).join("");
}

// Lightbox
window.openLightbox = function(src, cap) {
  $("lbImg").src = src;
  $("lbCap").textContent = cap||"";
  $("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
};
window.closeLightbox = function() {
  $("lightbox").classList.remove("open");
  document.body.style.overflow = "";
};
$("lightbox")?.addEventListener("click", e => { if (e.target.id==="lightbox") closeLightbox(); });

// ── VIDÉOS ───────────────────────────────────────────────
function renderVideos(id) {
  const el = $(id); if (!el) return;
  const list = [...APL.videos].sort((a,b) => new Date(b.date)-new Date(a.date));
  const hasContent = list.some(v => v.youtube_id || v.url_fb);
  if (!hasContent) {
    el.innerHTML = `
    <div class="empty-ph">
      <div class="ep-icon">🎬</div>
      <p>Les vidéos arrivent bientôt !</p>
      <p class="ep-sub">Retrouvez-nous sur <a href="${APL.config.facebook}" target="_blank">Facebook</a> et <a href="${APL.config.youtube}" target="_blank">YouTube</a>.</p>
      <div class="ep-tip">💡 <strong>Admin :</strong> Allez dans <a href="${el.closest('[data-root]')?.dataset.root||""}admin/index.html">Admin → Vidéos</a> et collez l'ID YouTube de chaque vidéo.</div>
    </div>`;
    return;
  }
  el.innerHTML = list.map(v => {
    const link = v.youtube_id ? `https://youtube.com/watch?v=${v.youtube_id}` : v.url_fb;
    const thumb = v.youtube_id ? `https://img.youtube.com/vi/${v.youtube_id}/hqdefault.jpg` : "";
    return `
    <div class="vid-card">
      <a href="${link}" target="_blank" class="vid-thumb">
        ${thumb ? `<img src="${thumb}" alt="${v.titre}" loading="lazy">` : `<div class="vid-ph">♬</div>`}
        <div class="vid-play"></div>
      </a>
      <div class="vid-body">
        <div class="vid-title">${v.titre}</div>
        <div class="vid-meta">${v.categorie} · ${fmtDate(v.date)}</div>
        ${v.description?`<p class="vid-desc">${v.description}</p>`:""}
      </div>
    </div>`;
  }).join("");
}

// ── CONTACT FORM ─────────────────────────────────────────
window.sendForm = function(e) {
  e.preventDefault();
  showToast("✉ Message envoyé ! Nous vous répondrons bientôt.");
  e.target.reset();
};

// ── TOAST ────────────────────────────────────────────────
window.showToast = function(msg, ms=3500) {
  const t = $("toast"); if (!t) return;
  t.textContent = msg; t.style.opacity = "1";
  setTimeout(() => t.style.opacity="0", ms);
};

// ── CONCERTS FILTER (concerts page) ─────────────────────
window.filterConcerts = function(f, btn) {
  document.querySelectorAll(".cf-btn").forEach(b => b.className="btn-o cf-btn");
  btn.className = "btn-g cf-btn";
  renderConcerts("concertsFull", f);
};

// ── INIT ─────────────────────────────────────────────────
renderAlbums("albumsGrid");
renderActus("actuHome", 3);
renderActus("actuFull");
renderConcerts("concertsHome", "all");
renderConcerts("concertsFull", "all");
renderNextConcert();
renderGalerie("galerieGrid");
renderGalerieAlbums("galerieAlbums");
renderVideos("videosGrid");
renderVideos("videosFull");

// Active nav
document.querySelectorAll(".nav-links a").forEach(a => {
  if (window.location.pathname.endsWith(a.getAttribute("href")?.split("/").pop()||"")) a.classList.add("active");
});

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a =>
  a.addEventListener("click", e => {
    const t = document.getElementById(a.getAttribute("href").slice(1));
    if (t) { e.preventDefault(); t.scrollIntoView({behavior:"smooth",block:"start"}); }
  }));

// ESC
document.addEventListener("keydown", e => {
  if (e.key==="Escape") { closeLightbox(); closeActu(); }
});
