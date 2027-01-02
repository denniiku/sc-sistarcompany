/* =====================================================================
   PT. SISTAR Indonesia — Shared MPA Categorized Navigator, Footer &
   100% Persistent Bilingual Engine (Ind default | Eng top-right toggle)
   ===================================================================== */
(function () {
  var STORAGE_KEY = 'pt_sistar_id_lang';

  var PAGE_TITLES = {
    'index.html': {
      id: 'PT. SISTAR Indonesia — a SISTAR Company (*SC) | Mitra Strategis B2B, One Health & AI Commerce Indonesia',
      en: 'PT. SISTAR Indonesia — a SISTAR Company (*SC) | Strategic B2B, One Health & AI Commerce Partner in Indonesia'
    },
    'profil.html': {
      id: 'Profil Korporat, Warisan 20+ Tahun & Visi AI Global | PT. SISTAR Indonesia — a SISTAR Company',
      en: 'Corporate Profile, 20+ Year Heritage & Global AI Vision | PT. SISTAR Indonesia — a SISTAR Company'
    },
    'ekosistem.html': {
      id: 'Ekosistem Bisnis Terpadu (One Health, Pet Care & AI Commerce) | PT. SISTAR Indonesia',
      en: 'Integrated 6-Division Business Ecosystem (One Health, Pet Care & AI Commerce) | PT. SISTAR Indonesia'
    },
    'bisnis-digital.html': {
      id: 'Biondi Indonesia, *SC Intelligence-Core & Platform Otak AI Nasional — Solusi Pengembangan IT & AI | PT. SISTAR Indonesia',
      en: 'Biondi Indonesia, *SC Intelligence-Core & Nationwide AI Brain Platform — Enterprise IT & AI Services | PT. SISTAR Indonesia'
    },
    'bisnis-sispharm.html': {
      id: 'SISPharm — Kesehatan Ternak, Vaksin Biologis & Biosekuriti | PT. SISTAR Indonesia',
      en: 'SISPharm — Livestock Health, Veterinary Vaccines & Biosecurity | PT. SISTAR Indonesia'
    },
    'bisnis-medix.html': {
      id: 'SISTAR MedIX — Diagnostik Veteriner POCT & Solusi Klinis Rumah Sakit Hewan | PT. SISTAR Indonesia',
      en: 'SISTAR MedIX — Veterinary POCT Diagnostics & Hospital Clinical Solutions | PT. SISTAR Indonesia'
    },
    'bisnis-akuakultur.html': {
      id: 'SISTAR Aqua — Solusi Akuakultur Modern, Kesehatan Udang & Ekonomi Biru | PT. SISTAR Indonesia',
      en: 'SISTAR Aqua — Smart Aquaculture Biosecurity & Blue Economy Solutions | PT. SISTAR Indonesia'
    },
    'bisnis-sispet.html': {
      id: 'SISPet — Importasi & Distribusi Omnichannel Nutrisi Hewan Kesayangan Premium | PT. SISTAR Indonesia',
      en: 'SISPet — Premium Korean Pet Nutrition & Omnichannel Supply | PT. SISTAR Indonesia'
    },
    'bisnis-iruka.html': {
      id: 'IRUKA Pet Aesthetic, Suu (The K-Hub), Akademi Grooming Korea & Pet Travel | PT. SISTAR Indonesia',
      en: 'IRUKA Pet Aesthetic, Suu (The K-Hub), Korean Grooming Academy & Pet Travel | PT. SISTAR Indonesia'
    },
    'logistik-cdob.html': {
      id: 'Infrastruktur Logistik Cold-Chain CDOB, Kepabeanan & Distribusi Nasional | PT. SISTAR Indonesia',
      en: 'CDOB 2°C–8°C Cold-Chain Logistics, Customs Clearance & Archipelago Fulfillment | PT. SISTAR Indonesia'
    },
    'kemitraan.html': {
      id: 'Kemitraan Strategis B2B & Market-Entry Indonesia | PT. SISTAR Indonesia — a SISTAR Company (*SC)',
      en: 'Strategic B2B Partnership & Indonesia Market-Entry Portal | PT. SISTAR Indonesia — a SISTAR Company (*SC)'
    }
  };

  function currentFile() {
    var p = window.location.pathname;
    var f = p.substring(p.lastIndexOf('/') + 1);
    return f || 'index.html';
  }

  function getSavedLang() {
    try {
      var v = localStorage.getItem(STORAGE_KEY);
      return (v === 'en' || v === 'id') ? v : 'id';
    } catch (e) {
      return 'id';
    }
  }

  function applyLang(lang) {
    var clean = (lang === 'en') ? 'en' : 'id';
    document.documentElement.setAttribute('data-lang', clean);
    document.documentElement.setAttribute('lang', clean);
    try { localStorage.setItem(STORAGE_KEY, clean); } catch (e) {}

    // Update active toggle state
    document.querySelectorAll('.sc-lang-btn').forEach(function (btn) {
      if (btn.getAttribute('data-set-lang') === clean) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Update document <title> dynamically
    var cur = currentFile();
    if (PAGE_TITLES[cur] && PAGE_TITLES[cur][clean]) {
      document.title = PAGE_TITLES[cur][clean];
    }

    // Update bilingual <option data-id="..." data-en="...">
    document.querySelectorAll('option[data-id][data-en]').forEach(function (opt) {
      opt.textContent = opt.getAttribute('data-' + clean);
    });

    // Update bilingual input/textarea placeholders
    document.querySelectorAll('[data-ph-id][data-ph-en]').forEach(function (inp) {
      inp.setAttribute('placeholder', inp.getAttribute('data-ph-' + clean));
    });
  }

  // Apply immediately before DOM paint
  applyLang(getSavedLang());

    function syncFixedNavOffset() {
    var hm = document.getElementById('sc-shared-header');
    var sub = document.getElementById('sc-biondi-subheaders');
    var h1 = hm ? hm.offsetHeight : 0;
    var h2 = sub ? sub.offsetHeight : 0;
    if (h1 > 40) {
      document.documentElement.style.setProperty('--sc-fixed-nav-h', h1 + 'px');
      document.documentElement.style.setProperty('--sc-total-top-offset', (h1 + h2) + 'px');
    }
  }

  function renderSharedChrome() {
    var headerMount = document.getElementById('sc-shared-header');
    var footerMount = document.getElementById('sc-shared-footer');
    var cur = currentFile();

    if (headerMount) {
      var isBisnis = cur.indexOf('bisnis-') === 0 || cur === 'ekosistem.html';
      headerMount.innerHTML =
        '<div class="sc-topbar">' +
          '<div class="sc-topbar-inner">' +
            '<div class="sc-topbar-left">' +
              '<span class="sc-holding-pill">*SC • A SISTAR COMPANY</span>' +
              '<span class="lang-id">Hub Operasional Indonesia: BSD Serpong (Tangerang/Jakarta) &amp; Bandung</span>' +
              '<span class="lang-en">Indonesia Operational Hubs: BSD Serpong (Tangerang/Jakarta) &amp; Bandung</span>' +
            '</div>' +
            '<div class="sc-topbar-right">' +
              '<a class="sc-global-link" href="https://sistarcompany.com/" target="_blank" rel="noopener">' +
                '<span class="lang-id">SISTAR Company Global (*SC) ↗</span>' +
                '<span class="lang-en">SISTAR Company Global (*SC) ↗</span>' +
              '</a>' +
              '<div class="sc-lang-switch" role="group" aria-label="Language Switcher">' +
                '<button type="button" class="sc-lang-btn" data-set-lang="id">Ind</button>' +
                '<button type="button" class="sc-lang-btn" data-set-lang="en">Eng</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<header class="sc-header">' +
          '<div class="sc-nav-inner">' +
            '<a href="index.html" class="sc-brand">' +
              '<div class="sc-brand-mark">*SC</div>' +
              '<div class="sc-brand-text">' +
                '<span class="sc-brand-title">PT. SISTAR INDONESIA</span>' +
                '<span class="sc-brand-sub"><span class="lang-id">a SISTAR Company • Warisan 20+ Tahun</span><span class="lang-en">a SISTAR Company • 20+ Years Heritage</span></span>' +
              '</div>' +
            '</a>' +
            '<button type="button" class="sc-mobile-toggle" id="sc-mobile-btn"><span class="lang-id">Menu ▾</span><span class="lang-en">Menu ▾</span></button>' +
            '<ul class="sc-nav-links" id="sc-nav-list">' +
              '<li class="sc-nav-item"><a href="index.html" class="sc-nav-link ' + (cur === 'index.html' ? 'active' : '') + '"><span class="lang-id">Beranda</span><span class="lang-en">Home</span></a></li>' +
              '<li class="sc-nav-item"><a href="profil.html" class="sc-nav-link ' + (cur === 'profil.html' ? 'active' : '') + '"><span class="lang-id">Profil &amp; Visi AI</span><span class="lang-en">Profile &amp; AI Vision</span></a></li>' +
              '<li class="sc-nav-item has-dropdown">' +
                '<a href="ekosistem.html" class="sc-nav-link ' + (isBisnis ? 'active' : '') + '">' +
                  '<span class="lang-id">Unit Bisnis ▾</span><span class="lang-en">Business Units ▾</span>' +
                '</a>' +
                '<div class="sc-dropdown-menu">' +
                  '<div class="sc-dropdown-top">' +
                    '<strong><span class="lang-id">Kategorisasi Bisnis PT. SISTAR Indonesia</span><span class="lang-en">PT. SISTAR Indonesia Business Divisions</span></strong>' +
                    '<a href="ekosistem.html"><span class="lang-id">Lihat Semua Ekosistem →</span><span class="lang-en">Full Ecosystem Overview →</span></a>' +
                  '</div>' +
                  '<div class="sc-dropdown-grid">' +
                    '<a href="bisnis-digital.html" class="sc-drop-card highlight-ai">' +
                      '<span class="sc-drop-kicker">★ Flagship AI &amp; Digital Engine</span>' +
                      '<span class="sc-drop-title"><span class="lang-id">01. Biondi &amp; Platform AI</span><span class="lang-en">01. Biondi &amp; AI Platforms</span></span>' +
                      '<span class="sc-drop-desc"><span class="lang-id">Brand-New Online Delights, AI Commerce, PetCentric PRO &amp; Studio Butter / sisTV.id</span><span class="lang-en">Brand-New Online Delights, AI Commerce, PetCentric PRO &amp; Studio Butter / sisTV.id</span></span>' +
                    '</a>' +
                    '<a href="bisnis-sispharm.html" class="sc-drop-card">' +
                      '<span class="sc-drop-kicker">Livestock &amp; Biologicals</span>' +
                      '<span class="sc-drop-title"><span class="lang-id">02. Kesehatan Ternak (SISPharm)</span><span class="lang-en">02. Livestock Health (SISPharm)</span></span>' +
                      '<span class="sc-drop-desc"><span class="lang-id">Vaksin PMK/Unggas, Farmasi Veteriner, Biosekuriti &amp; e-Catalogue</span><span class="lang-en">FMD/Poultry Vaccines, Vet Pharmaceuticals, Biosecurity &amp; Tenders</span></span>' +
                    '</a>' +
                    '<a href="bisnis-medix.html" class="sc-drop-card">' +
                      '<span class="sc-drop-kicker">Clinical Diagnostics</span>' +
                      '<span class="sc-drop-title"><span class="lang-id">03. Diagnostik Veteriner (MedIX)</span><span class="lang-en">03. Vet Diagnostics (SISTAR MedIX)</span></span>' +
                      '<span class="sc-drop-desc"><span class="lang-id">Kit Rapid POCT, Alvedia Blood Typing, Dermatologi &amp; Solusi Klinik</span><span class="lang-en">Rapid POCT Kits, Alvedia Blood Typing, Clinical Care &amp; Symposia</span></span>' +
                    '</a>' +
                    '<a href="bisnis-akuakultur.html" class="sc-drop-card">' +
                      '<span class="sc-drop-kicker">Blue Economy &amp; Marine</span>' +
                      '<span class="sc-drop-title"><span class="lang-id">04. Solusi Akuakultur (SISTAR Aqua)</span><span class="lang-en">04. Smart Aquaculture (SISTAR Aqua)</span></span>' +
                      '<span class="sc-drop-desc"><span class="lang-id">Kesehatan Udang &amp; Perikanan Modern, Nutrisi &amp; Kolaborasi R&amp;D Korea</span><span class="lang-en">Shrimp &amp; Marine Biosecurity, Nutrition &amp; Korea-Indonesia R&amp;D</span></span>' +
                    '</a>' +
                    '<a href="bisnis-sispet.html" class="sc-drop-card">' +
                      '<span class="sc-drop-kicker">Omnichannel Pet Supply</span>' +
                      '<span class="sc-drop-title"><span class="lang-id">05. Nutrisi &amp; Produk Pet (SISPet)</span><span class="lang-en">05. Pet Nutrition &amp; Retail (SISPet)</span></span>' +
                      '<span class="sc-drop-desc"><span class="lang-id">Importasi &amp; Distribusi Nasional Pet Food Premium Korea &amp; Kebutuhan Pet</span><span class="lang-en">Nationwide Import &amp; Omnichannel Distribution of Korean Pet Brands</span></span>' +
                    '</a>' +
                    '<a href="bisnis-iruka.html" class="sc-drop-card">' +
                      '<span class="sc-drop-kicker">Franchise, School &amp; Travel</span>' +
                      '<span class="sc-drop-title"><span class="lang-id">06. Pet Aesthetic &amp; Akademi (IRUKA)</span><span class="lang-en">06. Pet Aesthetic &amp; School (IRUKA)</span></span>' +
                      '<span class="sc-drop-desc"><span class="lang-id">Therapeutic Grooming, Suu K-Hub, Sekolah Grooming Korea &amp; Pet Travel</span><span class="lang-en">Therapeutic Grooming Salons, Suu K-Hub, Korean Academy &amp; Pet Travel</span></span>' +
                    '</a>' +
                  '</div>' +
                '</div>' +
              '</li>' +
              '<li class="sc-nav-item"><a href="logistik-cdob.html" class="sc-nav-link ' + (cur === 'logistik-cdob.html' ? 'active' : '') + '"><span class="lang-id">Logistik &amp; CDOB</span><span class="lang-en">Logistics &amp; CDOB</span></a></li>' +
              '<li class="sc-nav-item"><a href="kemitraan.html" class="sc-nav-link ' + (cur === 'kemitraan.html' ? 'active' : '') + '"><span class="lang-id">Kemitraan</span><span class="lang-en">Partnership</span></a></li>' +
            '</ul>' +
          '</div>' +
        '</header>';
    }

    if (footerMount) {
      footerMount.innerHTML =
        '<footer class="sc-footer">' +
          '<div class="sc-container">' +
            '<div class="sc-footer-grid">' +
              '<div>' +
                '<h4>PT. SISTAR Indonesia — a SISTAR Company</h4>' +
                '<p style="margin:0 0 12px;line-height:1.65;">' +
                  '<span class="lang-id">Mitra strategis market-entry, lisensi regulasi, distribusi cold-chain CDOB, dan akselerasi AI Commerce di Indonesia yang bertransformasi bersama ekosistem global <strong>SISTAR Company (*SC)</strong>.</span>' +
                  '<span class="lang-en">Your strategic market-entry, regulatory licensing, CDOB cold-chain distribution, and AI Commerce acceleration partner in Indonesia—reborn within the global <strong>SISTAR Company (*SC)</strong> ecosystem.</span>' +
                '</p>' +
                '<p style="margin:0;font-size:0.8rem;color:#A7F3D0;">One Health • AI Commerce • Cross-Border Trade</p>' +
              '</div>' +
              '<div>' +
                '<h4><span class="lang-id">Kategorisasi Unit Bisnis</span><span class="lang-en">Business Divisions</span></h4>' +
                '<ul>' +
                  '<li><a href="bisnis-digital.html"><span class="lang-id">01. Biondi Indonesia (AI &amp; Digital)</span><span class="lang-en">01. Biondi Indonesia (AI &amp; Digital)</span></a></li>' +
                  '<li><a href="bisnis-sispharm.html"><span class="lang-id">02. SISPharm (Kesehatan Ternak &amp; Vaksin)</span><span class="lang-en">02. SISPharm (Livestock &amp; Vaccines)</span></a></li>' +
                  '<li><a href="bisnis-medix.html"><span class="lang-id">03. SISTAR MedIX (Diagnostik Veteriner)</span><span class="lang-en">03. SISTAR MedIX (Vet Diagnostics)</span></a></li>' +
                  '<li><a href="bisnis-akuakultur.html"><span class="lang-id">04. SISTAR Aqua (Akuakultur Modern)</span><span class="lang-en">04. SISTAR Aqua (Smart Aquaculture)</span></a></li>' +
                  '<li><a href="bisnis-sispet.html"><span class="lang-id">05. SISPet (Nutrisi &amp; Produk Pet)</span><span class="lang-en">05. SISPet (Pet Nutrition &amp; Supply)</span></a></li>' +
                  '<li><a href="bisnis-iruka.html"><span class="lang-id">06. IRUKA, Suu K-Hub &amp; Akademi</span><span class="lang-en">06. IRUKA, Suu K-Hub &amp; Academy</span></a></li>' +
                '</ul>' +
              '</div>' +
              '<div>' +
                '<h4><span class="lang-id">Navigasi Korporat &amp; *SC</span><span class="lang-en">Corporate &amp; *SC Network</span></h4>' +
                '<ul>' +
                  '<li><a href="index.html"><span class="lang-id">Beranda Utama</span><span class="lang-en">Executive Home</span></a></li>' +
                  '<li><a href="profil.html"><span class="lang-id">Profil, Warisan 20+ Tahun &amp; Visi AI</span><span class="lang-en">20+ Year Heritage &amp; AI Vision</span></a></li>' +
                  '<li><a href="logistik-cdob.html"><span class="lang-id">Infrastruktur Logistik &amp; CDOB</span><span class="lang-en">CDOB Cold-Chain &amp; Customs</span></a></li>' +
                  '<li><a href="kemitraan.html"><span class="lang-id">Kemitraan Global B2B</span><span class="lang-en">Global B2B Market-Entry</span></a></li>' +
                  '<li><a href="https://sistarcompany.com/" target="_blank" rel="noopener"><span class="lang-id">sistarcompany.com (*SC HQ) ↗</span><span class="lang-en">sistarcompany.com (*SC HQ) ↗</span></a></li>' +
                '</ul>' +
              '</div>' +
              '<div>' +
                '<h4><span class="lang-id">Kantor &amp; Kontak Eksekutif</span><span class="lang-en">Offices &amp; Executive Contact</span></h4>' +
                '<p style="margin:0 0 8px;line-height:1.55;"><strong><span class="lang-id">Hub Greater Jakarta / BSD:</span><span class="lang-en">Greater Jakarta / BSD Hub:</span></strong><br>Sunburst CBD Lot 1.8 &amp; Roseville SOHO #S0707, Serpong, Tangerang Selatan, Banten</p>' +
                '<p style="margin:0 0 10px;line-height:1.55;"><strong><span class="lang-id">Kantor Bandung (Jawa Barat):</span><span class="lang-en">Bandung West Java Office:</span></strong><br>Jl. Setrasari Kulon 1 No. 3, Bandung 40152</p>' +
                '<p style="margin:0;line-height:1.6;">Email: <a href="mailto:sc@sistarcompany.com" style="color:#FCD34D;">sc@sistarcompany.com</a><br>WhatsApp ID: +62 813-9441-1002<br>Korea Desk: +82 10-2840-0485</p>' +
              '</div>' +
            '</div>' +
            '<div class="sc-footer-bottom">' +
              '<span>© 2026 PT. SISTAR Indonesia — a SISTAR Company (*SC). All Rights Reserved.</span>' +
              '<span>Korea • Indonesia • Singapore • Vietnam • Japan • China • USA • India</span>' +
            '</div>' +
          '</div>' +
        '</footer>';
    }

    applyLang(getSavedLang());
    syncFixedNavOffset();
    window.addEventListener('resize', syncFixedNavOffset);
    window.addEventListener('load', syncFixedNavOffset);
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(syncFixedNavOffset);
      if (headerMount) ro.observe(headerMount);
      var subMount = document.getElementById('sc-biondi-subheaders');
      if (subMount) ro.observe(subMount);
    }

    document.querySelectorAll('.sc-lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(this.getAttribute('data-set-lang'));
        setTimeout(syncFixedNavOffset, 20);
      });
    });

    var mobBtn = document.getElementById('sc-mobile-btn');
    var navList = document.getElementById('sc-nav-list');
    if (mobBtn && navList) {
      mobBtn.addEventListener('click', function () {
        navList.classList.toggle('mobile-open');
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderSharedChrome);
  } else {
    renderSharedChrome();
  }
})();

