// ================================================================
// 🛠️  UTILITY — Fungsi pembantu
// ================================================================

/** HTML-escape untuk mencegah XSS pada konten dari CONFIG */
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}


// ================================================================
// 🎨  RENDER — Populate DOM dari CONFIG
//     Jangan ubah kecuali ingin mengubah STRUKTUR tampilan
// ================================================================

/** Jalankan semua render function sekaligus */
function renderAll() {
  renderMeta();
  renderAudio();
  renderOpeningPage();
  renderHero();
  renderCouple();
  renderLoveStory();
  renderEvent();
  renderDresscode();
  renderGallery();
  renderMap();
  renderAmplop();
  renderClosing();
  renderFooter();
  renderRSVPNote();
}

function renderMeta() {
  document.title = CONFIG.title;
  const desc = document.getElementById('page-description');
  if (desc) desc.setAttribute('content', CONFIG.description);
}

function renderAudio() {
  const aud = document.getElementById('bg-music');
  if (aud) aud.src = CONFIG.musicUrl;
}

function renderOpeningPage() {
  const groomFirst = CONFIG.groom.name.split(' ')[0];
  const brideFirst = CONFIG.bride.name.split(' ')[0];
  const namesEl = document.getElementById('opening-names');
  if (namesEl) namesEl.innerHTML =
    groomFirst +
    '<span class="ampersand">&amp;</span>' +
    brideFirst;
  const dateEl = document.getElementById('opening-date');
  if (dateEl) dateEl.textContent = CONFIG.eventDate;
}

function renderHero() {
  const label = document.getElementById('hero-label');
  if (label) label.textContent = CONFIG.heroLabel;

  const names = document.getElementById('hero-names');
  if (names) names.innerHTML =
    '<span class="hero-groom">' + esc(CONFIG.groom.name) + '</span>' +
    '<span class="hero-and">&amp;</span>' +
    '<span class="hero-bride">' + esc(CONFIG.bride.name) + '</span>';

  const dateEl = document.getElementById('hero-date');
  if (dateEl) dateEl.textContent =
    'Sabtu  \u2022  ' + CONFIG.eventDate.replace('Sabtu, ', '') + '  \u2022  Jakarta Selatan';
}

function renderCouple() {
  const grid = document.getElementById('couple-grid');
  if (!grid) return;
  const mkCard = (p, cls) =>
    '<div class="couple-card ' + cls + '">' +
      '<div class="couple-avatar"><img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '" loading="lazy"/></div>' +
      '<h3 class="couple-name">' + esc(p.name) + '</h3>' +
      '<p class="couple-parent">Putra/i dari<br/><strong>' + esc(p.father) + '</strong><br/>&amp; <strong>' + esc(p.mother) + '</strong></p>' +
    '</div>';
  grid.innerHTML =
    mkCard(CONFIG.groom, 'fade-in') +
    '<div class="couple-sep fade-in fade-in-delay-1"><span class="couple-sep-icon">&amp;</span></div>' +
    mkCard(CONFIG.bride, 'fade-in fade-in-delay-2');

  const ayat = document.getElementById('couple-ayat');
  if (ayat) ayat.innerHTML =
    '<p style="font-family:\'Cormorant Garamond\',serif;font-size:1.25rem;font-style:italic;color:var(--text-muted);max-width:450px;margin:0 auto;line-height:1.8;">' + esc(CONFIG.ayat.text) + '</p>' +
    '<p style="font-family:\'Outfit\',sans-serif;font-size:0.65rem;letter-spacing:0.2em;color:var(--gold);margin-top:0.75rem;">' + esc(CONFIG.ayat.source) + '</p>';
}

