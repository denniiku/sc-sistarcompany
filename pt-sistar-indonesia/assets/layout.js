(function() {
  const currentFile = (window.location.pathname.split('/').pop() || 'https://sistar-medix.sistarcompany.com/').toLowerCase();
  const brochureFiles = ['brochure.html','brochure-shampoo.html','brochure-ayurvedic.html','brochure-vetrx.html'];
  function isActive(files) { return files.includes(currentFile) ? 'active' : ''; }

  window.toggleTopBrochureMenu = function(e) {
    if (e) { e.preventDefault(); e.stopPropagation(); }
    const wrap = document.getElementById('topBrochureWrap');
    if (wrap) wrap.classList.toggle('open');
  };

  document.addEventListener('click', (e) => {
    const wrap = document.getElementById('topBrochureWrap');
    if (wrap && !wrap.contains(e.target)) wrap.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const wrap = document.getElementById('topBrochureWrap');
      if (wrap) wrap.classList.remove('open');
    }
  });

  const headerHtml = `
  <header class="site-header">
    <div class="utility-bar">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <div class="flex items-center gap-2.5 sm:gap-3.5 text-[11px] sm:text-xs overflow-x-auto no-scrollbar whitespace-nowrap">
          <a href="https://sistarcompany.com" target="_blank" rel="noopener" class="text-slate-200 hover:text-white font-semibold tracking-wide no-underline notranslate" translate="no">*SC - SISTAR COMPANY</a>
          <span class="text-slate-600">|</span>
          <a href="https://sistarcompany.com/sistar-bh-korea/" class="text-amber-300 hover:text-white font-mono-tech text-[10.5px] sm:text-[11px] font-semibold no-underline" data-i18n="util.sbhk.clean">Manufacturer: SISTAR BH Korea (25+ Yr IVD &amp; Medical Device)</a>
        </div>

        <div class="flex items-center gap-2 ml-auto">
          <!-- Clickable 4-Menu Integrated Brochure Dropdown -->
          <div id="topBrochureWrap" class="top-brochure-wrap">
            <button type="button" class="top-brochure-btn" onclick="toggleTopBrochureMenu(event)" aria-expanded="false">
              <span data-i18n="util.brochure">Integrated Brochure</span>
              <span class="text-[10px]">&#9662;</span>
            </button>
            <div class="top-brochure-menu" role="menu">
              <a href="https://sistar-medix.sistarcompany.com/brochure-shampoo.html" class="top-brochure-item">
                <span class="top-brochure-kicker text-[#0F766E]">SLIDE DECK 01 // 17 KOREAN ODM SKUs</span>
                <span class="top-brochure-title notranslate">Therapeutic Shampoo Line</span>
              </a>
              <a href="https://sistar-medix.sistarcompany.com/brochure-ayurvedic.html" class="top-brochure-item">
                <span class="top-brochure-kicker text-[#8C5A1B]">SLIDE DECK 02 // 10 PHYTOGENIC SKUs</span>
                <span class="top-brochure-title notranslate">Ayurvedic Therapy;</span>
              </a>
              <a href="https://sistar-medix.sistarcompany.com/brochure-vetrx.html" class="top-brochure-item">
                <span class="top-brochure-kicker text-[#1D4ED8]">SLIDE DECK 03 // 11 CLINIC OTIC &amp; PHARMA</span>
                <span class="top-brochure-title notranslate">Vet Rx;</span>
              </a>
              <a href="https://sistar-medix.sistarcompany.com/brochure.html" class="top-brochure-item bg-[#F8FAFC]">
                <span class="top-brochure-kicker text-[#0B1F3A]">SLIDE DECK 04 // MASTER GROUP &amp; 38 SKUs</span>
                <span class="top-brochure-title notranslate">SISTAR MedIX;</span>
              </a>
            </div>
          </div>

          <div class="flex items-center gap-0.5 sm:gap-1 notranslate" translate="no" role="group" aria-label="Language Switcher">
            <button type="button" class="lang-btn active" data-lang="en" onclick="applyLanguage('en', true)">EN</button>
            <button type="button" class="lang-btn" data-lang="kr" onclick="applyLanguage('kr', true)">KR</button>
            <button type="button" class="lang-btn" data-lang="id" onclick="applyLanguage('id', true)">IND</button>
            <button type="button" class="lang-btn" data-lang="vn" onclick="applyLanguage('vn', true)">VN</button>
            <button type="button" class="lang-btn" data-lang="cn" onclick="applyLanguage('cn', true)">CHN</button>
            <button type="button" class="lang-btn" data-lang="jp" onclick="applyLanguage('jp', true)">JPN</button>
          </div>
        </div>
      </div>
    </div>

    <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between min-h-[58px] sm:min-h-[72px] gap-3">
        <a href="https://sistar-medix.sistarcompany.com/" class="no-underline py-1.5 flex flex-col min-w-0 flex-shrink-0">
          <div class="flex items-baseline gap-2 notranslate" translate="no">
            <span class="text-lg sm:text-2xl font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap">SISTAR <span class="text-[#0F766E]">MedIX</span></span>
            <span class="hidden sm:inline font-mono-tech text-[10.5px] font-semibold text-slate-500 border-l border-slate-300 pl-2 whitespace-nowrap">*SC - SISTAR COMPANY</span>
          </div>
          <span class="text-[9.5px] sm:text-[10.5px] font-medium tracking-wider uppercase text-slate-500 truncate" data-i18n="brand.slogan">Veterinary Clinic Exclusive Healthcare</span>
        </a>

        <nav class="hidden xl:flex items-center space-x-2" aria-label="Main Navigation">
          <div class="nav-item">
            <a href="https://sistar-medix.sistarcompany.com/company.html" class="nav-link !px-3 !text-[13px] ${isActive(['company.html','https://sistarcompany.com/sistar-bh-korea/','https://sistarcompany.com/pt-sistar-indonesia/'])}" data-i18n="nav.company">COMPANY</a>
            <div class="dropdown-panel">
              <a href="https://sistar-medix.sistarcompany.com/company.html" class="dropdown-link"><span class="dropdown-code">CORP-01 // HEADQUARTERS</span><span>Corporate Overview &amp; CEO Message</span></a>
              <a href="https://sistarcompany.com/sistar-bh-korea/" class="dropdown-link bg-[#F0FDFA]"><span class="dropdown-code text-[#0F766E] font-bold">CORP-02 // MANUFACTURER</span><span class="font-bold text-[#0B1F3A]">SISTAR BH Korea (Korea &amp; Vietnam DFU Plants)</span></a>
              <a href="https://sistarcompany.com/pt-sistar-indonesia/" class="dropdown-link bg-[#FDF8F0]"><span class="dropdown-code text-[#B45309] font-bold">CORP-03 // ASEAN HUB</span><span class="font-bold text-[#0B1F3A]">PT. SISTAR Indonesia (5 Cold Hubs &amp; 9 Divisions)</span></a>
              <a href="https://sistar-medix.sistarcompany.com/company.html#network" class="dropdown-link"><span class="dropdown-code">CORP-04 // GLOBAL MESH</span><span>Global Export Network &amp; *SC Ecosystem</span></a>
            </div>
          </div>

          <div class="nav-item">
            <a href="https://sistar-medix.sistarcompany.com/rnd.html" class="nav-link !px-3 !text-[13px] ${isActive(['rnd.html','research.html'])}" data-i18n="nav.science">R&amp;D &amp; SCIENCE</a>
            <div class="dropdown-panel">
              <a href="https://sistar-medix.sistarcompany.com/rnd.html" class="dropdown-link"><span class="dropdown-code text-[#0F766E] font-bold">LAB-01 // DERMATOLOGY R&amp;D</span><span class="font-semibold text-[#0B1F3A]">Korean Dermatology, CHX Stabilization &amp; PIC Tech</span></a>
              <a href="https://sistar-medix.sistarcompany.com/research.html" class="dropdown-link"><span class="dropdown-code text-[#1E4D3B] font-bold">LAB-02 // PHYTOGENIC RESEARCH</span><span class="font-semibold text-[#0B1F3A]">6 Phytogenic Divisions, Fingerprinting &amp; 22+ Patents</span></a>
              <a href="https://sistar-medix.sistarcompany.com/rnd.html#evidence" class="dropdown-link"><span class="dropdown-code">LAB-03 // CLINICAL PROOF</span><span>4-Week University Clinical Trial &amp; Draize Safety</span></a>
              <a href="https://sistar-medix.sistarcompany.com/rnd.html#quality" class="dropdown-link"><span class="dropdown-code">LAB-04 // KVGMP COA</span><span>16-Parameter HPLC &amp; WHO Release Standards</span></a>
            </div>
          </div>

          <div class="nav-item">
            <a href="https://sistar-medix.sistarcompany.com/brands.html" class="nav-link !px-3 !text-[13px] ${isActive(['brands.html'])}" data-i18n="nav.policy">CLINIC POLICY</a>
            <div class="dropdown-panel">
              <a href="https://sistar-medix.sistarcompany.com/brands.html#policy" class="dropdown-link"><span class="dropdown-code">GOV-01 // EXCLUSIVITY</span><span>100% Veterinary Clinic-Exclusive Dispensary Policy</span></a>
              <a href="https://sistar-medix.sistarcompany.com/brands.html#policy" class="dropdown-link"><span class="dropdown-code">GOV-02 // ECONOMICS</span><span>45%–52% Protected Channel Margin Architecture</span></a>
              <a href="https://sistar-medix.sistarcompany.com/brands.html" class="dropdown-link"><span class="dropdown-code">GOV-03 // SEGMENTATION</span><span>MedIX (Vet Exclusive) vs. SISPET (Retail) Separation</span></a>
            </div>
          </div>

          <div class="nav-item">
            <a href="https://sistar-medix.sistarcompany.com/products.html" class="nav-link !px-3 !text-[13px] ${isActive(['products.html','clinical-edition.html','botanical-edition.html','ayurvedic-therapy.html','vet-pharma.html','trading.html','product-detail.html'])}" data-i18n="nav.products">PRODUCTS</a>
            <div class="dropdown-panel" style="min-width:305px;">
              <a href="https://sistar-medix.sistarcompany.com/products.html" class="dropdown-link bg-[#F8FAFC]"><span class="dropdown-code font-bold text-[#0B1F3A]">MASTER DIRECTORY (38 SKUs)</span><span class="font-bold text-[#0B1F3A]">All 38 Formulations &amp; Vet Indication Selector</span></a>
              <a href="https://sistar-medix.sistarcompany.com/clinical-edition.html" class="dropdown-link"><span class="dropdown-code text-[#0F766E] font-bold">TRACK 01 // MEDICATED (7 SKUs)</span><span><strong class="notranslate">Clinical Edition;</strong> Rainbow 7-Way Shampoos</span></a>
              <a href="https://sistar-medix.sistarcompany.com/botanical-edition.html" class="dropdown-link"><span class="dropdown-code text-[#2E6455] font-bold">TRACK 02 // HERBAL CARE (10 SKUs)</span><span><strong class="notranslate">Botanical Edition;</strong> EWG &amp; 5-Free Herbal Line</span></a>
              <a href="https://sistar-medix.sistarcompany.com/ayurvedic-therapy.html" class="dropdown-link"><span class="dropdown-code text-[#8C5A1B] font-bold">TRACK 03 // PHYTOGENIC (10 SKUs)</span><span><strong class="notranslate">Ayurvedic Therapy;</strong> Oral Syrups &amp; Sprays</span></a>
              <a href="https://sistar-medix.sistarcompany.com/vet-pharma.html" class="dropdown-link"><span class="dropdown-code text-[#1D4ED8] font-bold">TRACK 04 // PHARMA &amp; OTIC (11 SKUs)</span><span><strong class="notranslate">VetRx &amp; Otic;</strong> Biofilm Ear Care &amp; KVGMP Rx</span></a>
              <a href="https://sistar-medix.sistarcompany.com/trading.html" class="dropdown-link"><span class="dropdown-code">SPECIALTY &amp; USPTO PATENT</span><span>Rx Diets &amp; US8062902B2 Diagnostic Cat Litter</span></a>
            </div>
          </div>

          <div class="nav-item">
            <a href="https://sistar-medix.sistarcompany.com/odm.html" class="nav-link !px-3 !text-[13px] ${isActive(['odm.html', ...brochureFiles])}" data-i18n="nav.odm">GLOBAL ODM</a>
            <div class="dropdown-panel" style="min-width:295px;">
              <a href="https://sistar-medix.sistarcompany.com/odm.html#process" class="dropdown-link"><span class="dropdown-code">ODM-01 // PIPELINE</span><span>6-Step Korean KVGMP ODM &amp; Container Planner</span></a>
              <a href="https://sistar-medix.sistarcompany.com/odm.html#specimens" class="dropdown-link"><span class="dropdown-code">ODM-02 // US &amp; GLOBAL REG</span><span>Fast-Track vs. Rx Regulatory, Specimens &amp; FAQ</span></a>
              <a href="https://sistar-medix.sistarcompany.com/brochure-shampoo.html" class="dropdown-link bg-[#F0FDFA]"><span class="dropdown-code text-[#0F766E] font-bold">BROCHURE 01 // SHAMPOO</span><span class="font-bold text-[#0B1F3A]">Therapeutic Shampoo Line (Slide Deck)</span></a>
              <a href="https://sistar-medix.sistarcompany.com/brochure-ayurvedic.html" class="dropdown-link bg-[#FDF8F0]"><span class="dropdown-code text-[#8C5A1B] font-bold">BROCHURE 02 // AYURVEDIC</span><span class="font-bold text-[#0B1F3A]">Ayurvedic Therapy; (Slide Deck)</span></a>
              <a href="https://sistar-medix.sistarcompany.com/brochure-vetrx.html" class="dropdown-link bg-[#EFF6FF]"><span class="dropdown-code text-[#1D4ED8] font-bold">BROCHURE 03 // VET RX</span><span class="font-bold text-[#0B1F3A]">Vet Rx; (Slide Deck)</span></a>
              <a href="https://sistar-medix.sistarcompany.com/brochure.html" class="dropdown-link bg-[#F8FAFC]"><span class="dropdown-code text-[#0B1F3A] font-bold">BROCHURE 04 // MASTER</span><span class="font-bold text-[#0B1F3A]">SISTAR MedIX; Integrated Deck</span></a>
            </div>
          </div>

          <div class="nav-item">
            <a href="https://sistar-medix.sistarcompany.com/contact.html" class="nav-link !px-3 !text-[13px] ${isActive(['contact.html'])}" data-i18n="nav.contact">CONTACT</a>
          </div>
        </nav>

        <div class="flex items-center gap-2 flex-shrink-0">
          <a href="./contact.html?kit=master-sample-box#preorder" class="hidden sm:inline-flex btn-primary-clinical !py-2 !px-3.5 !text-xs whitespace-nowrap" data-i18n="nav.cta">Sample / MOQ</a>
          <button type="button" id="mobileMenuBtn" class="xl:hidden p-2 border border-slate-300 rounded-sm text-[#0B1F3A] bg-white" aria-label="Toggle Menu">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
        </div>
      </div>
    </div>

    <div id="mobileNavPanel" class="hidden xl:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 max-h-[82vh] overflow-y-auto shadow-xl space-y-3">
      <div class="p-2.5 bg-[#0B1F3A] text-white space-y-1.5">
        <div class="font-mono-tech text-[10px] text-teal-300 font-bold">INTEGRATED SLIDE BROCHURES (4 DECKS)</div>
        <div class="grid grid-cols-2 gap-1.5 text-[11px] font-bold">
          <a href="https://sistar-medix.sistarcompany.com/brochure-shampoo.html" class="p-2 bg-slate-800 text-teal-200 no-underline">1. Therapeutic Shampoo</a>
          <a href="https://sistar-medix.sistarcompany.com/brochure-ayurvedic.html" class="p-2 bg-slate-800 text-amber-200 no-underline">2. Ayurvedic Therapy;</a>
          <a href="https://sistar-medix.sistarcompany.com/brochure-vetrx.html" class="p-2 bg-slate-800 text-blue-200 no-underline">3. Vet Rx;</a>
          <a href="https://sistar-medix.sistarcompany.com/brochure.html" class="p-2 bg-[#0F766E] text-white no-underline">4. SISTAR MedIX;</a>
        </div>
      </div>
      <div class="grid grid-cols-2 gap-2 text-xs font-semibold">
        <a href="https://sistar-medix.sistarcompany.com/company.html" class="p-2.5 border border-slate-200 bg-[#F8FAFC] text-[#0B1F3A] no-underline">COMPANY</a>
        <a href="https://sistarcompany.com/sistar-bh-korea/" class="p-2.5 border border-teal-400 bg-[#F0FDFA] text-[#0B1F3A] no-underline font-bold">SISTAR BH KOREA</a>
        <a href="https://sistarcompany.com/pt-sistar-indonesia/" class="p-2.5 border border-amber-400 bg-[#FDF8F0] text-[#8C5A1B] no-underline font-bold">PT. SISTAR INDONESIA</a>
        <a href="https://sistar-medix.sistarcompany.com/rnd.html" class="p-2.5 border border-slate-200 bg-[#F8FAFC] text-[#0B1F3A] no-underline">DERMATOLOGY R&amp;D</a>
        <a href="https://sistar-medix.sistarcompany.com/research.html" class="p-2.5 border border-emerald-300 bg-[#F2F8F6] text-[#1E4D3B] no-underline">PHYTOGENIC RESEARCH</a>
        <a href="https://sistar-medix.sistarcompany.com/brands.html" class="p-2.5 border border-slate-200 bg-[#F8FAFC] text-[#0B1F3A] no-underline">CLINIC POLICY</a>
        <a href="https://sistar-medix.sistarcompany.com/products.html" class="p-2.5 border border-slate-300 bg-white text-[#0B1F3A] no-underline font-bold">ALL 38 PRODUCTS</a>
        <a href="https://sistar-medix.sistarcompany.com/odm.html" class="p-2.5 border border-slate-200 bg-[#F8FAFC] text-[#0B1F3A] no-underline">GLOBAL ODM</a>
      </div>
      <a href="./contact.html?kit=master-sample-box#preorder" class="btn-primary-clinical w-full text-center">Request DHL/FedEx Master Sample Box</a>
    </div>
  </header>`;

  const footerHtml = `
  <footer class="bg-[#0B1F3A] text-slate-300 border-t border-slate-800 no-print pb-16 sm:pb-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 pb-10 border-b border-slate-800">
        <div class="sm:col-span-2 lg:col-span-4 space-y-3">
          <div class="text-xl font-bold text-white tracking-tight notranslate" translate="no">SISTAR <span class="text-teal-400">MedIX</span></div>
          <div class="font-mono-tech text-xs text-slate-400 notranslate" translate="no">*SC - SISTAR COMPANY | In association with SISTAR BH Korea</div>
          <p class="text-xs text-slate-400 leading-relaxed pt-1 m-0">
            25+ Year IVD, Medical Device &amp; GMP Bio-Healthcare Manufacturing Lineage, 20-Year Companion Animal Track Record, and 70-Year Phytogenic Research Alliance. Supplying 38 Clinic-Exclusive Formulations Worldwide.
          </p>
          <div class="text-[11px] font-mono-tech text-slate-400 pt-1">Korean HQ: Giheung-gu, Yongin-si, Gyeonggi-do, Republic of Korea</div>
        </div>

        <div class="lg:col-span-2 space-y-2 text-xs">
          <div class="font-mono-tech text-[11px] font-semibold text-white uppercase tracking-wider mb-2.5">Corporate &amp; R&amp;D</div>
          <a href="https://sistar-medix.sistarcompany.com/company.html" class="block text-slate-400 hover:text-white no-underline py-0.5">Company &amp; CEO Message</a>
          <a href="https://sistarcompany.com/sistar-bh-korea/" class="block text-amber-300 hover:text-white no-underline py-0.5 font-semibold">Manufacturer: SISTAR BH Korea</a>
          <a href="https://sistarcompany.com/pt-sistar-indonesia/" class="block text-emerald-300 hover:text-white no-underline py-0.5 font-semibold">ASEAN Hub: PT. SISTAR Indonesia</a>
          <a href="https://sistar-medix.sistarcompany.com/rnd.html" class="block text-slate-400 hover:text-white no-underline py-0.5">Dermatology R&amp;D &amp; COA</a>
          <a href="https://sistar-medix.sistarcompany.com/research.html" class="block text-teal-300 hover:text-white no-underline py-0.5">Phytogenic Research (6 Depts)</a>
        </div>

        <div class="lg:col-span-3 space-y-2 text-xs">
          <div class="font-mono-tech text-[11px] font-semibold text-white uppercase tracking-wider mb-2.5">4 Slide-Deck Brochures</div>
          <a href="https://sistar-medix.sistarcompany.com/brochure-shampoo.html" class="block text-teal-300 hover:text-white no-underline py-0.5 font-semibold">01. Therapeutic Shampoo Line</a>
          <a href="https://sistar-medix.sistarcompany.com/brochure-ayurvedic.html" class="block text-amber-300 hover:text-white no-underline py-0.5 font-semibold">02. Ayurvedic Therapy;</a>
          <a href="https://sistar-medix.sistarcompany.com/brochure-vetrx.html" class="block text-blue-300 hover:text-white no-underline py-0.5 font-semibold">03. Vet Rx;</a>
          <a href="https://sistar-medix.sistarcompany.com/brochure.html" class="block text-white hover:text-teal-300 no-underline py-0.5 font-bold">04. SISTAR MedIX; (Master Deck)</a>
          <a href="https://sistar-medix.sistarcompany.com/products.html" class="block text-slate-400 hover:text-white no-underline py-0.5">All 38 Formulations Catalog</a>
        </div>

        <div class="sm:col-span-2 lg:col-span-3 space-y-2 text-xs break-words">
          <div class="font-mono-tech text-[11px] font-semibold text-white uppercase tracking-wider mb-2.5">Global B2B Export Desk</div>
          <div class="text-slate-300 font-semibold notranslate" translate="no">CEO: Dennii Ku</div>
          <div class="font-mono-tech text-slate-400 notranslate" translate="no">MedIX: <a href="mailto:sistar-medix@sistarcompany.com" class="text-teal-300 hover:underline">sistar-medix@sistarcompany.com</a></div>
          <div class="font-mono-tech text-slate-400 notranslate" translate="no">CEO: <a href="mailto:denniiku@sistarcompany.com" class="text-slate-200 hover:underline">denniiku@sistarcompany.com</a></div>
          <div class="font-mono-tech text-slate-400 notranslate" translate="no">WhatsApp: <a href="tel:+821028400485" class="text-slate-200 hover:underline">+82 10 2840 0485</a></div>
        </div>
      </div>

      <div class="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-slate-500">
        <p class="max-w-3xl m-0">VETERINARY PROFESSIONAL NOTICE: SISTAR MedIX formulations are developed strictly for veterinary hospital dispensing and authorized veterinary distribution.</p>
        <div class="font-mono-tech whitespace-nowrap notranslate" translate="no">&copy; 2026 SISTAR MedIX, *SC - SISTAR COMPANY. All Rights Reserved.</div>
      </div>
    </div>
  </footer>

  <div class="floating-sample-dock no-print" aria-label="B2B Quick Actions">
    <a href="https://sistar-medix.sistarcompany.com/brochure-shampoo.html" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-600 font-mono-tech text-[11px] font-semibold no-underline whitespace-nowrap">
      [Slides] 4 Brochures
    </a>
    <a href="./contact.html?kit=master-sample-box#preorder" class="px-3.5 py-1.5 bg-[#0F766E] hover:bg-[#14B8A6] text-white font-mono-tech text-[11px] font-bold no-underline whitespace-nowrap">
      Request DHL/FedEx Sample Box
    </a>
  </div>`;

  function syncFixedHeaderOffset() {
    const headerSlot = document.getElementById('site-header-slot');
    if (headerSlot && headerSlot.offsetHeight > 0) document.body.style.paddingTop = headerSlot.offsetHeight + 'px';
  }

  function mountCorporateShell() {
    const headerSlot = document.getElementById('site-header-slot');
    const footerSlot = document.getElementById('site-footer-slot');
    if (headerSlot && !headerSlot.innerHTML.trim()) {
      headerSlot.innerHTML = headerHtml;
      const btn = document.getElementById('mobileMenuBtn');
      const panel = document.getElementById('mobileNavPanel');
      if (btn && panel) {
        btn.addEventListener('click', () => { panel.classList.toggle('hidden'); syncFixedHeaderOffset(); });
        panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => panel.classList.add('hidden')));
      }
      if (window.ResizeObserver) new ResizeObserver(syncFixedHeaderOffset).observe(headerSlot);
      window.addEventListener('resize', syncFixedHeaderOffset);
    }
    if (footerSlot && !footerSlot.innerHTML.trim()) footerSlot.innerHTML = footerHtml;
    if (window.applyLanguage && window.getSavedLang) window.applyLanguage(window.getSavedLang(), false);
    syncFixedHeaderOffset();
  }

  mountCorporateShell();
  document.addEventListener('DOMContentLoaded', mountCorporateShell);
})();