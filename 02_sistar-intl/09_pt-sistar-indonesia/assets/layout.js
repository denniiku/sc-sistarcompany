(function() {
  const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  function isActive(files) { return files.includes(currentFile) ? 'active' : ''; }

  const headerHtml = `
  <header class="site-header">
    <div class="utility-bar">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-1.5 sm:py-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div class="flex items-center gap-2.5 sm:gap-3.5 text-[11px] sm:text-xs overflow-x-auto no-scrollbar whitespace-nowrap">
          <a href="https://sistarcompany.com" target="_blank" rel="noopener" class="text-slate-200 hover:text-white font-semibold tracking-wide no-underline notranslate" translate="no">*SC - SISTAR COMPANY</a>
          <span class="text-slate-600">|</span>
          <a href="./sistar-bh-korea.html" class="text-amber-300 hover:text-white font-mono-tech text-[10.5px] sm:text-[11px] font-semibold no-underline" data-i18n="util.sbhk.clean">Manufacturer: SISTAR BH Korea (25+ Yr IVD &amp; Medical Device)</a>
          <span class="hidden md:inline text-slate-600">|</span>
          <a href="./pt-sistar-indonesia.html" class="hidden md:inline text-emerald-300 hover:text-white font-mono-tech text-[10.5px] sm:text-[11px] font-semibold no-underline" data-i18n="util.ptsci.clean">ASEAN Network: PT. SISTAR Indonesia</a>
        </div>
        <div class="flex items-center gap-2 ml-auto">
          <a href="./brochure.html" class="hidden md:inline-block text-[11px] font-mono-tech text-teal-200 hover:text-white border border-teal-600 bg-slate-900/60 px-2.5 py-0.5 rounded-sm no-underline" data-i18n="util.brochure">Presentation Brochure (PDF)</a>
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
        <a href="./index.html" class="no-underline py-1.5 flex flex-col min-w-0 flex-shrink-0">
          <div class="flex items-baseline gap-2 notranslate" translate="no">
            <span class="text-lg sm:text-2xl font-bold tracking-tight text-[#0B1F3A] whitespace-nowrap">SISTAR <span class="text-[#0F766E]">MedIX</span></span>
            <span class="hidden sm:inline font-mono-tech text-[10.5px] font-semibold text-slate-500 border-l border-slate-300 pl-2 whitespace-nowrap">*SC - SISTAR COMPANY</span>
          </div>
          <span class="text-[9.5px] sm:text-[10.5px] font-medium tracking-wider uppercase text-slate-500 truncate" data-i18n="brand.slogan">Veterinary Clinic Exclusive Healthcare</span>
        </a>

        <!-- Clean 6-Category Non-Overlapping Pharmaceutical Navigation -->
        <nav class="hidden xl:flex items-center space-x-2" aria-label="Main Navigation">
          <!-- 1. COMPANY -->
          <div class="nav-item">
            <a href="./company.html" class="nav-link !px-3 !text-[13px] ${isActive(['company.html','sistar-bh-korea.html','pt-sistar-indonesia.html'])}" data-i18n="nav.company">COMPANY</a>
            <div class="dropdown-panel">
              <a href="./company.html" class="dropdown-link"><span class="dropdown-code">CORP-01 // HEADQUARTERS</span><span>Corporate Overview &amp; CEO Message</span></a>
              <a href="./sistar-bh-korea.html" class="dropdown-link bg-[#F0FDFA]"><span class="dropdown-code text-[#0F766E] font-bold">CORP-02 // MANUFACTURER</span><span class="font-bold text-[#0B1F3A]">SISTAR BH Korea (Korea &amp; Vietnam DFU Plants)</span></a>
              <a href="./pt-sistar-indonesia.html" class="dropdown-link bg-[#FDF8F0]"><span class="dropdown-code text-[#B45309] font-bold">CORP-03 // ASEAN HUB</span><span class="font-bold text-[#0B1F3A]">PT. SISTAR Indonesia (5 Cold Hubs &amp; 9 Divisions)</span></a>
              <a href="./company.html#network" class="dropdown-link"><span class="dropdown-code">CORP-04 // GLOBAL MESH</span><span>Global Export Network &amp; *SC Ecosystem</span></a>
            </div>
          </div>

          <!-- 2. R&D & SCIENCE (Unites Korean Dermatology R&D + Phytogenic Research cleanly) -->
          <div class="nav-item">
            <a href="./rnd.html" class="nav-link !px-3 !text-[13px] ${isActive(['rnd.html','research.html'])}" data-i18n="nav.science">R&amp;D &amp; SCIENCE</a>
            <div class="dropdown-panel">
              <a href="./rnd.html" class="dropdown-link"><span class="dropdown-code text-[#0F766E] font-bold">LAB-01 // DERMATOLOGY R&amp;D</span><span class="font-semibold text-[#0B1F3A]">Korean Dermatology, CHX Stabilization &amp; PIC Tech</span></a>
              <a href="./research.html" class="dropdown-link"><span class="dropdown-code text-[#1E4D3B] font-bold">LAB-02 // PHYTOGENIC RESEARCH</span><span class="font-semibold text-[#0B1F3A]">6 Phytogenic Divisions, Fingerprinting &amp; 22+ Patents</span></a>
              <a href="./rnd.html#evidence" class="dropdown-link"><span class="dropdown-code">LAB-03 // CLINICAL PROOF</span><span>4-Week University Clinical Trial &amp; Draize Safety</span></a>
              <a href="./rnd.html#quality" class="dropdown-link"><span class="dropdown-code">LAB-04 // KVGMP COA</span><span>16-Parameter HPLC &amp; WHO Release Standards</span></a>
            </div>
          </div>

          <!-- 3. CLINIC POLICY (Pure Channel Protection & Margin Economics — Zero Product Overlap) -->
          <div class="nav-item">
            <a href="./brands.html" class="nav-link !px-3 !text-[13px] ${isActive(['brands.html'])}" data-i18n="nav.policy">CLINIC POLICY</a>
            <div class="dropdown-panel">
              <a href="./brands.html#policy" class="dropdown-link"><span class="dropdown-code">GOV-01 // EXCLUSIVITY</span><span>100% Veterinary Clinic-Exclusive Dispensary Policy</span></a>
              <a href="./brands.html#policy" class="dropdown-link"><span class="dropdown-code">GOV-02 // ECONOMICS</span><span>45%–52% Protected Channel Margin Architecture</span></a>
              <a href="./brands.html" class="dropdown-link"><span class="dropdown-code">GOV-03 // SEGMENTATION</span><span>MedIX (Vet Exclusive) vs. SISPET (Retail) Separation</span></a>
            </div>
          </div>

          <!-- 4. PRODUCTS (All 4 Tracks Symmetrically Organized in One Place) -->
          <div class="nav-item">
            <a href="./products.html" class="nav-link !px-3 !text-[13px] ${isActive(['products.html','clinical-edition.html','botanical-edition.html','ayurvedic-therapy.html','vet-pharma.html','trading.html','product-detail.html'])}" data-i18n="nav.products">PRODUCTS</a>
            <div class="dropdown-panel" style="min-width:305px;">
              <a href="./products.html" class="dropdown-link bg-[#F8FAFC]"><span class="dropdown-code font-bold text-[#0B1F3A]">MASTER DIRECTORY (38 SKUs)</span><span class="font-bold text-[#0B1F3A]">All 38 Formulations &amp; Vet Indication Selector</span></a>
              <a href="./clinical-edition.html" class="dropdown-link"><span class="dropdown-code text-[#0F766E] font-bold">TRACK 01 // MEDICATED (7 SKUs)</span><span><strong class="notranslate">Clinical Edition;</strong> Rainbow 7-Way Shampoos</span></a>
              <a href="./botanical-edition.html" class="dropdown-link"><span class="dropdown-code text-[#2E6455] font-bold">TRACK 02 // HERBAL CARE (10 SKUs)</span><span><strong class="notranslate">Botanical Edition;</strong> EWG &amp; 5-Free Herbal Line</span></a>
              <a href="./ayurvedic-therapy.html" class="dropdown-link"><span class="dropdown-code text-[#8C5A1B] font-bold">TRACK 03 // PHYTOGENIC (10 SKUs)</span><span><strong class="notranslate">Ayurvedic Therapy;</strong> Oral Syrups &amp; Sprays</span></a>
              <a href="./vet-pharma.html" class="dropdown-link"><span class="dropdown-code text-[#1D4ED8] font-bold">TRACK 04 // PHARMA &amp; OTIC (11 SKUs)</span><span><strong class="notranslate">VetRx &amp; Otic;</strong> Biofilm Ear Care &amp; KVGMP Rx</span></a>
              <a href="./trading.html" class="dropdown-link"><span class="dropdown-code">SPECIALTY &amp; USPTO PATENT</span><span>Rx Diets &amp; US8062902B2 Diagnostic Cat Litter</span></a>
            </div>
          </div>

          <!-- 5. GLOBAL ODM -->
          <div class="nav-item">
            <a href="./odm.html" class="nav-link !px-3 !text-[13px] ${isActive(['odm.html','brochure.html'])}" data-i18n="nav.odm">GLOBAL ODM</a>
            <div class="dropdown-panel">
              <a href="./odm.html#process" class="dropdown-link"><span class="dropdown-code">ODM-01 // PIPELINE</span><span>6-Step Korean KVGMP ODM &amp; Container Planner</span></a>
              <a href="./odm.html#specimens" class="dropdown-link"><span class="dropdown-code">ODM-02 // US &amp; GLOBAL REG</span><span>Fast-Track vs. Rx Regulatory, Specimens &amp; FAQ</span></a>
              <a href="./brochure.html" class="dropdown-link bg-[#F0FDFA]"><span class="dropdown-code text-[#0F766E] font-bold">DOC-PDF // 16-PAGE DECK</span><span class="font-bold text-[#0B1F3A]">Executive Presentation &amp; Brochure (PDF)</span></a>
            </div>
          </div>

          <!-- 6. CONTACT -->
          <div class="nav-item">
            <a href="./contact.html" class="nav-link !px-3 !text-[13px] ${isActive(['contact.html'])}" data-i18n="nav.contact">CONTACT</a>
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
      <div class="grid grid-cols-2 gap-2 text-xs font-semibold">
        <a href="./company.html" class="p-2.5 border border-slate-200 bg-[#F8FAFC] text-[#0B1F3A] no-underline">COMPANY</a>
        <a href="./sistar-bh-korea.html" class="p-2.5 border border-teal-400 bg-[#F0FDFA] text-[#0B1F3A] no-underline font-bold">SISTAR BH KOREA</a>
        <a href="./pt-sistar-indonesia.html" class="p-2.5 border border-amber-400 bg-[#FDF8F0] text-[#8C5A1B] no-underline font-bold">PT. SISTAR INDONESIA</a>
        <a href="./rnd.html" class="p-2.5 border border-slate-200 bg-[#F8FAFC] text-[#0B1F3A] no-underline">DERMATOLOGY R&amp;D</a>
        <a href="./research.html" class="p-2.5 border border-emerald-300 bg-[#F2F8F6] text-[#1E4D3B] no-underline">PHYTOGENIC RESEARCH</a>
        <a href="./brands.html" class="p-2.5 border border-slate-200 bg-[#F8FAFC] text-[#0B1F3A] no-underline">CLINIC POLICY</a>
        <a href="./products.html" class="p-2.5 border border-slate-300 bg-white text-[#0B1F3A] no-underline font-bold">ALL 38 PRODUCTS</a>
        <a href="./clinical-edition.html" class="p-2.5 border border-teal-200 bg-[#F0FDFA] text-[#0F766E] no-underline notranslate">01. Clinical Edition; (7)</a>
        <a href="./botanical-edition.html" class="p-2.5 border border-emerald-200 bg-[#F2F8F6] text-[#2E6455] no-underline notranslate">02. Botanical Edition; (10)</a>
        <a href="./ayurvedic-therapy.html" class="p-2.5 border border-amber-300 bg-[#FDF8F0] text-[#8C5A1B] no-underline notranslate">03. Ayurvedic Therapy; (10)</a>
        <a href="./vet-pharma.html" class="p-2.5 border border-blue-300 bg-[#EFF6FF] text-[#1D4ED8] no-underline notranslate">04. VetRx &amp; Otic; (11)</a>
        <a href="./trading.html" class="p-2.5 border border-slate-200 bg-[#F8FAFC] text-slate-700 no-underline">Rx Diets &amp; Patent Litter</a>
        <a href="./odm.html" class="p-2.5 border border-slate-200 bg-[#F8FAFC] text-[#0B1F3A] no-underline">GLOBAL ODM</a>
        <a href="./brochure.html" class="p-2.5 border border-teal-500 bg-[#0B1F3A] text-teal-300 no-underline font-bold">16p Presentation PDF</a>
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
          <div class="text-[11px] font-mono-tech text-slate-400 pt-1">
            Korean HQ: Giheung-gu, Yongin-si, Gyeonggi-do, Republic of Korea
          </div>
          <div class="pt-1 flex flex-wrap gap-2 text-[11px] font-mono-tech notranslate" translate="no">
            <span class="px-2 py-1 bg-slate-900 border border-slate-700 text-teal-300">KVGMP / ISO 13485</span>
            <span class="px-2 py-1 bg-slate-900 border border-slate-700 text-amber-300">38 CLINIC SKUs</span>
            <span class="px-2 py-1 bg-slate-900 border border-slate-700 text-blue-300">USPTO PATENTED</span>
          </div>
        </div>

        <div class="lg:col-span-2 space-y-2 text-xs">
          <div class="font-mono-tech text-[11px] font-semibold text-white uppercase tracking-wider mb-2.5">Corporate &amp; Science</div>
          <a href="./company.html" class="block text-slate-400 hover:text-white no-underline py-0.5">Company &amp; CEO Message</a>
          <a href="./sistar-bh-korea.html" class="block text-amber-300 hover:text-white no-underline py-0.5 font-semibold">Manufacturer: SISTAR BH Korea</a>
          <a href="./pt-sistar-indonesia.html" class="block text-emerald-300 hover:text-white no-underline py-0.5 font-semibold">ASEAN Hub: PT. SISTAR Indonesia</a>
          <a href="./rnd.html" class="block text-slate-400 hover:text-white no-underline py-0.5">Dermatology R&amp;D &amp; COA</a>
          <a href="./research.html" class="block text-teal-300 hover:text-white no-underline py-0.5">Phytogenic Research (6 Depts)</a>
        </div>

        <div class="lg:col-span-3 space-y-2 text-xs">
          <div class="font-mono-tech text-[11px] font-semibold text-white uppercase tracking-wider mb-2.5">4 Clinical Product Tracks</div>
          <a href="./clinical-edition.html" class="block text-slate-300 hover:text-white no-underline py-0.5">01. <span class="notranslate">Clinical Edition;</span> (7 Medicated)</a>
          <a href="./botanical-edition.html" class="block text-slate-300 hover:text-white no-underline py-0.5">02. <span class="notranslate">Botanical Edition;</span> (10 Herbal)</a>
          <a href="./ayurvedic-therapy.html" class="block text-amber-300 hover:text-white no-underline py-0.5">03. <span class="notranslate">Ayurvedic Therapy;</span> (10 Syrups/Sprays)</a>
          <a href="./vet-pharma.html" class="block text-blue-300 hover:text-white no-underline py-0.5">04. <span class="notranslate">VetRx &amp; Otic;</span> (11 Pharma &amp; Ear)</a>
          <a href="./trading.html" class="block text-slate-400 hover:text-white no-underline py-0.5">Rx Diets &amp; USPTO Diagnostic Litter</a>
          <a href="./brochure.html" class="block text-teal-300 hover:text-white no-underline py-0.5 font-bold">16-Page Presentation Brochure (PDF)</a>
        </div>

        <div class="sm:col-span-2 lg:col-span-3 space-y-2 text-xs break-words">
          <div class="font-mono-tech text-[11px] font-semibold text-white uppercase tracking-wider mb-2.5">Global B2B Export Desk</div>
          <div class="text-slate-300 font-semibold notranslate" translate="no">CEO: Dennii Ku</div>
          <div class="font-mono-tech text-slate-400 notranslate" translate="no">MedIX: <a href="mailto:sistar-medix@sistarcompany.com" class="text-teal-300 hover:underline">sistar-medix@sistarcompany.com</a></div>
          <div class="font-mono-tech text-slate-400 notranslate" translate="no">CEO: <a href="mailto:denniiku@sistarcompany.com" class="text-slate-200 hover:underline">denniiku@sistarcompany.com</a></div>
          <div class="font-mono-tech text-slate-400 notranslate" translate="no">WhatsApp: <a href="tel:+821028400485" class="text-slate-200 hover:underline">+82 10 2840 0485</a></div>
          <div class="pt-2 space-y-1 border-t border-slate-800 mt-2">
            <a href="https://sistarcompany.com" target="_blank" rel="noopener" class="block text-slate-300 hover:text-white no-underline notranslate">Parent Corporate: sistarcompany.com</a>
          </div>
        </div>
      </div>

      <div class="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-slate-500">
        <p class="max-w-3xl m-0" data-i18n="footer.disclaimer">VETERINARY PROFESSIONAL NOTICE: SISTAR MedIX formulations are developed strictly for veterinary hospital dispensing and authorized veterinary distribution. Prescription &amp; pesticidal items are supplied subject to target-country regulatory registration.</p>
        <div class="font-mono-tech whitespace-nowrap notranslate" translate="no">&copy; 2026 SISTAR MedIX, *SC - SISTAR COMPANY. All Rights Reserved.</div>
      </div>
    </div>
  </footer>

  <div class="floating-sample-dock no-print" aria-label="B2B Quick Actions">
    <a href="./brochure.html" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-600 font-mono-tech text-[11px] font-semibold no-underline whitespace-nowrap">
      [PDF] 16p Presentation
    </a>
    <a href="./contact.html?kit=master-sample-box#preorder" class="px-3.5 py-1.5 bg-[#0F766E] hover:bg-[#14B8A6] text-white font-mono-tech text-[11px] font-bold no-underline whitespace-nowrap">
      Request DHL/FedEx Sample Box
    </a>
  </div>`;

  function syncFixedHeaderOffset() {
    const headerSlot = document.getElementById('site-header-slot');
    if (headerSlot && headerSlot.offsetHeight > 0) {
      document.body.style.paddingTop = headerSlot.offsetHeight + 'px';
    }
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