function renderLoveStory() {
  const tl = document.getElementById('timeline');
  if (!tl) return;
  tl.innerHTML = CONFIG.loveStory.map(function(item) {
    var card =
      '<div class="timeline-card">' +
        '<p class="timeline-card-title">' + esc(item.title) + '</p>' +
        '<p class="timeline-card-desc">'  + esc(item.desc)  + '</p>' +
      '</div>';
    // Kartu ditempatkan di KEDUA kolom; CSS menentukan mana yang tampil
    return '<div class="timeline-item ' + item.side + ' fade-in">' +
      '<div class="timeline-left">'  + card + '</div>' +
      '<div class="timeline-center">' +
        '<div class="timeline-dot">' + item.icon + '</div>' +
        '<span class="timeline-year">' + esc(item.year) + '</span>' +
      '</div>' +
      '<div class="timeline-right">' + card + '</div>' +
    '</div>';
  }).join('');
}

function renderEvent() {
  var grid = document.getElementById('event-grid');
  if (!grid) return;
  var calSvg =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
    '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/>' +
    '<line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';

  var heartSvg =
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">' +
    '<path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>';
  var peopleSvg =
    '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">' +
    '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>' +
    '<path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>';

  function mkCard(ev, icon, type, title, delay) {
    return '<div class="event-card fade-in ' + delay + '">' +
      '<div class="event-icon">' + icon + '</div>' +
      '<p class="event-type">' + esc(type) + '</p>' +
      '<h3 class="event-title">' + esc(title) + '</h3>' +
      '<div class="event-detail">' +
        '<strong>' + esc(ev.date) + '</strong>' +
        'Pukul ' + esc(ev.time) + '<br/>' +
        esc(ev.venue) + '<br/>' + esc(ev.address) +
      '</div>' +
      '<a class="cal-btn" href="' + ev.calUrl + '" target="_blank" rel="noopener noreferrer">' +
        calSvg + ' Simpan ke Kalender' +
      '</a>' +
    '</div>';
  }

  grid.innerHTML =
    mkCard(CONFIG.akad,    heartSvg,  'Akad Nikah', 'Ijab Kabul',      '') +
    '<div class="event-sep-line fade-in"></div>' +
    mkCard(CONFIG.resepsi, peopleSvg, 'Resepsi',    'Walimatul Ursy',  'fade-in-delay-2');
}

function renderDresscode() {
  var intro = document.getElementById('dresscode-intro');
  if (intro) intro.textContent = CONFIG.dresscode.intro;

  var grid = document.getElementById('dresscode-grid');
  if (grid) {
    var m = CONFIG.dresscode.men;
    var w = CONFIG.dresscode.women;
    grid.innerHTML =
      '<div class="dresscode-card"><div class="dresscode-card-icon">' + m.icon + '</div><h3 class="dresscode-card-title">' + esc(m.title) + '</h3><p class="dresscode-card-text">' + esc(m.desc) + '</p></div>' +
      '<div class="dresscode-card"><div class="dresscode-card-icon">' + w.icon + '</div><h3 class="dresscode-card-title">' + esc(w.title) + '</h3><p class="dresscode-card-text">' + esc(w.desc) + '</p></div>';
  }

  var swatches = document.getElementById('color-swatches');
  if (swatches) {
    var label =
      '<div style="text-align:center;width:100%;margin-bottom:1rem;">' +
        '<p style="font-family:\'Outfit\',sans-serif;font-size:0.65rem;font-weight:700;letter-spacing:0.3em;color:var(--gold);text-transform:uppercase;">Palet Warna yang Dianjurkan</p>' +
      '</div>';
    var items = CONFIG.dresscode.colors.map(function(c) {
      return '<div class="swatch-group"><div class="swatch" style="background:' + esc(c.hex) + ';"></div><p class="swatch-label">' + esc(c.name) + '</p></div>';
    }).join('');
    swatches.innerHTML = label + items;
  }

  var avoid = document.getElementById('dresscode-avoid');
  if (avoid) avoid.innerHTML = '<strong>\u2715 Hindari warna:</strong> ' + esc(CONFIG.dresscode.avoid);
}

