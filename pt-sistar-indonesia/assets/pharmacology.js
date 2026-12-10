const SMX_HERBAL_MATERIA = [
  {
    code: "HERB-01 // PATENTED PHYTO-ANTIMICROBIAL",
    name: "Pomegranate Pericarp Extract",
    latin: "Punica granatum L. (Ellagitannins & Punicalagins)",
    usedIn: "Aroma Mild Shampoo, Dr. Skin Shampoo, Natural Herb Shampoo",
    mechanism: "University-patented natural antimicrobial extract rich in punicalagins and ellagic acid. Disrupts bacterial/fungal cell proliferation with superior dermal safety and zero bleaching or dryness compared to synthetic Benzoyl Peroxide."
  },
  {
    code: "HERB-02 // ANTI-PRURITIC BARRIER",
    name: "5% Colloidal Oatmeal Complex",
    latin: "Avena sativa Kernel (Beta-Glucans & Avenanthramides)",
    usedIn: "Skin Barrier Solution (5% Oatmeal Spray)",
    mechanism: "Avenanthramide polyphenols directly inhibit neurogenic histamine/IL-8 itch signaling on parched skin, while high-molecular Beta-Glucans form a water-binding hydrocolloid film across cracked stratum corneum."
  },
  {
    code: "HERB-03 // EPIDERMAL CALMING",
    name: "Aloe Vera & Centella-Houttuynia Complex",
    latin: "Aloe barbadensis • Centella asiatica • Houttuynia cordata",
    usedIn: "Ketodine, Micodine, Chlodine, Essence Pack Rinse, Dr. Skin",
    mechanism: "Acemannan polysaccharides, madecassoside, and quercitrin soothe erythematous lesions, counteract active-induced dryness during 10-minute medicated baths, and accelerate basal keratinocyte recovery."
  },
  {
    code: "HERB-04 // BOTANICAL DEODORIZING & SEBUM CARE",
    name: "Rosemary & Perfumer Essential Oils",
    latin: "Rosmarinus officinalis (Rosmarinic & Carnosic Acids)",
    usedIn: "Aroma Mild, Dr. Deep Cleansing Foam, Premier Herb",
    mechanism: "Antioxidant rosmarinic acid prevents sebum lipid peroxidation (the root cause of rancid canine malodor) while delivering stress-calming natural aromatherapy without synthetic phthalate musks."
  },
  {
    code: "HERB-05 // FELINE LICK-SAFE MICELLAR BASE",
    name: "Edible Non-Ionic & Bio-Amino Surfactants",
    latin: "Plant-Derived Glucosides & Glutamate/Sarcosinate Derivatives",
    usedIn: "Premier Cat Shampoo, Dr. Deep Cleansing Foam, Natural Herb",
    mechanism: "Engineered for feline hepatic safety (cats lack UDP-glucuronosyltransferase for phenolic detox). Food-grade non-ionic and bio-essential amino surfactants cleanse dander safely even if licked during self-grooming."
  },
  {
    code: "HERB-06 // CUTICLE MATRIX RECONSTRUCTION",
    name: "D-Panthenol, Glutamic Acid & Dicaprylyl Carbonate",
    latin: "Provitamin B5 • Amino Humectant • Plant Ester Lipid",
    usedIn: "Essence Pack Rinse (1:7 2-Way), Hair Skin Essence",
    mechanism: "Biodegradable plant-derived Dicaprylyl Carbonate and Provitamin B5 seal lifted hair cuticles without heavy occlusive mineral oil—eliminating static electricity, matts, and airborne pathogen adhesion."
  },
  {
    code: "HERB-07 // OPTICAL COAT PROTEIN",
    name: "Hydrolyzed Silk Fibroin & Sericin Protein",
    latin: "Bombyx mori Hydrolyzed Silk Peptides (Bleach-Free)",
    usedIn: "Ultra White Shampoo, Premier Herb 2-in-1",
    mechanism: "Cationic silk oligopeptides bond to damaged keratin shafts to lift tear/porphyrin and environmental staining via gentle optical reflection—zero hydrogen peroxide or harsh optical bluing dyes."
  },
  {
    code: "HERB-08 // LOCALIZED APITHERAPY & PHYTONCIDE",
    name: "Propolis Flavonoids & Pinus Sylvestris Oil",
    latin: "Propolis Caffeic Acid Phenethyl Ester (CAPE) • Pine Oil",
    usedIn: "Clinical Edition; Derma4 Waterless Mousse",
    mechanism: "Synergizes with Chlorhexidine in a leave-on waterless foam to disinfect interdigital paw pads and skin folds, providing natural deodorization and granulation support after outdoor walks."
  }
];

