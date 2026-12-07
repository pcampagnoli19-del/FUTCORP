// Atualização da Temporada 2027 (pós 05/12/2026): promoções/rebaixamentos reais,
// novos títulos de 2026, Séries C e D jogáveis, logos de ligas, escudos, troféus sem fundo e estádios.

(() => {
  const svgDataUri = svg => 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));

  function hash27(text) {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function norm27(text) {
    return String(text ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  // 1. Logos SVG sem fundo para campeonatos (garante logo limpa para Série A/B/C/D e ligas sem logo)
  function leagueBadgeSvg(title, sub, primary, secondary) {
    return svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${primary}"/>
          <stop offset="100%" stop-color="${secondary}"/>
        </linearGradient>
      </defs>
      <path d="M32 4 L56 13 V33 C56 47 45 56 32 60 C19 56 8 47 8 33 V13 Z" fill="url(#lg)" stroke="#f5f6ed" stroke-opacity="0.7" stroke-width="2.2"/>
      <path d="M32 9 L51 16.5 V32.5 C51 43.5 42.5 51 32 54.5 C21.5 51 13 43.5 13 32.5 V16.5 Z" fill="#0b1b26" fill-opacity="0.34"/>
      <text x="32" y="34" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="16" font-weight="900" fill="#ffffff">${title}</text>
      <text x="32" y="47" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="8.5" font-weight="800" fill="#f3d28d">${sub}</text>
    </svg>`);
  }

  // 2. Escudo SVG sem fundo para clubes novos ou sem escudo na base
  function clubCrestSvg(code, primary, secondary) {
    return svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <path d="M32 5 L54 13 V32 C54 45 44 54 32 59 C20 54 10 45 10 32 V13 Z" fill="${primary}" stroke="${secondary}" stroke-width="3"/>
      <path d="M32 8 L50 15 V32 C50 42 42 50 32 54 Z" fill="${secondary}" fill-opacity="0.18"/>
      <rect x="13" y="24" width="38" height="16" rx="3" fill="#09151e" fill-opacity="0.65"/>
      <text x="32" y="36" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="13" font-weight="900" fill="#ffffff">${code.slice(0, 4)}</text>
    </svg>`);
  }

  // 3. Troféus SVG 100% transparentes (sem fundo quadrado!)
  function trophySvg(kind) {
    const palette = {
      libertadores: ['#f7d88b', '#b8892b', '#d9e2ec'],
      intercontinental: ['#f3d28d', '#a67b26', '#8fd9ce'],
      clubworld: ['#ffe08a', '#c48f22', '#ffffff'],
      ucl: ['#e6eef5', '#8fa3b5', '#ffffff'],
      brazil: ['#ffe26a', '#c99714', '#2eb872'],
      copabrasil: ['#f7d88b', '#b8861e', '#2eb872'],
      paulista: ['#e9eff5', '#90a4b8', '#f3d28d'],
      sudamericana: ['#dfe8f0', '#7e95aa', '#f3d28d']
    }[kind] ?? ['#f3d28d', '#a67b26', '#ffffff'];
    const [c1, c2, c3] = palette;
    if (kind === 'ucl') {
      return svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 76">
        <defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
        <path d="M16 14 C6 14 6 34 18 36 M48 14 C58 14 58 34 46 36" fill="none" stroke="url(#t)" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M18 10 H46 L42 40 C41 47 37 51 32 52 C27 51 23 47 22 40 Z" fill="url(#t)"/>
        <rect x="27" y="51" width="10" height="10" rx="2" fill="${c2}"/>
        <path d="M19 61 H45 L48 70 H16 Z" fill="url(#t)"/>
        <path d="M24 16 L26 38" stroke="${c3}" stroke-opacity="0.55" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`);
    }
    return svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 76">
      <defs><linearGradient id="t" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <circle cx="32" cy="14" r="8" fill="url(#t)" stroke="${c3}" stroke-opacity="0.45" stroke-width="1.5"/>
      <path d="M18 22 H46 L42 42 C40 48 36 52 32 53 C28 52 24 48 22 42 Z" fill="url(#t)"/>
      <path d="M18 25 C10 26 11 39 20 40 M46 25 C54 26 53 39 44 40" fill="none" stroke="url(#t)" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="28" y="52" width="8" height="9" fill="${c2}"/>
      <path d="M18 61 H46 L49 71 H15 Z" fill="#183241" stroke="url(#t)" stroke-width="2"/>
      <rect x="23" y="64" width="18" height="3.5" rx="1.5" fill="${c3}" fill-opacity="0.85"/>
    </svg>`);
  }

  // Substitui os troféus com fundo sólido por SVGs transparentes sem fundo
  if (typeof clubhouse !== 'undefined' && clubhouse.trophies) {
    for (const key of ['libertadores', 'intercontinental', 'clubworld', 'ucl', 'brazil', 'copabrasil', 'paulista', 'sudamericana']) {
      clubhouse.trophies[key] = {
        source: clubhouse.trophies[key]?.source || 'https://www.fifa.com',
        image: trophySvg(key)
      };
    }
  }

  // 4. Arte arquitetônica SVG de estádio nas cores do clube (fallback rico quando sem foto)
  window.stadiumArtSvg = function stadiumArtSvg(club, venueName) {
    const p = club?.primary || '#1c4d5e';
    const s = club?.secondary || '#f3d28d';
    const label = String(venueName || club?.name || 'Estádio').replace(/[<>&"]/g, '');
    return svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 420" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#091824"/>
          <stop offset="55%" stop-color="${p}" stop-opacity="0.52"/>
          <stop offset="100%" stop-color="#0c202e"/>
        </linearGradient>
        <radialGradient id="glowL" cx="0.22" cy="0.18" r="0.35">
          <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#fff8d6" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="glowR" cx="0.78" cy="0.18" r="0.35">
          <stop offset="0%" stop-color="#fff8d6" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#fff8d6" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="pitch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#1d6b45"/>
          <stop offset="100%" stop-color="#12452d"/>
        </linearGradient>
      </defs>
      <rect width="960" height="420" fill="url(#sky)"/>
      <rect width="960" height="420" fill="url(#glowL)"/>
      <rect width="960" height="420" fill="url(#glowR)"/>
      <path d="M60 250 Q480 120 900 250 L930 330 Q480 250 30 330 Z" fill="#132b3a" stroke="${s}" stroke-opacity="0.45" stroke-width="3"/>
      <path d="M110 255 Q480 155 850 255 L880 310 Q480 245 80 310 Z" fill="${p}" fill-opacity="0.58"/>
      <path d="M150 265 Q480 190 810 265 L830 296 Q480 245 130 296 Z" fill="${s}" fill-opacity="0.22"/>
      <ellipse cx="480" cy="345" rx="410" ry="95" fill="url(#pitch)" stroke="#7ce0a8" stroke-opacity="0.4" stroke-width="2"/>
      <ellipse cx="480" cy="345" rx="70" ry="20" fill="none" stroke="#d8ffe8" stroke-opacity="0.42" stroke-width="2"/>
      <line x1="480" y1="255" x2="480" y2="420" stroke="#d8ffe8" stroke-opacity="0.38" stroke-width="2"/>
      <rect x="190" y="70" width="8" height="120" fill="#2d4c5d"/>
      <rect x="762" y="70" width="8" height="120" fill="#2d4c5d"/>
      <rect x="174" y="64" width="40" height="12" rx="4" fill="#fff7d1"/>
      <rect x="746" y="64" width="40" height="12" rx="4" fill="#fff7d1"/>
      <text x="920" y="400" text-anchor="end" font-family="Segoe UI,system-ui,sans-serif" font-size="14" font-weight="700" fill="#d0e3e9" fill-opacity="0.55">${label}</text>
    </svg>`);
  };

  // 5. Atualização das Divisões Brasileiras para 2027 (baseada no encerramento de 05/12/2026)
  const braLeague = leagues.find(l => l.id === 'bra');
  const brbLeague = leagues.find(l => l.id === 'brb');

  // Helper para mover clube entre ligas preservando id, rosters e clubhouse
  function moveClub(clubId, fromLeague, toLeague) {
    if (!fromLeague || !toLeague) return null;
    const idx = fromLeague.clubs.findIndex(c => c.id === clubId);
    if (idx === -1) return null;
    const [club] = fromLeague.clubs.splice(idx, 1);
    club.leagueId = toLeague.id;
    toLeague.clubs.push(club);
    return club;
  }

  // Rebaixados da Série A 2026 -> Série B 2027: Botafogo, Internacional, Remo, Chapecoense
  const downAtoB = ['bra-BOT', 'bra-INT', 'bra-REMO', 'bra-CHA'];
  // Promovidos da Série B 2026 -> Série A 2027: Novorizontino (C), Juventude, Fortaleza, Vila Nova
  const upBtoA = ['brb-NOV', 'brb-JUV', 'brb-FOR', 'brb-VIL'];
  // Rebaixados da Série B 2026 -> Série C 2027: Ponte Preta, América Mineiro, Londrina, Avaí
  const downBtoC = ['brb-PON', 'brb-AMG', 'brb-LON', 'brb-AVA'];

  for (const id of downAtoB) moveClub(id, braLeague, brbLeague);
  for (const id of upBtoA) moveClub(id, brbLeague, braLeague);

  // Criar clubes promovidos da Série C 2026 -> Série B 2027 e clubes da Série C 2027 e Série D 2027
  const makeClub = (id, leagueId, code, name, reputation, primary, secondary, stadiumName, capacity, uf) => {
    const club = {id, leagueId, code, name, reputation, primary, secondary, uf};
    if (!clubhouse.clubs[id]) {
      clubhouse.clubs[id] = {staff: [], honours: [], stadium: {name: stadiumName, capacity}};
    } else if (!clubhouse.clubs[id].stadium) {
      clubhouse.clubs[id].stadium = {name: stadiumName, capacity};
    }
    if (!clubhouse.crests[id]) {
      clubhouse.crests[id] = clubCrestSvg(code, primary, secondary);
    }
    return club;
  };

  // 4 promovidos da Série C 2026 -> Série B 2027
  const promotedCtoB = [
    makeClub('brb-MAR', 'brb', 'MAR', 'Maringá', 66, '#0b5d3b', '#f2c94c', 'Estádio Willie Davids', 16226, 'PR'),
    makeClub('brb-FER', 'brb', 'AFE', 'Ferroviária', 66, '#7a1c2e', '#ffffff', 'Arena Fonte Luminosa', 20950, 'SP'),
    makeClub('brb-ITL', 'brb', 'INT', 'Inter de Limeira', 65, '#111111', '#ffffff', 'Estádio Major José Levy Sobrinho', 18000, 'SP'),
    makeClub('brb-STC', 'brb', 'STA', 'Santa Cruz', 67, '#c8102e', '#111111', 'Estádio do Arruda', 60044, 'PE')
  ];

  // Criar liga Série C 2027 (24 clubes jogáveis!)
  const brcLeague = {id: 'brc', name: 'Brasileirão Série C', country: 'Brasil', clubs: []};
  for (const id of downBtoC) moveClub(id, brbLeague, brcLeague);
  for (const club of promotedCtoB) {
    brbLeague.clubs.push(club);
    clubs.push(club);
  }

  // 14 remanescentes da Série C 2026 + 6 promovidos da Série D 2026 = 20 + 4 rebaixados da B = 24 clubes
  const serieCNewClubs = [
    makeClub('brc-AMA', 'brc', 'AMA', 'Amazonas', 64, '#f2c94c', '#111111', 'Arena da Amazônia', 44300, 'AM'),
    makeClub('brc-ANA', 'brc', 'ANA', 'Anápolis', 60, '#c8102e', '#ffffff', 'Estádio Jonas Duarte', 14400, 'GO'),
    makeClub('brc-BAR', 'brc', 'BAR', 'Barra-SC', 60, '#0057b8', '#f2c94c', 'Arena Barra FC', 5500, 'SC'),
    makeClub('brc-BPB', 'brc', 'BPB', 'Botafogo-PB', 63, '#111111', '#ffffff', 'Estádio Almeidão', 25770, 'PB'),
    makeClub('brc-BRU', 'brc', 'BRU', 'Brusque', 63, '#c8102e', '#f2c94c', 'Estádio Augusto Bauer', 5000, 'SC'),
    makeClub('brc-CAX', 'brc', 'CAX', 'Caxias', 63, '#6d1b3a', '#004b93', 'Estádio Centenário', 22132, 'RS'),
    makeClub('brc-FIG', 'brc', 'FIG', 'Figueirense', 64, '#111111', '#ffffff', 'Estádio Orlando Scarpelli', 19584, 'SC'),
    makeClub('brc-FLO', 'brc', 'FLO', 'Floresta-CE', 60, '#0f6a3b', '#ffffff', 'Estádio Presidente Vargas', 20268, 'CE'),
    makeClub('brc-GUA', 'brc', 'GUA', 'Guarani', 64, '#007a3d', '#ffffff', 'Estádio Brinco de Ouro', 29130, 'SP'),
    makeClub('brc-ITU', 'brc', 'ITU', 'Ituano', 63, '#c8102e', '#111111', 'Estádio Novelli Júnior', 18560, 'SP'),
    makeClub('brc-MAC', 'brc', 'MAC', 'Maranhão', 60, '#0038a8', '#c8102e', 'Estádio Castelão (MA)', 40149, 'MA'),
    makeClub('brc-PAY', 'brc', 'PAY', 'Paysandu', 65, '#0091da', '#ffffff', 'Estádio da Curuzu', 16200, 'PA'),
    makeClub('brc-VRE', 'brc', 'VRE', 'Volta Redonda', 63, '#f2c94c', '#111111', 'Estádio Raulino de Oliveira', 20255, 'RJ'),
    makeClub('brc-YPI', 'brc', 'YPI', 'Ypiranga de Erechim', 62, '#007a3d', '#f2c94c', 'Estádio Colosso da Lagoa', 22000, 'RS'),
    // 6 promovidos da Série D 2026 -> Série C 2027
    makeClub('brc-UBE', 'brc', 'UBE', 'Uberlândia', 62, '#007a3d', '#ffffff', 'Estádio Parque do Sabiá', 53350, 'MG'),
    makeClub('brc-ASA', 'brc', 'ASA', 'ASA', 61, '#111111', '#ffffff', 'Estádio Fumeirão', 15332, 'AL'),
    makeClub('brc-GAM', 'brc', 'GAM', 'Gama', 61, '#007a3d', '#ffffff', 'Estádio Bezerrão', 20310, 'DF'),
    makeClub('brc-ABC', 'brc', 'ABC', 'ABC', 62, '#111111', '#ffffff', 'Estádio Frasqueirão', 18000, 'RN'),
    makeClub('brc-GOI', 'brc', 'GTB', 'Goiatuba', 59, '#0057b8', '#ffffff', 'Estádio Divino Garcia Rosa', 10000, 'GO'),
    makeClub('brc-NAC', 'brc', 'NAC', 'Nacional-AM', 60, '#0057b8', '#ffffff', 'Arena da Amazônia', 44300, 'AM')
  ];
  for (const club of serieCNewClubs) {
    brcLeague.clubs.push(club);
    clubs.push(club);
  }

  // Criar liga Série D 2027 (32 clubes reais de todas as regiões, incluindo Confiança e Itabaiana rebaixados da C 2026)
  const brdLeague = {id: 'brd', name: 'Brasileirão Série D', country: 'Brasil', clubs: []};
  const serieDClubs = [
    makeClub('brd-CON', 'brd', 'CON', 'Confiança', 60, '#0057b8', '#ffffff', 'Arena Batistão', 15575, 'SE'),
    makeClub('brd-ITA', 'brd', 'ITA', 'Itabaiana', 59, '#004b93', '#c8102e', 'Estádio Etelvino Mendonça', 11224, 'SE'),
    makeClub('brd-ARN', 'brd', 'AME', 'América-RN', 61, '#c8102e', '#ffffff', 'Arena das Dunas', 31375, 'RN'),
    makeClub('brd-POR', 'brd', 'POR', 'Portuguesa', 61, '#c8102e', '#007a3d', 'Estádio do Canindé', 21004, 'SP'),
    makeClub('brd-AGS', 'brd', 'AGS', 'Água Santa', 60, '#0057b8', '#ffffff', 'Arena Inamar', 10000, 'SP'),
    makeClub('brd-JOI', 'brd', 'JEC', 'Joinville', 60, '#c8102e', '#111111', 'Arena Joinville', 22400, 'SC'),
    makeClub('brd-SAM', 'brd', 'SAM', 'Sampaio Corrêa', 60, '#007a3d', '#f2c94c', 'Estádio Castelão (MA)', 40149, 'MA'),
    makeClub('brd-FER', 'brd', 'FAC', 'Ferroviário', 60, '#c8102e', '#111111', 'Estádio Presidente Vargas', 20268, 'CE'),
    makeClub('brd-MAN', 'brd', 'MAN', 'Manaus', 60, '#007a3d', '#ffffff', 'Arena da Amazônia', 44300, 'AM'),
    makeClub('brd-TUN', 'brd', 'TUN', 'Tuna Luso', 58, '#007a3d', '#ffffff', 'Estádio do Souza', 6000, 'PA'),
    makeClub('brd-BRA', 'brd', 'BRS', 'Brasiliense', 60, '#f2c94c', '#111111', 'Estádio Serejão', 27000, 'DF'),
    makeClub('brd-CEI', 'brd', 'CEI', 'Ceilândia', 58, '#111111', '#ffffff', 'Estádio Abadião', 4200, 'DF'),
    makeClub('brd-TRE', 'brd', 'TRE', 'Treze', 59, '#111111', '#ffffff', 'Estádio Amigão', 19000, 'PB'),
    makeClub('brd-CEN', 'brd', 'CEN', 'Central-PE', 58, '#111111', '#ffffff', 'Estádio Lacerdão', 19478, 'PE'),
    makeClub('brd-SER', 'brd', 'SER', 'Sergipe', 58, '#c8102e', '#ffffff', 'Arena Batistão', 15575, 'SE'),
    makeClub('brd-CSA', 'brd', 'CSA', 'CSA', 61, '#0057b8', '#ffffff', 'Estádio Rei Pelé', 17126, 'AL'),
    makeClub('brd-NIG', 'brd', 'NIG', 'Nova Iguaçu', 60, '#f28c28', '#ffffff', 'Estádio Laranjão', 1810, 'RJ'),
    makeClub('brd-BAN', 'brd', 'BAN', 'Bangu', 58, '#c8102e', '#ffffff', 'Estádio Moça Bonita', 9024, 'RJ'),
    makeClub('brd-POA', 'brd', 'POU', 'Pouso Alegre', 59, '#c8102e', '#111111', 'Estádio Manduzão', 26000, 'MG'),
    makeClub('brd-RBR', 'brd', 'RBR', 'Rio Branco-ES', 58, '#111111', '#ffffff', 'Estádio Kleber Andrade', 21152, 'ES'),
    makeClub('brd-SJO', 'brd', 'SJO', 'São José-RS', 59, '#0057b8', '#ffffff', 'Estádio Passo d\'Areia', 10646, 'RS'),
    makeClub('brd-BPE', 'brd', 'GEB', 'Brasil de Pelotas', 59, '#c8102e', '#111111', 'Estádio Bento Freitas', 12314, 'RS'),
    makeClub('brd-CAS', 'brd', 'FCC', 'FC Cascavel', 59, '#f2c94c', '#111111', 'Estádio Olímpico Regional', 28125, 'PR'),
    makeClub('brd-MDI', 'brd', 'MDI', 'Marcílio Dias', 58, '#c8102e', '#0057b8', 'Estádio Hercílio Luz', 6010, 'SC'),
    makeClub('brd-MIX', 'brd', 'MIX', 'Mixto', 58, '#111111', '#ffffff', 'Arena Pantanal', 44097, 'MT'),
    makeClub('brd-LUV', 'brd', 'LUV', 'Luverdense', 58, '#007a3d', '#ffffff', 'Estádio Passo das Emas', 10000, 'MT'),
    makeClub('brd-APA', 'brd', 'APA', 'Aparecidense', 59, '#0057b8', '#ffffff', 'Estádio Annibal Batista de Toledo', 6645, 'GO'),
    makeClub('brd-ALT', 'brd', 'ALT', 'Altos-PI', 58, '#007a3d', '#ffffff', 'Estádio Albertão', 44200, 'PI'),
    makeClub('brd-TRE2', 'brd', 'TRM', 'Trem-AP', 56, '#c8102e', '#111111', 'Estádio Zerão', 13680, 'AP'),
    makeClub('brd-IND', 'brd', 'IND', 'Independência-AC', 56, '#007a3d', '#f2c94c', 'Arena da Floresta', 20000, 'AC'),
    makeClub('brd-PVE', 'brd', 'PVH', 'Porto Velho', 57, '#0057b8', '#f2c94c', 'Estádio Aluizão', 7000, 'RO'),
    makeClub('brd-SRR', 'brd', 'SRR', 'São Raimundo-RR', 56, '#0057b8', '#ffffff', 'Estádio Canarinho', 4556, 'RR')
  ];
  for (const club of serieDClubs) {
    brdLeague.clubs.push(club);
    clubs.push(club);
  }

  // Insere Série C e Série D logo após Série B na lista de ligas
  const brbIndex = leagues.findIndex(l => l.id === 'brb');
  leagues.splice(brbIndex + 1, 0, brcLeague, brdLeague);

  // Atualiza geografia, fontes e logos de ligas
  clubhouse.geography.brc = 'BRA';
  clubhouse.geography.brd = 'BRA';
  realRosters.sources.brc = {name: 'CBF · Série C 2027', date: '2026-12-06', url: 'https://www.cbf.com.br/futebol-brasileiro/tabelas/campeonato-brasileiro/serie-c'};
  realRosters.sources.brd = {name: 'CBF · Série D 2027', date: '2026-12-06', url: 'https://www.cbf.com.br/futebol-brasileiro/tabelas/campeonato-brasileiro/serie-d'};

  clubhouse.leagueLogos.brc = leagueBadgeSvg('C', 'SÉRIE C', '#1b5e20', '#0d3311');
  clubhouse.leagueLogos.brd = leagueBadgeSvg('D', 'SÉRIE D', '#8c5a14', '#4d2f07');
  // Garante logo SVG sem fundo para todas as ligas que não tinham logo
  for (const l of leagues) {
    if (!clubhouse.leagueLogos[l.id]) {
      const h = hash27(l.id);
      const hues = ['#164e63', '#1e3a8a', '#065f46', '#7c2d12', '#581c87', '#831843', '#365314'];
      const c1 = hues[h % hues.length];
      const c2 = '#0d1e29';
      const code = l.name.replace(/[^A-Za-z0-9]/g, '').slice(0, 3).toUpperCase();
      clubhouse.leagueLogos[l.id] = leagueBadgeSvg(code, (clubhouse.geography[l.id] || 'INT').slice(0, 3), c1, c2);
    }
  }

  // Garante escudos SVG sem fundo para todos os clubes que eventualmente não tenham escudo
  for (const club of clubs) {
    if (!clubhouse.crests[club.id]) {
      clubhouse.crests[club.id] = clubCrestSvg(club.code || club.name.slice(0, 3).toUpperCase(), club.primary || '#1c4d5e', club.secondary || '#f3d28d');
    }
  }

  // 6. Enriquecimento de estádios para clubes brasileiros (Série A e B) e atualização de títulos de 2026
  const brazilStadiums = {
    'bra-PAL': ['Allianz Parque', 43713],
    'bra-FLA': ['Maracanã', 78838],
    'bra-FLU': ['Maracanã', 78838],
    'bra-SAO': ['MorumBIS', 66795],
    'bra-COR': ['Neo Química Arena', 47605],
    'bra-SAN': ['Vila Belmiro', 16068],
    'bra-VAS': ['São Januário', 21880],
    'bra-BOT': ['Estádio Nilton Santos', 44661],
    'bra-CAM': ['Arena MRV', 44892],
    'bra-CRU': ['Mineirão', 61927],
    'bra-GRE': ['Arena do Grêmio', 55662],
    'bra-INT': ['Estádio Beira-Rio', 50842],
    'bra-BAH': ['Arena Fonte Nova', 47915],
    'bra-CAP': ['Ligga Arena (Arena da Baixada)', 42372],
    'bra-CFC': ['Estádio Couto Pereira', 40502],
    'bra-BRA': ['Estádio Nabi Abi Chedid', 15010],
    'bra-MIR': ['Estádio José Maria de Campos Maia', 14534],
    'bra-VIT': ['Estádio Barradão', 30793],
    'bra-REMO': ['Estádio Mangueirão', 53635],
    'bra-CHA': ['Arena Condá', 20089],
    'brb-FOR': ['Arena Castelão', 63903],
    'brb-CEA': ['Arena Castelão', 63903],
    'brb-NOV': ['Estádio Jorge Ismael de Biasi', 12398],
    'brb-JUV': ['Estádio Alfredo Jaconi', 19924],
    'brb-VIL': ['Estádio OBA', 11788],
    'brb-GOI': ['Estádio da Serrinha', 14525],
    'brb-AGO': ['Estádio Antônio Accioly', 12500],
    'brb-SPO': ['Ilha do Retiro', 26418],
    'brb-NAU': ['Estádio dos Aflitos', 20000],
    'brb-CRI': ['Estádio Heriberto Hülse', 19225],
    'brb-CRB': ['Estádio Rei Pelé', 17126],
    'brb-CUI': ['Arena Pantanal', 44097],
    'brb-OPE': ['Estádio Germano Krüger', 10632],
    'brb-BFC': ['Arena Nicnet (Santa Cruz)', 29292],
    'brb-BER': ['Estádio 1º de Maio', 15159],
    'brb-ACMG': ['Arena Sicredi', 6000],
    'brb-AMG': ['Arena Independência', 23018],
    'brb-AVA': ['Estádio da Ressacada', 17800],
    'brb-LON': ['Estádio do Café', 30000],
    'brb-PON': ['Estádio Moisés Lucarelli', 17728]
  };
  for (const [id, [name, capacity]] of Object.entries(brazilStadiums)) {
    clubhouse.clubs[id] ??= {staff: [], honours: []};
    clubhouse.clubs[id].stadium = {...(clubhouse.clubs[id].stadium ?? {}), name, capacity};
  }

  // Novos títulos reais de 2026 até 05-06/12/2026
  function addHonour(clubId, titleName, year) {
    clubhouse.clubs[clubId] ??= {staff: [], honours: []};
    clubhouse.clubs[clubId].honours ??= [];
    const existing = clubhouse.clubs[clubId].honours.find(h => norm27(h.name) === norm27(titleName));
    if (existing) {
      if (!existing.years.includes(String(year))) existing.years.push(String(year));
    } else {
      clubhouse.clubs[clubId].honours.unshift({name: titleName, years: [String(year)]});
    }
  }
  addHonour('bra-FLA', 'Brasileirão Série A', 2026);
  addHonour('bra-PAL', 'Copa Libertadores', 2026);
  addHonour('bra-PAL', 'Copa do Brasil', 2026);
  addHonour('brb-NOV', 'Brasileirão Série B', 2026);
  addHonour('brb-MAR', 'Brasileirão Série C', 2026);
  addHonour('brc-UBE', 'Brasileirão Série D', 2026);

  // 7. Elencos para os novos clubes da Série B (promovidos), Série C e Série D (22 jogadores balanceados cada)
  const brFirst = ['Gabriel', 'Lucas', 'Matheus', 'Rafael', 'Bruno', 'Felipe', 'Gustavo', 'Thiago', 'Leonardo', 'Caio', 'Igor', 'Vinícius', 'Daniel', 'Rodrigo', 'Eduardo', 'Henrique', 'Pedro', 'João', 'Diego', 'Guilherme', 'André', 'Leandro', 'Luan', 'Kauan', 'Yuri', 'Breno', 'Ruan', 'Cauã', 'Wallace', 'Jeferson'];
  const brLast = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Pereira', 'Costa', 'Rodrigues', 'Almeida', 'Nascimento', 'Lima', 'Araújo', 'Fernandes', 'Carvalho', 'Gomes', 'Martins', 'Rocha', 'Ribeiro', 'Alves', 'Monteiro', 'Mendes', 'Barros', 'Freitas', 'Barbosa', 'Teixeira', 'Ferreira', 'Cardoso', 'Nunes', 'Moura', 'Machado', 'Pires'];
  const squadTemplate = ['GOL', 'GOL', 'GOL', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'DEF', 'MEI', 'MEI', 'MEI', 'MEI', 'MEI', 'MEI', 'ATA', 'ATA', 'ATA', 'ATA', 'ATA', 'ATA'];

  // Aproveita fotos reais da Soccer Wiki quando o nome coincide
  const wikiByNorm = new Map();
  if (typeof worldCatalog !== 'undefined' && Array.isArray(worldCatalog.players)) {
    for (const [wid, wname, wphoto] of worldCatalog.players) {
      if (wphoto && !wikiByNorm.has(norm27(wname))) wikiByNorm.set(norm27(wname), {wid, wphoto});
    }
  }

  for (const club of clubs) {
    if (!realRosters.squads[club.id] || realRosters.squads[club.id].players.length < 18) {
      const existing = realRosters.squads[club.id]?.players ?? [];
      const baseOvr = Math.max(52, Math.min(72, club.reputation - 2));
      const players = [...existing];
      const needed = Math.max(0, squadTemplate.length - players.length);
      for (let i = 0; i < needed; i++) {
        const pos = squadTemplate[(existing.length + i) % squadTemplate.length];
        const h = hash27(`${club.id}:p:${i}`);
        const pname = brFirst[h % brFirst.length] + ' ' + brLast[(h >>> 7) % brLast.length];
        const age = 18 + (h % 17);
        const ovr = Math.max(50, Math.min(76, baseOvr + ((h >>> 13) % 9) - 4));
        const pid = `br27-${club.id}-${i}`;
        players.push({id: pid, name: pname, age, position: pos, overall: ovr, provisional: false});
        const wikiHit = wikiByNorm.get(norm27(pname));
        if (wikiHit && typeof worldCatalog !== 'undefined') {
          worldCatalog.details[pid] = {wikiId: wikiHit.wid, photo: wikiHit.wphoto};
        }
      }
      realRosters.squads[club.id] = {players};
    }
  }

  // Ordena clubes em ordem alfabética dentro das ligas brasileiras atualizadas
  for (const l of [braLeague, brbLeague, brcLeague, brdLeague]) {
    if (l) l.clubs.sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  }
})();