function renderGallery() {
  var grid = document.getElementById('gallery-grid');
  if (!grid) return;
  var zoomSvg =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">' +
    '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>' +
    '<line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>';
  grid.innerHTML = CONFIG.gallery.map(function(img) {
    return '<div class="gallery-item" onclick="openLightbox(\'' + esc(img.full) + '\',\'' + esc(img.alt) + '\')">' +
      '<img src="' + esc(img.thumb) + '" alt="' + esc(img.alt) + '" loading="lazy"/>' +
      '<div class="gallery-overlay">' + zoomSvg + '</div>' +
    '</div>';
  }).join('');
}

function renderMap() {
  var info = document.getElementById('map-info');
  if (info) info.innerHTML =
    '<p><strong style="font-family:\'Cormorant Garamond\',serif;font-size:1.2rem;color:var(--black);display:block;margin-bottom:0.5rem;">' +
    esc(CONFIG.maps.venue) + '</strong>' + esc(CONFIG.maps.address) + '</p>';

  var iframe = document.getElementById('map-iframe');
  if (iframe) iframe.src = CONFIG.maps.embedUrl;

  var link = document.getElementById('map-link');
  if (link) link.href = CONFIG.maps.linkUrl;
}

function renderAmplop() {
  var cards = document.getElementById('amplop-cards');
  if (!cards) return;
  var copySvg =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">' +
    '<rect x="9" y="9" width="13" height="13" rx="2"/>' +
    '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
  cards.innerHTML = CONFIG.banks.map(function(b, i) {
    var delay = i > 0 ? 'fade-in-delay-' + i : '';
    return '<div class="bank-card fade-in ' + delay + '">' +
      '<div class="bank-card-top">' +
        '<span class="bank-name">' + esc(b.bank) + '</span>' +
        '<div class="bank-logo ' + esc(b.logo) + '">' + esc(b.bank.toUpperCase()) + '</div>' +
      '</div>' +
      '<div class="bank-number" id="bank-num-' + i + '">' + esc(b.number) + '</div>' +
      '<div class="bank-holder">a.n. ' + esc(b.holder) + '</div>' +
      '<button class="copy-btn" id="copy-bank-' + i + '" onclick="copyAccount(\'bank-num-' + i + '\',\'copy-bank-' + i + '\')">' +
        copySvg + ' Salin Nomor' +
      '</button>' +
    '</div>';
  }).join('');
}

function renderClosing() {
  var content = document.getElementById('closing-content');
  if (!content) return;
  var g = CONFIG.groom, b = CONFIG.bride, c = CONFIG.closing;
  content.innerHTML =
    '<p class="section-label fade-in" style="color:var(--gold);">Penutup</p>' +
    '<div style="margin:1.5rem auto;" class="fade-in fade-in-delay-1">' +
      '<svg width="60" height="60" viewBox="0 0 60 60" fill="none">' +
        '<path d="M30 5 Q35 20 50 20 Q35 20 40 35 Q35 20 30 55 Q25 20 20 35 Q25 20 10 20 Q25 20 30 5Z" fill="none" stroke="#C9A84C" stroke-width="1" opacity="0.6"/>' +
        '<circle cx="30" cy="30" r="4" fill="#C9A84C" opacity="0.4"/>' +
      '</svg>' +
    '</div>' +
    '<blockquote class="closing-quote fade-in fade-in-delay-1">' +
      esc(c.quote) +
      '<cite class="closing-quote-src">' + esc(c.quoteSource) + '</cite>' +
    '</blockquote>' +
    '<div class="section-divider fade-in fade-in-delay-2" style="max-width:150px;"><span style="color:var(--gold)">✦</span></div>' +
    '<h2 class="closing-names fade-in fade-in-delay-3">' + esc(g.name.split(' ')[0]) + ' <span class="amp">&amp;</span> ' + esc(b.name.split(' ')[0]) + '</h2>' +
    '<div class="closing-families fade-in fade-in-delay-4">' +
      '<p>Putra dari ' + esc(g.father) + ' &amp; ' + esc(g.mother) + '</p>' +
      '<p>Putri dari ' + esc(b.father) + ' &amp; ' + esc(b.mother) + '</p>' +
    '</div>' +
    '<p class="closing-thank fade-in">' + esc(c.thankText) + '</p>' +
    '<p style="font-family:\'Outfit\',sans-serif;font-size:0.75rem;color:rgba(255,255,255,0.3);margin-top:0.75rem;letter-spacing:0.1em;" class="fade-in">' + esc(c.thankNote) + '</p>' +
    '<div style="margin-top:3rem;" class="fade-in">' +
      '<svg width="200" height="40" viewBox="0 0 200 40" fill="none">' +
        '<line x1="0" y1="20" x2="80" y2="20" stroke="#C9A84C" stroke-width="0.8" opacity="0.4"/>' +
        '<path d="M85 20 Q92 10 100 20 Q108 30 115 20" stroke="#C9A84C" stroke-width="1" fill="none" opacity="0.7"/>' +
        '<circle cx="100" cy="20" r="3" fill="#C9A84C" opacity="0.6"/>' +
        '<line x1="120" y1="20" x2="200" y2="20" stroke="#C9A84C" stroke-width="0.8" opacity="0.4"/>' +
      '</svg>' +
    '</div>';
}

