(function() {
  let idx = 0;
  const getSlides = () => Array.from(document.querySelectorAll('.deck-slide'));
  const ftrLeft = '*SC - SISTAR COMPANY | Manufacturer: SISTAR BH Korea | CEO: Dennii Ku | sistar-medix@sistarcompany.com | +82 10 2840 0485';

  function slideWrap(accent, kicker, title, badge, bodyHtml, pageStr) {
    return `
    <article class="deck-slide" style="--deck-accent:${accent};">
      <div class="slide-hdr">
        <div>
          <div class="font-mono-tech text-[10px] text-teal-300">${kicker}</div>
          <h2 class="text-lg sm:text-xl font-bold m-0">${title}</h2>
        </div>
        <span class="font-mono-tech text-xs px-3 py-1 bg-[#132F54] border border-teal-400 font-bold whitespace-nowrap notranslate">${badge}</span>
      </div>
      <div class="slide-body text-xs">${bodyHtml}</div>
      <div class="slide-ftr">
        <span class="notranslate">${ftrLeft}</span>
        <span class="text-teal-300 font-bold">${pageStr}</span>
      </div>
    </article>`;
  }

  function buildShampooDeck(prods) {
    const ce = prods.filter(p => p.track === 'clinical');
    const be = prods.filter(p => p.track === 'botanical');

    const s1 = slideWrap('#0F766E',
      'EXECUTIVE SUMMARY // MANUFACTURER HERITAGE & DERMATOLOGY SHAMPOO ARCHITECTURE',
      'SISTAR BH Korea Manufacturing Capabilities & Therapeutic Shampoo Line Overview',
      '17 DERMATOLOGY SKUs',
      `<div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="p-2.5 bg-[#F8FAFC] border border-slate-300 border-l-4 border-l-[#0F766E]"><strong class="text-sm text-[#0B1F3A] block">25+ Yrs Mfg &amp; Export</strong><span class="text-[11px] text-slate-600">IVD Diagnostics, Medical Devices &amp; GMP Bio-Healthcare Heritage</span></div>
        <div class="p-2.5 bg-[#F8FAFC] border border-slate-300 border-l-4 border-l-[#0284C7]"><strong class="text-sm text-[#0B1F3A] block">Korea + Vietnam GMP</strong><span class="text-[11px] text-slate-600">Korea KVGMP/CGMP Mother Plant + Vietnam SHTP ISO 13485 Plant (DFU)</span></div>
        <div class="p-2.5 bg-[#F8FAFC] border border-slate-300 border-l-4 border-l-[#2E6455]"><strong class="text-sm text-[#0B1F3A] block">20 Yrs Vet &amp; Univ. Proof</strong><span class="text-[11px] text-slate-600">Korean Vet University 4-Wk Trial (-81.56% Inflammation) &amp; Draize Safe</span></div>
        <div class="p-2.5 bg-[#F8FAFC] border border-slate-300 border-l-4 border-l-[#B45309]"><strong class="text-sm text-[#0B1F3A] block">45%–52% Clinic Margin</strong><span class="text-[11px] text-slate-600">100% Vet Hospital Exclusive — Zero Mass-E-Commerce Price Erosion</span></div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch">
        <div class="lg:col-span-5 border border-slate-300 bg-[#F8FAFC] flex flex-col justify-between">
          <div class="bg-[#0B1F3A] text-white px-3.5 py-2 font-mono-tech text-[11px] font-bold">01. MANUFACTURER | SISTAR Bio Health Korea</div>
          <div class="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between text-[11px]">
            <div class="grid grid-cols-12 gap-2.5 items-center bg-white p-2 border border-slate-200">
              <img src="./storage/corporate/hq-building-main.jpg?v=23" alt="HQ Korea" class="col-span-5 w-full h-24 object-cover">
              <div class="col-span-7 space-y-0.5">
                <div><strong class="text-[#0F766E]">Entity:</strong> SISTAR Bio Health Korea</div>
                <div><strong class="text-[#0F766E]">HQ:</strong> Giheung-gu, Yongin-si, Korea</div>
                <div><strong class="text-[#0F766E]">Scope:</strong> IVD, Med-Device &amp; Vet Derma</div>
                <div><strong class="text-[#0F766E]">QA:</strong> KVGMP / CGMP / ISO 13485</div>
                <div><strong class="text-[#0F766E]">Dossier:</strong> Korean APQA CFS &amp; 16-Item COA</div>
              </div>
            </div>
            <div class="p-2.5 bg-white border border-slate-200"><strong class="text-[#0B1F3A] block mb-0.5">Korea Mother Plant &amp; Central R&amp;D</strong>25+ years exporting diagnostic kits (POCT, ELISA, PCR, OPTIBIO FIA) &amp; KVGMP veterinary dermatology—pioneering cationic CHX stabilization &amp; PIC surfactants.</div>
            <div class="p-2.5 bg-white border border-slate-200"><strong class="text-[#0B1F3A] block mb-0.5">Vietnam SHTP Factory (DFU) &amp; 8 Global Bases</strong>1,300 m² Class 10,000 Cleanroom (ISO 13485/17025) in HCMC + direct subsidiaries in Indonesia (13 Yrs) &amp; Vietnam (15 Yrs).</div>
          </div>
        </div>
        <div class="lg:col-span-7 border border-slate-300 bg-white flex flex-col justify-between">
          <div class="bg-[#0F766E] text-white px-3.5 py-2 font-mono-tech text-[11px] font-bold">02. DUAL THERAPEUTIC SHAMPOO ARCHITECTURE (17 KOREAN ODM SKUs)</div>
          <div class="p-3.5 space-y-2.5 flex-1 flex flex-col justify-between text-[11px]">
            <div class="p-2.5 bg-[#F0FDFA] border border-teal-400"><strong class="text-[#0F766E] block">100% Veterinary Hospital Exclusive (Separated from SISPET Retail Brand)</strong>Pre-order fresh Korean ODM batches (36-month shelf life) protecting 45%–52% distributor &amp; hospital margins.</div>
            <div class="p-3 bg-[#F8FAFC] border-l-4 border-l-[#0F766E] border border-slate-200"><div class="flex justify-between mb-1"><strong class="text-xs text-[#0B1F3A] notranslate">TRACK 01: Clinical Edition; (Rainbow 7-Way Medicated)</strong><span class="font-mono-tech text-[10px] px-2 py-0.5 bg-[#0B1F3A] text-teal-300">KVGMP • 7 SKUs</span></div>Targeted therapeutics for Malassezia/fungal, bacterial pyoderma, seborrhea, atopy, ectoparasites &amp; pododermatitis (230ml / 150ml / 4L Gallon). &lt;2-min pathogen kill at 1:25 dilution.</div>
            <div class="p-3 bg-[#F2F8F6] border-l-4 border-l-[#2E6455] border border-emerald-200"><div class="flex justify-between mb-1"><strong class="text-xs text-[#0B1F3A] notranslate">TRACK 02: Botanical Edition; (Herbal 10-Care Collection)</strong><span class="font-mono-tech text-[10px] px-2 py-0.5 bg-[#2E6455] text-white">Fast-Track US • 10 SKUs</span></div>Post-Rx barrier care for 3–5 layer pet skin: EWG Green micelles, 5-Free clean policy, Sookmyung patented Pomegranate, 5% Oatmeal &amp; Lick-Safe Cat formula.</div>
            <div class="grid grid-cols-3 gap-2 bg-[#0B1F3A] text-white p-2.5 font-mono-tech text-[10.5px]">
              <div><span class="text-teal-300 block">FORMATS:</span>150ml • 230ml • 500ml • 4L</div>
              <div><span class="text-teal-300 block">LEAD TIME:</span>30–45d Fresh Batch</div>
              <div><span class="text-teal-300 block">SAMPLES:</span>5–7d DHL/FedEx Box</div>
            </div>
          </div>
        </div>
      </div>`, 'SLIDE 01 / 03');

    const ceCards = ce.map((p, i) => `
      <div class="border bg-[#F8FAFC]" style="border-color:${p.color}">
        <div class="text-white font-bold px-2 py-1 text-center notranslate" style="background:${p.color}">0${i+1}. ${p.shortName.replace(' Shampoo','').replace(' (4% / 2%)','')}</div>
        <div class="p-2 text-[10.2px]"><strong class="block mb-0.5" style="color:${p.color}">${p.actives.split(',').slice(0,2).join(' +')}</strong>${p.category} (${p.volume.split(' ')[0]})</div>
      </div>`).join('');

    const s2 = slideWrap('#0F766E',
      'CORE PRODUCT LINE 01 // KOREAN KVGMP MEDICATED DERMATOLOGY (RAINBOW 7-WAY)',
      'SISTAR MedIX — Clinical Edition; (Full Lineup Visual & 7-Way Summary)',
      '230ml / 150ml / 4L Gallon',
      `<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div class="lg:col-span-8 border-2 border-[#0B1F3A] bg-white p-2 flex flex-col justify-between">
          <div class="bg-[#0B1F3A] text-teal-300 px-3 py-1 font-mono-tech text-[10px] font-bold flex justify-between"><span>CLINICAL EDITION; RAINBOW 7-WAY FULL LINEUP</span><span>UV-OPAQUE HDPE + INDUCTION SEAL</span></div>
          <div class="flex-1 flex items-center justify-center p-1"><img src="./storage/posters/clinical-edition-full.jpg?v=23" onerror="this.onerror=null;this.src='./storage/posters/clinical-edition-poster.png'" alt="Clinical Edition Full Lineup" class="max-h-[300px] w-full object-contain"></div>
        </div>
        <div class="lg:col-span-4 flex flex-col justify-between gap-2.5 text-[11px]">
          <div class="p-3 bg-[#F0FDFA] border border-teal-400 flex-1"><strong class="font-mono-tech text-[#0F766E] block mb-1">01. CHX STABILIZATION &amp; &lt;2-MIN KILL</strong>Prevents 99% anionic surfactant precipitation. Eliminates <em>S. intermedius</em> &amp; <em>M. pachydermatis</em> in &lt;2 min (1:25) with 24-hr keratin binding.</div>
          <div class="p-3 bg-[#F8FAFC] border border-slate-300 flex-1"><strong class="font-mono-tech text-[#0B1F3A] block mb-1">02. 4-WEEK VET UNIVERSITY TRIAL</strong>Chonbuk Nat'l Univ + 5 Clinics: <strong>Inflammation -81.56%</strong> | <strong>Scaling -81.42%</strong> | <strong>Malodor -80.34%</strong> | <strong>Pruritus -78.56%</strong> | <strong>Erythema -74.18%</strong>.</div>
          <div class="p-3 bg-[#F2F8F6] border border-emerald-300 flex-1"><strong class="font-mono-tech text-[#2E6455] block mb-1">03. PIC MATRIX &amp; APQA CFS DOSSIER</strong>Buffered at pH 5.80&plusmn;1.00; Draize Near-Zero irritation. Supplied with Korean APQA Free Sales (CFS), KVGMP Cert &amp; HPLC COA.</div>
        </div>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">${ceCards}</div>`, 'SLIDE 02 / 03');

    const beCards = be.map((p, i) => `
      <div class="p-2 border border-slate-200 bg-[#F8FAFC] flex gap-2 text-[10.3px]">
        <span class="px-1.5 py-0.5 text-white font-mono-tech font-bold h-fit" style="background:${p.color}">${String(i+1).padStart(2,'0')}</span>
        <div><strong class="text-[#0B1F3A] notranslate">${p.shortName} (${p.volume.split(' ')[0]}):</strong> ${p.category} — ${p.actives.split(',').slice(0,2).join(', ')}.</div>
      </div>`).join('');

    const s3 = slideWrap('#2E6455',
      'CORE PRODUCT LINE 02 // KOREAN CGMP HERBAL & HYPOALLERGENIC 10-CARE COLLECTION',
      'SISTAR MedIX — Botanical Edition; (Full Collection Visual & 10-SKU Summary)',
      'FAST-TRACK US & GLOBAL',
      `<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch">
        <div class="lg:col-span-4 border-2 border-[#2E6455] bg-white p-2 flex flex-col justify-between items-center">
          <div class="w-full bg-[#2E6455] text-white text-center py-1 font-mono-tech text-[10px] font-bold">BOTANICAL EDITION; 10-CARE COLLECTION</div>
          <img src="./storage/posters/botanical-edition-full.jpg?v=23" onerror="this.onerror=null;this.src='./storage/posters/botanical-edition-poster.png'" alt="Botanical Edition Full Poster" class="max-h-[470px] w-auto object-contain my-auto">
        </div>
        <div class="lg:col-span-8 flex flex-col justify-between gap-2.5">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[11px]">
            <div class="p-2.5 bg-[#F2F8F6] border border-emerald-400"><strong class="text-[#1E4D3B] block mb-0.5">1. 3–5 Layer Barrier Lock</strong>Prevents post-Rx lipid stripping &amp; relapse (Tier-1 Fast-Track US/Global import).</div>
            <div class="p-2.5 bg-[#F0FDFA] border border-teal-400"><strong class="text-[#0F766E] block mb-0.5">2. EWG Green &amp; 5-Free</strong>0% Parabens, Mineral/Animal Oil, Dyes &amp; Harsh Silicones. Draize eye/skin tested.</div>
            <div class="p-2.5 bg-[#FDF8F0] border border-amber-400"><strong class="text-[#8C5A1B] block mb-0.5">3. Patented Herbs &amp; Lick-Safe</strong>Sookmyung patented Pomegranate, 5% Oatmeal &amp; edible feline surfactants.</div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${beCards}</div>
          <div class="p-2.5 bg-[#0B1F3A] text-white font-mono-tech text-[10.5px] flex flex-wrap justify-between gap-2">
            <span class="text-teal-300 font-bold">KOREAN CGMP ODM &amp; FAST-TRACK EXPORT:</span>
            <span>MOQ: ~1,000 pcs/SKU (4L Gallon Option) | Lead Time: 30–45d | Samples: 5–7d DHL/FedEx</span>
          </div>
        </div>
      </div>`, 'SLIDE 03 / 03');

    return s1 + s2 + s3;
  }

  function buildAyurvedicDeck(prods) {
    const syrups = prods.filter(p => p.track === 'ayurvedic' && p.subGroup === 'oral');
    const topicals = prods.filter(p => p.track === 'ayurvedic' && p.subGroup === 'topical');

    const s1 = slideWrap('#8C5A1B',
      'TRACK 03 EXECUTIVE DECK // 70+ YEAR STANDARDIZED PHYTOGENIC COMPANION RANGE',
      'SISTAR MedIX — Ayurvedic Therapy; (Holistic In-and-Out Phytogenic Therapeutics)',
      '10 PHYTOGENIC SKUs',
      `<div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="p-2.5 bg-[#FDF8F0] border border-amber-300 border-l-4 border-l-[#8C5A1B]"><strong class="text-sm text-[#0B1F3A] block">70+ Yrs Phytogenic R&amp;D</strong><span class="text-[11px] text-slate-600">Ayurvedic &amp; ethno-veterinary wisdom standardized by chromatography</span></div>
        <div class="p-2.5 bg-[#FDF8F0] border border-amber-300 border-l-4 border-l-[#1E4D3B]"><strong class="text-sm text-[#0B1F3A] block">22+ Granted Patents</strong><span class="text-[11px] text-slate-600">Backed by 1,250+ peer-reviewed papers &amp; 250+ M.V.Sc / PhD theses</span></div>
        <div class="p-2.5 bg-[#FDF8F0] border border-amber-300 border-l-4 border-l-[#0F766E]"><strong class="text-sm text-[#0B1F3A] block">HPLC / GC-MS Fingerprint</strong><span class="text-[11px] text-slate-600">Reproducible bioactive marker lock &amp; WHO herbal microbiology QC</span></div>
        <div class="p-2.5 bg-[#FDF8F0] border border-amber-300 border-l-4 border-l-[#991B1B]"><strong class="text-sm text-[#0B1F3A] block">100% Residue &amp; Steroid Free</strong><span class="text-[11px] text-slate-600">7 Palatable Oral Pet Syrups (200ml) + 3 Topical Wound/Ecto Formulas</span></div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch text-[11px]">
        <div class="lg:col-span-6 border border-slate-300 bg-[#F8FAFC] p-3.5 flex flex-col justify-between space-y-2.5">
          <div class="font-mono-tech font-bold text-[#1E4D3B]">01. SIX SPECIALIZED PHYTOGENIC RESEARCH DIVISIONS</div>
          <div class="grid grid-cols-12 gap-3 items-center bg-white p-2 border border-slate-200">
            <img src="./storage/research/res-phytochem-extraction.jpg?v=23" alt="Phytochemistry Lab" class="col-span-5 w-full h-24 object-cover">
            <div class="col-span-7">Molecular-scale botanical characterization locking reproducible biomarkers via hyphenated chromatography and LD50 safety profiling.</div>
          </div>
          <div class="grid grid-cols-2 gap-2 text-[10.5px]">
            <div class="p-2 bg-white border border-slate-200"><strong class="text-[#1E4D3B] block">1. Phytochemistry:</strong> Bioactivity-guided extraction &amp; UV/IR/NMR/MS elucidation.</div>
            <div class="p-2 bg-white border border-slate-200"><strong class="text-[#1E4D3B] block">2. Instrumentation:</strong> HPLC, HPTLC, GC-MS-QQQ &amp; AAS heavy-metal QC.</div>
            <div class="p-2 bg-white border border-slate-200"><strong class="text-[#1E4D3B] block">3. Formulation Dev:</strong> Palatable oral syrups &amp; non-stinging dermal sprays.</div>
            <div class="p-2 bg-white border border-slate-200"><strong class="text-[#1E4D3B] block">4. WHO Micro &amp; Tox:</strong> WHO bioburden SOPs, MIC assays &amp; hospital trials.</div>
          </div>
        </div>
        <div class="lg:col-span-6 border border-amber-300 bg-white p-3.5 flex flex-col justify-between space-y-2.5">
          <div class="font-mono-tech font-bold text-[#8C5A1B]">02. ANTIBIOTIC-SPARING &amp; STEROID-FREE CLINICAL VALUE</div>
          <div class="p-2.5 bg-[#FDF8F0] border border-amber-300"><strong class="text-[#8C5A1B] block mb-0.5">Safe Chronic Organ &amp; Dermal Management</strong>Resolves systemic pruritic inflammation, azole/NSAID hepatic stress, feline CKD/FLUTD, and immunosuppression without steroid side effects.</div>
          <div class="grid grid-cols-2 gap-2.5">
            <div class="p-2.5 bg-[#F8FAFC] border border-slate-200"><strong class="text-[#0B1F3A] block mb-1">7 Oral Pet Syrups (200ml)</strong>Anbioflam • Aptimore • Ferrocom • Immuplus • Magacal • Meboliv • Nephtone</div>
            <div class="p-2.5 bg-[#F8FAFC] border border-slate-200"><strong class="text-[#0B1F3A] block mb-1">3 Topical Formulas (100/200ml)</strong>SkinHeal Wound Spray • TifliBan Coat Cleanser • Tiflicon Flea/Tick Spray</div>
          </div>
          <div class="p-2.5 bg-[#0B1F3A] text-white font-mono-tech text-[10.5px]">Supplied in Unified SISTAR MedIX Clinical Cartons or Custom Private-Label ODM</div>
        </div>
      </div>`, 'SLIDE 01 / 03');

    const s2Imgs = syrups.map(p => `<img src="${p.image}" alt="${p.shortName}" class="h-36 w-auto object-contain">`).join('');
    const s2Cards = syrups.map((p, i) => `
      <div class="border bg-[#FDF8F0]" style="border-color:${p.color}">
        <div class="text-white font-bold px-2 py-1 text-center notranslate" style="background:${p.color}">0${i+1}. ${p.shortName.replace(' Pet Syrup','')}</div>
        <div class="p-2 text-[10.2px]"><strong class="block mb-0.5" style="color:${p.color}">${p.actives.split(',').slice(0,2).join(' /')}</strong>${p.category.replace(' (Oral Phytogenic Syrup)','')}</div>
      </div>`).join('');

    const s2 = slideWrap('#8C5A1B',
      'AYURVEDIC THERAPY; SUB-LINE 01 // SYSTEMIC INTERNAL ORGAN, DERM & IMMUNE TONICS',
      '7 Oral Herbal Pet Syrups — Full Twin-Pack Lineup & Summary (200ml Amber Glass)',
      'DOGS, PUPPIES & CATS',
      `<div class="border-2 border-[#8C5A1B] bg-white p-2.5">
        <div class="grid grid-cols-7 gap-2 items-center justify-items-center">${s2Imgs}</div>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">${s2Cards}</div>
      <div class="bg-[#0B1F3A] text-white px-4 py-2 font-mono-tech text-[10.5px] flex flex-wrap justify-between gap-2">
        <span class="text-amber-300 font-bold">STANDARD BID ORAL DOSING:</span>
        <span>Puppies/Cats (&lt;5kg): 2.5 ml | Small Dogs (4–10kg): 5.0 ml | Medium Dogs: 7.5–10 ml | Large Dogs: 10–15 ml</span>
      </div>`, 'SLIDE 02 / 03');

    const s3Imgs = topicals.map(p => `<img src="${p.image}" alt="${p.shortName}" class="h-36 w-auto object-contain">`).join('');
    const s3Cards = topicals.map((p, i) => `
      <div class="p-2 bg-[#F8FAFC] border-l-4 border border-slate-200 text-[10.8px]" style="border-left-color:${p.color}">
        <strong class="notranslate" style="color:${p.color}">0${i+8}. ${p.shortName} (${p.volume.split(' ')[0]}):</strong> ${p.category} — <em>${p.actives.split(',').slice(0,3).join(', ')}</em>.
      </div>`).join('');

    const s3 = slideWrap('#1E4D3B',
      'AYURVEDIC THERAPY; SUB-LINE 02 & MULTIMODAL HOSPITAL PROTOCOLS',
      '3 Topical Herbal Wound/Ectoparasite Formulas & In-and-Out Shampoo Synergy',
      'PESTICIDE & ALCOHOL FREE',
      `<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch">
        <div class="lg:col-span-6 border-2 border-[#1E4D3B] bg-white p-3.5 flex flex-col justify-between space-y-2">
          <div class="grid grid-cols-3 gap-3 py-2 items-center justify-items-center bg-[#F8FAFC] border border-slate-200">${s3Imgs}</div>
          <div class="space-y-2">${s3Cards}</div>
        </div>
        <div class="lg:col-span-6 border border-slate-300 bg-[#F8FAFC] p-3.5 flex flex-col justify-between">
          <div>
            <div class="font-mono-tech text-[10.5px] font-bold text-[#8C5A1B] mb-2">IN-AND-OUT CO-PRESCRIPTION MATRIX (SHAMPOO + AYURVEDA)</div>
            <table class="w-full text-left border-collapse bg-white border border-slate-300 text-[10.5px]">
              <thead><tr class="bg-[#0B1F3A] text-white font-mono-tech"><th class="p-2">Clinical Case</th><th class="p-2">Korean MedIX Bath</th><th class="p-2">Ayurvedic Co-Rx</th></tr></thead>
              <tbody class="divide-y divide-slate-200">
                <tr><td class="p-2 font-bold">Atopic Pruritus</td><td class="p-2 text-[#0F766E]">Soothdine + 5% Oatmeal</td><td class="p-2 font-bold text-[#8C5A1B]">Anbioflam + Immuplus</td></tr>
                <tr class="bg-[#F8FAFC]"><td class="p-2 font-bold">Chronic Ringworm</td><td class="p-2 text-[#0F766E]">Ketodine / Micodine</td><td class="p-2 font-bold text-[#7C2D12]">Meboliv Liver Shield</td></tr>
                <tr><td class="p-2 font-bold">Pyoderma / Wounds</td><td class="p-2 text-[#0F766E]">Chlodine 4% / Derma4</td><td class="p-2 font-bold text-[#9D174D]">SkinHeal Wound Spray</td></tr>
                <tr class="bg-[#F8FAFC]"><td class="p-2 font-bold">Ticks &amp; Anemia</td><td class="p-2 text-[#0F766E]">Paradine / TifliBan</td><td class="p-2 font-bold text-[#991B1B]">Tiflicon + Ferrocom</td></tr>
                <tr><td class="p-2 font-bold">Feline FLUTD / CKD</td><td class="p-2 text-[#2E6455]">Premier Cat + UroScan</td><td class="p-2 font-bold text-[#0F766E]">Nephtone + Aptimore</td></tr>
              </tbody>
            </table>
          </div>
          <div class="p-2.5 bg-[#0B1F3A] text-white font-mono-tech text-[10.5px]">MOQ: 1,080 pcs/SKU | HPLC Fingerprint COA, WHO Microbial Cert &amp; 16-Sec MSDS Included</div>
        </div>
      </div>`, 'SLIDE 03 / 03');

    return s1 + s2 + s3;
  }

  function buildVetRxDeck(prods) {
    const vp = prods.filter(p => p.track === 'pharma');
    const otic5 = vp.slice(0, 5);
    const tabs6 = vp.slice(5, 11);

    const s1 = slideWrap('#1D4ED8',
      'TRACK 04 EXECUTIVE DECK // KOREAN KVGMP CLINIC-EXCLUSIVE OTIC & PHARMACEUTICAL LINE',
      'SISTAR MedIX — Vet Rx; (Otic Biofilm Care & KVGMP Prescription Pharmaceuticals)',
      '11 CLINIC SKUs • ZERO SUPPLEMENTS',
      `<div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="p-2.5 bg-[#EFF6FF] border border-blue-300 border-l-4 border-l-[#1D4ED8]"><strong class="text-sm text-[#0B1F3A] block">100% Pure Clinical Line</strong><span class="text-[11px] text-slate-600">Strictly excludes retail supplements; dedicated to licensed veterinarians</span></div>
        <div class="p-2.5 bg-[#F0FDFA] border border-teal-300 border-l-4 border-l-[#0F766E]"><strong class="text-sm text-[#0B1F3A] block">Wave 1: 4 Otic Flushes</strong><span class="text-[11px] text-slate-600">Quasi-drug ear cleansers &amp; Tris-EDTA ready for fast-track co-loading</span></div>
        <div class="p-2.5 bg-[#EFF6FF] border border-blue-300 border-l-4 border-l-[#6D28D9]"><strong class="text-sm text-[#0B1F3A] block">Wave 2: 7 KVGMP Rx</strong><span class="text-[11px] text-slate-600">Cardiac, NSAID, Systemic Derm &amp; Otitis Rx open for MoA registration</span></div>
        <div class="p-2.5 bg-[#F8FAFC] border border-slate-300 border-l-4 border-l-[#0B1F3A]"><strong class="text-sm text-[#0B1F3A] block">APQA CFS &amp; KVGMP QA</strong><span class="text-[11px] text-slate-600">Full Korean government Free Sales, SOP/MBR/CAPA &amp; HPLC COA dossiers</span></div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch">
        <div class="lg:col-span-7 border border-slate-300 bg-[#F8FAFC] p-3.5 flex flex-col justify-between">
          <div>
            <div class="font-mono-tech text-[11px] font-bold text-[#0B1F3A] mb-2">CLOSED-LOOP KOREAN KVGMP PHARMACEUTICAL QUALITY SYSTEM</div>
            <div class="bg-white border border-slate-200 p-1.5"><img src="./storage/evidence/diagram-qms-loop.svg?v=23" alt="KVGMP QMS" class="w-full h-auto"></div>
          </div>
          <div class="grid grid-cols-2 gap-2.5 text-[11px]">
            <div class="p-2.5 bg-[#F0FDFA] border border-teal-400"><strong class="text-[#0F766E] block mb-0.5">WAVE 01 // IMMEDIATE CO-LOAD (4 OTIC SKUs)</strong>70%+ of canine dermatology cases involve otitis externa. <em>Tris-EDTA, Mitemaxi, Otimaxi &amp; Otiguard</em> ship immediately with shampoos.</div>
            <div class="p-2.5 bg-[#EFF6FF] border border-blue-400"><strong class="text-[#1D4ED8] block mb-0.5">WAVE 02 // PHASED MoA REGISTRATION (7 Rx SKUs)</strong><em>Polecin, Heartmedin (Pimobendan), Heart Protect, Meloxivet, Enroflo 50, Terbina &amp; Tealosin 60</em> backed by full KVGMP dossiers.</div>
          </div>
        </div>
        <div class="lg:col-span-5 border border-blue-300 bg-white p-3.5 flex flex-col justify-between">
          <div class="font-mono-tech text-[11px] font-bold text-[#1D4ED8] border-b border-blue-100 pb-1.5">OFFICIAL KOREAN REGULATORY SPECIMENS</div>
          <div class="grid grid-cols-3 gap-2 my-auto py-2 text-center font-mono-tech text-[9.5px]">
            <div class="border border-slate-200 p-1 bg-[#F8FAFC]"><img src="./storage/evidence/specimen-apqa-cfs.svg?v=23" class="w-full h-36 object-contain"><strong>APQA CFS</strong></div>
            <div class="border border-slate-200 p-1 bg-[#F8FAFC]"><img src="./storage/evidence/specimen-kvgmp-cert.svg?v=23" class="w-full h-36 object-contain"><strong>KVGMP Cert</strong></div>
            <div class="border border-slate-200 p-1 bg-[#F8FAFC]"><img src="./storage/evidence/specimen-hplc-coa.svg?v=23" class="w-full h-36 object-contain"><strong>HPLC COA</strong></div>
          </div>
          <div class="p-2.5 bg-[#0B1F3A] text-white font-mono-tech text-[10.5px]">Open for Distributor Territory Reservation &amp; Regulatory Dossier Pre-Filing</div>
        </div>
      </div>`, 'SLIDE 01 / 03');

    const oticImgs = otic5.map(p => `<img src="${p.image}" alt="${p.shortName}" class="h-40 w-auto object-contain">`).join('');
    const oticCards = otic5.map((p, i) => `
      <div class="border bg-[#F8FAFC] flex flex-col justify-between" style="border-color:${p.color}">
        <div class="text-white font-bold px-2 py-1 text-center notranslate" style="background:${p.color}">0${i+1}. ${p.shortName}</div>
        <div class="p-2.5 text-[10.4px] flex-1"><strong class="block mb-1" style="color:${p.color}">${p.actives}</strong>${p.indications}</div>
        <div class="px-2 py-1 bg-white border-t border-slate-200 font-mono-tech text-[9.5px] font-bold" style="color:${p.color}">${p.pipelineStatus}</div>
      </div>`).join('');

    const s2 = slideWrap('#0F766E',
      'VET RX; SUB-LINE 01 // VETERINARY OTIC BIOFILM CARE & OTITIS EXTERNA MEDICATION',
      '4 Fast-Track Otic Canal Solutions + Polecin Triple-Action Otic Rx Drops (5 SKUs)',
      'SOFT TAPERED OTIC NOZZLE',
      `<div class="border-2 border-[#0F766E] bg-white p-3"><div class="grid grid-cols-5 gap-3 items-center justify-items-center">${oticImgs}</div></div>
       <div class="grid grid-cols-1 sm:grid-cols-5 gap-2.5 flex-1">${oticCards}</div>`, 'SLIDE 02 / 03');

    const tabImgs = tabs6.map(p => `<img src="${p.image}" alt="${p.shortName}" class="h-36 w-auto object-contain">`).join('');
    const tabCards = tabs6.map((p, i) => `
      <div class="p-2.5 border bg-[#F8FAFC] text-[10.6px]" style="border-color:${p.color}">
        <div class="flex justify-between font-bold mb-0.5" style="color:${p.color}"><span class="notranslate">${String(i+6).padStart(2,'0')}. ${p.shortName}</span><span class="font-mono-tech text-[9.5px]">${p.volume.split(' ')[0]}T</span></div>
        <strong class="text-[#0B1F3A] block mb-0.5">${p.actives}</strong>${p.indications}
      </div>`).join('');

    const s3 = slideWrap('#1D4ED8',
      'VET RX; SUB-LINE 02 // PHASED KOREAN KVGMP SYSTEMIC PHARMACEUTICAL PIPELINE',
      '6 KVGMP Veterinary Prescription Tablets & Chewables — Cardiology, NSAID & Systemic Derm',
      'UNIT-DOSE ALU BLISTERS',
      `<div class="border-2 border-[#1D4ED8] bg-white p-2.5"><div class="grid grid-cols-6 gap-2.5 items-center justify-items-center">${tabImgs}</div></div>
       <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 flex-1">${tabCards}</div>
       <div class="bg-[#0B1F3A] text-white px-4 py-2 font-mono-tech text-[10.5px] flex justify-between"><span class="text-blue-300 font-bold">KVGMP REGISTRATION PIPELINE:</span><span>APQA CFS, Stability &amp; Analytical Dossiers Supplied for National MoA Licensing</span></div>`, 'SLIDE 03 / 03');

    return s1 + s2 + s3;
  }

  function buildMasterDeck() {
    // ZERO non-functional "EXECUTIVE PRESENTATION STRUCTURE" box — direct executive slides!
    const s1 = slideWrap('#0F766E',
      'MASTER CORPORATE BROCHURE // *SC - SISTAR COMPANY & VETERINARY CLINIC SOVEREIGNTY',
      'SISTAR MedIX; — Veterinary Clinic Exclusive Healthcare & Global Korean ODM Platform',
      '38 CLINIC SKUs • 8 BASES',
      `<div class="grid grid-cols-2 lg:grid-cols-5 gap-2.5 text-center bg-[#0B1F3A] text-white p-2.5 font-mono-tech">
        <div class="border-r border-slate-700"><strong class="text-lg text-teal-300 block">25+ YRS</strong><span class="text-[10px] text-slate-300">IVD &amp; Med-Device Mfg</span></div>
        <div class="border-r border-slate-700"><strong class="text-lg text-white block">20 YRS</strong><span class="text-[10px] text-slate-300">Pet &amp; Vet Track Record</span></div>
        <div class="border-r border-slate-700"><strong class="text-lg text-amber-300 block">70+ YRS</strong><span class="text-[10px] text-slate-300">Phytogenic R&amp;D Alliance</span></div>
        <div class="border-r border-slate-700"><strong class="text-lg text-teal-300 block">38 SKUs</strong><span class="text-[10px] text-slate-300">4 Clinic-Exclusive Tracks</span></div>
        <div><strong class="text-lg text-emerald-300 block">45–52%</strong><span class="text-[10px] text-slate-300">Protected Partner Margin</span></div>
      </div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch">
        <div class="lg:col-span-5 border border-slate-300 bg-[#F8FAFC] p-3.5 flex flex-col justify-between space-y-2.5 text-[11px]">
          <div class="grid grid-cols-2 gap-2">
            <img src="./storage/corporate/hq-building-main.jpg?v=23" alt="HQ Main" class="w-full h-28 object-cover border border-slate-300">
            <img src="./storage/corporate/hq-building-wing.jpg?v=23" alt="HQ Wing" class="w-full h-28 object-cover border border-slate-300">
          </div>
          <div class="bg-white border border-slate-200 p-2.5 space-y-1">
            <div><strong class="text-[#0B1F3A]">Parent Enterprise:</strong> *SC - SISTAR COMPANY (<code>sistarcompany.com</code>)</div>
            <div><strong class="text-[#0B1F3A]">Manufacturer:</strong> SISTAR Bio Health Korea (SISTAR BH Korea)</div>
            <div><strong class="text-[#0B1F3A]">CEO / Korean HQ:</strong> Dennii Ku | Giheung-gu, Yongin-si, Gyeonggi-do, Korea</div>
            <div><strong class="text-[#0B1F3A]">Certifications:</strong> KVGMP • CGMP • ISO 13485 • ISO 17025 • APQA CFS</div>
          </div>
          <div class="p-2.5 bg-white border-l-4 border-l-[#0F766E] italic text-slate-700">"Restoring clinical and economic sovereignty to veterinary hospitals with stabilized Korean formulations, shelf-commanding packaging, and zero mass-retail price leakage." — <strong>Dennii Ku, CEO</strong></div>
        </div>
        <div class="lg:col-span-7 border border-slate-300 bg-white p-3.5 flex flex-col justify-between space-y-2.5">
          <div class="font-mono-tech text-[11px] font-bold text-[#0F766E]">ONE PARENT ENTERPRISE (*SC) — TWO ZERO-CONFLICT COMPANION DIVISIONS</div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
            <div class="border-2 border-[#0F766E] p-3 bg-[#F0FDFA] space-y-1"><span class="font-mono-tech text-[9.5px] px-2 py-0.5 bg-[#0B1F3A] text-teal-300 font-bold">DIVISION 01 • 100% VET EXCLUSIVE</span><div class="text-base font-bold text-[#0B1F3A] notranslate">SISTAR MedIX</div>38 clinical formulations across Medicated Shampoos (7), Herbal Post-Rx Care (10), Ayurvedic Syrups/Sprays (10) &amp; Otic/KVGMP Pharma (11) + USPTO Diagnostic Litter.</div>
            <div class="border border-[#2E6455] p-3 bg-[#F2F8F6] space-y-1"><span class="font-mono-tech text-[9.5px] px-2 py-0.5 bg-[#2E6455] text-white font-bold">DIVISION 02 • PETFOOD &amp; RETAIL</span><div class="text-base font-bold text-[#0B1F3A] notranslate">SISPET (sispet.sistarcompany.com)</div>Korean HACCP daily pet nutrition, 23%-moisture soft kibble, functional treats &amp; retail grooming—serving retail chains without cannibalizing vet clinics.</div>
          </div>
          <div class="border border-[#0B1F3A] bg-[#0B1F3A] p-1.5"><img src="./storage/evidence/diagram-holistic-triad.svg?v=23" alt="Holistic Triad" class="w-full h-auto"></div>
        </div>
      </div>`, 'SLIDE 01 / 04');

    const s2 = slideWrap('#0284C7',
      'INDUSTRIAL BACKBONE // SISTAR BIO HEALTH KOREA, VIETNAM DFU PLANT & PT. SISTAR INDONESIA',
      'Dual-Shore GMP/ISO Manufacturing (Korea + Vietnam) & Direct Global Distribution Network',
      'CHINA+1 SUPPLY RESILIENCE',
      `<div class="border border-[#0B1F3A] bg-[#0B1F3A] p-1.5"><img src="./storage/manufacturer/diagram-sbhk-global-network.svg?v=23" alt="Global Network" class="w-full h-auto"></div>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch text-[11px]">
        <div class="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="border border-slate-300 bg-[#F8FAFC] p-3 flex flex-col justify-between"><div><div class="font-mono-tech text-[10px] font-bold text-[#0F766E] mb-1">01. KOREA MOTHER PLANT &amp; R&amp;D</div>25+ yrs exporting IVD (POCT, ELISA, PCR, OPTIBIO FIA), USDA/AOAC (#082502) food-safety kits &amp; KVGMP veterinary dermatology/pharma.</div><div class="pt-2 font-mono-tech text-[10px] font-bold text-[#0B1F3A]">KORUS FTA (US) • APQA CFS Hub</div></div>
          <div class="border-2 border-[#0284C7] bg-[#F0F9FF] p-3 flex flex-col justify-between"><div><div class="font-mono-tech text-[10px] font-bold text-[#0284C7] mb-1">02. VIETNAM PLANT — DFU (SHTP)</div>Saigon Hi-Tech Park (HCMC) 1,300 m² Class 10,000 Cleanroom. TÜV Rheinland ISO 13485, 9001 &amp; 17025. Produces 19 Vet Rapid POCT Kits &amp; SafeCell devices.</div><div class="pt-2 font-mono-tech text-[10px] font-bold text-[#0284C7]">dfu.com.vn • MEDICA Exhibitor</div></div>
        </div>
        <div class="lg:col-span-6 border-2 border-[#B45309] bg-[#FDF8F0] p-3 flex flex-col justify-between">
          <div class="font-mono-tech text-[10.5px] font-bold text-[#B45309]">03. PT. SISTAR INDONESIA (13+ YRS) &amp; SISTAR VIETNAM (15+ YRS)</div>
          <div class="bg-[#071529] p-1 my-1"><img src="./storage/indonesia/diagram-indonesia-archipelago-network.svg?v=23" alt="Indonesia 5 Hubs" class="w-full h-28 object-contain"></div>
          <div><strong>PT. SISTAR Indonesia:</strong> Kementan/BPOM CDOB importer operating 5 Cold-Chain Hubs (98% In-Stock), 9 Divisions &amp; 6 Marketplaces. <strong>SISTAR Vietnam:</strong> HCMC &amp; Hanoi nationwide medical/vet distribution.</div>
        </div>
      </div>`, 'SLIDE 02 / 04');

    const s3 = slideWrap('#0F766E',
      'COMPLETE 38-SKU HOSPITAL PORTFOLIO & USPTO PATENTED DIAGNOSTIC LITTER',
      'Four Synergistic Clinical Product Tracks + US-Patented Feline Urine Diagnostic Litter',
      'CLICK ANY CARD TO OPEN LINE DECK',
      `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1 text-[11px]">
        <a href="https://sistar-medix.sistarcompany.com/brochure-shampoo.html" class="border-2 border-[#0F766E] bg-white p-3 flex flex-col justify-between no-underline text-inherit hover:shadow-md"><div><span class="font-mono-tech text-[10px] px-2 py-0.5 bg-[#0B1F3A] text-teal-300 font-bold">TRACK 01 • 7 SKUs</span><h3 class="text-sm font-bold text-[#0B1F3A] mt-1.5 mb-1 notranslate">Clinical Edition;</h3><img src="./storage/posters/clinical-edition-full.jpg?v=23" onerror="this.onerror=null;this.src='./storage/posters/clinical-edition-poster.png'" class="w-full h-24 object-contain my-2 border border-slate-100"><p class="m-0 text-slate-600">Korean KVGMP Rainbow 7-Way medicated shampoos (230ml/4L) &amp; Derma4 mousse (-81.56% inflammation).</p></div><span class="font-mono-tech text-[10.5px] font-bold text-[#0F766E] pt-2">Open Shampoo Deck &rarr;</span></a>
        <a href="https://sistar-medix.sistarcompany.com/brochure-shampoo.html" class="border-2 border-[#2E6455] bg-white p-3 flex flex-col justify-between no-underline text-inherit hover:shadow-md"><div><span class="font-mono-tech text-[10px] px-2 py-0.5 bg-[#2E6455] text-white font-bold">TRACK 02 • 10 SKUs</span><h3 class="text-sm font-bold text-[#0B1F3A] mt-1.5 mb-1 notranslate">Botanical Edition;</h3><img src="./storage/posters/botanical-edition-full.jpg?v=23" onerror="this.onerror=null;this.src='./storage/posters/botanical-edition-poster.png'" class="w-full h-24 object-contain my-2 border border-slate-100"><p class="m-0 text-slate-600">Fast-Track US/Global Korean CGMP herbal care: EWG Green, 5-Free, Pomegranate, 5% Oatmeal &amp; Lick-Safe Cat.</p></div><span class="font-mono-tech text-[10.5px] font-bold text-[#2E6455] pt-2">Open Shampoo Deck &rarr;</span></a>
        <a href="https://sistar-medix.sistarcompany.com/brochure-ayurvedic.html" class="border-2 border-[#8C5A1B] bg-white p-3 flex flex-col justify-between no-underline text-inherit hover:shadow-md"><div><span class="font-mono-tech text-[10px] px-2 py-0.5 bg-[#8C5A1B] text-white font-bold">TRACK 03 • 10 SKUs</span><h3 class="text-sm font-bold text-[#0B1F3A] mt-1.5 mb-1 notranslate">Ayurvedic Therapy;</h3><div class="grid grid-cols-2 gap-1 my-2 h-24 items-center justify-items-center border border-slate-100 p-1"><img src="./storage/products/ayurvedic/anbioflam.png?v=23" class="max-h-20 object-contain"><img src="./storage/products/ayurvedic/skinheal.png?v=23" class="max-h-20 object-contain"></div><p class="m-0 text-slate-600">70-Yr HPLC-fingerprinted, steroid-free oral herbal pet syrups (7) &amp; topical herbal wound/flea-tick sprays (3).</p></div><span class="font-mono-tech text-[10.5px] font-bold text-[#8C5A1B] pt-2">Open Ayurvedic Deck &rarr;</span></a>
        <a href="https://sistar-medix.sistarcompany.com/brochure-vetrx.html" class="border-2 border-[#1D4ED8] bg-white p-3 flex flex-col justify-between no-underline text-inherit hover:shadow-md"><div><span class="font-mono-tech text-[10px] px-2 py-0.5 bg-[#1D4ED8] text-white font-bold">TRACK 04 • 11 SKUs</span><h3 class="text-sm font-bold text-[#0B1F3A] mt-1.5 mb-1 notranslate">Vet Rx; (Otic &amp; Pharma)</h3><div class="grid grid-cols-2 gap-1 my-2 h-24 items-center justify-items-center border border-slate-100 p-1"><img src="./storage/products/pharma/tris-edta.png?v=23" class="max-h-20 object-contain"><img src="./storage/products/pharma/heartmedin.png?v=23" class="max-h-20 object-contain"></div><p class="m-0 text-slate-600">Zero supplements: 4 Fast-Track Otic Flushes (Tris-EDTA) + 7 KVGMP Rx medicines (Pimobendan, Meloxicam).</p></div><span class="font-mono-tech text-[10.5px] font-bold text-[#1D4ED8] pt-2">Open Vet Rx Deck &rarr;</span></a>
      </div>
      <div class="border-2 border-[#0B1F3A] bg-[#F8FAFC] p-3 grid grid-cols-1 lg:grid-cols-12 gap-3 items-center">
        <div class="lg:col-span-7"><div class="font-mono-tech text-[10px] font-bold text-[#0F766E]">USPTO PATENT NO. US8062902B2 • SGS CERTIFIED • TIER-1 US SKU</div><div class="text-sm font-bold text-[#0B1F3A]">Clinical Edition; UroScan — 5-Color Feline Urine Diagnostic Silica Litter</div><p class="text-[11px] text-slate-600 m-0">Detects silent feline FLUTD, uroliths, liver bilirubin &amp; CKD proteinuria at home. Co-loadable with Rx Diets.</p></div>
        <div class="lg:col-span-5 grid grid-cols-5 gap-1 text-center font-mono-tech text-[9.5px]"><div class="p-2 bg-[#FEFCE8] border border-amber-300"><strong>Yellow</strong><br>Normal</div><div class="p-2 bg-[#FFF7ED] border border-orange-300"><strong>Orange</strong><br>Bilirubin</div><div class="p-2 bg-[#ECFDF5] border border-emerald-300"><strong>Green</strong><br>Alkali</div><div class="p-2 bg-[#FFF1F2] border border-rose-300"><strong>Red</strong><br>Blood</div><div class="p-2 bg-[#EFF6FF] border border-blue-300"><strong>Blue</strong><br>Protein</div></div>
      </div>`, 'SLIDE 03 / 04');

    const s4 = slideWrap('#0F766E',
      'SCIENTIFIC PROOF, REGULATORY TRANSPARENCY & GLOBAL ODM EXECUTION',
      'R&D Clinical Validation, US/Global Market-Entry Tiers, Container Specs & Partner Desk',
      'KORUS FTA • 36-MO SHELF LIFE',
      `<div class="grid grid-cols-1 lg:grid-cols-12 gap-4 flex-1 items-stretch text-[11px]">
        <div class="lg:col-span-6 flex flex-col justify-between gap-2.5">
          <div class="border border-slate-300 bg-white p-1.5"><img src="./storage/evidence/diagram-skin-layers.svg?v=23" alt="Epidermal Histology" class="w-full h-auto"></div>
          <div class="p-3 bg-[#F0FDFA] border border-teal-400"><strong class="font-mono-tech text-[#0F766E] block mb-0.5">TIER-1: IMMEDIATE US &amp; GLOBAL COMMERCIAL ENTRY (FAST-TRACK)</strong><em>Botanical Edition;</em> (10), <em>Otic Cleansers</em> (Tris-EDTA, Otimaxi, Otiguard) &amp; <em>USPTO UroScan Litter</em> import immediately with <strong>KORUS FTA</strong> tariff benefits.</div>
          <div class="p-3 bg-[#F8FAFC] border border-slate-300"><strong class="font-mono-tech text-[#0B1F3A] block mb-0.5">TIER-2: NATIONAL MoA / EPA / FDA-CVM REGISTRATION &amp; ODM</strong><em>Clinical Edition;</em> Medicated, <em>Ayurvedic Syrups</em> &amp; <em>VetRx</em> tablets include full Korean APQA CFS, KVGMP &amp; 16-item HPLC COA dossiers.</div>
        </div>
        <div class="lg:col-span-6 flex flex-col justify-between gap-2.5">
          <div class="border border-slate-300 bg-white">
            <div class="bg-[#0B1F3A] text-white px-3 py-1.5 font-mono-tech text-[10px] font-bold">EXPORT MASTER CARTON &amp; CONTAINER SPECIFICATIONS</div>
            <table class="w-full text-left border-collapse text-[10.5px] font-mono-tech">
              <thead><tr class="bg-[#F4F6F9] border-b border-slate-200"><th class="p-1.5">Format</th><th class="p-1.5">Units/Carton</th><th class="p-1.5">Pilot MOQ / 20ft FCL</th></tr></thead>
              <tbody class="divide-y divide-slate-200">
                <tr><td class="p-1.5 font-sans font-bold">Clinical 230ml / Derma4 150ml</td><td class="p-1.5">36 / 40 pcs</td><td class="p-1.5">1,008 / ~23,000 pcs</td></tr>
                <tr class="bg-[#F8FAFC]"><td class="p-1.5 font-sans font-bold">Botanical 500ml / Mist 250ml</td><td class="p-1.5">24 / 30 pcs</td><td class="p-1.5">1,008 / ~11,500 pcs</td></tr>
                <tr><td class="p-1.5 font-sans font-bold">Ayurvedic / Otic / VetRx</td><td class="p-1.5">36 – 48 pcs</td><td class="p-1.5">1,080 / Mixed FCL</td></tr>
                <tr class="bg-[#F0FDFA]"><td class="p-1.5 font-sans font-bold text-[#0F766E]">4L (1-Gallon) Clinic Backbar</td><td class="p-1.5">4 Gallons</td><td class="p-1.5">200 Gal Hospital ODM</td></tr>
              </tbody>
            </table>
          </div>
          <div class="bg-[#0B1F3A] text-white p-4 space-y-2 flex-1 flex flex-col justify-between">
            <div class="flex items-center justify-between border-b border-slate-700 pb-2"><div><div class="text-lg font-bold notranslate">SISTAR <span class="text-teal-400">MedIX</span> &amp; SISPET</div><div class="font-mono-tech text-[10px] text-teal-300 notranslate">*SC - SISTAR COMPANY | SISTAR Bio Health Korea</div></div><span class="font-mono-tech text-[10px] px-2.5 py-1 bg-[#0F766E] font-bold">5–7d DHL/FedEx Samples</span></div>
            <div class="grid grid-cols-2 gap-3 font-mono-tech text-[11px]">
              <div><div class="text-[9.5px] text-slate-400">CEO</div><div class="text-sm font-bold font-sans notranslate">Dennii Ku</div><div>denniiku@sistarcompany.com</div><div>+82 10 2840 0485</div></div>
              <div><div class="text-[9.5px] text-slate-400">EXPORT DESKS</div><div class="text-teal-300">sistar-medix@sistarcompany.com</div><div class="text-emerald-300">sispet@sistarcompany.com</div><div>sistar-medix.sistarcompany.com</div></div>
            </div>
          </div>
        </div>
      </div>`, 'SLIDE 04 / 04');

    return s1 + s2 + s3 + s4;
  }

  function renderToolbar(pdfHref) {
    const slot = document.getElementById('brochureSubBarSlot');
    if (!slot) return;
    const cur = (window.location.pathname.split('/').pop() || 'brochure.html').toLowerCase();
    const act = (f) => cur === f ? 'active' : '';
    slot.innerHTML = `
    <div id="brochureSubBar" class="no-print bg-[#071529] text-white border-b border-slate-700 sticky z-40" style="top:110px;">
      <div class="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <span class="font-mono-tech text-[10.5px] text-teal-300 font-bold mr-1 whitespace-nowrap">4 BROCHURES:</span>
          <a href="https://sistar-medix.sistarcompany.com/brochure-shampoo.html" class="deck-pill notranslate ${act('brochure-shampoo.html')}">1. Therapeutic Shampoo Line</a>
          <a href="https://sistar-medix.sistarcompany.com/brochure-ayurvedic.html" class="deck-pill notranslate ${act('brochure-ayurvedic.html')}">2. Ayurvedic Therapy;</a>
          <a href="https://sistar-medix.sistarcompany.com/brochure-vetrx.html" class="deck-pill notranslate ${act('brochure-vetrx.html')}">3. Vet Rx;</a>
          <a href="https://sistar-medix.sistarcompany.com/brochure.html" class="deck-pill notranslate ${act('brochure.html')}">4. SISTAR MedIX;</a>
        </div>
        <div class="flex items-center gap-1.5 ml-auto font-mono-tech text-[11px]">
          <div id="presentControls" class="hidden items-center gap-1 mr-1">
            <button type="button" onclick="window.stepDeckSlide(-1)" class="px-2 py-1 bg-slate-800 border border-slate-600 text-white cursor-pointer">&lt; Prev</button>
            <span id="presentCounter" class="px-2 text-teal-300 font-bold">01 / 03</span>
            <button type="button" onclick="window.stepDeckSlide(1)" class="px-2 py-1 bg-slate-800 border border-slate-600 text-white cursor-pointer">Next &gt;</button>
          </div>
          <button type="button" id="presentToggleBtn" onclick="window.togglePresentMode()" class="px-2.5 py-1 bg-amber-600 hover:bg-amber-500 text-white font-bold border border-amber-400 cursor-pointer whitespace-nowrap">Present Slides</button>
          <a href="${pdfHref}" download class="px-2.5 py-1 bg-[#0F766E] hover:bg-[#14B8A6] text-white font-bold no-underline whitespace-nowrap">Download PDF</a>
          <button type="button" onclick="window.printDeckPdf()" class="px-2.5 py-1 bg-white text-[#0B1F3A] font-bold border border-slate-300 cursor-pointer whitespace-nowrap">Print / Save PDF</button>
        </div>
      </div>
    </div>`;
  }

  function updateActiveSlide() {
    const all = getSlides();
    if (!all.length) return;
    all.forEach((s, i) => s.classList.toggle('active-slide', i === idx));
    const c = document.getElementById('presentCounter');
    if (c) c.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(all.length).padStart(2, '0');
  }

  window.togglePresentMode = function() {
    const on = document.body.classList.toggle('present-mode');
    const btn = document.getElementById('presentToggleBtn');
    if (btn) btn.textContent = on ? 'Exit Fullscreen [ESC]' : 'Present Slides';
    const ctrls = document.getElementById('presentControls');
    if (ctrls) { ctrls.classList.toggle('hidden', !on); ctrls.classList.toggle('flex', on); }
    updateActiveSlide();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  window.stepDeckSlide = function(d) {
    const all = getSlides();
    if (!all.length) return;
    idx = (idx + d + all.length) % all.length;
    updateActiveSlide();
  };
  window.printDeckPdf = function() {
    if (document.body.classList.contains('present-mode')) window.togglePresentMode();
    setTimeout(() => window.print(), 150);
  };
  document.addEventListener('keydown', (e) => {
    if (!document.body.classList.contains('present-mode')) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') window.stepDeckSlide(1);
    if (e.key === 'ArrowLeft'  || e.key === 'PageUp')   window.stepDeckSlide(-1);
    if (e.key === 'Escape') window.togglePresentMode();
  });

  function initDeck() {
    const stage = document.getElementById('deckStageSlot');
    const slot = document.getElementById('brochureSubBarSlot');
    if (!stage || !window.SMX_PRODUCTS) return;
    const mode = stage.getAttribute('data-deck') || 'master';
    const pdf = (slot && slot.getAttribute('data-pdf')) || './storage/brochure/SISTAR_Company_Integrated_Brochure.pdf';
    renderToolbar(pdf);

    if (mode === 'shampoo') stage.innerHTML = buildShampooDeck(window.SMX_PRODUCTS);
    else if (mode === 'ayurvedic') stage.innerHTML = buildAyurvedicDeck(window.SMX_PRODUCTS);
    else if (mode === 'vetrx') stage.innerHTML = buildVetRxDeck(window.SMX_PRODUCTS);
    else stage.innerHTML = buildMasterDeck();

    updateActiveSlide();
    setTimeout(() => {
      const hdr = document.getElementById('site-header-slot');
      const bar = document.getElementById('brochureSubBar');
      if (hdr && bar && hdr.offsetHeight > 0) bar.style.top = hdr.offsetHeight + 'px';
    }, 120);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initDeck);
  else initDeck();
})();