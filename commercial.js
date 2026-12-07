// Finanças reais, dívidas, valuation SAF, investidores, patrocinadores reais (sem bets no Brasil),
// fornecedoras esportivas e gerador de camisas SVG com zonas de patrocínio.

const SPONSOR_SLOTS = [
  {id: 'master', label: 'Máster (Peito)', weight: 1.0, side: 'front'},
  {id: 'omoplata', label: 'Omoplata (Ombro)', weight: 0.32, side: 'front'},
  {id: 'manga', label: 'Mangas', weight: 0.28, side: 'front'},
  {id: 'barra_frente', label: 'Barra Frontal', weight: 0.24, side: 'front'},
  {id: 'costas_sup', label: 'Costas Superior', weight: 0.36, side: 'back'},
  {id: 'costas_inf', label: 'Barra Traseira', weight: 0.22, side: 'back'}
];

const REAL_BRANDS = [
  // Brasil — estritamente SEM casas de apostas (proibição de bets no Brasil)
  {id: 'crefisa', name: 'Crefisa', sector: 'Financeiro', region: 'BRA', color: '#004b8d', tier: 90},
  {id: 'brb', name: 'Banco BRB', sector: 'Banco', region: 'BRA', color: '#0057b8', tier: 92},
  {id: 'mercadolivre', name: 'Mercado Livre', sector: 'E-commerce', region: 'BRA', color: '#ffe600', textColor: '#1a2744', tier: 95},
  {id: 'nubank', name: 'Nubank', sector: 'Fintech', region: 'BRA', color: '#820ad1', tier: 94},
  {id: 'itau', name: 'Itaú', sector: 'Banco', region: 'BRA', color: '#ec7000', tier: 96},
  {id: 'inter', name: 'Banco Inter', sector: 'Banco Digital', region: 'BRA', color: '#ff7a00', tier: 88},
  {id: 'petrobras', name: 'Petrobras', sector: 'Energia', region: 'BRA', color: '#008542', tier: 96},
  {id: 'vale', name: 'Vale', sector: 'Mineração', region: 'BRA', color: '#007e7a', tier: 93},
  {id: 'gerdau', name: 'Gerdau', sector: 'Siderurgia', region: 'BRA', color: '#003da5', tier: 89},
  {id: 'mrv', name: 'MRV', sector: 'Construção', region: 'BRA', color: '#008c45', tier: 84},
  {id: 'cimed', name: 'Cimed', sector: 'Farmacêutica', region: 'BRA', color: '#ffd100', textColor: '#111111', tier: 87},
  {id: 'sil', name: 'SIL Fios', sector: 'Indústria', region: 'BRA', color: '#0055a5', tier: 80},
  {id: 'bh', name: 'Supermercados BH', sector: 'Varejo', region: 'BRA', color: '#d71920', tier: 85},
  {id: 'banrisul', name: 'Banrisul', sector: 'Banco', region: 'BRA', color: '#005ca9', tier: 85},
  {id: 'sicredi', name: 'Sicredi', sector: 'Cooperativa', region: 'BRA', color: '#3fa110', tier: 84},
  {id: 'vivo', name: 'Vivo', sector: 'Telecom', region: 'BRA', color: '#660099', tier: 91},
  {id: 'claro', name: 'Claro', sector: 'Telecom', region: 'BRA', color: '#da291c', tier: 90},
  {id: 'tim', name: 'TIM', sector: 'Telecom', region: 'BRA', color: '#004691', tier: 86},
  {id: 'byd', name: 'BYD', sector: 'Automotivo', region: 'ALL', color: '#111111', tier: 92},
  {id: 'hyundai', name: 'Hyundai', sector: 'Automotivo', region: 'ALL', color: '#002c5f', tier: 91},
  {id: 'jeep', name: 'Jeep', sector: 'Automotivo', region: 'ALL', color: '#1c1c1c', tier: 88},
  {id: 'brahma', name: 'Brahma', sector: 'Bebidas', region: 'BRA', color: '#c8102e', tier: 89},
  {id: 'sadia', name: 'Sadia', sector: 'Alimentos', region: 'BRA', color: '#e30613', tier: 86},
  {id: 'seara', name: 'Seara', sector: 'Alimentos', region: 'BRA', color: '#f37021', tier: 85},
  {id: 'magalu', name: 'Magalu', sector: 'Varejo', region: 'BRA', color: '#0086ff', tier: 86},
  {id: 'assai', name: 'Assaí Atacadista', sector: 'Varejo', region: 'BRA', color: '#f58220', tier: 84},
  {id: 'hapvida', name: 'Hapvida', sector: 'Saúde', region: 'BRA', color: '#0055a5', tier: 83},
  {id: 'unimed', name: 'Unimed', sector: 'Saúde', region: 'BRA', color: '#00995d', tier: 82},
  {id: 'ademicon', name: 'Ademicon', sector: 'Consórcios', region: 'BRA', color: '#c8102e', tier: 83},
  {id: 'elgin', name: 'Elgin', sector: 'Tecnologia', region: 'BRA', color: '#004b8d', tier: 78},
  {id: 'pagbank', name: 'PagBank', sector: 'Fintech', region: 'BRA', color: '#00a868', tier: 87},
  {id: 'btg', name: 'BTG Pactual', sector: 'Banco', region: 'BRA', color: '#001e62', tier: 92},
  {id: 'neoenergia', name: 'Neoenergia', sector: 'Energia', region: 'BRA', color: '#5c9f24', tier: 85},
  {id: 'ezze', name: 'Ezze Seguros', sector: 'Seguros', region: 'BRA', color: '#0b2b5b', tier: 82},
  {id: 'bmg', name: 'Banco BMG', sector: 'Banco', region: 'BRA', color: '#f37021', tier: 84},
  {id: 'appgas', name: 'Appgas', sector: 'Tecnologia', region: 'BRA', color: '#00a868', tier: 78},
  {id: 'leapmotor', name: 'Leapmotor', sector: 'Automotivo', region: 'ALL', color: '#1b3d2f', tier: 88},
  // Internacionais
  {id: 'emirates', name: 'Emirates', sector: 'Aviação', region: 'INT', color: '#d71921', tier: 98},
  {id: 'qatar', name: 'Qatar Airways', sector: 'Aviação', region: 'INT', color: '#5c0632', tier: 97},
  {id: 'etihad', name: 'Etihad Airways', sector: 'Aviação', region: 'INT', color: '#bd8b13', tier: 96},
  {id: 'spotify', name: 'Spotify', sector: 'Streaming', region: 'INT', color: '#1db954', tier: 95},
  {id: 'allianz', name: 'Allianz', sector: 'Seguros', region: 'INT', color: '#003781', tier: 95},
  {id: 'telekom', name: 'Telekom', sector: 'Telecom', region: 'INT', color: '#e20074', tier: 94},
  {id: 'stanchart', name: 'Standard Chartered', sector: 'Banco', region: 'INT', color: '#0072aa', tier: 94},
  {id: 'redbull', name: 'Red Bull', sector: 'Bebidas', region: 'ALL', color: '#cc1e4a', tier: 93},
  {id: 'hp', name: 'HP', sector: 'Tecnologia', region: 'INT', color: '#0096d6', tier: 92},
  {id: 'rakuten', name: 'Rakuten', sector: 'E-commerce', region: 'INT', color: '#bf0000', tier: 90}
];