const SMX_INGREDIENT_ROLES = [
  { match: "tromethamine", role: "Alkalinizing Tris buffer (pH ~8.0); potentiates EDTA chelation and aminoglycoside/fluoroquinolone otic bactericidal activity." },
  { match: "edetate", role: "Disodium EDTA divalent cation chelator; strips Mg2+/Ca2+ from Gram-negative Pseudomonas cell walls and dissolves otic biofilms." },
  { match: "benzoic acid", role: "Organic acidifying antiseptic; lowers ear canal pH to inhibit Malassezia pachydermatis yeast and bacterial proliferation." },
  { match: "zinc sulfate", role: "Mild otic astringent and soothing mineral; dries excess canal exudate without irritating sensitive allergic ear epithelium." },
  { match: "pimobendan", role: "Calcium sensitizer & PDE-III inhibitor inodilator; increases cardiac contractility and reduces preload/afterload in canine CHF." },
  { match: "macrocyclic", role: "Monthly heartworm preventive active; eliminates L3/L4 Dirofilaria immitis tissue larvae before vascular migration." },
  { match: "meloxicam", role: "COX-2 preferential veterinary NSAID; delivers targeted orthopedic analgesia and anti-inflammatory relief in a palatable chewable." },
  { match: "enrofloxacin", role: "Bactericidal veterinary fluoroquinolone; inhibits DNA gyrase against deep dermal, otic Pseudomonas, and urinary pathogens." },
  { match: "terbinafine", role: "Lipophilic allylamine antifungal; inhibits squalene epoxidase and concentrates in hair follicles/keratin for ringworm cure." },
  { match: "tylosin", role: "50S ribosomal macrolide; targets Staphylococcus and Streptococcus in canine pyoderma and bacterial conjunctivitis." },
  { match: "chlorhexidine", role: "Cationic biguanide antiseptic; binds negatively charged microbial cell walls causing <2 min cytoplasmic lysis with 24-hr keratin residual activity." },
  { match: "ketoconazole", role: "Imidazole antifungal; blocks fungal cytochrome P450 14-alpha-demethylase, depleting membrane ergosterol in Malassezia & dermatophytes." },
  { match: "miconazole", role: "Broad-spectrum Imidazole antifungal & Gram(+) antibacterial; exhibits 1:1 MIC-lowering synergy with Chlorhexidine against M. canis ringworm." },
  { match: "ceramide", role: "Intercellular lamellar lipid; replenishes depleted stratum corneum barrier to prevent transepidermal water loss (TEWL) and chronic relapses." },
  { match: "piroctone olamine", role: "Non-irritating antifungal & microbiome balancer; normalizes Malassezia colonization and sebum oxidation on atopic skin." },
  { match: "monosaccharides", role: "Anti-adhesive glycobiology sugars; competitively block bacterial lectins from adhering to inflamed canine keratinocytes." },
  { match: "linolenic", role: "Essential Omega fatty acid; restores epidermal lipid fluidity and calms cutaneous inflammatory eicosanoids." },
  { match: "tocopherol", role: "Lipophilic Vitamin E antioxidant; protects cell membranes and sebum lipids against oxidative free-radical damage." },
  { match: "vitamin e", role: "Dermal antioxidant & barrier emollient; prevents oxidative irritation and supports post-infection tissue repair." },
  { match: "salicylic acid", role: "Beta-hydroxy keratolytic agent; lowers corneocyte pH and dissolves intercellular cement to shed hyperkeratotic scales and crusts." },
  { match: "sulfur", role: "Colloidal keratoplastic & antiseborrheic mineral; normalizes basal epidermal turnover while exerting mild antifungal/antiparasitic activity." },
  { match: "pyrethrin", role: " Chrysanthemum-derived botanical neurotoxin; modulates arthropod sodium channels for rapid knockdown of ticks, fleas, mites, and lice." },
  { match: "piperonyl butoxide", role: "P450 monooxygenase synergist; inhibits parasite detoxification enzymes, multiplying Pyrethrin potency up to 10-fold." },
  { match: "propolis", role: "Flavonoid-rich apitherapy extract; provides natural antimicrobial, anti-inflammatory, and interdigital tissue-soothing protection." },
  { match: "pine oil", role: "Natural phytoncide terpene; deodorizes paw folds and reinforces leave-on surface sanitization." },
  { match: "aloe", role: "Polysaccharide mucosal humectant; hydrates fragile 3–5 layer pet skin and prevents post-bath tightness." },
  { match: "pomegranate", role: "University-patented Punica granatum pericarp antimicrobial; inhibits skin pathogens without Benzoyl Peroxide dryness." },
  { match: "ewg", role: "EWG Skin Deep Green-verified plant surfactants; ultra-low irritation index suitable for waterless post-surgical & facial hygiene." },
  { match: "d-panthenol", role: "Provitamin B5 humectant; penetrates hair shafts and epidermis to boost hydration, elasticity, and gloss." },
  { match: "glutamic acid", role: "Bio-essential amino acid conditioner; neutralizes static charge and smooths damaged coat cuticles." },
  { match: "dicaprylyl carbonate", role: "Biodegradable plant-ester emollient; forms a weightless, non-greasy protective film blocking dust and cross-contamination." },
  { match: "edible non-ionic", role: "Food-grade non-ionic cleansing surfactant; guarantees zero hepatotoxicity when ingested during feline self-grooming." },
  { match: "amino", role: "Biomimetic amino-acid surfactant; matches physiologic pH 5.8±1.0 for near-zero ocular and mucosal irritation." },
  { match: "oatmeal", role: "5% Colloidal Avena sativa rich in beta-glucans & avenanthramides; delivers rapid steroid-free relief of dryness-induced pruritus." },
  { match: "silk protein", role: "Hydrolyzed fibroin peptides; repairs porous white hair cuticles and lifts tear/porphyrin stains without peroxide bleach." },
  { match: "curcuma", role: "Standardized Curcuminoids; dual COX/5-LOX anti-inflammatory & wound-granulation phytomolecule." },
  { match: "boswellia", role: "Boswellic acids; selective 5-lipoxygenase leukotriene inhibitor calming chronic dermal & joint inflammation." },
  { match: "azadirachta", role: "Standardized Neem limonoids (Azadirachtin); broad-spectrum botanical antifungal, antibacterial, and ectoparasite deterrent." },
  { match: "withania", role: "Ashwagandha withanolides; adaptogenic immunomodulator buffering cortisol stress and supporting hematopoiesis." },
  { match: "tinospora", role: "Guduchi immunostimulant; activates macrophage phagocytosis and humoral antibody response without over-inflammation." },
  { match: "zingiber", role: "Gingerols & shogaols; stimulates gastric/pancreatic digestive enzymes and relieves enteric flatulence." },
  { match: "piper longum", role: "Piperine bio-enhancer; increases gastrointestinal nutrient/phyto-active bioavailability and appetite drive." },
  { match: "iron", role: "Mucopolysaccharide phyto-chelated organic iron; high duodenal absorption for anemia recovery without gastric irritation." },
  { match: "cissus", role: "Phytosterogenic ketosteroids; stimulates osteoblast bone mineralization, fracture callus formation, and puppy skeletal growth." },
  { match: "andrographis", role: "Andrographolides; potent hepatoprotective choleretic that shields liver cells from drug/mycotoxin oxidative injury." },
  { match: "phyllanthus", role: "Hepatocellular & antioxidant botanical; normalizes elevated ALT/AST/ALP enzymes and boosts glutathione." },
  { match: "picrorhiza", role: "Kutkin iridoid glycosides; promotes hepatic parenchymal regeneration and bile flow during azole/NSAID therapy." },
  { match: "boerhavia", role: "Punarnava nephroprotective alkaloid; supports gentle potassium-sparing diuresis and glomerular filtration." },
  { match: "tribulus", role: "Gokshura urothelial tonic; inhibits urinary crystal aggregation and soothes lower urinary tract inflammation (FLUTD/UTI)." },
  { match: "crataeva", role: "Varuna lupeol triterpene; anti-urolithiatic action preventing struvite and calcium-oxalate stone deposition." },
  { match: "cedrus", role: "Himalayan Cedarwood sesquiterpenes; natural acaricidal knockdown (ticks/mites/fleas) and fly-repellent wound barrier." },
  { match: "pongamia", role: "Karanja karanjin flavonoid; promotes rapid epithelial wound closure and deters mange mites." },
  { match: "sapindus", role: "Natural Reetha triterpene saponins; pesticide-free botanical foam cleansing ectoparasitic debris and dandruff." }
];

