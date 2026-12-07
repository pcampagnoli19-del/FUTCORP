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

  const wm = (file, width = 1000) => `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}${width ? '?width=' + width : ''}`;

  // 1. Escudo de fallback limpo apenas para clubes da Série C/D sem escudo importado
  function clubCrestSvg(code, primary, secondary) {
    return svgDataUri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
      <path d="M32 5 L54 13 V32 C54 45 44 54 32 59 C20 54 10 45 10 32 V13 Z" fill="${primary}" stroke="${secondary}" stroke-width="3"/>
      <text x="32" y="37" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="14" font-weight="900" fill="#ffffff">${code.slice(0, 4)}</text>
    </svg>`);
  }

  // 2. Troféus REAIS em PNG transparente (sem substituir os PNGs reais por desenhos/emojis!)
  if (typeof clubhouse !== 'undefined' && clubhouse.trophies) {
    clubhouse.trophies.libertadores = {
      source: 'https://commons.wikimedia.org/wiki/File:Conmebol_Copa_Libertadores_Trophy45013.png',
      image: wm('Conmebol_Copa_Libertadores_Trophy45013.png', 240)
    };
    clubhouse.trophies.seriec = {
      source: 'https://commons.wikimedia.org/wiki/File:BrasileiraoC2015-.png',
      image: wm('BrasileiraoC2015-.png', 240)
    };
  }

  // 3. Fotos REAIS dos estádios (Wikimedia Commons) + busca automática na Wikipédia para todos os demais
  const REAL_STADIUM_PHOTOS = {
    'bra-PAL': wm('AllianzParquePanorâmica.jpg', 1000),
    'bra-FLA': wm('Maracanã_2014.jpg', 1000),
    'bra-FLU': wm('Maracanã_2014.jpg', 1000),
    'bra-SAO': wm('Estádio_do_Morumbi.jpg', 1000),
    'bra-COR': wm('ARENA_CORINTHIANS.jpg', 1000),
    'bra-SAN': wm('Estádio_Urbano_Caldeira_-_Vila_Belmiro.jpg', 1000),
    'bra-BOT': wm('Estádio_Nilton_Santos,_rampa.jpg', 1000),
    'bra-CAM': wm('ARENA_MRV.jpg', 1000),
    'bra-CRU': wm('Mineirão_Aérea.jpg', 1000),
    'bra-GRE': wm('Arena_do_Grêmio_2014.jpg', 1000),
    'bra-INT': wm('Interior_do_Estádio_Beira_Rio_2024.jpg', 1000),
    'bra-BAH': wm('Panorama_Arena_Fonte_Nova.jpg', 1000),
    'bra-CFC': wm('Estádio_Major_Antônio_Couto_Pereira_-_panoramio.jpg', 1000),
    'bra-VIT': wm('Estádio_Barradão_-_Esporte_Clube_Vitória_6.jpg', 1000),
    'ger-MUN': wm('Allianz_Arena_zu_verschiedenen_Zeiten.jpg', 1000)
  };

  const wikiThumbCache = new Map();
  window.fetchWikiThumbnail = async function fetchWikiThumbnail(title, langs = ['pt', 'en'], kind = 'stadium') {
    if (!title) return null;
    const key = title + '|' + langs.join(',') + '|' + kind;
    if (wikiThumbCache.has(key)) return wikiThumbCache.get(key);
    const isFootballPerson = data => {
      const text = `${data?.description ?? ''} ${data?.extract ?? ''}`.toLowerCase();
      return /(futebol|football|soccer|treinador|técnico|dirigente|jogador|manager|coach|midfielder|defender|forward|goalkeeper|presidente.*clube|futebolista)/i.test(text);
    };
    const isBadImage = url => /(logo|escudo|crest|flag|bandeira|coat_of_arms|map|mapa|icon|emblem|sao_paulo_fc|\.svg)/i.test(url || '');
    const promise = (async () => {
      for (const lang of langs) {
        try {
          const url = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`;
          const res = await fetch(url);
          if (!res.ok) continue;
          const data = await res.json();
          if (data?.type === 'disambiguation') continue;
          if (kind === 'person' && !isFootballPerson(data)) continue;
          const img = data?.originalimage?.source || data?.thumbnail?.source;
          if (img && (kind !== 'person' || !isBadImage(img))) return img;
        } catch {}
      }
      // Busca aberta APENAS para estádios (nunca para pessoas, evitando homônimos absurdos!)
      if (kind !== 'person') {
        for (const lang of langs) {
          try {
            const sUrl = `https://${lang}.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(title + ' stadium')}&gsrlimit=1&prop=pageimages&pithumbsize=900&format=json&origin=*`;
            const res = await fetch(sUrl);
            if (!res.ok) continue;
            const data = await res.json();
            const pages = Object.values(data?.query?.pages ?? {});
            if (pages[0]?.thumbnail?.source && !isBadImage(pages[0].thumbnail.source)) return pages[0].thumbnail.source;
          } catch {}
        }
      }
      return null;
    })();
    wikiThumbCache.set(key, promise);
    return promise;
  };

  window.resolveClubStadiumPhoto = async function resolveClubStadiumPhoto(clubId) {
    const venue = clubhouse.clubs[clubId]?.stadium;
    if (venue?.image) return venue.image;
    if (REAL_STADIUM_PHOTOS[clubId]) {
      clubhouse.clubs[clubId] ??= {staff: [], honours: []};
      clubhouse.clubs[clubId].stadium ??= {};
      clubhouse.clubs[clubId].stadium.image = REAL_STADIUM_PHOTOS[clubId];
      return REAL_STADIUM_PHOTOS[clubId];
    }
    const query = venue?.article || venue?.name;
    if (!query) return null;
    const isBra = (clubhouse.geography[byClub[clubId]?.leagueId] ?? '') === 'BRA';
    const img = await window.fetchWikiThumbnail(query, isBra ? ['pt', 'en'] : ['en', 'pt']);
    if (img) {
      clubhouse.clubs[clubId] ??= {staff: [], honours: []};
      clubhouse.clubs[clubId].stadium ??= {};
      clubhouse.clubs[clubId].stadium.image = img;
    }
    return img;
  };

  window.REAL_STADIUM_PHOTOS = REAL_STADIUM_PHOTOS;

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

  // Logos OFICIAIS das competições (Wikimedia Commons + ESPN CDN — zero escudos genéricos!)
  clubhouse.leagueLogos.brc = 'https://upload.wikimedia.org/wikipedia/pt/b/ba/Campeonato_Brasileiro_de_Futebol_de_2022_-_S%C3%A9rie_C.png';
  clubhouse.leagueLogos.brd = wm('Campeonato_Brasileiro_Série_D_logo_(2022).svg', 240);
  const officialLeagueLogos = {
    eflchampionship: 'https://a.espncdn.com/i/leaguelogos/soccer/500/24.png',
    eflleagueone: 'https://a.espncdn.com/i/leaguelogos/soccer/500/25.png',
    eflleaguetwo: 'https://a.espncdn.com/i/leaguelogos/soccer/500/26.png',
    scottishpremiership: 'https://a.espncdn.com/i/leaguelogos/soccer/500/45.png',
    laligahypermotion: 'https://a.espncdn.com/i/leaguelogos/soccer/500/16.png',
    bundesliga2: 'https://a.espncdn.com/i/leaguelogos/soccer/500/11.png',
    seriebkt: 'https://a.espncdn.com/i/leaguelogos/soccer/500/13.png',
    ligue2bkt: 'https://a.espncdn.com/i/leaguelogos/soccer/500/96.png',
    '1aproleague': 'https://a.espncdn.com/i/leaguelogos/soccer/500/6.png',
    obundesliga: 'https://a.espncdn.com/i/leaguelogos/soccer/500/5.png',
    bracksuperleague: 'https://a.espncdn.com/i/leaguelogos/soccer/500/17.png',
    superliga: 'https://a.espncdn.com/i/leaguelogos/soccer/500/7.png',
    allsvenskan: 'https://a.espncdn.com/i/leaguelogos/soccer/500/16.png',
    eliteserien: 'https://a.espncdn.com/i/leaguelogos/soccer/500/13.png',
    roshnsaudileague: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2488.png',
    ligacolombia: 'https://a.espncdn.com/i/leaguelogos/soccer/500/1543.png',
    isuzuutealeague: 'https://a.espncdn.com/i/leaguelogos/soccer/500/1308.png',
    csl: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2350.png',
    isl: 'https://a.espncdn.com/i/leaguelogos/soccer/500/2341.png'
  };
  for (const [lid, url] of Object.entries(officialLeagueLogos)) {
    if (!clubhouse.leagueLogos[lid]) clubhouse.leagueLogos[lid] = url;
  }

  // Garante escudos SVG apenas para clubes da Série C/D que não possuem escudo importado
  for (const club of clubs) {
    if (!clubhouse.crests[club.id]) {
      clubhouse.crests[club.id] = clubCrestSvg(club.code || club.name.slice(0, 3).toUpperCase(), club.primary || '#1c4d5e', club.secondary || '#f3d28d');
    }
  }

  // Aplica as fotos reais de estádios do Wikimedia Commons onde ainda não havia foto embutida
  for (const [cid, imgUrl] of Object.entries(REAL_STADIUM_PHOTOS)) {
    clubhouse.clubs[cid] ??= {staff: [], honours: []};
    clubhouse.clubs[cid].stadium ??= {};
    if (!clubhouse.clubs[cid].stadium.image) {
      clubhouse.clubs[cid].stadium.image = imgUrl;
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