function renderFooter() {
  var footer = document.getElementById('main-footer');
  if (!footer) return;
  footer.innerHTML =
    '<p>' + esc(CONFIG.groom.name) + ' &amp; ' + esc(CONFIG.bride.name) +
    ' &nbsp;&middot;&nbsp; ' + esc(CONFIG.eventDate.replace('Sabtu, ', '')) + '</p>';
}

function renderRSVPNote() {
  var el = document.getElementById('rsvp-note');
  if (el) el.textContent =
    'Kehadiran Anda adalah kebahagiaan kami. Mohon konfirmasi sebelum ' + CONFIG.rsvpDeadline + '.';
}


// ================================================================
// ⚙️  FEATURES — Jangan ubah
//     Logic interaktif: musik, scroll, countdown, RSVP, dll.
// ================================================================

// ── Nama Tamu (URL ?to=Nama+Tamu) ────────────────────────────────
(function initGuestName() {
  var params   = new URLSearchParams(window.location.search);
  var guestRaw = params.get('to') || params.get('nama') || '';
  var guest    = decodeURIComponent(guestRaw).trim();
  if (!guest) return;
  var wrapper = document.getElementById('opening-to-wrapper');
  var nameEl  = document.getElementById('opening-guest-name');
  if (wrapper && nameEl) { nameEl.textContent = guest; wrapper.style.display = 'block'; }
  window.GUEST_NAME = guest;
})();

// ── Scroll Progress Bar ───────────────────────────────────────────
window.addEventListener('scroll', function() {
  var scrolled  = document.documentElement.scrollTop;
  var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  var pct = maxScroll > 0 ? (scrolled / maxScroll) * 100 : 0;
  document.getElementById('scroll-progress').style.width = pct + '%';
}, { passive: true });

// ── Opening Page ──────────────────────────────────────────────────
function openInvitation() {
  document.getElementById('opening-page').classList.add('hide');
  document.getElementById('main-content').classList.add('visible');

  // Play musik LANGSUNG — harus dalam konteks user gesture (klik tombol)
  var aud = document.getElementById('bg-music');
  aud.volume = 0.3;
  aud.play().catch(function() { /* browser masih blokir — user bisa klik tombol musik */ });

  initScrollObserver();
  initParallax();

  requestAnimationFrame(function() {
    document.querySelectorAll('.fade-in').forEach(function(el) {
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) el.classList.add('visible');
    });
  });

  setTimeout(function() {
    document.getElementById('floating-nav').classList.add('show');
    document.getElementById('music-btn').classList.add('show');
    document.getElementById('share-btn').classList.add('show');
    if (!aud.paused) document.getElementById('music-btn').classList.add('playing');
  }, 800);

  loadWishes();
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

