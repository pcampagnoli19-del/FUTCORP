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
  {id: 'ezze', name: 'Ezze Seguros', sector: 'Seguros', region: 'BRA', color: '#0b2b5b', tier: 80},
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

const CURATED_COMMERCIAL = {
  'bra-FLA': {valuation: 1850e6, debt: 350e6, supplier: 'Adidas', pattern: 'horizontal', sponsors: {master: 'brb', omoplata: 'mercadolivre', manga: 'cimed', barra_frente: 'tim', costas_sup: 'petrobras'}},
  'bra-PAL': {valuation: 1750e6, debt: 480e6, supplier: 'Puma', pattern: 'solid', sponsors: {master: 'crefisa', omoplata: 'sil', manga: 'cimed', costas_sup: 'byd'}},
  'bra-COR': {valuation: 1550e6, debt: 2400e6, supplier: 'Nike', pattern: 'solid', sponsors: {master: 'ezze', omoplata: 'elgin', manga: 'assai', barra_frente: 'brahma'}},
  'bra-SAO': {valuation: 1450e6, debt: 970e6, supplier: 'New Balance', pattern: 'tricolor', sponsors: {master: 'ademicon', omoplata: 'elgin', manga: 'vivo', costas_sup: 'byd'}},
  'bra-CAM': {valuation: 1250e6, debt: 1400e6, supplier: 'Adidas', pattern: 'vertical', sponsors: {master: 'inter', omoplata: 'gerdau', manga: 'mrv', barra_frente: 'bh'}},
  'bra-CRU': {valuation: 1150e6, debt: 700e6, supplier: 'Adidas', pattern: 'solid', sponsors: {master: 'bh', omoplata: 'cimed', manga: 'gerdau', costas_sup: 'pagbank'}},
  'bra-GRE': {valuation: 1050e6, debt: 560e6, supplier: 'Umbro', pattern: 'tricolor', sponsors: {master: 'banrisul', omoplata: 'unimed', manga: 'sicredi'}},
  'bra-INT': {valuation: 1020e6, debt: 850e6, supplier: 'Adidas', pattern: 'solid', sponsors: {master: 'banrisul', omoplata: 'unimed', manga: 'sicredi'}},
  'bra-BOT': {valuation: 1100e6, debt: 900e6, supplier: 'Reebok', pattern: 'vertical', sponsors: {master: 'btg', omoplata: 'claro', manga: 'neoenergia'}},
  'bra-FLU': {valuation: 960e6, debt: 750e6, supplier: 'Umbro', pattern: 'tricolor', sponsors: {master: 'unimed', omoplata: 'tim', manga: 'brahma'}},
  'bra-SAN': {valuation: 920e6, debt: 640e6, supplier: 'Umbro', pattern: 'solid', sponsors: {master: 'magalu', omoplata: 'vivo', manga: 'seara'}},
  'bra-VAS': {valuation: 880e6, debt: 780e6, supplier: 'Kappa', pattern: 'sash', sponsors: {master: 'inter', omoplata: 'claro', manga: 'brahma'}},
  'bra-BAH': {valuation: 860e6, debt: 280e6, supplier: 'Puma', pattern: 'tricolor', sponsors: {master: 'neoenergia', omoplata: 'hapvida', manga: 'assai'}},
  'bra-CAP': {valuation: 780e6, debt: 180e6, supplier: 'Umbro', pattern: 'sash', sponsors: {master: 'sicredi', omoplata: 'claro', manga: 'sadia'}},
  'bra-BRA': {valuation: 720e6, debt: 120e6, supplier: 'Puma', pattern: 'solid', sponsors: {master: 'redbull', omoplata: 'byd'}},
  'brb-FOR': {valuation: 620e6, debt: 95e6, supplier: 'Volt', pattern: 'horizontal', sponsors: {master: 'hapvida', omoplata: 'assai', manga: 'unimed'}},
  'bra-VIT': {valuation: 420e6, debt: 240e6, supplier: 'Volt', pattern: 'horizontal', sponsors: {master: 'neoenergia', omoplata: 'hapvida'}},
  'bra-CFC': {valuation: 460e6, debt: 210e6, supplier: 'Diadora', pattern: 'horizontal', sponsors: {master: 'sicredi', omoplata: 'unimed'}},
  'brb-NOV': {valuation: 260e6, debt: 45e6, supplier: 'Physicus', pattern: 'horizontal', sponsors: {master: 'sicredi', omoplata: 'sadia'}},
  'brb-JUV': {valuation: 280e6, debt: 65e6, supplier: '19Treze', pattern: 'vertical', sponsors: {master: 'banrisul', omoplata: 'unimed'}},
  'brb-VIL': {valuation: 240e6, debt: 85e6, supplier: 'Volt', pattern: 'solid', sponsors: {master: 'sadia', omoplata: 'unimed'}},
  'esp-RMA': {valuation: 6200e6, debt: 1100e6, supplier: 'Adidas', pattern: 'solid', sponsors: {master: 'emirates', manga: 'hp'}},
  'esp-BAR': {valuation: 5400e6, debt: 2100e6, supplier: 'Nike', pattern: 'vertical', sponsors: {master: 'spotify', manga: 'rakuten'}},
  'eng-MCI': {valuation: 5200e6, debt: 450e6, supplier: 'Puma', pattern: 'solid', sponsors: {master: 'etihad'}},
  'eng-ARS': {valuation: 4400e6, debt: 520e6, supplier: 'Adidas', pattern: 'solid', sponsors: {master: 'emirates'}},
  'eng-LIV': {valuation: 4800e6, debt: 480e6, supplier: 'Nike', pattern: 'solid', sponsors: {master: 'stanchart'}},
  'fra-PSG': {valuation: 4600e6, debt: 380e6, supplier: 'Nike', pattern: 'solid', sponsors: {master: 'qatar'}},
  'ger-MUN': {valuation: 4900e6, debt: 290e6, supplier: 'Adidas', pattern: 'solid', sponsors: {master: 'telekom', manga: 'allianz'}}
};