const SMX_PAIRINGS = {
  "tris-edta": ["polecin", "ketodine"],
  "mitemaxi": ["paradine", "otiguard"],
  "otimaxi": ["micodine", "otiguard"],
  "otiguard": ["soothdine", "dr-skin"],
  "polecin": ["tris-edta", "enroflo"],
  "heartmedin": ["heart-protect", "meboliv"],
  "heart-protect": ["paradine", "immuplus"],
  "meloxivet": ["magacal", "anbioflam"],
  "enroflo": ["chlodine", "tris-edta"],
  "terbina": ["ketodine", "meboliv"],
  "tealosin": ["chlodine", "ultra-white"],
  "ketodine": ["skin-barrier-solution", "meboliv"],
  "soothdine": ["dr-skin", "anbioflam"],
  "micodine": ["essence-pack-rinse", "immuplus"],
  "salidine": ["hair-skin-essence", "anbioflam"],
  "chlodine": ["skinheal", "dr-skin"],
  "paradine": ["tiflicon", "ferrocom"],
  "derma4-mousse": ["dr-deep-foam", "skinheal"],
  "aroma-mild": ["hair-skin-essence", "immuplus"],
  "dr-deep-foam": ["derma4-mousse", "premier-cat"],
  "dr-skin": ["soothdine", "skin-barrier-solution"],
  "essence-pack-rinse": ["micodine", "ketodine"],
  "hair-skin-essence": ["natural-herb", "salidine"],
  "natural-herb": ["essence-pack-rinse", "aptimore"],
  "premier-cat": ["dr-deep-foam", "nephtone"],
  "premier-herb": ["hair-skin-essence", "immuplus"],
  "skin-barrier-solution": ["ketodine", "anbioflam"],
  "ultra-white": ["essence-pack-rinse", "hair-skin-essence"],
  "anbioflam": ["soothdine", "skin-barrier-solution"],
  "aptimore": ["meboliv", "natural-herb"],
  "ferrocom": ["paradine", "immuplus"],
  "immuplus": ["micodine", "anbioflam"],
  "magacal": ["ferrocom", "aptimore"],
  "meboliv": ["ketodine", "nephtone"],
  "nephtone": ["premier-cat", "meboliv"],
  "skinheal": ["chlodine", "derma4-mousse"],
  "tifliban": ["tiflicon", "ferrocom"],
  "tiflicon": ["tifliban", "paradine"]
};

