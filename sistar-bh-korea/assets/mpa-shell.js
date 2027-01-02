
(function() {
  var SITE_CONFIG = {
    sk: {
      theme: "theme-sk",
      companyName: "SISTAR Korea Co., Ltd.",
      slug: "sistar-korea",
      badge: "SC.KR \u2022 AI TRADE OS",
      defaultLang: "en",
      altLang: "kr",
      langLabels: { primary: "En", alt: "Kr" },
      storageKey: "sc_mpa_lang_sk",
      ftrHeadings: {
        nav: { en: "Corporate Navigation", alt: "주요 메뉴 바로가기" },
        group: { en: "*SC Operating Corporations", alt: "*SC 글로벌 직영 법인" },
        contact: { en: "Global Trade & IR Desk", alt: "글로벌 무역 · IR 컨택 데스크" }
      },
      menu: [
        {
          file: "index.html", label: "Overview", labelAlt: "개요",
          subs: [
            { hash: "#exec-summary", code: "SK-01", title: "AI Global Trade Command", titleAlt: "AI 글로벌 무역 컨트롤타워", desc: "Asset-light Korea flagship of *SC", descAlt: "*SC 한국 무역·소싱 전담 본사" },
            { hash: "#us-benchmark-model", code: "SK-02", title: "Autonomous Trade OS", titleAlt: "자율형 글로벌 무역 OS", desc: "t=0 clearing & supply visibility", descAlt: "t=0 동시 청산 및 공급망 가시성" },
            { hash: "#core-metrics", code: "SK-03", title: "8-Hub Corridor Metrics", titleAlt: "8개국 무역 회랑 핵심 지표", desc: "KR, ID, VN, SG, CN, JP, US, IN", descAlt: "8대 전략 거점 실시간 연동" },
            { hash: "#active-deals-preview", code: "SK-04", title: "Verified Export Deals", titleAlt: "실증 수출 딜 하이라이트", desc: "Container volume & brand origination", descAlt: "컨테이너 볼륨 딜 및 브랜드 수출" }
          ]
        },
        {
          file: "about.html", label: "Company & Milestones", labelAlt: "회사소개 · 연혁",
          subs: [
            { hash: "#corporate-identity", code: "ABT-01", title: "*SC Korea Base Mandate", titleAlt: "*SC 한국 본사 미션 및 정체성", desc: "One Spark, Infinite Galaxifying", descAlt: "비제조 AI 무역 오케스트레이션" },
            { hash: "#milestones", code: "ABT-02", title: "2001–2026 Milestones", titleAlt: "2001–2026 주요 연혁·마일스톤", desc: "25-yr heritage to AI trade rebirth", descAlt: "해외 거점 개척부터 AI 전환까지" },
            { hash: "#governance-split", code: "ABT-03", title: "Dual-Entity Governance", titleAlt: "한국 내 양대 법인 역할 분리", desc: "SISTAR Korea vs. SISTAR BH Korea", descAlt: "무역 전담 vs 제조 전담 투명 분리" },
            { hash: "#leadership-alliances", code: "ABT-04", title: "Global Leadership & Hubs", titleAlt: "글로벌 리더십 및 얼라이언스", desc: "20+ yrs lived overseas BD mastery", descAlt: "20년+ 해외 현장 BD 및 IATA/IADA" }
          ]
        },
        {
          file: "ai-platform.html", label: "AI Trade OS", labelAlt: "AI 무역 플랫폼",
          subs: [
            { hash: "#control-tower", code: "OS-01", title: "Scarlet AI Control Tower", titleAlt: "Scarlet AI 무역 컨트롤타워", desc: "24/7 Ms. Scarlet B2B negotiation", descAlt: "24/7 다국어 B2B 자동 협상·견적" },
            { hash: "#customs-fta", code: "OS-02", title: "AI Customs & FTA Engine", titleAlt: "AI 통관 분류 및 FTA 관세 엔진", desc: "RCEP, IK-CEPA & AKFTA tunneling", descAlt: "HS코드 분류 및 0~5% 특혜관세" },
            { hash: "#intelligence-core", code: "OS-03", title: "24/7 Intelligence-Core", titleAlt: "24/7 무인 인텔리전스 코어", desc: "Overnight Data Factory & Exo-Brain RAG", descAlt: "야간 데이터 팩토리 및 기업 RAG" },
            { hash: "#buyers-consolidation", code: "OS-04", title: "Buy4Me Consolidation", titleAlt: "Buy4Me 다품종 컨테이너 혼적", desc: "50% pre-deposit multi-brand pooling", descAlt: "50% 선예치금 기반 무재고 혼적" }
          ]
        },
        {
          file: "trade-finance.html", label: "Trade Finance & Verticals", labelAlt: "무역금융 · 수출사업",
          subs: [
            { hash: "#ksure-bnpl", code: "FIN-01", title: "K-SURE Export BNPL", titleAlt: "K-SURE 수출신용 후불금융", desc: "100% supplier payout at B/L", descAlt: "선적 즉시 공급사 100% 대금 정산" },
            { hash: "#qubit-offsetting", code: "FIN-02", title: "70/30 PG & 4-Way Offset", titleAlt: "70/30 PG 및 4자간 무현금 상계", desc: "Webhook split & multilateral barter", descAlt: "수수료 캐시백 및 다자간 상계 결제" },
            { hash: "#five-verticals", code: "FIN-03", title: "5 Korean Export Verticals", titleAlt: "5대 한국 주력 수출 포트폴리오", desc: "Vet, Petfood, K-Beauty, AgTech, SaaS", descAlt: "동물병원·펫푸드·K뷰티·스마트팜·SaaS" },
            { hash: "#case-studies", code: "FIN-04", title: "Executed Deal Track Record", titleAlt: "실증 수출 딜 트랙레코드", desc: "10-container petfood & clinic supply", descAlt: "10컨테이너 볼륨 딜 등 실거래 검증" }
          ]
        },
        {
          file: "investors.html", label: "Investors & B2B", labelAlt: "투자정보 · B2B 제휴",
          subs: [
            { hash: "#investment-thesis", code: "IR-01", title: "Asset-Light Investment Thesis", titleAlt: "자산 경량화 핵심 투자 포인트", desc: "Zero CapEx, high-margin trade & SaaS", descAlt: "무공장 고마진 무역·SaaS 결합 구조" },
            { hash: "#unit-economics", code: "IR-02", title: "Unit Economics & Margins", titleAlt: "수익 구조 및 마진 매트릭스", desc: "45–65% Trade GM / 75–85% SaaS GM", descAlt: "무역 45~65% · AI SaaS 75~85% 마진" },
            { hash: "#b2b-tracks", code: "IR-03", title: "B2B Deal Onboarding", titleAlt: "국내 브랜드 · 해외 바이어 제휴", desc: "Turnkey export & exclusive distribution", descAlt: "수출 전담 위탁 및 국가별 총판 계약" },
            { hash: "#ir-contact", code: "IR-04", title: "Executive Deal Desk", titleAlt: "기관 투자 및 제휴 문의 데스크", desc: "Direct diligence & partnership channel", descAlt: "실사 자료 및 파트너십 직통 채널" }
          ]
        }
      ]
    },

    sbh: {
      theme: "theme-sbh",
      companyName: "SISTAR BH Korea Co., Ltd.",
      slug: "sistar-bh-korea",
      badge: "ISO 13485 \u2022 KVGMP",
      defaultLang: "en",
      altLang: "kr",
      langLabels: { primary: "En", alt: "Kr" },
      storageKey: "sc_mpa_lang_sbh",
      ftrHeadings: {
        nav: { en: "Manufacturing & R&D Pages", alt: "제조 · 연구 메뉴 바로가기" },
        group: { en: "*SC Operating Corporations", alt: "*SC 글로벌 직영 법인" },
        contact: { en: "CDMO & Institutional Desk", alt: "글로벌 CDMO · 투자 문의 데스크" }
      },
      menu: [
        {
          file: "index.html", label: "Overview", labelAlt: "개요",
          subs: [
            { hash: "#mfg-command", code: "SBH-01", title: "25-Yr Bio-Diagnostic HQ", titleAlt: "25년+ 체외진단·의료기기 본사", desc: "SISTAR Bio Health Korea overview", descAlt: "정밀 진단 및 동물의약품 GMP 제조" },
            { hash: "#five-divisions", code: "SBH-02", title: "5 Manufacturing Divisions", titleAlt: "5대 핵심 제조 사업부", desc: "Vet POCT, FIA, PCR, Devices, Food QA", descAlt: "신속진단·분석기·분자진단·의료기기·식품안전" },
            { hash: "#dual-shore-advantage", code: "SBH-03", title: "Korea + Vietnam Dual-Shore", titleAlt: "한국 + 베트남 듀얼 플랜트", desc: "Mother R&D + SHTP Class 10,000 plant", descAlt: "한국 원천기술 + 호치민 SHTP 클린룸" },
            { hash: "#global-supply", code: "SBH-04", title: "Global Export Corridors", titleAlt: "글로벌 8대 거점 수출망", desc: "Direct onshore subsidiary integration", descAlt: "인니·베트남 등 직영 법인 직공급" }
          ]
        },
        {
          file: "about.html", label: "Heritage & Certifications", labelAlt: "연혁 · 인허가 인증",
          subs: [
            { hash: "#mfg-heritage", code: "HER-01", title: "25+ Yr Diagnostic Lineage", titleAlt: "25년+ 정밀 진단 제조 헤리티지", desc: "Medical-grade discipline in animal health", descAlt: "인체·동물 원헬스(One Health) 기술력" },
            { hash: "#milestones", code: "HER-02", title: "1996–2026 Milestones", titleAlt: "1996–2026 산업 마일스톤", desc: "Korea R&D, DFU Vietnam & global ISO", descAlt: "한국 공장·베트남 DFU 설립 및 인증 연혁" },
            { hash: "#iso-certification-vault", code: "HER-03", title: "ISO & GMP Registry Vault", titleAlt: "국제 품질 · 인허가 인증 볼트", desc: "TÜV ISO 13485, 17025, KVGMP, USDA/AOAC", descAlt: "TÜV 라인란드 3대 ISO · KVGMP · AOAC" },
            { hash: "#congress-presence", code: "HER-04", title: "MEDICA & Global Congresses", titleAlt: "독일 MEDICA 등 글로벌 전시 실적", desc: "Düsseldorf MEDICA & Pharmedi showcase", descAlt: "유럽·아세안 의료기기 학회 공식 참가" }
          ]
        },
        {
          file: "diagnostics.html", label: "IVD & Medical Portfolio", labelAlt: "진단키트 · 의료기기",
          subs: [
            { hash: "#vet-poct-19", code: "DX-01", title: "19 Vet & Livestock POCT", titleAlt: "19종 반려동물·축산 신속진단키트", desc: "10–15 min canine, feline & ASFV specs", descAlt: "개·고양이·돼지열병(ASFV) 임상 스펙표" },
            { hash: "#fia-pcr-systems", code: "DX-02", title: "OPTIBIO FIA & ELISA/PCR", titleAlt: "OPTIBIO 형광분석기 · 분자진단", desc: "Quantitative readers & 96-well assays", descAlt: "정량 형광면역분석기 및 Real-Time PCR" },
            { hash: "#medical-safecell", code: "DX-03", title: "SafeCell™ & Human IVD", titleAlt: "SafeCell™ 병리용기 · 인체 진단", desc: "Zero-leak biopsy & Class A–D devices", descAlt: "무누출 조직병리 용기 및 병원 소모품" },
            { hash: "#usda-food-safety", code: "DX-04", title: "USDA & AOAC Food Safety", titleAlt: "USDA · AOAC 식품·사료 안전 키트", desc: "Mycotoxin & Histamine (#082502) kits", descAlt: "곰팡이독소·히스타민 국제 공인 진단" }
          ]
        },
        {
          file: "facilities-qa.html", label: "Dual Plants & Quality", labelAlt: "제조공장 · 품질보증",
          subs: [
            { hash: "#korea-mother-plant", code: "QA-01", title: "Korea Plant & Central R&D", titleAlt: "한국 마더플랜트 · 중앙연구소", desc: "4 specialized labs & master formulation", descAlt: "면역·분자·광학·더마 4대 전문 연구실" },
            { hash: "#vietnam-dfu-plant", code: "QA-02", title: "Vietnam SHTP Factory (DFU)", titleAlt: "베트남 호치민 SHTP 공장(DFU)", desc: "1,300 m² Class 10,000 low-RH cleanroom", descAlt: "1,300m² Class 10,000 저습도 클린룸" },
            { hash: "#coa-release-protocol", code: "QA-03", title: "16-Item HPLC Lot Release", titleAlt: "16항목 HPLC 로트 품질 출하", desc: "Quantitative assay & tropical stability", descAlt: "유효성분 정량·열대 가속안정성 검증" },
            { hash: "#kvgmp-dermatology", code: "QA-04", title: "KVGMP Vet Pharma & Derma", titleAlt: "KVGMP 동물의약품 · 약용 더마", desc: "316L vacuum reactors & blister lines", descAlt: "클로르헥시딘 안정화 및 정제·액제 라인" }
          ]
        },
        {
          file: "cdmo-investors.html", label: "Global CDMO & IR", labelAlt: "글로벌 CDMO · 투자",
          subs: [
            { hash: "#cdmo-process", code: "ODM-01", title: "6-Stage CDMO Workflow", titleAlt: "6단계 글로벌 OEM/ODM 공정", desc: "Formulation to private-label shipment", descAlt: "처방 설계부터 현지 라벨링 출하까지" },
            { hash: "#regulatory-dossiers", code: "ODM-02", title: "APQA CFS & Export Dossiers", titleAlt: "APQA 자유판매증명 및 인허가 서류", desc: "Turnkey CTD/technical file support", descAlt: "국가별 동물용의약품·의료기기 등록 지원" },
            { hash: "#investor-highlights", code: "ODM-03", title: "Consumable Moat & IR Thesis", titleAlt: "소모품 반복매출 및 투자 하이라이트", desc: "Analyzer lock-in + ASEAN tariff edge", descAlt: "분석기+카트리지 락인 및 관세 원가 우위" },
            { hash: "#odm-inquiry", code: "ODM-04", title: "CDMO & Investor Contact", titleAlt: "CDMO 견적 · 기관 투자 데스크", desc: "MOQ specs & technical due diligence", descAlt: "MOQ 사양 협의 및 기술 실사 채널" }
          ]
        }
      ]
    },

    sci: {
      theme: "theme-sci",
      companyName: "PT SISTAR Indonesia",
      slug: "pt-sistar-indonesia",
      badge: "SC.ID \u2022 38 PROVINSI",
      defaultLang: "id",
      altLang: "en",
      langLabels: { primary: "Ind", alt: "Eng" },
      storageKey: "sc_mpa_lang_sci",
      ftrHeadings: {
        nav: { id: "Navigasi Korporasi", alt: "Corporate Navigation" },
        group: { id: "Entitas Operasional *SC", alt: "*SC Operating Corporations" },
        contact: { id: "Kontak Bisnis & Investor", alt: "B2B & Investor Contact Desk" }
      },
      menu: [
        {
          file: "index.html", label: "Beranda", labelAlt: "Overview",
          subs: [
            { hash: "#ikhtisar-utama", code: "SCI-01", title: "Jangkar Operasional ASEAN", titleAlt: "ASEAN Primary Operating Anchor", desc: "13+ tahun distribusi resmi 38 provinsi", descAlt: "13+ yrs licensed distribution across 38 provinces" },
            { hash: "#intelijen-pasar", code: "SCI-02", title: "Pasar Kesehatan Hewan #1", titleAlt: "ASEAN #1 Animal Health Market", desc: "270 juta+ populasi & 75% rumah tangga kucing", descAlt: "270M+ population & 75% feline pet households" },
            { hash: "#empat-keunggulan", code: "SCI-03", title: "4 Solusi Hambatan Impor", titleAlt: "4 Onshore Market-Entry Solutions", desc: "Lisensi MAH, rantai dingin & QRIS IDR", descAlt: "MAH licensing, equatorial cold-chain & QRIS" },
            { hash: "#rekam-jejak", code: "SCI-04", title: "Bukti Eksekusi Komersial", titleAlt: "Verified Commercial Track Record", desc: "98% stok tersedia & kemitraan rumah sakit", descAlt: "98% in-stock SLA & hospital network proof" }
          ]
        },
        {
          file: "profil.html", label: "Profil & Regulasi", labelAlt: "Profile & Regulatory",
          subs: [
            { hash: "#identitas-pt", code: "PRF-01", title: "Korporasi Resmi Indonesia", titleAlt: "Licensed Indonesian Corporation", desc: "Importir & distributor resmi sejak 2013", descAlt: "Licensed onshore importer & distributor since 2013" },
            { hash: "#tonggak-sejarah", code: "PRF-02", title: "Tonggak Sejarah 2013–2026", titleAlt: "2013–2026 Corporate Milestones", desc: "5 hub, 9 divisi & integrasi AI *SC", descAlt: "5 hubs, 9 divisions & *SC AI integration" },
            { hash: "#lisensi-kementan-bpom", code: "PRF-03", title: "Kementan PKH, BPOM & Halal", titleAlt: "Kementan PKH, BPOM & Halal Vault", desc: " Pemegang Nomor Pendaftaran Obat Hewan & CDOB", descAlt: "10-yr veterinary drug registration & CDOB GDP" },
            { hash: "#tata-kelola-kanal", code: "PRF-04", title: "Segmentasi 3 Kanal B2B", titleAlt: "Zero-Conflict 3-Channel Governance", desc: "Perlindungan margin klinik hewan 45%–65%", descAlt: "45%–65% protected veterinary clinic margins" }
          ]
        },
        {
          file: "logistik-cdob.html", label: "Logistik 5-Hub & CDOB", labelAlt: "5-Hub Cold-Chain",
          subs: [
            { hash: "#jaringan-5-hub", code: "LOG-01", title: "5 Pusat Distribusi Nusantara", titleAlt: "5 Archipelago Distribution Hubs", desc: "Jakarta, Bandung, Surabaya, Medan, Bali/Makassar", descAlt: "Jakarta, Bandung, Surabaya, Medan, Bali/Makassar" },
            { hash: "#armada-squick", code: "LOG-02", title: "Rantai Dingin S-Quick", titleAlt: "S-Quick Cold-Chain Telemetry", desc: "Pengiriman +2°C s/d +8°C terlacak GPS", descAlt: "GPS-tracked +2°C to +8°C vaccine & POCT fleet" },
            { hash: "#bea-cukai-cepa", code: "LOG-03", title: "Kepabeanan & Tarif IK-CEPA", titleAlt: "Port Customs & IK-CEPA Tunneling", desc: "API-U, SKI Lartas & tarif preferensi 0%–5%", descAlt: "API-U, Lartas clearance & 0%–5% CEPA tariff" },
            { hash: "#mikro-sachet-nbs", code: "LOG-04", title: "Lokalisasi Sachet & NBS", titleAlt: "Micro-Sachet & NBS Turnaround", desc: "Kemasan Rp 1.320 & perputaran stok Rp 3,5 M", descAlt: "Rp 1,320 sachets & Rp 3.5B inventory turnaround" }
          ]
        },
        {
          file: "ekosistem.html", label: "9 Divisi & Platform", labelAlt: "9 Divisions & Platforms",
          subs: [
            { hash: "#platform-klinik", code: "EKO-01", title: "SaaS Klinik Petcentric Pro", titleAlt: "Petcentric Pro Connected Clinic", desc: "EMR rumah sakit hewan & pemesanan ulang resep", descAlt: "Veterinary EMR, client app & Rx auto-reorder" },
            { hash: "#sembilan-divisi", code: "EKO-02", title: "9 Divisi Bisnis Terpadu", titleAlt: "9 Integrated Business Divisions", desc: "Biopharm, Sispharm, S-Quick, Studio Butter, Iruka", descAlt: "Biopharm, Sispharm, S-Quick, Studio Butter, Iruka" },
            { hash: "#enam-marketplace", code: "EKO-03", title: "6 Marketplace & Kliring QRIS", titleAlt: "6 Marketplaces & QRIS Clearing", desc: "sisPet.id, sisMarket.id, mall.sisTV & bagi hasil PG", descAlt: "sisPet.id, sisMarket.id, mall.sisTV & 70/30 PG" },
            { hash: "#akademi-sistar-fair", code: "EKO-04", title: "Akademi IPSA & Sistar Fair", titleAlt: "IPSA Academy & Sistar Fair Expo", desc: "Sertifikasi groomer nasional & seminar PDHI", descAlt: "Certified groomer school & national vet expos" }
          ]
        },
        {
          file: "kemitraan.html", label: "Kemitraan & Investor", labelAlt: "Partnership & Investors",
          subs: [
            { hash: "#empat-jalur-mitra", code: "KMT-01", title: "4 Jalur Kemitraan B2B", titleAlt: "4 Turnkey B2B Partnership Tracks", desc: "Rumah sakit hewan, sub-dealer & peternakan", descAlt: "Vet hospitals, provincial dealers & integrators" },
            { hash: "#akses-pasar-asean", code: "KMT-02", title: "Hosting MAH Prinsipal Global", titleAlt: "Global Brand MAH Market-Entry", desc: "Akses pasar Indonesia tanpa tunggu 24 bulan", descAlt: "Bypass 24-month greenfield entity setup delays" },
            { hash: "#nilai-investasi", code: "KMT-03", title: "Tesis Investasi Pasar USD 7,6 M", titleAlt: "USD 7.6B Market Investment Thesis", desc: "CAGR 9,5% dengan infrastruktur lisensi & logistik", descAlt: "9.5% CAGR backed by licensed 5-hub moat" },
            { hash: "#kontak-eksekutif", code: "KMT-04", title: "Desk Eksekutif Jakarta & Bandung", titleAlt: "Jakarta & Bandung Executive Desk", desc: "Konsultasi distribusi, lisensi & investasi", descAlt: "Direct distribution, MAH & IR consultation" }
          ]
        }
      ]
    }
  };

  function norm(str) {
    if (!str) return "";
    return str.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  }
  function canon(str) {
    if (!str) return "";
    return str.toLowerCase().replace(/[^a-z0-9\uac00-\ud7a3]+/g, "");
  }

  var exactMap = null;
  var canonMap = null;

  function ensureMaps() {
    if (exactMap && canonMap) return;
    exactMap = {};
    canonMap = {};
    var dict = window.SC_MPA_DICT || {};
    var keys = Object.keys(dict);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var v = dict[k];
      if (!v) continue;
      exactMap[norm(k)] = v;
      var ck = canon(k);
      if (ck.length >= 3) canonMap[ck] = v;
    }
  }

  function detectCurrentFile(headerSlot) {
    var explicit = headerSlot && headerSlot.getAttribute("data-page");
    if (explicit) return explicit;
    var p = location.pathname.split("/").pop();
    return (!p || p.indexOf(".html") === -1) ? "index.html" : p;
  }

  function renderHeader(cfg, currFile, lang) {
    var isAlt = (lang === cfg.altLang);
    var navItemsHtml = cfg.menu.map(function(m) {
      var isCurr = (m.file.toLowerCase() === currFile.toLowerCase());
      var mTitle = isAlt ? m.labelAlt : m.label;
      var subsHtml = (m.subs || []).map(function(s) {
        var sTitle = isAlt ? s.titleAlt : s.title;
        var sDesc  = isAlt ? s.descAlt  : s.desc;
        return '<a class="mpa-dd-link" href="./' + m.file + s.hash + '">' +
          '<span class="mpa-dd-code notranslate">' + s.code + '</span>' +
          '<span class="mpa-dd-title">' + sTitle + '</span>' +
          '<span class="mpa-dd-desc">' + sDesc + '</span>' +
        '</a>';
      }).join("");

      return '<div class="mpa-nav-item' + (isCurr ? ' is-current' : '') + '">' +
        '<a class="mpa-nav-link" href="./' + m.file + '"><span>' + mTitle + '</span><span class="mpa-caret notranslate">&#9662;</span></a>' +
        '<div class="mpa-dropdown"><div class="mpa-dd-inner">' + subsHtml + '</div></div>' +
      '</div>';
    }).join("");

    return '<header class="mpa-sticky-wrap">' +
      '<div class="mpa-t1">' +
        '<div class="mpa-t1-inner">' +
          '<a href="https://sistarcompany.com/" class="mpa-parent-link notranslate">*sc- sistar company</a>' +
          '<div class="mpa-lang-switch notranslate">' +
            '<button type="button" class="mpa-lang-btn' + (!isAlt ? ' is-active' : '') + '" data-mpa-lang="' + cfg.defaultLang + '">' + cfg.langLabels.primary + '</button>' +
            '<span class="mpa-lang-sep">|</span>' +
            '<button type="button" class="mpa-lang-btn' + (isAlt ? ' is-active' : '') + '" data-mpa-lang="' + cfg.altLang + '">' + cfg.langLabels.alt + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="mpa-t2">' +
        '<div class="mpa-t2-inner">' +
          '<a href="./index.html" class="mpa-brand">' +
            '<span class="mpa-brand-bar"></span>' +
            '<span class="mpa-brand-name notranslate">' + cfg.companyName + '</span>' +
            '<span class="mpa-brand-badge notranslate hidden sm:inline-block">' + cfg.badge + '</span>' +
          '</a>' +
          '<button type="button" class="mpa-mob-btn notranslate" id="mpa-mob-toggle" aria-label="Menu">&#9776;</button>' +
          '<nav class="mpa-nav" id="mpa-main-nav">' + navItemsHtml + '</nav>' +
        '</div>' +
      '</div>' +
    '</header>';
  }

  function renderFooter(cfg, lang) {
    var isAlt = (lang === cfg.altLang);
    var hNav     = isAlt ? cfg.ftrHeadings.nav.alt     : cfg.ftrHeadings.nav[cfg.defaultLang];
    var hGroup   = isAlt ? cfg.ftrHeadings.group.alt   : cfg.ftrHeadings.group[cfg.defaultLang];
    var hContact = isAlt ? cfg.ftrHeadings.contact.alt : cfg.ftrHeadings.contact[cfg.defaultLang];

    var pageLinks = cfg.menu.map(function(m) {
      var lbl = isAlt ? m.labelAlt : m.label;
      return '<li><a class="mpa-ftr-link" href="./' + m.file + '">' + lbl + '</a></li>';
    }).join("");

    var addrLines = (cfg.slug === "pt-sistar-indonesia")
      ? '<div>Bandung / Jakarta, Indonesia</div><div>Seoul / Yongin, Gyeonggi-do, Korea</div>'
      : '<div>Seoul / Yongin, Gyeonggi-do, Korea</div><div>Bandung / Jakarta, Indonesia</div>';

    return '<footer class="mpa-footer notranslate">' +
      '<div class="mpa-ftr-grid">' +
        '<div>' +
          '<div class="mpa-ftr-brand">' + cfg.companyName + '</div>' +
          '<div><a class="mpa-ftr-link mpa-ftr-mono" href="https://sistarcompany.com/' + cfg.slug + '/">sistarcompany.com/' + cfg.slug + '</a></div>' +
          '<div class="mpa-ftr-parent-box">' +
            '<div style="color:#f8fafc;font-weight:600;">*sc- sistar company</div>' +
            '<div style="padding-left:10px;"><a class="mpa-ftr-link mpa-ftr-mono" href="https://sistarcompany.com/">sistarcompany.com</a></div>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div class="mpa-ftr-heading">' + hNav + '</div>' +
          '<ul class="mpa-ftr-list">' + pageLinks + '</ul>' +
        '</div>' +
        '<div>' +
          '<div class="mpa-ftr-heading">' + hGroup + '</div>' +
          '<ul class="mpa-ftr-list">' +
            '<li><a class="mpa-ftr-link" href="https://sistarcompany.com/sistar-korea/">SISTAR Korea Co., Ltd.</a></li>' +
            '<li><a class="mpa-ftr-link" href="https://sistarcompany.com/sistar-bh-korea/">SISTAR BH Korea Co., Ltd.</a></li>' +
            '<li><a class="mpa-ftr-link" href="https://sistarcompany.com/pt-sistar-indonesia/">PT SISTAR Indonesia</a></li>' +
            '<li><a class="mpa-ftr-link" href="https://sistar.com.vn/" target="_blank" rel="noopener">SISTAR Vietnam Inc.</a></li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<div class="mpa-ftr-heading">' + hContact + '</div>' +
          '<div class="mpa-ftr-mono">' +
            '<div><a class="mpa-ftr-link" href="mailto:sc@sistarcompany.com">sc@sistarcompany.com</a></div>' +
            '<div><a class="mpa-ftr-link" href="tel:+821028400485">+82 (0)10 2840 0485</a></div>' +
            '<div><a class="mpa-ftr-link" href="tel:+6281394411002">+62 (0)81 394411 002</a></div>' +
          '</div>' +
          '<div class="mpa-ftr-addr">' + addrLines + '</div>' +
        '</div>' +
      '</div>' +
      '<div class="mpa-ftr-bottom">' +
        '<span>&copy; 2026 ' + cfg.companyName + ' &bull; Official Operating Corporation of *SC (SISTAR Company)</span>' +
        '<span>Institutional B2B &amp; Investor Portal</span>' +
      '</div>' +
    '</footer>';
  }

  function bindHeaderInteractions(headerWrap, cfg, currFile) {
    var items = headerWrap.querySelectorAll(".mpa-nav-item");
    items.forEach(function(item) {
      var timer = null;
      item.addEventListener("mouseenter", function() {
        if (window.innerWidth <= 1024) return;
        clearTimeout(timer);
        items.forEach(function(sib) { if (sib !== item) sib.classList.remove("is-open"); });
        item.classList.add("is-open");
      });
      item.addEventListener("mouseleave", function() {
        if (window.innerWidth <= 1024) return;
        timer = setTimeout(function() { item.classList.remove("is-open"); }, 180);
      });

      var caret = item.querySelector(".mpa-caret");
      if (caret) {
        caret.addEventListener("click", function(e) {
          e.preventDefault();
          e.stopPropagation();
          var wasOpen = item.classList.contains("is-open");
          items.forEach(function(sib) { sib.classList.remove("is-open"); });
          if (!wasOpen) item.classList.add("is-open");
        });
      }
    });

    headerWrap.querySelectorAll(".mpa-dd-link").forEach(function(a) {
      a.addEventListener("click", function() {
        items.forEach(function(it) { it.classList.remove("is-open"); });
        var nav = document.getElementById("mpa-main-nav");
        if (nav) nav.classList.remove("mob-open");
      });
    });

    var mobBtn = headerWrap.querySelector("#mpa-mob-toggle");
    var mainNav = headerWrap.querySelector("#mpa-main-nav");
    if (mobBtn && mainNav) {
      mobBtn.addEventListener("click", function(e) {
        e.stopPropagation();
        mainNav.classList.toggle("mob-open");
      });
    }

    headerWrap.querySelectorAll(".mpa-lang-btn[data-mpa-lang]").forEach(function(btn) {
      btn.addEventListener("click", function(e) {
        e.preventDefault();
        window.setScMpaLanguage(btn.getAttribute("data-mpa-lang"));
      });
    });
  }

  function translateMainBody(cfg, lang) {
    ensureMaps();
    var isAlt = (lang === cfg.altLang);
    var root = document.querySelector("main");
    if (!root) return;

    var els = root.querySelectorAll("h1, h2, h3, h4, h5, h6, p, li, th, td, a, span, strong, div, figcaption, button");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest(".notranslate") || el.classList.contains("notranslate") || el.closest("svg")) continue;
      if (el.querySelector("article, section, div, table, thead, tbody, tr, ul, ol, p, h1, h2, h3, h4, svg, img")) continue;
      if (el.tagName === "DIV" && el.children.length > 0) continue;
      if (el.querySelector("br") && el.children.length >= 2) {
        var hasLoose = false;
        for (var c = 0; c < el.childNodes.length; c++) {
          if (el.childNodes[c].nodeType === 3 && norm(el.childNodes[c].textContent).length > 1) { hasLoose = true; break; }
        }
        if (!hasLoose) continue;
      }

      if (!el.hasAttribute("data-mpa-orig")) {
        var rawTxt = norm(el.textContent || "");
        if (!rawTxt || rawTxt.length < 2) continue;
        el.setAttribute("data-mpa-orig", el.innerHTML);
        el.setAttribute("data-mpa-norm", rawTxt);
        el.setAttribute("data-mpa-canon", canon(rawTxt));
      }

      if (!isAlt) {
        var orig = el.getAttribute("data-mpa-orig");
        if (orig !== null && el.innerHTML !== orig) el.innerHTML = orig;
      } else {
        var nk = el.getAttribute("data-mpa-norm");
        var ck = el.getAttribute("data-mpa-canon");
        var tr = exactMap[nk] || (ck ? canonMap[ck] : null);
        if (tr) {
          if (/\bPT\.?\s+(?:SISTAR|Sistar)\s+Indonesia\b/.test(tr)) {
            el.innerHTML = tr.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(
              /\bPT\.?\s+(?:SISTAR|Sistar)\s+Indonesia\b/g,
              '<a href="https://sistarcompany.com/pt-sistar-indonesia/" target="_blank" rel="noopener noreferrer" class="sc-pt-link notranslate" style="color:inherit;text-decoration:underline;text-underline-offset:3px;">if (tr) el.textContent = tr;</a>'
            );
          } else {
            el.textContent = tr;
          }
        }
      }
    }

    var htmlLang = (lang === "kr") ? "ko" : (lang === "id" ? "id" : "en");
    document.documentElement.setAttribute("lang", htmlLang);
  }

  
  var _hdrResizeObs = null;
  function syncFixedHeaderHeight(hSlot) {
    var hdr = hSlot && hSlot.querySelector(".mpa-sticky-wrap");
    if (!hdr) return;
    var update = function() {
      var h = Math.ceil(hdr.getBoundingClientRect().height || hdr.offsetHeight || 88);
      hSlot.style.height = h + "px";
      hSlot.style.minHeight = h + "px";
      document.documentElement.style.scrollPaddingTop = (h + 14) + "px";
    };
    update();
    window.removeEventListener("resize", update);
    window.addEventListener("resize", update);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(update).catch(function(){});
    }
    if (window.ResizeObserver) {
      if (_hdrResizeObs) _hdrResizeObs.disconnect();
      _hdrResizeObs = new ResizeObserver(update);
      _hdrResizeObs.observe(hdr);
    }
  }

  function mountShell() {
    var hSlot = document.getElementById("sc-mpa-header");
    var fSlot = document.getElementById("sc-mpa-footer");
    if (!hSlot) return;

    var siteKey = hSlot.getAttribute("data-site") || "sk";
    var cfg = SITE_CONFIG[siteKey] || SITE_CONFIG.sk;
    document.body.classList.remove("theme-sk", "theme-sbh", "theme-sci");
    document.body.classList.add(cfg.theme);

    var currFile = detectCurrentFile(hSlot);
    var savedLang = cfg.defaultLang;
    try { savedLang = localStorage.getItem(cfg.storageKey) || cfg.defaultLang; } catch (e) {}
    if (savedLang !== cfg.defaultLang && savedLang !== cfg.altLang) savedLang = cfg.defaultLang;

    function renderAll(activeLang) {
      hSlot.innerHTML = renderHeader(cfg, currFile, activeLang);
      bindHeaderInteractions(hSlot, cfg, currFile);
      syncFixedHeaderHeight(hSlot);
      if (fSlot) fSlot.innerHTML = renderFooter(cfg, activeLang);
      translateMainBody(cfg, activeLang);
    }

    window.setScMpaLanguage = function(newLang) {
      var target = (newLang === cfg.altLang) ? cfg.altLang : cfg.defaultLang;
      try { localStorage.setItem(cfg.storageKey, target); } catch (e) {}
      renderAll(target);
    };

    document.addEventListener("click", function(e) {
      if (!hSlot.contains(e.target)) {
        hSlot.querySelectorAll(".mpa-nav-item.is-open").forEach(function(el) { el.classList.remove("is-open"); });
      }
    });

    renderAll(savedLang);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountShell);
  else mountShell();
})();