const BRAND_BY_ID = Object.fromEntries(REAL_BRANDS.map(b => [b.id, b]));

// Patrocinadores REAIS não-bet de cada clube. Clubes cujo máster era casa de apostas começam com o espaço Máster LIVRE em 2027!
const CURATED_COMMERCIAL = {
  'bra-FLA': {valuation: 1850e6, debt: 350e6, supplier: 'Adidas', sponsors: {omoplata: 'brb', costas_sup: 'hapvida', costas_inf: 'mercadolivre'}},
  'bra-PAL': {valuation: 1750e6, debt: 480e6, supplier: 'Puma', sponsors: {omoplata: 'cimed', manga: 'sil', costas_sup: 'leapmotor'}},
  'bra-COR': {valuation: 1550e6, debt: 2400e6, supplier: 'Nike', sponsors: {manga: 'bmg', barra_frente: 'appgas', costas_sup: 'ezze'}},
  'bra-SAO': {valuation: 1450e6, debt: 970e6, supplier: 'New Balance', sponsors: {omoplata: 'elgin', costas_inf: 'ademicon'}},
  'bra-CAM': {valuation: 1250e6, debt: 1400e6, supplier: 'Adidas', sponsors: {omoplata: 'gerdau', manga: 'bh', costas_sup: 'mrv'}},
  'bra-CRU': {valuation: 1150e6, debt: 700e6, supplier: 'Adidas', sponsors: {omoplata: 'cimed', manga: 'gerdau', costas_sup: 'bh'}},
  'bra-GRE': {valuation: 1050e6, debt: 560e6, supplier: 'Umbro', sponsors: {costas_sup: 'banrisul', omoplata: 'unimed'}},
  'bra-INT': {valuation: 1020e6, debt: 850e6, supplier: 'Adidas', sponsors: {costas_sup: 'banrisul', omoplata: 'unimed'}},
  'bra-BOT': {valuation: 1100e6, debt: 900e6, supplier: 'Reebok', sponsors: {}},
  'bra-FLU': {valuation: 960e6, debt: 750e6, supplier: 'Umbro', sponsors: {}},
  'bra-SAN': {valuation: 920e6, debt: 640e6, supplier: 'Umbro', sponsors: {}},
  'bra-VAS': {valuation: 880e6, debt: 780e6, supplier: 'Kappa', sponsors: {}},
  'bra-BAH': {valuation: 860e6, debt: 280e6, supplier: 'Puma', sponsors: {omoplata: 'neoenergia'}},
  'bra-CAP': {valuation: 780e6, debt: 180e6, supplier: 'Umbro', sponsors: {}},
  'bra-BRA': {valuation: 720e6, debt: 120e6, supplier: 'Puma', sponsors: {master: 'redbull'}},
  'brb-FOR': {valuation: 620e6, debt: 95e6, supplier: 'Volt', sponsors: {}},
  'bra-VIT': {valuation: 420e6, debt: 240e6, supplier: 'Volt', sponsors: {}},
  'bra-CFC': {valuation: 460e6, debt: 210e6, supplier: 'Diadora', sponsors: {}},
  'brb-NOV': {valuation: 260e6, debt: 45e6, supplier: 'Physicus', sponsors: {}},
  'brb-JUV': {valuation: 280e6, debt: 65e6, supplier: '19Treze', sponsors: {costas_sup: 'banrisul'}},
  'brb-VIL': {valuation: 240e6, debt: 85e6, supplier: 'Volt', sponsors: {}},
  'esp-RMA': {valuation: 6200e6, debt: 1100e6, supplier: 'Adidas', sponsors: {master: 'emirates', manga: 'hp'}},
  'esp-BAR': {valuation: 5400e6, debt: 2100e6, supplier: 'Nike', sponsors: {master: 'spotify'}},
  'eng-MCI': {valuation: 5200e6, debt: 450e6, supplier: 'Puma', sponsors: {master: 'etihad'}},
  'eng-ARS': {valuation: 4400e6, debt: 520e6, supplier: 'Adidas', sponsors: {master: 'emirates'}},
  'eng-LIV': {valuation: 4800e6, debt: 480e6, supplier: 'Nike', sponsors: {master: 'stanchart'}},
  'fra-PSG': {valuation: 4600e6, debt: 380e6, supplier: 'Nike', sponsors: {master: 'qatar'}},
  'ger-MUN': {valuation: 4900e6, debt: 290e6, supplier: 'Adidas', sponsors: {master: 'telekom', manga: 'allianz'}}
};