function explainIngredients(activesString) {
  const parts = activesString.split(',').map(s => s.trim()).filter(Boolean);
  return parts.map(part => {
    const low = part.toLowerCase();
    const hit = SMX_INGREDIENT_ROLES.find(item => low.includes(item.match));
    return {
      ingredient: part,
      role: hit ? hit.role : " Pharmaceutical/botanical grade functional component standardized for companion animal dermal and systemic compatibility."
    };
  });
}

function getDosingRows(p) {
  if (p.track === 'pharma' && p.subGroup === 'otic') {
    return [
      { group: "Pre-Medicated Biofilm / Wax Flush", dose: "Fill Canal Generously (2–5 ml)", note: "Instill into external ear canal 15–30 min prior to antibiotic drops" },
      { group: "Canal Base Massage", dose: "60 Seconds Gentle Massage", note: "Emulsifies deep ceruminous exudate and disrupts microbial biofilm" },
      { group: "Routine Clinic / Home Maintenance", dose: "1 – 3 Times Weekly", note: "Ideal companion protocol during dermatology shampoo therapy" },
      { group: "Export Availability", dose: "Fast-Track Quasi-Drug Co-Load", note: "Available for immediate consolidated ODM / export quotation" }
    ];
  }
  if (p.track === 'pharma' && p.subGroup === 'rx') {
    return [
      { group: "Dispensing Classification", dose: "Licensed Veterinarian Rx Only", note: "Manufactured in Korean KVGMP-certified pharmaceutical facility" },
      { group: "Administration Protocol", dose: "Weight-Calibrated Clinical Regimen", note: p.protocol },
      { group: "Country Registration Support", dose: "APQA CFS + KVGMP + HPLC COA", note: "Full dossier supplied for national MoA / veterinary drug registration" },
      { group: "B2B Supply Status", dose: "Phase-2 Pipeline & ODM Reservation", note: "Open for distributor territory reservation & regulatory pre-filing" }
    ];
  }
  if (p.track === 'ayurvedic' && p.subGroup === 'oral') {
    return [
      { group: "Puppies & Kittens (< 5 kg)", dose: "2.5 ml Twice Daily (BID)", note: "Administer via graduated dropper/cup or mix into wet meal" },
      { group: "Adult Cats & Toy Dogs (4 – 10 kg)", dose: "5.0 ml Twice Daily (BID)", note: "Palatable herbal syrup base; high feline/canine compliance" },
      { group: "Medium Breed Dogs (10 – 25 kg)", dose: "7.5 – 10 ml Twice Daily (BID)", note: " Standard 2–4 week clinical course or chronic organ support" },
      { group: "Large & Giant Dogs (> 25 kg)", dose: "10 – 15 ml Twice Daily (BID)", note: "Adjust duration per veterinary biochemical/clinical review" }
    ];
  }
  if (p.id === 'derma4-mousse' || p.id === 'dr-deep-foam') {
    return [
      { group: "Interdigital Paws & Claws", dose: "1 – 2 Foam Pumps per Paw", note: "Massage into paw pads/webs after walks; wipe dry (No rinse)" },
      { group: "Facial, Lip & Perianal Folds", dose: "1 Foam Pump on Gauze/Hand", note: "Gently lift sebum & debris; let air-dry naturally" },
      { group: "Post-Surgical / Hydro-Averse Cats", dose: "3 – 6 Pumps Across Coat", note: "Waterless bedside sanitization without immersion stress" },
      { group: "Frequency", dose: "Daily or As Needed", note: "Mucosal-safe formula suitable for everyday outpatient use" }
    ];
  }
  if (p.id === 'hair-skin-essence' || p.id === 'skin-barrier-solution' || p.id === 'skinheal' || p.id === 'tiflicon') {
    return [
      { group: "Focal Lesions / Dry Patches", dose: "2 – 4 Fine-Mist Sprays", note: "Hold 10–15 cm from skin; allow breathable barrier film to set" },
      { group: "Full-Coat Grooming / Repellency", dose: "6 – 12 Sprays by Body Size", note: "Spray lightly against coat lay (avoid direct eye contact) & brush" },
      { group: "Application Frequency", dose: "2 – 3 Times Daily", note: "Leave-on no-rinse therapy between scheduled baths" },
      { group: "Clinic & Home Continuity", dose: "Dispense 1 Bottle per Patient", note: "Ideal outpatient take-home companion to medicated bathing" }
    ];
  }
  if (p.id === 'essence-pack-rinse') {
    return [
      { group: "Mode A: Deep Cuticle Repair Pack", dose: "Apply Undiluted (Direct)", note: "Massage onto damaged/dry coat after medicated shampoo; leave 3 min & rinse" },
      { group: "Mode B: Daily Hydro-Gloss Rinse", dose: "Dilute 1 : 7 with Warm Water", note: "Pour evenly across coat to seal cuticles, block static & prevent cross-contamination" },
      { group: "Small Pets (< 10 kg)", dose: "10 – 15 ml Concentrate", note: "Yields 80–120 ml diluted conditioning solution" },
      { group: "Medium / Large Dogs (10 – 35 kg)", dose: "20 – 35 ml Concentrate", note: "Economical high-yield backbar & home dispensary pack" }
    ];
  }
  if (p.track === 'clinical') {
    return [
      { group: "Cats & Toy Dogs (< 5 kg)", dose: "7 – 10 ml per Bath", note: "Lather on pre-wetted coat; maintain 5–10 min dermal contact" },
      { group: "Medium Short-Coated Dogs (5 – 15 kg)", dose: "15 – 25 ml per Bath", note: "Focus on axillae, groin, interdigital webs & erythematous zones" },
      { group: "Medium/Large Long-Coated (15 – 30+ kg)", dose: "30 – 50 ml (10–13ml / 5kg)", note: "Ensure foam penetrates compound follicles down to epidermis" },
      { group: "Therapeutic Bath Frequency", dose: "Acute: 2–3x/wk (4 Wks) -> 1x/wk", note: "Follow rinse with Botanical Edition; barrier care to lock lipids" }
    ];
  }
  // Botanical Shampoos
  return [
    { group: "Cats & Small Dogs (< 7 kg)", dose: "8 – 12 ml per Bath", note: "Gentle lukewarm lather for 3–5 minutes; rinse completely" },
    { group: "Medium Companion Dogs (7 – 20 kg)", dose: "15 – 25 ml per Bath", note: "Non-stripping PIC herbal micelles preserve 3–5 layer epidermis" },
    { group: "Large & Double-Coated Breeds (> 20 kg)", dose: "30 – 45 ml per Bath", note: "Rich micro-foam rinses clean rapidly without waxy residue" },
    { group: "Maintenance Frequency", dose: "Weekly or Bi-Weekly", note: "Draize near-zero irritation allows safe frequent bathing" }
  ];
}

window.SMX_HERBAL_MATERIA = SMX_HERBAL_MATERIA;
window.explainIngredients = explainIngredients;
window.getDosingRows = getDosingRows;
window.SMX_PAIRINGS = SMX_PAIRINGS;