// ── Scroll Observer (fade-in) ─────────────────────────────────────
function initScrollObserver() {
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.fade-in').forEach(function(el) { obs.observe(el); });
  window.addEventListener('scroll', updateActiveNavDot, { passive: true });
}

// ── Parallax Hero ─────────────────────────────────────────────────
function initParallax() {
  var bg = document.getElementById('parallax-bg');
  if (!bg) return;
  var ticking = false;
  window.addEventListener('scroll', function() {
    if (!ticking) {
      requestAnimationFrame(function() { bg.style.transform = 'translateY(' + (window.scrollY * 0.35) + 'px)'; ticking = false; });
      ticking = true;
    }
  }, { passive: true });
}

// ── Navigation ────────────────────────────────────────────────────
function scrollToSection(id) {
  var el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function updateActiveNavDot() {
  var sections = ['hero','couple','love-story','event','dresscode','countdown','gallery','rsvp','map','amplop','closing'];
  var mid = window.scrollY + window.innerHeight / 2;
  sections.forEach(function(id) {
    var el  = document.getElementById(id);
    var dot = document.querySelector('.nav-dot[data-section="' + id + '"]');
    if (!el || !dot) return;
    if (mid >= el.offsetTop && mid < el.offsetTop + el.offsetHeight) dot.classList.add('active');
    else dot.classList.remove('active');
  });
}

// ── Countdown Timer ───────────────────────────────────────────────
var weddingDate = new Date(CONFIG.weddingDate);

function pad(n) { return String(n).padStart(2, '0'); }

function updateCountdown() {
  var diff = weddingDate - new Date();
  if (diff <= 0) {
    document.getElementById('countdown-container').style.display = 'none';
    document.getElementById('countdown-done').style.display = 'block';
    return;
  }
  animNum('cd-days',    pad(Math.floor(diff / 86400000)));
  animNum('cd-hours',   pad(Math.floor((diff % 86400000) / 3600000)));
  animNum('cd-minutes', pad(Math.floor((diff % 3600000)  / 60000)));
  animNum('cd-seconds', pad(Math.floor((diff % 60000)    / 1000)));
}

function animNum(id, val) {
  var el = document.getElementById(id);
  if (!el || el.textContent === val) return;
  el.style.animation = 'none'; el.offsetHeight;
  el.style.animation = 'flipNumber 0.4s ease forwards';
  el.textContent = val;
}

// ── Gallery Lightbox ──────────────────────────────────────────────
function openLightbox(src, alt) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-img').alt = alt || '';
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}
document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') { closeLightbox(); closeShareModal(); }
});

// ── RSVP Form + WhatsApp ──────────────────────────────────────────
function submitRSVP(e) {
  e.preventDefault();
  var btn = document.getElementById('submit-btn');
  btn.textContent = 'Mengirim...';
  btn.classList.add('loading');

  var name       = document.getElementById('guest-name').value.trim();
  var count      = document.getElementById('guest-count').value;
  var attendance = document.getElementById('guest-attendance').value;
  var message    = document.getElementById('guest-message').value.trim();

  var data = { name: name, count: count, attendance: attendance, message: message, timestamp: new Date().toISOString() };
  var all  = JSON.parse(localStorage.getItem('wedding_rsvp') || '[]');
  all.push(data);
  localStorage.setItem('wedding_rsvp', JSON.stringify(all));

  var attText = attendance === 'hadir' ? 'Insya Allah Hadir' : 'Mohon Maaf, Berhalangan';
  var waMsg   =
    "Assalamu'alaikum,\nKonfirmasi kehadiran pernikahan " + CONFIG.groom.name.split(' ')[0] + ' & ' + CONFIG.bride.name.split(' ')[0] + ":\n\n" +
    "Nama  : " + name + "\nHadir : " + count + " orang\nStatus: " + attText +
    (message ? "\nPesan : " + message : '');
  var waUrl = 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(waMsg);

  setTimeout(function() {
    document.getElementById('rsvp-form').style.display = 'none';
    document.getElementById('rsvp-success').classList.add('show');
    document.getElementById('wa-link').href = waUrl;
    loadWishes();
  }, 1200);
}