const KIT_SUPPLIERS_LIST = ['Adidas', 'Nike', 'Puma', 'Umbro', 'New Balance', 'Kappa', 'Volt', 'Mizuno', 'Diadora', 'Macron', 'Castore', 'Kelme'];

function clubCommercialBase(clubId) {
  const club = byClub[clubId];
  if (!club) return {valuation: 100e6, debt: 20e6, supplier: 'Kappa', sponsors: {}};
  const curated = CURATED_COMMERCIAL[clubId];
  const isBrazil = (clubhouse.geography[club.leagueId] ?? '') === 'BRA';
  const h = boardHash(clubId + ':comm');
  const rep = club.reputation ?? 65;

  const valuation = curated?.valuation ?? Math.round((Math.max(50, rep) - 42) ** 2.35 * (isBrazil ? 1.55e5 : 2.9e5) / 1e6) * 1e6;
  const debt = curated?.debt ?? Math.round(valuation * (0.14 + (h % 32) / 100) / 1e6) * 1e6;
  const supplier = curated?.supplier ?? KIT_SUPPLIERS_LIST[h % KIT_SUPPLIERS_LIST.length];

  const brandPool = REAL_BRANDS.filter(b => isBrazil ? (b.region === 'BRA' || b.region === 'ALL') : (b.region === 'INT' || b.region === 'ALL'));
  // Clubes brasileiros sem curadoria também começam sem máster se a liga for A/B (vaga aberta pós-proibição de bets)
  const rawSponsors = curated?.sponsors ?? (isBrazil ? {} : {master: brandPool[h % brandPool.length].id});

  const sponsors = {};
  for (const [slotId, brandId] of Object.entries(rawSponsors)) {
    const brand = BRAND_BY_ID[brandId];
    if (!brand) continue;
    const slot = SPONSOR_SLOTS.find(s => s.id === slotId);
    if (!slot) continue;
    sponsors[slotId] = {
      brandId: brand.id,
      brandName: brand.name,
      monthlyValue: sponsorMonthlyValue(club, slot, brand),
      untilYear: firstSeasonYear + 1 + (h % 2)
    };
  }
  return {valuation: Math.max(25e6, valuation), debt, supplier, sponsors, isBrazil};
}