const KIT_SUPPLIERS_LIST = ['Adidas', 'Nike', 'Puma', 'Umbro', 'New Balance', 'Kappa', 'Volt', 'Mizuno', 'Diadora', 'Macron', 'Castore', 'Kelme'];

function clubCommercialBase(clubId) {
  const club = byClub[clubId];
  if (!club) return {valuation: 100e6, debt: 20e6, supplier: 'Kappa', pattern: 'solid', sponsors: {}};
  const curated = CURATED_COMMERCIAL[clubId];
  const isBrazil = (clubhouse.geography[club.leagueId] ?? '') === 'BRA';
  const h = boardHash(clubId + ':comm');
  const rep = club.reputation ?? 65;

  const valuation = curated?.valuation ?? Math.round((Math.max(50, rep) - 42) ** 2.35 * (isBrazil ? 1.55e5 : 2.9e5) / 1e6) * 1e6;
  const debt = curated?.debt ?? Math.round(valuation * (0.14 + (h % 32) / 100) / 1e6) * 1e6;
  const supplier = curated?.supplier ?? KIT_SUPPLIERS_LIST[h % KIT_SUPPLIERS_LIST.length];
  const patterns = ['solid', 'vertical', 'horizontal', 'sash', 'tricolor'];
  const pattern = curated?.pattern ?? patterns[(h >>> 4) % patterns.length];

  const brandPool = REAL_BRANDS.filter(b => isBrazil ? (b.region === 'BRA' || b.region === 'ALL') : (b.region === 'INT' || b.region === 'ALL'));
  const rawSponsors = curated?.sponsors ?? {
    master: brandPool[h % brandPool.length].id,
    omoplata: brandPool[(h + 5) % brandPool.length].id
  };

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
  return {valuation: Math.max(25e6, valuation), debt, supplier, pattern, sponsors, isBrazil};
}