// ── Wishes Wall ───────────────────────────────────────────────────
function loadWishes() {
  var data = JSON.parse(localStorage.getItem('wedding_rsvp') || '[]');
  var list = document.getElementById('wishes-list');
  if (!list) return;
  if (data.length === 0) {
    list.innerHTML = '<p class="wish-empty">Belum ada ucapan. Jadilah yang pertama! \uD83C\uDF38</p>';
    return;
  }
  list.innerHTML = data.slice().reverse().map(function(w) {
    return '<div class="wish-card">' +
      '<div class="wish-card-header">' +
        '<span class="wish-name">' + esc(w.name) + '</span>' +
        '<span class="wish-badge ' + w.attendance + '">' +
          (w.attendance === 'hadir' ? '\u2756 Hadir' : '\u2715 Berhalangan') +
        '</span>' +
      '</div>' +
      (w.message ? '<p class="wish-message">&ldquo;' + esc(w.message) + '&rdquo;</p>' : '') +
    '</div>';
  }).join('');
}

// ── Music Player ──────────────────────────────────────────────────
function toggleMusic() {
  var aud = document.getElementById('bg-music');
  var btn = document.getElementById('music-btn');
  if (aud.paused) {
    aud.play().then(function() { btn.classList.add('playing'); });
  } else {
    aud.pause();
    btn.classList.remove('playing');
  }
}

// ── Amplop Digital: Copy ke Clipboard ────────────────────────────
function copyAccount(numId, btnId) {
  var num = document.getElementById(numId).textContent.replace(/\s/g, '');
  var btn = document.getElementById(btnId);

  function setLabel(text) {
    var textNode = btn.lastChild;
    if (textNode && textNode.nodeType === 3) textNode.textContent = ' ' + text;
  }

  navigator.clipboard.writeText(num).then(function() {
    btn.classList.add('copied'); setLabel('\u2713 Tersalin!');
    setTimeout(function() { btn.classList.remove('copied'); setLabel('Salin Nomor'); }, 2500);
  }).catch(function() {
    var ta = document.createElement('textarea'); ta.value = num;
    document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
    btn.classList.add('copied');
    setTimeout(function() { btn.classList.remove('copied'); }, 2500);
  });
}

// ── Share Modal ───────────────────────────────────────────────────
function openShareModal()  { document.getElementById('share-modal').classList.add('active'); }
function closeShareModal() { document.getElementById('share-modal').classList.remove('active'); }
function closeShareModalOutside(e) { if (e.target === document.getElementById('share-modal')) closeShareModal(); }

function copyLink() {
  var label = document.getElementById('copy-link-label');
  navigator.clipboard.writeText(window.location.href).then(function() {
    label.textContent = '\u2713 Tautan Tersalin!';
    setTimeout(function() { label.textContent = 'Salin Tautan'; }, 2500);
  }).catch(function() {});
}

function shareWhatsApp() {
  var msg =
    'Bismillah, kami mengundang Anda ke pernikahan ' +
    CONFIG.groom.name.split(' ')[0] + ' & ' + CONFIG.bride.name.split(' ')[0] +
    ', ' + CONFIG.eventDate + ' di ' + CONFIG.akad.venue + '. \uD83D\uDC8D\n\n' +
    'Undangan digital: ' + window.location.href;
  window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
  closeShareModal();
}


// ================================================================
// 🚀  INIT
// ================================================================
renderAll();