function sponsorMonthlyValue(club, slot, brand) {
  const rep = club?.reputation ?? 65;
  const isBrazil = (clubhouse.geography[club?.leagueId] ?? '') === 'BRA';
  let masterMonthly;
  if (!isBrazil && rep >= 88) {
    masterMonthly = 18e6 + (rep - 88) * 3.2e6; // Gigantes europeus: R$ 18 mi a R$ 38 mi/mês
  } else if (rep >= 80) {
    masterMonthly = 5.5e6 + (rep - 80) * 650e3; // Grandes do Brasil: R$ 5,5 mi a R$ 9,4 mi/mês
  } else if (rep >= 72) {
    masterMonthly = 2.4e6 + (rep - 72) * 380e3; // Médios Série A: R$ 2,4 mi a R$ 5,1 mi/mês
  } else if (rep >= 64) {
    masterMonthly = 550e3 + (rep - 64) * 200e3; // Série B: R$ 550 mil a R$ 1,95 mi/mês
  } else if (rep >= 58) {
    masterMonthly = 160e3 + (rep - 58) * 55e3;  // Série C: R$ 160 mil a R$ 440 mil/mês
  } else {
    masterMonthly = 50e3 + Math.max(0, rep - 50) * 14e3; // Série D: R$ 50 mil a R$ 150 mil/mês
  }
  const tierFactor = 0.8 + ((brand?.tier ?? 85) - 75) * 0.014;
  return Math.max(20000, Math.round(masterMonthly * slot.weight * tierFactor / 10000) * 10000);
}

function availableSponsorOffers(state, slotId) {
  const club = byClub[state.clubId];
  const isBrazil = (clubhouse.geography[club.leagueId] ?? '') === 'BRA';
  const slot = SPONSOR_SLOTS.find(s => s.id === slotId);
  if (!slot) return [];
  const usedBrands = new Set(Object.values(state.sponsors ?? {}).map(s => s.brandId));
  return REAL_BRANDS
    .filter(b => (isBrazil ? (b.region === 'BRA' || b.region === 'ALL') : true) && !usedBrands.has(b.id))
    .map(brand => ({
      brand,
      slotId,
      monthlyValue: sponsorMonthlyValue(club, slot, brand),
      years: 2
    }))
    .sort((a, b) => b.monthlyValue - a.monthlyValue)
    .slice(0, 8);
}

const INVESTOR_OFFERS = [
  {id: 'minor-10', name: 'Fundo de Private Equity (10% da SAF)', equity: 10, factor: 0.14, debtAdd: 0, desc: 'Injeção direta de capital em caixa vendendo 10% de participação societária.'},
  {id: 'strategic-5', name: 'Sócio Estratégico Regional (5% da SAF)', equity: 5, factor: 0.075, debtAdd: 0, desc: 'Aporte rápido de sócio minoritário mantendo controle amplo da gestão.'},
  {id: 'arena-bond', name: 'Debêntures de Arena & CT', equity: 0, factor: 0.12, debtAdd: 0.15, desc: 'Capta caixa imediato com emissão de títulos de longo prazo (aumenta a dívida).'},
  {id: 'youth-fund', name: 'Fundo de Formação de Base', equity: 0, factor: 0.06, debtAdd: 0.065, desc: 'Adiantamento de receitas futuras de formação com juros reduzidos.'}
];