function sponsorMonthlyValue(club, slot, brand) {
  const base = Math.round((club.reputation ** 2) * 260 * slot.weight * (brand.tier / 86) / 1000) * 1000;
  return Math.max(25000, base);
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

function clubKitSvg(club, supplier, sponsors = {}, side = 'front') {
  const p = club?.primary || '#1c4d5e';
  const s = club?.secondary || '#f3d28d';
  const comm = CURATED_COMMERCIAL[club?.id];
  const pattern = comm?.pattern ?? ['solid', 'vertical', 'horizontal', 'sash', 'tricolor'][boardHash(club?.id || 'x') % 5];

  let patternMarkup = '';
  if (pattern === 'vertical') {
    patternMarkup = `<g clip-path="url(#shirtClip)" fill="${s}" fill-opacity="0.82">
      <rect x="78" y="20" width="16" height="210"/><rect x="112" y="20" width="16" height="210"/>
      <rect x="146" y="20" width="16" height="210"/>
    </g>`;
  } else if (pattern === 'horizontal') {
    patternMarkup = `<g clip-path="url(#shirtClip)" fill="${s}" fill-opacity="0.82">
      <rect x="30" y="64" width="180" height="22"/><rect x="30" y="114" width="180" height="22"/>
      <rect x="30" y="164" width="180" height="22"/>
    </g>`;
  } else if (pattern === 'tricolor') {
    patternMarkup = `<g clip-path="url(#shirtClip)">
      <rect x="30" y="92" width="180" height="26" fill="#ffffff"/>
      <rect x="30" y="100" width="180" height="10" fill="${s}"/>
    </g>`;
  } else if (pattern === 'sash') {
    patternMarkup = `<g clip-path="url(#shirtClip)">
      <polygon points="56,28 84,28 188,214 160,214" fill="${s}" fill-opacity="0.86"/>
    </g>`;
  }

  const tag = (slotId, x, y, w, h, fontSize = 9) => {
    const deal = sponsors[slotId];
    if (!deal) {
      return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="3" fill="#09151e" fill-opacity="0.28" stroke="#ffffff" stroke-opacity="0.32" stroke-dasharray="3 2"/>
        <text x="${x}" y="${y + 3}" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="7" fill="#ffffff" fill-opacity="0.65">LIVRE</text>`;
    }
    const brand = BRAND_BY_ID[deal.brandId];
    const bg = brand?.color || '#102431';
    const fg = brand?.textColor || '#ffffff';
    const label = deal.brandName.length > 13 ? deal.brandName.slice(0, 12) + '…' : deal.brandName;
    return `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="4" fill="${bg}" stroke="#ffffff" stroke-opacity="0.5" stroke-width="0.9"/>
      <text x="${x}" y="${y + fontSize * 0.35}" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="${fontSize}" font-weight="800" fill="${fg}">${label.replace(/[<>&]/g, '')}</text>`;
  };

  const frontZones = `
    <!-- Fornecedora -->
    <text x="90" y="76" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="8" font-weight="900" fill="#ffffff" stroke="#09151e" stroke-width="2" paint-order="stroke">${String(supplier || 'KIT').toUpperCase().slice(0, 9)}</text>
    <!-- Escudo -->
    <circle cx="150" cy="74" r="11" fill="#0b1b26" stroke="${s}" stroke-width="2"/>
    <text x="150" y="77.5" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="7.5" font-weight="900" fill="#ffffff">${(club?.code || 'FC').slice(0, 3)}</text>
    <!-- Omoplata -->
    ${tag('omoplata', 87, 49, 44, 13, 6.8)}
    ${tag('omoplata', 153, 49, 44, 13, 6.8)}
    <!-- Mangas -->
    ${tag('manga', 39, 90, 36, 14, 6.4)}
    ${tag('manga', 201, 90, 36, 14, 6.4)}
    <!-- Master -->
    ${tag('master', 120, 122, 102, 26, 10.5)}
    <!-- Barra Frontal -->
    ${tag('barra_frente', 120, 188, 90, 17, 7.6)}
  `;

  const backZones = `
    <!-- Costas Superior -->
    ${tag('costas_sup', 120, 62, 86, 18, 8)}
    <!-- Número -->
    <text x="120" y="142" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="56" font-weight="900" fill="#ffffff" stroke="#09151e" stroke-width="3.5" paint-order="stroke">10</text>
    <!-- Barra Traseira -->
    ${tag('costas_inf', 120, 188, 90, 18, 7.8)}
  `;

  return `<svg class="kit-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 225" role="img" aria-label="Camisa ${side === 'front' ? 'frente' : 'costas'} de ${escapeHtml(club?.name || '')}">
    <defs>
      <clipPath id="shirtClip">
        <path d="M78 24 L98 20 Q120 34 142 20 L162 24 L214 54 L202 106 L176 96 L176 210 L64 210 L64 96 L38 106 L26 54 Z"/>
      </clipPath>
    </defs>
    <path d="M78 24 L98 20 Q120 34 142 20 L162 24 L214 54 L202 106 L176 96 L176 210 L64 210 L64 96 L38 106 L26 54 Z" fill="${p}" stroke="#d0e3e9" stroke-opacity="0.4" stroke-width="2"/>
    ${patternMarkup}
    <path d="M96 21 Q120 38 144 21" fill="none" stroke="${s}" stroke-width="5" stroke-linecap="round"/>
    ${side === 'front' ? frontZones : backZones}
  </svg>`;
}
