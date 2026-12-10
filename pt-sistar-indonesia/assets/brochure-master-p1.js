(function() {
  const FTR = '*SC - SISTAR COMPANY | Manufacturer: SISTAR BH Korea | CEO: Dennii Ku | sistar-medix@sistarcompany.com | +82 10 2840 0485';
  const TOTAL = 26;

  window.smxMasterPg = function(idAttr, accent, catTag, title, badge, body, num) {
    const idStr = idAttr ? ` id="${idAttr}"` : '';
    return `
    <article${idStr} class="deck-slide" style="--deck-accent:${accent};">
      <div class="slide-hdr">
        <div>
          <div class="font-mono-tech text-[10px] text-teal-300">${catTag}</div>
          <h2 class="text-base sm:text-[18.5px] font-bold m-0 leading-tight">${title}</h2>
        </div>
        <span class="font-mono-tech text-[10.5px] px-2.5 py-1 bg-[#132F54] border border-teal-400 font-bold whitespace-nowrap notranslate">${badge}</span>
      </div>
      <div class="slide-body text-[11px]">${body}</div>
      <div class="slide-ftr">
        <span class="notranslate">${FTR}</span>
        <span class="text-teal-300 font-bold">PAGE ${String(num).padStart(2,'0')} / ${TOTAL}</span>
      </div>
    </article>`;
  };

  window.buildMasterPages1To10 = function() {
    const pg = window.smxMasterPg;
    const out = [];

    // PAGE 01: Corporate Overview & Dual-Division Ecosystem
    out.push(pg('cat-corp', '#0F766E',
      'CATEGORY I // CORPORATE GOVERNANCE & DUAL-COMPANY ARCHITECTURE (1 OF 3)',
      'SISTAR MedIX — Corporate Profile, Korean Headquarters & Zero-Conflict Companion Ecosystem',
      'MASTER CORPORATE DOSSIER',
      `<div class="grid grid-cols-2 lg:grid-cols-5 gap-2.5 text-center bg-[#0B1F3A] text-white p-2.5 font-mono-tech">
        <div class="border-r border-slate-700"><strong class="text-base text-teal-300 block">25+ YRS</strong><span class="text-[9.5px] text-slate-300">IVD &amp; Med-Device Mfg</span></div>
        <div class="border-r border-slate-700"><strong class="text-base text-white block">20 YRS</strong><span class="text-[9.5px] text-slate-300">Companion Animal Track</span></div>
        <div class="border-r border-slate-700"><strong class="text-base text-amber-300 block">70+ YRS</strong><span class="text-[9.5px] text-slate-300">Phytogenic R&amp;D Lineage</span></div>
        <div class="border-r border-slate-700"><strong class="text-base text-teal-300 block">38 SKUs</strong><span class="text-[9.5px] text-slate-300">4 Clinic-Exclusive Tracks</span></div>
        <div><strong class="text-base text-emerald-300 block">8 BASES</strong><span class="text-[9.5px] text-slate-300">KR·ID·VN·SG·CN·JP·US·IN</span></div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 flex-1 items-stretch">
        <div class="lg:col-span-5 border border-slate-300 bg-[#F8FAFC] p-3 flex flex-col justify-between space-y-2">
          <div class="grid grid-cols-2 gap-2">
            <div><img src="./storage/corporate/hq-building-main.jpg?v=24" class="w-full h-24 object-cover border border-slate-300"><div class="font-mono-tech text-[8.8px] font-bold text-[#0B1F3A] pt-1">HQ Main Facade (Yongin, Korea)</div></div>
            <div><img src="./storage/corporate/hq-building-wing.jpg?v=24" class="w-full h-24 object-cover border border-slate-300"><div class="font-mono-tech text-[8.8px] font-bold text-[#0B1F3A] pt-1">HQ Global B2B Export Wing</div></div>
          </div>
          <table class="w-full text-left border-collapse bg-white border border-slate-200 text-[10px]">
            <tbody class="divide-y divide-slate-200">
              <tr><th class="p-1.5 bg-[#F8FAFC] w-1/3 border-r border-slate-200">Official Brand</th><td class="p-1.5 font-bold text-[#0B1F3A]">SISTAR MedIX, *SC - SISTAR COMPANY</td></tr>
              <tr><th class="p-1.5 bg-[#F8FAFC] border-r border-slate-200">Manufacturer</th><td class="p-1.5"><strong>SISTAR Bio Health Korea (SISTAR BH Korea)</strong></td></tr>
              <tr><th class="p-1.5 bg-[#F8FAFC] border-r border-slate-200">CEO / Korean HQ</th><td class="p-1.5"><strong>Dennii Ku</strong> | Giheung-gu, Yongin-si, Gyeonggi-do, Korea</td></tr>
              <tr><th class="p-1.5 bg-[#F8FAFC] border-r border-slate-200">Certifications</th><td class="p-1.5 font-mono-tech text-[9.2px]">KVGMP • CGMP • ISO 13485 • ISO 17025 • APQA CFS</td></tr>
              <tr><th class="p-1.5 bg-[#F8FAFC] border-r border-slate-200">Priority Markets</th><td class="p-1.5">United States, Japan, China, Indonesia, Vietnam, South Korea</td></tr>
            </tbody>
          </table>
        </div>
        <div class="lg:col-span-7 border border-slate-300 bg-white p-3 flex flex-col justify-between space-y-2">
          <div class="font-mono-tech text-[10.5px] font-bold text-[#0F766E]">ONE PARENT ENTERPRISE (*SC) — TWO SYNERGISTIC COMPANION ANIMAL COMPANIES</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-[10.5px]">
            <div class="border-2 border-[#0F766E] p-2.5 bg-[#F0FDFA] space-y-1">
              <span class="font-mono-tech text-[9px] px-1.5 py-0.5 bg-[#0B1F3A] text-teal-300 font-bold">COMPANY 01 • 100% VET CLINIC EXCLUSIVE</span>
              <div class="text-sm font-bold text-[#0B1F3A] notranslate">SISTAR MedIX (sistar-medix.sistarcompany.com)</div>
              <p class="m-0 text-slate-700 leading-snug">38 Hospital-Exclusive Formulations across <em>Clinical Edition;</em> (7), <em>Botanical Edition;</em> (10), <em>Ayurvedic Therapy;</em> (10), and <em>VetRx &amp; Otic;</em> (11) + USPTO Diagnostic Cat Litter &amp; Rx Diets.</p>
            </div>
            <div class="border border-[#2E6455] p-2.5 bg-[#F2F8F6] space-y-1">
              <span class="font-mono-tech text-[9px] px-1.5 py-0.5 bg-[#2E6455] text-white font-bold">COMPANY 02 • PETFOOD &amp; RETAIL CARE</span>
              <div class="text-sm font-bold text-[#0B1F3A] notranslate">SISPET (sispet.sistarcompany.com)</div>
              <p class="m-0 text-slate-700 leading-snug">Korean HACCP daily pet food, 23%-moisture soft kibble, functional treats &amp; retail grooming—enabling national importers to serve retail chains without cannibalizing vet hospital margins.</p>
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[9.8px]">
            <div class="p-2 bg-[#F8FAFC] border border-slate-200"><strong class="text-[#0F766E] block">VISION 01 // GLOBAL ODM</strong>Fresh-batch Korean ODM &amp; regional regulatory localization.</div>
            <div class="p-2 bg-[#F8FAFC] border border-slate-200"><strong class="text-[#0F766E] block">VISION 02 // SOVEREIGNTY</strong>Zero mass-retail leakage; 45%–52% clinic gross margin.</div>
            <div class="p-2 bg-[#F8FAFC] border border-slate-200"><strong class="text-[#0F766E] block">VISION 03 // DUAL R&amp;D</strong>Korean KVGMP dermatology + 22-patent phytogenics.</div>
            <div class="p-2 bg-[#F8FAFC] border border-slate-200"><strong class="text-[#0F766E] block">VISION 04 // WORLD QA</strong>SOP, MBR, CAPA &amp; 16-item HPLC release governance.</div>
          </div>
        </div>
      </div>`, 1));

    // PAGE 02: CEO Message & 25+ Year Industrial Chronology
    out.push(pg('', '#0F766E',
      'CATEGORY I // EXECUTIVE LEADERSHIP & INDUSTRIAL CHRONOLOGY (2 OF 3)',
      'CEO Message — Dennii Ku & 25+ Year Manufacturing / Veterinary Healthcare Lineage',
      'LEADERSHIP & HERITAGE',
      `<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch">
        <div class="lg:col-span-6 border border-slate-300 bg-[#F8FAFC] p-4 flex flex-col justify-between space-y-2.5">
          <div class="space-y-2">
            <div class="font-mono-tech text-[10.5px] font-bold text-[#0F766E]">MESSAGE FROM THE CHIEF EXECUTIVE OFFICER</div>
            <h3 class="text-sm sm:text-base font-bold text-[#0B1F3A] m-0 leading-snug">"Empowering Global Veterinary Distributors and Clinics with Stabilized Korean Formulations, Holistic Phytogenics, and Protected Channel Economics."</h3>
            <p class="text-[10.5px] text-slate-700 m-0 leading-relaxed">In over two decades of working alongside veterinary practitioners and international importers, one truth has remained constant: <strong>a veterinary hospital's reputation rests on predictable clinical cure, while a distributor's longevity rests on packaging authority and channel protection.</strong></p>
            <p class="text-[10.5px] text-slate-700 m-0 leading-relaxed">Too often, distributors are forced to choose between multinational brands that leak onto discount e-commerce—eroding clinic margins below 20%—or unverified private-label washes whose active ingredients precipitate and fail in real dermatosis cases.</p>
            <p class="text-[10.5px] text-slate-700 m-0 leading-relaxed"><strong>SISTAR MedIX</strong> eliminates that compromise. Anchored by <strong>SISTAR Bio Health Korea's 25+ years of IVD, medical device &amp; GMP manufacturing</strong>, we deliver a complete In-and-Out clinical ecosystem with full 36-month fresh-batch shelf life, APQA Free Sales documentation, and strict 100% veterinary-channel exclusivity.</p>
          </div>
          <div class="pt-2 border-t border-slate-300 flex justify-between items-center font-mono-tech text-[10px]">
            <div><strong class="text-[#0B1F3A] text-xs font-sans">Dennii Ku</strong> | CEO, SISTAR MedIX (*SC)</div>
            <span class="text-[#0F766E]">denniiku@sistarcompany.com</span>
          </div>
        </div>
        <div class="lg:col-span-6 flex flex-col justify-between gap-2.5">
          <div class="border border-[#0B1F3A] bg-[#0B1F3A] p-1.5"><img src="./storage/evidence/diagram-holistic-triad.svg?v=24" alt="Holistic Triad" class="w-full h-auto"></div>
          <div class="border border-slate-300 bg-white flex-1">
            <div class="bg-[#0B1F3A] text-white px-3 py-1.5 font-mono-tech text-[10px] font-bold">INDUSTRIAL &amp; VETERINARY CHRONOLOGY (2001 – 2026)</div>
            <div class="divide-y divide-slate-200 text-[10px]">
              <div class="p-2"><strong class="font-mono-tech text-[#0F766E]">2001:</strong> Established Korean IVD diagnostics, medical device &amp; bio-healthcare manufacturing base (<em>SISTAR BH Korea</em>).</div>
              <div class="p-2 bg-[#F8FAFC]"><strong class="font-mono-tech text-[#0F766E]">2006:</strong> Launched companion animal hospital healthcare division &amp; Korean veterinary dermatology R&amp;D.</div>
              <div class="p-2"><strong class="font-mono-tech text-[#0F766E]">2014:</strong> Standardized KVGMP medicated dermatology production &amp; 5-hospital Korean veterinary university clinical trials.</div>
              <div class="p-2 bg-[#F8FAFC]"><strong class="font-mono-tech text-[#0F766E]">2018–2021:</strong> Secured Korean APQA Free Sales (CFS) ASEAN exports &amp; commissioned Vietnam SHTP ISO 13485 Cleanroom Factory (<em>DFU</em>).</div>
              <div class="p-2 bg-[#F0FDFA]"><strong class="font-mono-tech text-[#0B1F3A]">2023–2026:</strong> Integrated *SC AI global trade network &amp; launched 38-SKU 4-Track <strong>SISTAR MedIX</strong> global B2B portal.</div>
            </div>
          </div>
        </div>
      </div>`, 2));

    // PAGE 03: Clinic-Exclusive Policy, Margin Economics & 6 Priority Export Markets
    out.push(pg('', '#0F766E',
      'CATEGORY I // CLINIC-EXCLUSIVE DISPENSARY POLICY & REGIONAL EXPORT STRATEGY (3 OF 3)',
      '100% Veterinary Channel Sovereignty, 45%–52% Margin Economics & 6 Global Market Hubs',
      '45%–52% PROTECTED MARGIN',
      `<div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        <div class="lg:col-span-6 border border-slate-300 bg-white flex flex-col justify-between">
          <div class="bg-[#0B1F3A] text-white px-3 py-1.5 font-mono-tech text-[10px] font-bold">DISTRIBUTOR &amp; HOSPITAL ECONOMIC PROTECTION MATRIX</div>
          <table class="w-full text-left border-collapse text-[10px] flex-1">
            <thead><tr class="bg-[#F4F6F9] border-b border-slate-200"><th class="p-2 border-r border-slate-200">Commercial Metric</th><th class="p-2 border-r border-slate-200 text-slate-500">Leaked Mass-Retail Brands</th><th class="p-2 text-[#0F766E]">SISTAR MedIX Direct ODM</th></tr></thead>
            <tbody class="divide-y divide-slate-200">
              <tr><td class="p-2 border-r border-slate-200 font-bold">Online Leakage</td><td class="p-2 border-r border-slate-200 text-slate-500">&gt;60% refill loss to discounters</td><td class="p-2 font-bold text-[#0B1F3A]">Zero Leakage (100% Vet Exclusive)</td></tr>
              <tr class="bg-[#F8FAFC]"><td class="p-2 border-r border-slate-200 font-bold">Gross Margin</td><td class="p-2 border-r border-slate-200 text-slate-500">18%–24.5% compressed spread</td><td class="p-2 font-bold text-[#0F766E]">45.0%–52.0% Direct Factory Margin</td></tr>
              <tr><td class="p-2 border-r border-slate-200 font-bold">Outpatient Loop</td><td class="p-2 border-r border-slate-200 text-slate-500">Single acute bottle purchase</td><td class="p-2 font-bold text-[#0B1F3A]">3.4x Repeat Visits (In &amp; Out Pairing)</td></tr>
              <tr class="bg-[#F8FAFC]"><td class="p-2 border-r border-slate-200 font-bold">Batch Freshness</td><td class="p-2 border-r border-slate-200 text-slate-500">12–18 mos remaining stock</td><td class="p-2 font-bold text-[#0B1F3A]">Full 36-Month Fresh Pre-Order Lot</td></tr>
            </tbody>
          </table>
        </div>
        <div class="lg:col-span-6 grid grid-cols-3 gap-2 text-[10px]">
          <div class="p-2.5 border border-teal-300 bg-[#F0FDFA] flex flex-col justify-between"><div><strong class="font-mono-tech text-[#0F766E] block">STEP 01 // ACUTE Rx</strong><strong class="text-[#0B1F3A] block my-1">Pathogen Clearance</strong>Vet prescribes <em>Clinical Edition;</em> shampoo + <em>Tris-EDTA</em> otic flush + systemic Rx/Ayurveda.</div><span class="font-mono-tech text-[9px] text-[#0F766E]">Weeks 1 – 4</span></div>
          <div class="p-2.5 border border-emerald-300 bg-[#F2F8F6] flex flex-col justify-between"><div><strong class="font-mono-tech text-[#2E6455] block">STEP 02 // BARRIER LOCK</strong><strong class="text-[#0B1F3A] block my-1">Post-Bath Lipid Seal</strong>Follow with <em>Essence Pack Rinse (1:7)</em> &amp; <em>5% Oatmeal Spray</em> to stop rebound dryness.</div><span class="font-mono-tech text-[9px] text-[#2E6455]">Post-Bath Protocol</span></div>
          <div class="p-2.5 border border-slate-300 bg-[#F8FAFC] flex flex-col justify-between"><div><strong class="font-mono-tech text-[#0B1F3A] block">STEP 03 // RETENTION</strong><strong class="text-[#0B1F3A] block my-1">Lifelong Clinic Refills</strong>Owner re-orders clinic-only <em>Dr. Skin, Premier Cat, Derma4</em> &amp; <em>UroScan</em> Litter.</div><span class="font-mono-tech text-[9px] text-[#0B1F3A]">3.4x LTV Lift</span></div>
        </div>
      </div>
      <div class="border border-slate-300 bg-white">
        <div class="bg-[#0F766E] text-white px-3 py-1 font-mono-tech text-[10px] font-bold">SIX PRIORITY EXPORT MARKETS &amp; LOCALIZED REGULATORY READINESS</div>
        <table class="w-full text-left border-collapse text-[9.8px]">
          <tbody class="divide-y divide-slate-200">
            <tr><td class="p-1.5 font-bold text-[#0B1F3A] w-1/6 border-r border-slate-200">United States (US)</td><td class="p-1.5 border-r border-slate-200">Fast-Track Botanical 10, Otic Cleansers &amp; USPTO Patent Cat Litter + Private-Label OTC/Rx ODM</td><td class="p-1.5 font-mono-tech text-[#0F766E]">KORUS FTA • 4L Gallon • GHS MSDS</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-1.5 font-bold text-[#0B1F3A] border-r border-slate-200">Japan &amp; China</td><td class="p-1.5 border-r border-slate-200">JP: EWG/5-Free Botanical, Soothdine &amp; Senior Tonics | CN: Micodine (<em>M. canis</em>), Ketodine &amp; Hepatorenal</td><td class="p-1.5 font-mono-tech text-[#0B1F3A]">Draize Safety Data • APQA CFS • COA</td></tr>
            <tr><td class="p-1.5 font-bold text-[#0B1F3A] border-r border-slate-200">Indonesia &amp; Vietnam</td><td class="p-1.5 border-r border-slate-200">Full 38-SKU 4-Track Clinical Suite + Consolidated Rx Diets + 19 Vet Rapid POCT Kits via Direct Subsidiaries</td><td class="p-1.5 font-mono-tech text-[#B45309]">PT. SISTAR ID • SISTAR VN • Form AK/VK</td></tr>
          </tbody>
        </table>
      </div>`, 3));

    // ==================== CATEGORY II: MANUFACTURER & GLOBAL NETWORK (PAGES 04 - 06) ====================
    // PAGE 04: Manufacturer — SISTAR Bio Health Korea (Korea Plant & Central R&D)
    out.push(pg('cat-mfg', '#0284C7',
      'CATEGORY II // MANUFACTURER PROFILE: SISTAR BIO HEALTH KOREA (1 OF 3)',
      'SISTAR BH Korea (SISTAR Bio Health Korea) — 25+ Yrs IVD, Medical Device & KVGMP Manufacturing',
      'KOREA MOTHER PLANT & R&D',
      `<div class="grid grid-cols-4 gap-2.5">
        <div class="border border-slate-300 p-1.5 bg-[#F8FAFC]"><img src="./storage/manufacturer/kr-ivd-cleanroom.jpg?v=24" onerror="this.src='./storage/manufacturing/mfg-site-overview.jpg'" class="w-full h-24 object-cover"><div class="pt-1 font-mono-tech text-[9px] font-bold text-[#0B1F3A]">01. Korea IVD Cleanroom</div></div>
        <div class="border border-slate-300 p-1.5 bg-[#F8FAFC]"><img src="./storage/manufacturer/kr-k-vet-compounding.jpg?v=24" onerror="this.src='./storage/manufacturing/mfg-cleanroom-filling.jpg'" class="w-full h-24 object-cover"><div class="pt-1 font-mono-tech text-[9px] font-bold text-[#0B1F3A]">02. KVGMP 316L Reactors</div></div>
        <div class="border border-slate-300 p-1.5 bg-white"><img src="./storage/manufacturer/prod-vet-poct-kit.svg?v=24" class="w-full h-24 object-contain"><div class="pt-1 font-mono-tech text-[9px] font-bold text-[#0F766E]">03. 19 Vet Rapid POCT Kits</div></div>
        <div class="border border-slate-300 p-1.5 bg-white"><img src="./storage/manufacturer/prod-fia-analyzer.svg?v=24" class="w-full h-24 object-contain"><div class="pt-1 font-mono-tech text-[9px] font-bold text-[#0284C7]">04. OPTIBIO FIA &amp; SafeCell</div></div>
      </div>
      <div class="border border-slate-300 bg-white flex-1 flex flex-col justify-between">
        <div class="bg-[#0B1F3A] text-white px-3 py-1.5 font-mono-tech text-[10px] font-bold">FIVE CORE BIO-HEALTH MANUFACTURING &amp; CENTRAL R&amp;D DIVISIONS</div>
        <table class="w-full text-left border-collapse text-[10px] flex-1">
          <tbody class="divide-y divide-slate-200">
            <tr><td class="p-2 font-bold text-[#0F766E] w-1/4 border-r border-slate-200">01. Vet &amp; Human Rapid POCT</td><td class="p-2">Lateral-flow immunochromatographic cassettes: 19 Canine/Feline rapid Ag/Ab panels (10–15 min), ASFV 15-min swine test, H. pylori &amp; hormones.</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-2 font-bold text-[#0284C7] border-r border-slate-200">02. FIA Medical Analyzers</td><td class="p-2">Quantitative fluorescence immunoassay benchtop readers (<em>OPTIBIO</em>) &amp; biosensor optics for clinical biomarkers (cPL, CRP, SAA, TgAb, T4).</td></tr>
            <tr><td class="p-2 font-bold text-[#1D4ED8] border-r border-slate-200">03. Molecular PCR &amp; ELISA</td><td class="p-2">96-well serological ELISA microplates, nucleic acid extraction &amp; Real-Time PCR assays for veterinary reference labs and herd biosecurity.</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-2 font-bold text-[#0B1F3A] border-r border-slate-200">04. Medical Devices (SafeCell)</td><td class="p-2">ISO 13485 Class A/B/C/D IVD devices &amp; zero-leak pre-filled <em>SafeCell</em> histopathology biopsy specimen containers for hospital pathology labs.</td></tr>
            <tr><td class="p-2 font-bold text-[#1E4D3B] border-r border-slate-200">05. Food Safety &amp; KVGMP Vet</td><td class="p-2"><strong>USDA/FGIS</strong> certified mycotoxin (Aflatoxin/DON), <strong>AOAC PTM #082502</strong> seafood histamine kits &amp; <strong>SISTAR MedIX</strong> KVGMP dermatology/pharma.</td></tr>
          </tbody>
        </table>
      </div>`, 4));

    // PAGE 05: Vietnam SHTP Factory (DFU) & SISTAR Vietnam
    out.push(pg('', '#0284C7',
      'CATEGORY II // DUAL-SHORE VIETNAM CLEANROOM FACTORY & INDOCHINA NETWORK (2 OF 3)',
      'Vietnam Factory: DFU (Saigon Hi-Tech Park, ISO 13485/17025) & SISTAR Vietnam (15+ Yrs)',
      'CHINA+1 DUAL-SHORE PLANT',
      `<div class="border border-[#0B1F3A] bg-[#0B1F3A] p-1"><img src="./storage/manufacturer/diagram-sbhk-global-network.svg?v=24" alt="Global Dual-Shore Topology" class="w-full h-40 object-contain"></div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 flex-1 items-stretch text-[10px]">
        <div class="lg:col-span-5 border-2 border-[#0284C7] bg-[#F0F9FF] p-3 flex flex-col justify-between">
          <div class="space-y-1.5">
            <div class="font-mono-tech text-[10px] font-bold text-[#0284C7]">VIETNAM HI-TECH PLANT // DIAGNOSIS F CO., LTD (DFU)</div>
            <div><strong>Location:</strong> Lot I-3b-1, N6 St., <strong>Saigon Hi-Tech Park (SHTP)</strong>, Ho Chi Minh City (~1,300 m² Class 10,000 Cleanroom).</div>
            <div><strong>Certifications:</strong> TÜV Rheinland <strong>ISO 13485:2016 • ISO 9001:2015 • ISO/IEC 17025:2017</strong> (MEDICA Germany exhibitor).</div>
            <div><strong>SISTAR Vietnam (sistar.com.vn):</strong> 15+ yr direct subsidiary across <strong>HCMC HQ &amp; Hanoi Branch</strong> covering all 63 provinces for Medical Devices, IVD &amp; Vet Pharma.</div>
          </div>
          <div class="font-mono-tech text-[9.5px] text-[#0284C7] font-bold pt-1.5 border-t border-sky-200">Official Factory: www.dfu.com.vn | Vet POCT OEM/ODM Ready</div>
        </div>
        <div class="lg:col-span-7 border border-slate-300 bg-white flex flex-col justify-between">
          <div class="bg-[#0B1F3A] text-white px-3 py-1.5 font-mono-tech text-[9.8px] font-bold">MANUFACTURED 19 COMPANION ANIMAL &amp; LIVESTOCK RAPID POCT KITS (CO-LOAD OEM/ODM)</div>
          <table class="w-full text-left border-collapse text-[9.8px] flex-1">
            <tbody class="divide-y divide-slate-200">
              <tr><td class="p-2 font-bold text-[#0F766E] w-1/4 border-r border-slate-200">Canine Rapid (9)</td><td class="p-2 font-mono-tech">CPV Ag • CDV Ag • Heartworm Ag • E.canis Ab • Anaplasma Ab • CCV/CPV • CPV Ab • CDV/CAV2 • Rota</td></tr>
              <tr class="bg-[#F8FAFC]"><td class="p-2 font-bold text-[#0284C7] border-r border-slate-200">Feline Rapid (8)</td><td class="p-2 font-mono-tech">FPV Ag • FCoV Ag • FCoV Ab • FHV Ag • FIV Ab / FeLV Ag Combo • FeLV Ag • FCV Ag • FIV Ab</td></tr>
              <tr><td class="p-2 font-bold text-[#1D4ED8] border-r border-slate-200">Dog &amp; Cat Shared (2)</td><td class="p-2 font-mono-tech">Leptospira Ab Rapid Test • Canine/Feline TgAb (Autoimmune Thyroiditis Screening)</td></tr>
              <tr class="bg-[#F8FAFC]"><td class="p-2 font-bold text-[#1E4D3B] border-r border-slate-200">Livestock &amp; Human</td><td class="p-2 font-mono-tech">ASFV Ag (15-Min Swine Fever) • PEDV • SafeCell Biopsy Containers • H. pylori • DOA 5-in-1</td></tr>
            </tbody>
          </table>
        </div>
      </div>`, 5));

    // PAGE 06: PT. SISTAR Indonesia & 8 Global Bases
    out.push(pg('', '#B45309',
      'CATEGORY II // ASEAN DISTRIBUTION POWERHOUSE & 8-NODE GLOBAL COMMAND (3 OF 3)',
      'PT. SISTAR Indonesia ([SC.ID] • 13+ Yrs): 5 Cold-Chain Hubs, Kementan/BPOM, 9 Divisions & 6 Marketplaces',
      '270M+ MARKET • 98% IN-STOCK',
      `<div class="grid grid-cols-1 lg:grid-cols-12 gap-3">
        <div class="lg:col-span-6 border border-[#0B1F3A] bg-[#071529] p-1"><img src="./storage/indonesia/diagram-indonesia-archipelago-network.svg?v=24" alt="Indonesia 5-Hub Map" class="w-full h-44 object-contain"></div>
        <div class="lg:col-span-6 border border-slate-300 bg-white p-1"><img src="./storage/indonesia/diagram-sci-9div-6platform.svg?v=24" alt="9 Divisions & 6 Marketplaces" class="w-full h-44 object-contain"></div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-3 flex-1 text-[10px]">
        <div class="border border-slate-300 bg-[#F8FAFC] p-3 space-y-1">
          <strong class="font-mono-tech text-[#0F766E] block">1. 5 COLD-CHAIN HUBS &amp; S-QUICK FLEET</strong>
          Covers all 38 Indonesian provinces via <strong>Jakarta HQ, Bandung, Surabaya, Medan &amp; Bali/Makassar</strong> with 24hr order processing, <strong>98% in-stock SLA</strong>, and GPS-tracked 2–8&deg;C / 15–25&deg;C CDOB delivery.
        </div>
        <div class="border border-slate-300 bg-[#FDF8F0] p-3 space-y-1">
          <strong class="font-mono-tech text-[#B45309] block">2. ONSHORE KEMENTAN &amp; BPOM LICENSING</strong>
          Licensed KBLI 46444/46445/46446 importer holding 13-digit <strong>Kementan DEPTAN RI</strong> vet drug approvals, BBPMSOH testing, <strong>BPOM CDOB</strong>, Halal BPJPH &amp; 0–5% IK-CEPA tariff rails.
        </div>
        <div class="border border-slate-300 bg-[#F0F9FF] p-3 space-y-1">
          <strong class="font-mono-tech text-[#0284C7] block">3. SISTAR INT'L — 8 GLOBAL OPERATIONAL NODES</strong>
          Synchronized cross-border manufacturing, regulatory &amp; trade clearing across <strong>01 Korea • 02 Indonesia (+PT) • 03 Vietnam (+DFU) • 04 Singapore • 05 China • 06 Japan • 07 USA • 08 India</strong>.
        </div>
      </div>`, 6));

    // ==================== CATEGORY III: DERMATOLOGY R&D & PHYTOGENIC RESEARCH (PAGES 07 - 10) ====================
    // PAGE 07: Comparative Cutaneous Physiology & CHX Lysis Chemistry
    out.push(pg('cat-rnd', '#0F766E',
      'CATEGORY III // VETERINARY DERMATOLOGY R&D & FORMULATION PHARMACOLOGY (1 OF 4)',
      'Companion Epidermal Histology (3–5 Cell Layers), Cationic CHX+ Lysis & PIC Surfactant Matrix',
      'DERMATOLOGY R&D CENTER',
      `<div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <div class="border border-slate-300 bg-white p-1"><img src="./storage/evidence/diagram-skin-layers.svg?v=24" alt="Comparative Epidermal Histology" class="w-full h-44 object-contain"></div>
        <div class="border border-[#0B1F3A] bg-[#0B1F3A] p-1"><img src="./storage/evidence/diagram-chx-lysis.svg?v=24" alt="Cationic CHX Lysis Mechanism" class="w-full h-44 object-contain"></div>
      </div>
      <div class="border border-slate-300 bg-white flex-1">
        <table class="w-full text-left border-collapse text-[9.8px]">
          <thead><tr class="bg-[#0B1F3A] text-white font-mono-tech"><th class="p-1.5 border-r border-slate-700">Physiological Parameter</th><th class="p-1.5 border-r border-slate-700">Human Skin</th><th class="p-1.5 border-r border-slate-700">Canine &amp; Feline Skin</th><th class="p-1.5">SISTAR MedIX Formulation Engineering Standard</th></tr></thead>
          <tbody class="divide-y divide-slate-200">
            <tr><td class="p-1.5 font-bold border-r border-slate-200">Epidermal Thickness</td><td class="p-1.5 border-r border-slate-200">10–15 cell layers</td><td class="p-1.5 font-bold text-[#0F766E] border-r border-slate-200">Only 2–5 cell layers (3x thinner)</td><td class="p-1.5">PIC amino-acid &amp; non-ionic micelles prevent lipid stripping and post-bath keratosis.</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-1.5 font-bold border-r border-slate-200">Surface pH &amp; CHX State</td><td class="p-1.5 border-r border-slate-200">Acidic (pH 4.5–5.5)</td><td class="p-1.5 font-bold text-[#0F766E] border-r border-slate-200">Near-Neutral (pH 6.0–7.4)</td><td class="p-1.5">Precision buffered at <strong>pH 5.80&plusmn;1.00</strong>—preventing 99% anionic CHX precipitation loss.</td></tr>
            <tr><td class="p-1.5 font-bold border-r border-slate-200">Grooming Ingestion</td><td class="p-1.5 border-r border-slate-200">None</td><td class="p-1.5 font-bold text-amber-800 border-r border-slate-200">Intensive feline self-grooming</td><td class="p-1.5"><em>Premier Cat</em> uses food-grade edible surfactants eliminating phenolic liver toxicity.</td></tr>
          </tbody>
        </table>
      </div>`, 7));

    // PAGE 08: 4-Week University Clinical Trial & Time-Kill Kinetics
    out.push(pg('', '#0F766E',
      'CATEGORY III // MULTI-HOSPITAL CLINICAL TRIAL & MICROBIAL KILL KINETICS (2 OF 4)',
      '4-Week Korean Veterinary University Trial (-81.56% Inflammation), <2-Min Kill & ACVD Consensus',
      'UNIVERSITY CLINICAL PROOF',
      `<div class="border border-slate-300 bg-white p-1"><img src="./storage/evidence/chart-time-kill-kinetics.svg?v=24" alt="Time-Kill Kinetics & ACVD Consensus" class="w-full h-44 object-contain"></div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-3.5 flex-1 items-stretch text-[10px]">
        <div class="lg:col-span-6 border border-slate-300 bg-[#F8FAFC] p-3 flex flex-col justify-between">
          <div class="font-mono-tech font-bold text-[#0F766E]">CHONBUK NAT'L UNIV + 5 VET HOSPITALS (4-WK CADLI/PASI TRIAL)</div>
          <div class="space-y-1 font-mono-tech text-[9.6px]">
            <div><div class="flex justify-between"><span>1. Cutaneous Inflammation Reduction</span><strong class="text-[#0F766E]">-81.56%</strong></div><div class="w-full bg-white h-2 border border-slate-300"><div class="bg-[#0B1F3A] h-full" style="width:81.56%"></div></div></div>
            <div><div class="flex justify-between"><span>2. Dry &amp; Greasy Dandruff / Scaling</span><strong class="text-[#0F766E]">-81.42%</strong></div><div class="w-full bg-white h-2 border border-slate-300"><div class="bg-[#0B1F3A] h-full" style="width:81.42%"></div></div></div>
            <div><div class="flex justify-between"><span>3. Infectious Malodor Elimination</span><strong class="text-[#0F766E]">-80.34%</strong></div><div class="w-full bg-white h-2 border border-slate-300"><div class="bg-[#0F766E] h-full" style="width:80.34%"></div></div></div>
            <div><div class="flex justify-between"><span>4. Pruritus (Itching &amp; Excoriation)</span><strong class="text-[#0F766E]">-78.56%</strong></div><div class="w-full bg-white h-2 border border-slate-300"><div class="bg-[#0F766E] h-full" style="width:78.56%"></div></div></div>
            <div><div class="flex justify-between"><span>5. Erythema (Redness Score 9-10 -&gt; Base)</span><strong class="text-[#0F766E]">-74.18%</strong></div><div class="w-full bg-white h-2 border border-slate-300"><div class="bg-[#164A8A] h-full" style="width:74.18%"></div></div></div>
          </div>
        </div>
        <div class="lg:col-span-6 border border-slate-300 bg-white p-3 flex flex-col justify-between space-y-1.5">
          <div><strong class="font-mono-tech text-[#0B1F3A] block">CHUNGBUK NAT'L UNIV DRAIZE MUCOSAL TOLERANCE</strong>7-day dermal patch &amp; rabbit/canine ocular instillation confirmed <strong>Stimulation Index &asymp; Near Zero</strong> with zero corneal opacity or epidermal keratosis.</div>
          <div class="pt-1.5 border-t border-slate-200 text-[9.3px] text-slate-600">
            <strong class="text-[#0B1F3A] font-mono-tech block mb-0.5">PEER-REVIEWED DERMATOLOGY LITERATURE REFERENCES:</strong>
            1. Lloyd &amp; Lamport, <em>Vet Record</em> 1999; 144:536–537 (CHX shampoo kill kinetics).<br>
            2. Marsella, Olivry &amp; Carlotti, <em>Vet Dermatology</em> 2011; 22:239–248 (Barrier dysfunction).<br>
            3. Kwochka DVM, Diplomate ACVD (Grade-A evidence for 2–4% CHX &amp; 2% CHX + 2% MCZ).
          </div>
        </div>
      </div>`, 8));

    // PAGE 09: KVGMP QMS Loop & Complete 16-Parameter Lot Release COA
    out.push(pg('', '#0F766E',
      'CATEGORY III // KVGMP QUALITY GOVERNANCE & 16-PARAMETER RELEASE SPECIFICATION (3 OF 4)',
      'Closed-Loop KVGMP Documentation (SOP • MBR • CAPA • QRA) & Full 16-Item Lot Release COA',
      'NLT 90.0% HPLC ASSAY',
      `<div class="border border-slate-300 bg-white p-1"><img src="./storage/evidence/diagram-qms-loop.svg?v=24" alt="KVGMP Closed-Loop QMS" class="w-full h-36 object-contain"></div>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-3 flex-1">
        <table class="w-full text-left border-collapse border border-slate-300 text-[9.5px] font-mono-tech">
          <thead><tr class="bg-[#0B1F3A] text-white"><th class="p-1.5">No. Parameter</th><th class="p-1.5">KVGMP Acceptance Spec</th></tr></thead>
          <tbody class="divide-y divide-slate-200">
            <tr><td class="p-1.5 font-bold">01 Appearance</td><td class="p-1.5">Homogeneous viscous liquid, zero separation</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-1.5 font-bold">02 Odor &amp; Color</td><td class="p-1.5">Conforms to approved master standard</td></tr>
            <tr><td class="p-1.5 font-bold">03 Specific Gravity</td><td class="p-1.5">1.001 &plusmn; 0.100 (at 25&deg;C)</td></tr>
            <tr class="bg-[#F0FDFA]"><td class="p-1.5 font-bold text-[#0F766E]">04 pH Balance (25&deg;C)</td><td class="p-1.5 font-bold text-[#0F766E]">5.80 &plusmn; 1.00 (Optimal Pet Skin &amp; Ionized CHX)</td></tr>
            <tr><td class="p-1.5 font-bold">05 Dynamic Viscosity</td><td class="p-1.5">8,000 &plusmn; 3,000 cps (10-min follicular soak)</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-1.5 font-bold">06 Lead (Pb) Limit</td><td class="p-1.5">&le; 20 ppm (ICP-OES trace heavy metal QC)</td></tr>
            <tr><td class="p-1.5 font-bold">07 Arsenic (As) Limit</td><td class="p-1.5">&le; 5 ppm (ICP-OES trace heavy metal QC)</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-1.5 font-bold">08 Mercury &amp; Cadmium</td><td class="p-1.5">Not Detected (Zero bio-accumulative metals)</td></tr>
          </tbody>
        </table>
        <table class="w-full text-left border-collapse border border-slate-300 text-[9.5px] font-mono-tech">
          <thead><tr class="bg-[#0B1F3A] text-white"><th class="p-1.5">No. Parameter</th><th class="p-1.5">KVGMP Acceptance Spec</th></tr></thead>
          <tbody class="divide-y divide-slate-200">
            <tr><td class="p-1.5 font-bold">09 Methanol Residual</td><td class="p-1.5">Not Detected (GC headspace solvent safety)</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-1.5 font-bold text-[#0F766E]">10 Total Aerobic Count</td><td class="p-1.5 font-bold text-[#0F766E]">Less than 100 cfu/g (ml) — WHO/KVGMP</td></tr>
            <tr><td class="p-1.5 font-bold text-[#0F766E]">11 Combined Yeast/Mold</td><td class="p-1.5 font-bold text-[#0F766E]">Less than 10 cfu/g (ml)</td></tr>
            <tr class="bg-[#F0FDFA]"><td class="p-1.5 font-bold text-[#0F766E]">12 4 Specified Pathogens</td><td class="p-1.5 font-bold text-[#0F766E]">Absent (E.coli, P.aeruginosa, S.aureus, Salm)</td></tr>
            <tr><td class="p-1.5 font-bold text-[#0F766E]">13 Active HPLC Assay</td><td class="p-1.5 font-bold text-[#0F766E]">NLT 90.0% of Labeled Concentration</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-1.5 font-bold">14 HPLC Peak Identity</td><td class="p-1.5">Principal peak retention matches reference std</td></tr>
            <tr><td class="p-1.5 font-bold">15 Net Fill Volume</td><td class="p-1.5">97.0% – 103.0% automated gravimetric check</td></tr>
            <tr class="bg-[#F8FAFC]"><td class="p-1.5 font-bold">16 Seal &amp; Lot Coding</td><td class="p-1.5">100% induction foil seal &amp; 36-mo expiry code</td></tr>
          </tbody>
        </table>
      </div>`, 9));

    // PAGE 10: Phytogenic Research (6 Divisions, 22+ Patents & Peer Endorsements)
    out.push(pg('', '#1E4D3B',
      'CATEGORY III // PHYTOGENIC RESEARCH, MOLECULAR STANDARDIZATION & PEER REVIEW (4 OF 4)',
      '6 Phytogenic Research Divisions (HPLC / HPTLC / GC-MS-QQQ), 22+ Patents & Global Endorsements',
      '1,250+ PUBLISHED PAPERS',
      `<div class="grid grid-cols-2 lg:grid-cols-6 gap-2 text-[9.6px]">
        <div class="p-2 border border-slate-300 bg-[#F8FAFC]"><strong class="font-mono-tech text-[#0F766E] block">01. PHYTOCHEM</strong>Bioactivity-guided extraction, PTLC &amp; UV/IR/NMR/MS elucidation.</div>
        <div class="p-2 border border-slate-300 bg-[#F8FAFC]"><strong class="font-mono-tech text-[#0F766E] block">02. ANALYTICAL</strong>HPLC, HPTLC, GC-MS-QQQ &amp; AAS chemical fingerprinting.</div>
        <div class="p-2 border border-slate-300 bg-[#F8FAFC]"><strong class="font-mono-tech text-[#0F766E] block">03. FORMULATION</strong>Palatable pet syrups, non-sting sprays &amp; 36-mo ICH stability.</div>
        <div class="p-2 border border-slate-300 bg-[#F8FAFC]"><strong class="font-mono-tech text-[#0F766E] block">04. MICROBIOLOGY</strong>WHO herbal bioburden SOPs &amp; pathogen MIC potency assays.</div>
        <div class="p-2 border border-slate-300 bg-[#F8FAFC]"><strong class="font-mono-tech text-[#0F766E] block">05. TOXICOLOGY</strong>LD50, acute/chronic safety &amp; multi-clinic target trials.</div>
        <div class="p-2 border border-emerald-400 bg-[#F2F8F6]"><strong class="font-mono-tech text-[#1E4D3B] block">06. IP &amp; PATENTS</strong>22+ patents, 250+ M.V.Sc/PhD theses &amp; 1,250+ papers.</div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-3 flex-1 items-stretch text-[9.8px]">
        <div class="lg:col-span-5 border border-slate-300 bg-[#F8FAFC] p-2.5 flex flex-col justify-between space-y-2">
          <div class="grid grid-cols-2 gap-2">
            <img src="./storage/research/res-phytochem-extraction.jpg?v=24" class="w-full h-24 object-cover border border-slate-200">
            <img src="./storage/research/res-analytical-gcms.jpg?v=24" class="w-full h-24 object-cover border border-slate-200">
          </div>
          <div class="bg-white border border-slate-200 p-2 space-y-1">
            <strong class="font-mono-tech text-[#1E4D3B] block">8 CORE PHYTOGENIC RESEARCH DOMAINS:</strong>
            <span>1. Gut Microbiota Modulation • 2. Antibiotic-Sparing Stewardship • 3. Zero Tissue Residue &amp; AMR • 4. Host Immunopotentiation • 5. Hepatic/Mineral Bioavailability • 6. Parasitic/Wound Defense • 7. Multimodal Entourage Synergy • 8. Palatable/Lick-Safe Delivery.</span>
          </div>
        </div>
        <div class="lg:col-span-7 border border-slate-300 bg-white p-2.5 flex flex-col justify-between">
          <div class="font-mono-tech text-[10px] font-bold text-[#0B1F3A] border-b border-slate-200 pb-1">INTERNATIONAL VETERINARY SCIENTIST &amp; QA PEER ENDORSEMENTS</div>
          <div class="grid grid-cols-2 gap-2 my-auto">
            <div class="p-2 bg-[#F8FAFC] border border-slate-200 italic">"An unrivalled phytochemical database unique in the global veterinary sector, backed by deep molecular plant knowledge." — <strong class="notranslate not-italic text-[#0B1F3A]">Dr. Graham E.</strong></div>
            <div class="p-2 bg-[#F8FAFC] border border-slate-200 italic">"In a clinical world saturated with synthetic chemicals and AMR, this phytogenic R&amp;D program is of critical importance." — <strong class="notranslate not-italic text-[#0B1F3A]">Dr. Vaclav Pexa</strong></div>
            <div class="p-2 bg-[#F8FAFC] border border-slate-200 italic">"Exceptionally impressive lab setup; noteworthy stringent analytical QA on every botanical extract and finished batch." — <strong class="notranslate not-italic text-[#0B1F3A]">Dr. David Wadsworth</strong></div>
            <div class="p-2 bg-[#F8FAFC] border border-slate-200 italic">"Remarkably disciplined scientific methodology across extraction, instrumental testing, and veterinary microbiology QC." — <strong class="notranslate not-italic text-[#0B1F3A]">V. M. Arora / Dr. Marc B.</strong></div>
          </div>
        </div>
      </div>`, 10));

    return out.join('');
  };
})();