const wmLogo = (file, width = 220) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=${width}`;

const SUPPLIER_LOGOS = {
  'Adidas': wmLogo('Adidas_Logo.svg', 120),
  'Nike': wmLogo('Logo_NIKE.svg', 120),
  'Puma': wmLogo('Puma_complete_logo.svg', 120),
  'New Balance': wmLogo('New_Balance_logo.svg', 120),
  'Umbro': wmLogo('Umbro_logo_(current).svg', 120),
  'Kappa': wmLogo('Kappa_logo.svg', 120),
  'Reebok': wmLogo('Reebok_2019_logo.svg', 120),
  'Mizuno': wmLogo('Mizuno_logo.svg', 120),
  'Diadora': wmLogo('Diadora_logo.svg', 120)
};

const BRAND_LOGOS = {
  brb: wmLogo('Logo_BRB.svg', 180),
  mercadolivre: wmLogo('MercadoLibre.svg', 180),
  nubank: wmLogo('Nubank_logo_2021.svg', 180),
  itau: wmLogo('Itaú_Unibanco_logo_2023.svg', 180),
  inter: wmLogo('Banco_Inter_logo.svg', 180),
  petrobras: wmLogo('Petrobras_horizontal_logo.svg', 180),
  vale: wmLogo('Vale_logo.svg', 180),
  gerdau: wmLogo('Gerdau_logo.svg', 180),
  mrv: wmLogo('MRV_Engenharia_logo.svg', 180),
  vivo: wmLogo('Vivo_logo_2012.svg', 160),
  claro: wmLogo('Claro.svg', 160),
  tim: wmLogo('TIM_logo_(2016-present).svg', 160),
  byd: wmLogo('BYD_Auto_2022_logo.svg', 180),
  hyundai: wmLogo('Hyundai_Motor_Company_logo.svg', 180),
  jeep: wmLogo('Jeep_logo.svg', 160),
  brahma: wmLogo('Brahma_logo.svg', 160),
  sadia: wmLogo('Sadia_logo.svg', 160),
  magalu: wmLogo('Magalu_-_novo_logo.png', 180),
  banrisul: wmLogo('Banrisul_logo.svg', 180),
  sicredi: wmLogo('Sicredi_logo.svg', 180),
  unimed: wmLogo('Unimed_logo.svg', 180),
  btg: wmLogo('BTG_Pactual_logo.svg', 180),
  emirates: wmLogo('Emirates_logo.svg', 180),
  qatar: wmLogo('Qatar_Airways_Logo.svg', 180),
  etihad: wmLogo('Etihad-airways-logo.svg', 180),
  spotify: wmLogo('Spotify_logo_with_text.svg', 180),
  allianz: wmLogo('Allianz.svg', 180),
  telekom: wmLogo('Deutsche_Telekom_2022.svg', 180),
  redbull: wmLogo('Red_Bull.svg', 180),
  hp: wmLogo('HP_logo_2012.svg', 120),
  bmg: wmLogo('Banco_BMG_logo.svg', 160)
};

const KIT_DESIGNS = {
  'bra-SAO': {base: '#f6f7f9', s1: '#d91927', s2: '#141414', collar: '#d91927', cuffs: '#141414', pattern: 'spfc', light: true},
  'bra-FLA': {base: '#c8102e', s1: '#141414', collar: '#141414', cuffs: '#141414', pattern: 'hoops', light: false},
  'bra-PAL': {base: '#006437', s1: '#ffffff', collar: '#ffffff', cuffs: '#ffffff', pattern: 'solid', light: false},
  'bra-COR': {base: '#f6f7f9', s1: '#141414', collar: '#141414', cuffs: '#141414', pattern: 'solid', light: true},
  'bra-SAN': {base: '#f6f7f9', s1: '#141414', collar: '#141414', cuffs: '#d4af37', pattern: 'solid', light: true},
  'bra-VAS': {base: '#f6f7f9', s1: '#141414', collar: '#141414', cuffs: '#141414', pattern: 'sash', light: true},
  'bra-BOT': {base: '#f6f7f9', s1: '#141414', collar: '#141414', cuffs: '#141414', pattern: 'vertical', light: true},
  'bra-CAM': {base: '#f6f7f9', s1: '#141414', collar: '#141414', cuffs: '#141414', pattern: 'vertical', light: true},
  'bra-CRU': {base: '#003da5', s1: '#ffffff', collar: '#ffffff', cuffs: '#ffffff', pattern: 'solid', light: false},
  'bra-GRE': {base: '#0d80bf', s1: '#141414', s2: '#ffffff', collar: '#141414', cuffs: '#141414', pattern: 'tricolor_v', light: false},
  'bra-INT': {base: '#d5001c', s1: '#ffffff', collar: '#ffffff', cuffs: '#ffffff', pattern: 'solid', light: false},
  'bra-FLU': {base: '#7a162b', s1: '#006847', s2: '#ffffff', collar: '#ffffff', cuffs: '#006847', pattern: 'tricolor_v', light: false},
  'bra-BAH': {base: '#f6f7f9', s1: '#0055a5', s2: '#d71920', collar: '#0055a5', cuffs: '#d71920', pattern: 'spfc', light: true},
  'brb-FOR': {base: '#004b93', s1: '#d71920', s2: '#ffffff', collar: '#ffffff', cuffs: '#d71920', pattern: 'hoops_tri', light: false},
  'bra-CAP': {base: '#c8102e', s1: '#141414', collar: '#141414', cuffs: '#141414', pattern: 'sash', light: false},
  'bra-BRA': {base: '#f6f7f9', s1: '#cc1e4a', collar: '#cc1e4a', cuffs: '#cc1e4a', pattern: 'solid', light: true},
  'bra-VIT': {base: '#c8102e', s1: '#141414', collar: '#141414', cuffs: '#141414', pattern: 'hoops', light: false},
  'bra-CFC': {base: '#f6f7f9', s1: '#006837', collar: '#006837', cuffs: '#006837', pattern: 'hoops_two', light: true},
  'brb-NOV': {base: '#f2c94c', s1: '#141414', collar: '#141414', cuffs: '#141414', pattern: 'hoops', light: true},
  'brb-JUV': {base: '#f6f7f9', s1: '#007a3d', collar: '#007a3d', cuffs: '#007a3d', pattern: 'vertical', light: true},
  'brb-VIL': {base: '#c8102e', s1: '#ffffff', collar: '#ffffff', cuffs: '#ffffff', pattern: 'solid', light: false},
  'esp-RMA': {base: '#f6f7f9', s1: '#d4af37', collar: '#d4af37', cuffs: '#141414', pattern: 'solid', light: true},
  'esp-BAR': {base: '#004d98', s1: '#a50044', collar: '#edbb00', cuffs: '#a50044', pattern: 'vertical', light: false},
  'eng-MCI': {base: '#6cabdd', s1: '#ffffff', collar: '#ffffff', cuffs: '#ffffff', pattern: 'solid', light: true},
  'eng-ARS': {base: '#ef0107', s1: '#ffffff', collar: '#ffffff', cuffs: '#ffffff', pattern: 'sleeves', light: false},
  'eng-LIV': {base: '#c8102e', s1: '#ffffff', collar: '#ffffff', cuffs: '#ffffff', pattern: 'solid', light: false},
  'fra-PSG': {base: '#004170', s1: '#da291c', s2: '#ffffff', collar: '#da291c', cuffs: '#da291c', pattern: 'hechter', light: false},
  'ger-MUN': {base: '#dc052d', s1: '#ffffff', collar: '#ffffff', cuffs: '#ffffff', pattern: 'solid', light: false}
};

function isLightHex(hex) {
  const clean = String(hex || '#111111').replace('#', '');
  if (clean.length !== 6) return false;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 175;
}

function kitDesignFor(club) {
  if (KIT_DESIGNS[club?.id]) return KIT_DESIGNS[club.id];
  const base = club?.primary || '#1c4d5e';
  const s1 = club?.secondary || '#ffffff';
  const h = boardHash(club?.id || 'kit');
  const patterns = ['solid', 'vertical', 'hoops', 'sash'];
  return {base, s1, s2: '#ffffff', collar: s1, cuffs: s1, pattern: patterns[h % patterns.length], light: isLightHex(base)};
}

function sponsorMarkHtml(deal, slotId, isLightShirt) {
  if (!deal) return `<span class="kit-slot-empty" title="Espaço livre">+ ${slotId === 'master' ? 'MÁSTER' : 'LIVRE'}</span>`;
  const logoUrl = BRAND_LOGOS[deal.brandId];
  const textTone = isLightShirt ? 'on-light' : 'on-dark';
  if (logoUrl) {
    return `<img class="kit-brand-logo ${textTone}" src="${escapeHtml(logoUrl)}" alt="${escapeHtml(deal.brandName)}" title="${escapeHtml(deal.brandName)}" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'kit-brand-word ${textTone}',textContent:'${escapeHtml(deal.brandName)}'}))">`;
  }
  return `<span class="kit-brand-word ${textTone}">${escapeHtml(deal.brandName)}</span>`;
}