/* === SC_PSI_CLEAN_BRAND_AND_DAYLIGHT_START === */
(function() {
  var HERO_GRAD = "linear-gradient(135deg, #DCFCE7 0%, #ECFDF5 54%, #FFFFFF 100%)";
  var CARD_SOFT = "#F0FDF7";
  var BORDER_C  = "#A7F3D0";

  function getPsiBrandHtml() {
    return '<span class="sc-clean-wm notranslate" translate="no"><span class="wm-sky">pt.</span> <span class="wm-orange">sistar</span> <span class="wm-sky">indonesia</span></span>' +
           '<span class="sc-clean-slogan notranslate" translate="no">hub s.e.a. networks</span>';
  }

  function parseRgb(str) {
    if (!str) return null;
    var m = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
    if (!m) return null;
    if (m[4] !== undefined && parseFloat(m[4]) < 0.35) return null;
    return [parseInt(m[1], 10), parseInt(m[2], 10), parseInt(m[3], 10)];
  }

  function isDarkRgb(rgb) {
    if (!rgb) return false;
    var lum = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
    return lum < 0.30;
  }

  function isLightRgb(rgb) {
    if (!rgb) return false;
    var lum = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
    return lum > 0.70;
  }

  function applyPsiBrandingAndDaylight() {
    // 1) Clean Top Header Brand Anchor (remove leading marks/icons/emojis, apply two-tone + gray slogan)
    var hdr = document.querySelector("header, .sc-header, #sc-mpa-header, #portal-header");
    if (hdr) {
      // Strip any leading triangles/emojis on parent *sc - sistar company utility link
      var utilLinks = hdr.querySelectorAll('a[href*="sistarcompany.com"]');
      for (var u = 0; u < utilLinks.length; u++) {
        var ul = utilLinks[u];
        if (!ul.classList.contains("sc-clean-brand-link") && ul.children.length === 0) {
          var cleanTxt = (ul.textContent || "").replace(/^[\uD800-\uDBFF][\uDC00-\uDFFF]\s*|^[▲🔺🔸🔹▫️•■●◆]+\s*/g, "").trim();
          if (cleanTxt) ul.textContent = cleanTxt;
        }
      }

      // Locate primary home brand link in Tier 2 (excluding 'Beranda / Home' menu item inside nav ul/links)
      var brandCandidates = hdr.querySelectorAll('a.sc-brand, a[class*="brand"], a[class*="logo"], a[href="index.html"], a[href="./index.html"], a[href="./"]');
      var brandEl = null;
      for (var i = 0; i < brandCandidates.length; i++) {
        var c = brandCandidates[i];
        if (c.closest("ul, .sc-nav-links, .sc-dropdown-menu, [class*='dropdown']")) continue;
        // Skip utility bar link pointing externally
        var href = (c.getAttribute("href") || "").toLowerCase();
        if (href.indexOf("http") === 0 && href.indexOf("pt-sistar-indonesia") === -1) continue;
        // Skip 'Beranda' menu link if it sits inside <nav> alongside profil.html
        if (c.parentElement && c.parentElement.querySelector('a[href*="profil.html"]') && !/brand|logo/i.test(c.className)) continue;
        brandEl = c;
        break;
      }

      if (brandEl && brandEl.getAttribute("data-psi-clean") !== "1") {
        brandEl.classList.add("sc-clean-brand-link");
        brandEl.innerHTML = getPsiBrandHtml();
        brandEl.setAttribute("data-psi-clean", "1");

        var par = brandEl.parentElement;
        if (par && par.tagName !== "HEADER" && par.tagName !== "NAV" && !par.querySelector('a[href*="profil.html"]')) {
          for (var s = 0; s < par.children.length; s++) {
            var sib = par.children[s];
            if (sib !== brandEl && sib.tagName !== "NAV" && !sib.querySelector("nav, ul, button, a[href*='profil']")) {
              sib.style.display = "none";
            }
          }
        }
      }
    }

    // 2) Clean Footer Brand Wordmark
    var ftr = document.querySelector("footer, .sc-footer, #sc-mpa-footer");
    if (ftr) {
      var fBrand = ftr.querySelector('a.sc-brand, a[class*="brand"], a[class*="logo"], .sc-footer-brand, .ftr-brand');
      if (fBrand && fBrand.getAttribute("data-psi-clean") !== "1") {
        if (fBrand.tagName === "A") {
          fBrand.classList.add("sc-clean-brand-link");
          fBrand.innerHTML = getPsiBrandHtml();
        } else {
          fBrand.innerHTML = '<a href="index.html" class="sc-clean-brand-link">' + getPsiBrandHtml() + '</a>';
        }
        fBrand.setAttribute("data-psi-clean", "1");
      }
    }

    // 3) Harmonize any remaining dark emerald/slate sections, hero banners, or cards in <main>
    var mainRoot = document.querySelector("main") || document.body;
    if (mainRoot && !document.body.classList.contains("present-mode")) {
      var nodes = mainRoot.querySelectorAll("header, section, article, aside, div, th, tr");
      for (var n = 0; n < nodes.length; n++) {
        var el = nodes[n];
        if (el.closest("svg, .deck-slide, footer, .sc-footer")) continue;
        if (hdr && hdr.contains(el)) continue;
        if (el.tagName === "A" || el.tagName === "BUTTON") continue;
        // Preserve small inline status/category pills
        if (el.offsetWidth > 0 && el.offsetWidth < 230 && el.offsetHeight < 50) continue;
        // Preserve image-caption overlay ribbons inside <figure> if small
        if (el.closest("figure") && el.offsetHeight > 0 && el.offsetHeight < 70) continue;

        var cs = window.getComputedStyle(el);
        var bgRgb = parseRgb(cs.backgroundColor);
        var bgImg = cs.backgroundImage || "";
        var hasDarkGrad = bgImg !== "none" && /rgb\(\s*(?:3|5|7|8|9|11|13|15|19|22|30)\s*,\s*(?:15|21|23|27|31|38|41|55|61|86)/.test(bgImg);

        if (isDarkRgb(bgRgb) || hasDarkGrad) {
          var isWide = (el.tagName === "SECTION" || el.tagName === "HEADER" || el.offsetWidth > 680);
          el.style.setProperty("background", isWide ? HERO_GRAD : CARD_SOFT, "important");
          el.style.setProperty("border-color", BORDER_C, "important");
          el.style.setProperty("color", "#0F172A", "important");

          var desc = el.querySelectorAll("*");
          for (var d = 0; d < desc.length; d++) {
            var kd = desc[d];
            if (kd.closest("svg")) continue;
            if (kd.classList.contains("wm-orange") || kd.classList.contains("wm-sky")) continue;
            var kcs = window.getComputedStyle(kd);
            var kBg = parseRgb(kcs.backgroundColor);

            // Preserve crisp white text on medium-emerald/gold CTA buttons
            if ((kd.tagName === "A" || kd.tagName === "BUTTON") && kBg && !isDarkRgb(kBg) && !isLightRgb(kBg)) {
              continue;
            }
            if (isDarkRgb(kBg)) {
              kd.style.setProperty("background", "#FFFFFF", "important");
              kd.style.setProperty("border-color", BORDER_C, "important");
            }
            var kFg = parseRgb(kcs.color);
            if (isLightRgb(kFg)) {
              var isHead = /^H[1-6]$/.test(kd.tagName) || kd.tagName === "STRONG" || kd.tagName === "TH";
              kd.style.setProperty("color", isHead ? "#0F172A" : "#334155", "important");
            }
          }
        }
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyPsiBrandingAndDaylight);
  } else {
    applyPsiBrandingAndDaylight();
  }
  window.addEventListener("load", applyPsiBrandingAndDaylight);

  // Re-apply cleanly if header is mounted/updated asynchronously
  var rootObs = document.documentElement || document.body;
  if (window.MutationObserver && rootObs) {
    var _busy = false;
    var obs = new MutationObserver(function() {
      if (_busy) return;
      var h = document.querySelector("header, .sc-header, #sc-mpa-header");
      if (h && !h.querySelector('[data-psi-clean="1"]')) {
        _busy = true;
        try { applyPsiBrandingAndDaylight(); } finally { _busy = false; }
      }
    });
    obs.observe(rootObs, { childList: true, subtree: true });
  }
})();
/* === SC_PSI_CLEAN_BRAND_AND_DAYLIGHT_END === */