/* === SC_CLEAN_WORDMARK_AND_DAYLIGHT_HOOK_START === */
(function() {
  var REST_NAME = "bh korea co. ltd.";
  var SLOGAN    = "bio health mfg.";
  var HERO_GRAD = "linear-gradient(135deg, #DCEFFE 0%, #EEF7FF 54%, #FFFFFF 100%)";
  var CARD_SOFT = "#F3F8FF";
  var BORDER_C  = "#BFDBFE";
  var ACCENT_D  = "#0369A1";

  function buildBrandMarkup() {
    return '<span class="sc-clean-wm notranslate" translate="no"><span class="wm-orange">sistar</span> <span class="wm-sky">' + REST_NAME + '</span></span>' +
           '<span class="sc-clean-slogan notranslate" translate="no">' + SLOGAN + '</span>';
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
    return lum < 0.28;
  }

  function isLightRgb(rgb) {
    if (!rgb) return false;
    var lum = (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;
    return lum > 0.72;
  }

  function applyCleanCorpBranding() {
    // 1) Header Tier 1: strip any leading emoji/symbol before *sc - sistar company
    var hSlot = document.getElementById("sc-mpa-header");
    if (hSlot) {
      var t1Links = hSlot.querySelectorAll('a[href*="sistarcompany.com"]');
      for (var i = 0; i < t1Links.length; i++) {
        var tl = t1Links[i];
        if (tl.textContent && /sistar\s*company/i.test(tl.textContent) && !tl.classList.contains("sc-clean-brand-link")) {
          var svgs = tl.querySelectorAll("svg, img, .mark, .ico");
          for (var s = 0; s < svgs.length; s++) svgs[s].remove();
          var cleanedT1 = tl.textContent.replace(/^[\uD800-\uDBFF][\uDC00-\uDFFF]\s*|^[▲🔺🔸🔹▫️•■●◆]+\s*/g, "").trim();
          if (cleanedT1) tl.textContent = cleanedT1;
        }
      }

      // 2) Header Tier 2: locate brand home link (index.html) outside nav menu list
      var wrap = hSlot.querySelector(".mpa-sticky-wrap") || hSlot;
      var tier2 = wrap.children.length > 1 ? wrap.children[1] : wrap;
      var candidates = tier2.querySelectorAll('a[href="index.html"], a[href="./index.html"], a[href="./"], a.mpa-brand, a[class*="brand"]');
      var brandAnchor = null;
      for (var j = 0; j < candidates.length; j++) {
        var c = candidates[j];
        if (c.closest(".mpa-dropdown, .mpa-mega, .mpa-submenu, ul, [class*='dropdown']")) continue;
        brandAnchor = c;
        break;
      }
      if (brandAnchor && brandAnchor.getAttribute("data-clean-wm") !== "1") {
        brandAnchor.classList.add("sc-clean-brand-link");
        brandAnchor.innerHTML = buildBrandMarkup();
        brandAnchor.setAttribute("data-clean-wm", "1");
        // Hide any adjacent sibling badge/icon inside the left brand group (but never hide <nav> or menu buttons!)
        var p = brandAnchor.parentElement;
        if (p && p !== tier2 && p.tagName !== "NAV") {
          for (var k = 0; k < p.children.length; k++) {
            var sib = p.children[k];
            if (sib !== brandAnchor && sib.tagName !== "NAV" && !sib.querySelector("nav, ul, button")) {
              sib.style.display = "none";
            }
          }
        }
      }
    }

    // 3) Footer Brand Column: apply matching clean two-tone wordmark + gray slogan
    var fSlot = document.getElementById("sc-mpa-footer") || document.querySelector("body > footer");
    if (fSlot) {
      var fBrand = fSlot.querySelector('a.mpa-brand, a[class*="brand"], .ftr-brand, .mpa-ftr-brand');
      if (fBrand && fBrand.getAttribute("data-clean-wm") !== "1") {
        if (fBrand.tagName === "A") {
          fBrand.classList.add("sc-clean-brand-link");
          fBrand.innerHTML = buildBrandMarkup();
        } else {
          fBrand.innerHTML = '<a href="index.html" class="sc-clean-brand-link">' + buildBrandMarkup() + '</a>';
        }
        fBrand.setAttribute("data-clean-wm", "1");
      }
    }

    // 4) Harmonize any remaining dark hero/section/card containers in <main> to fresh daylight tones
    var mainEl = document.querySelector("main") || document.body;
    if (mainEl && !document.body.classList.contains("present-mode")) {
      var blocks = mainEl.querySelectorAll("header, section, article, aside, div, th, tr, footer");
      for (var b = 0; b < blocks.length; b++) {
        var el = blocks[b];
        if (el.closest("svg, .deck-slide, #sc-mpa-header, #sc-mpa-footer")) continue;
        if (el.tagName === "A" || el.tagName === "BUTTON") continue;
        // Skip small inline pill badges
        if (el.offsetWidth > 0 && el.offsetWidth < 220 && el.offsetHeight < 48) continue;

        var cs = window.getComputedStyle(el);
        var bgRgb = parseRgb(cs.backgroundColor);
        var bgImg = cs.backgroundImage || "";
        var hasDarkGrad = bgImg !== "none" && /rgb\(\s*(?:5|7|8|9|11|15|17|22|23|30)\s*,\s*(?:15|21|23|28|31|38|41|43|55)/.test(bgImg);

        if (isDarkRgb(bgRgb) || hasDarkGrad) {
          var isHeroOrSection = (el.tagName === "SECTION" || el.tagName === "HEADER" || el.offsetWidth > 680);
          el.style.setProperty("background", isHeroOrSection ? HERO_GRAD : CARD_SOFT, "important");
          el.style.setProperty("border-color", BORDER_C, "important");
          el.style.setProperty("color", "#0F172A", "important");

          var kids = el.querySelectorAll("*");
          for (var d = 0; d < kids.length; d++) {
            var kd = kids[d];
            if (kd.closest("svg")) continue;
            if (kd.classList.contains("wm-orange") || kd.classList.contains("wm-sky")) continue;
            var kcs = window.getComputedStyle(kd);
            var kBg = parseRgb(kcs.backgroundColor);
            // Keep white text on vibrant medium-blue/cyan CTA buttons
            if ((kd.tagName === "A" || kd.tagName === "BUTTON") && kBg && !isDarkRgb(kBg) && !isLightRgb(kBg)) {
              continue;
            }
            if (isDarkRgb(kBg)) {
              kd.style.setProperty("background", "#FFFFFF", "important");
              kd.style.setProperty("border-color", BORDER_C, "important");
            }
            var kFg = parseRgb(kcs.color);
            if (isLightRgb(kFg)) {
              var isHeading = /^H[1-6]$/.test(kd.tagName) || kd.tagName === "STRONG" || kd.tagName === "TH";
              kd.style.setProperty("color", isHeading ? "#0F172A" : "#334155", "important");
            }
          }
        }
      }
    }

    // Recalibrate fixed header spacer height after two-line brand + slogan renders
    if (hSlot) {
      var hdr = hSlot.querySelector(".mpa-sticky-wrap");
      if (hdr) {
        var h = Math.ceil(hdr.getBoundingClientRect().height || hdr.offsetHeight || 90);
        hSlot.style.height = h + "px";
        hSlot.style.minHeight = h + "px";
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyCleanCorpBranding);
  } else {
    applyCleanCorpBranding();
  }
  window.addEventListener("load", applyCleanCorpBranding);

  // Observe #sc-mpa-header in case En | Kr language toggle re-renders header markup
  var obsTarget = document.documentElement || document.body;
  if (window.MutationObserver && obsTarget) {
    var _applying = false;
    var mo = new MutationObserver(function() {
      if (_applying) return;
      var h = document.getElementById("sc-mpa-header");
      if (h && !h.querySelector('[data-clean-wm="1"]')) {
        _applying = true;
        try { applyCleanCorpBranding(); } finally { _applying = false; }
      }
    });
    mo.observe(obsTarget, { childList: true, subtree: true });
  }
})();
/* === SC_CLEAN_WORDMARK_AND_DAYLIGHT_HOOK_END === */