function clubKitSvg(club, supplier, sponsors = {}, side = 'front') {
  const d = kitDesignFor(club);
  const clipId = `kit-clip-${(club?.id || 'x').replace(/[^a-z0-9]/gi, '')}-${side}`;
  const crestUrl = clubhouse.crests?.[club?.id];
  const supLogo = SUPPLIER_LOGOS[supplier];
  const toneClass = d.light ? 'on-light' : 'on-dark';
  const numColor = d.light ? '#161b22' : '#ffffff';
  const numStroke = d.light ? '#ffffff' : '#0a151e';

  let patternSvg = '';
  if (d.pattern === 'spfc') {
    // Camisa oficial do São Paulo / Bahia: branca com duas faixas horizontais no peito
    patternSvg = `<g clip-path="url(#${clipId})">
      <rect x="40" y="95" width="180" height="19" fill="${d.s1}"/>
      <rect x="40" y="114" width="180" height="6" fill="${d.base}"/>
      <rect x="40" y="120" width="180" height="19" fill="${d.s2 || '#141414'}"/>
    </g>`;
  } else if (d.pattern === 'hoops') {
    patternSvg = `<g clip-path="url(#${clipId})" fill="${d.s1}">
      <rect x="10" y="42" width="240" height="22"/><rect x="10" y="88" width="240" height="22"/>
      <rect x="10" y="134" width="240" height="22"/><rect x="10" y="180" width="240" height="22"/>
    </g>`;
  } else if (d.pattern === 'hoops_tri') {
    patternSvg = `<g clip-path="url(#${clipId})">
      <rect x="10" y="54" width="240" height="24" fill="${d.s1}"/><rect x="10" y="78" width="240" height="5" fill="${d.s2}"/>
      <rect x="10" y="116" width="240" height="24" fill="${d.s1}"/><rect x="10" y="140" width="240" height="5" fill="${d.s2}"/>
      <rect x="10" y="178" width="240" height="24" fill="${d.s1}"/>
    </g>`;
  } else if (d.pattern === 'hoops_two') {
    patternSvg = `<g clip-path="url(#${clipId})" fill="${d.s1}">
      <rect x="40" y="96" width="180" height="15"/><rect x="40" y="124" width="180" height="15"/>
    </g>`;
  } else if (d.pattern === 'vertical') {
    patternSvg = `<g clip-path="url(#${clipId})" fill="${d.s1}">
      <rect x="74" y="18" width="18" height="220"/><rect x="110" y="18" width="18" height="220"/>
      <rect x="146" y="18" width="18" height="220"/><rect x="182" y="18" width="18" height="220"/>
    </g>`;
  } else if (d.pattern === 'tricolor_v') {
    patternSvg = `<g clip-path="url(#${clipId})">
      <rect x="76" y="18" width="18" height="220" fill="${d.s1}"/><rect x="94" y="18" width="5" height="220" fill="${d.s2}"/>
      <rect x="122" y="18" width="18" height="220" fill="${d.s1}"/><rect x="140" y="18" width="5" height="220" fill="${d.s2}"/>
      <rect x="168" y="18" width="18" height="220" fill="${d.s1}"/>
    </g>`;
  } else if (d.pattern === 'sash') {
    patternSvg = `<g clip-path="url(#${clipId})">
      <polygon points="62,22 92,22 204,232 172,232" fill="${d.s1}"/>
    </g>`;
  } else if (d.pattern === 'hechter') {
    patternSvg = `<g clip-path="url(#${clipId})">
      <rect x="109" y="18" width="42" height="220" fill="${d.s2}"/>
      <rect x="114" y="18" width="32" height="220" fill="${d.s1}"/>
    </g>`;
  } else if (d.pattern === 'sleeves') {
    patternSvg = `<g clip-path="url(#${clipId})" fill="${d.s1}">
      <rect x="10" y="20" width="58" height="110"/><rect x="192" y="20" width="58" height="110"/>
    </g>`;
  }

  const shirtPath = 'M86 24 C102 18 112 28 130 28 C148 28 158 18 174 24 L208 38 L244 74 L222 118 L194 102 L192 224 C192 230 186 234 178 234 L82 234 C74 234 68 230 68 224 L66 102 L38 118 L16 74 L52 38 Z';

  const svgBase = `<svg class="kit-base-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 248" aria-hidden="true">
    <defs>
      <clipPath id="${clipId}"><path d="${shirtPath}"/></clipPath>
      <linearGradient id="${clipId}-shade" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.2"/>
        <stop offset="16%" stop-color="#ffffff" stop-opacity="0.06"/>
        <stop offset="50%" stop-color="#ffffff" stop-opacity="0.02"/>
        <stop offset="84%" stop-color="#000000" stop-opacity="0.04"/>
        <stop offset="100%" stop-color="#000000" stop-opacity="0.22"/>
      </linearGradient>
    </defs>
    <path d="${shirtPath}" fill="${d.base}"/>
    ${patternSvg}
    <!-- Punhos das mangas -->
    <g clip-path="url(#${clipId})">
      <polygon points="14,72 41,120 47,116 21,67" fill="${d.cuffs}"/>
      <polygon points="246,72 219,120 213,116 239,67" fill="${d.cuffs}"/>
    </g>
    <!-- Sombreamento 3D do tecido -->
    <path d="${shirtPath}" fill="url(#${clipId}-shade)" stroke="#000000" stroke-opacity="0.28" stroke-width="1.5"/>
    <!-- Gola realista -->
    <path d="M98 22 Q130 46 162 22 L156 18 Q130 37 104 18 Z" fill="${d.collar}"/>
    <path d="M104 20 Q130 35 156 20" fill="none" stroke="#000000" stroke-opacity="0.25" stroke-width="1.2"/>
    ${side === 'back' ? `<text x="130" y="156" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="60" font-weight="900" fill="${numColor}" stroke="${numStroke}" stroke-width="2.5" paint-order="stroke">10</text>` : ''}
  </svg>`;

  if (side === 'front') {
    const isSpfc = d.pattern === 'spfc';
    const crestMarkup = crestUrl
      ? `<img class="kit-real-crest" src="${escapeHtml(crestUrl)}" alt="${escapeHtml(club?.name || '')}" referrerpolicy="no-referrer">`
      : `<span class="kit-crest-fallback">${escapeHtml(club?.code || '')}</span>`;
    const supplierMarkup = supLogo
      ? `<img class="kit-supplier-logo ${toneClass}" src="${escapeHtml(supLogo)}" alt="${escapeHtml(supplier || '')}" referrerpolicy="no-referrer" onerror="this.replaceWith(Object.assign(document.createElement('span'),{className:'kit-supplier-word ${toneClass}',textContent:'${escapeHtml(supplier || '')}'}))">`
      : `<span class="kit-supplier-word ${toneClass}">${escapeHtml(supplier || '')}</span>`;
    return `<div class="kit-stage">
      ${svgBase}
      <div class="kit-zone kit-omo-l">${sponsorMarkHtml(sponsors.omoplata, 'omoplata', d.light)}</div>
      <div class="kit-zone kit-omo-r">${sponsorMarkHtml(sponsors.omoplata, 'omoplata', d.light)}</div>
      <div class="kit-zone kit-supplier">${supplierMarkup}</div>
      <div class="kit-zone ${isSpfc ? 'kit-crest-center' : 'kit-crest'}">${crestMarkup}</div>
      <div class="kit-zone kit-sleeve-l">${sponsorMarkHtml(sponsors.manga, 'manga', d.light)}</div>
      <div class="kit-zone kit-sleeve-r">${sponsorMarkHtml(sponsors.manga, 'manga', d.light)}</div>
      <div class="kit-zone ${isSpfc ? 'kit-master-low' : 'kit-master'}">${sponsorMarkHtml(sponsors.master, 'master', d.light)}</div>
      <div class="kit-zone kit-hem-front">${sponsorMarkHtml(sponsors.barra_frente, 'barra_frente', d.light)}</div>
    </div>`;
  }

  return `<div class="kit-stage">
    ${svgBase}
    <div class="kit-zone kit-back-top">${sponsorMarkHtml(sponsors.costas_sup, 'costas_sup', d.light)}</div>
    <div class="kit-zone kit-back-bottom">${sponsorMarkHtml(sponsors.costas_inf, 'costas_inf', d.light)}</div>
  </div>`;
}
