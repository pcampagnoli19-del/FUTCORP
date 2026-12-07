// Sistemas avançados: 27 Estaduais Brasileiros + Regra da Série D,
// Seleções Nacionais & Convocações FIFA, e Negociação de Jogadores e Executivos.

const BRAZIL_STATE_CHAMPS = [
  {uf: 'SP', name: 'Campeonato Paulista', vagasD: 4, clubs: ['Palmeiras', 'São Paulo', 'Corinthians', 'Santos', 'Red Bull Bragantino', 'Mirassol', 'Novorizontino', 'Botafogo-SP', 'Ponte Preta', 'Guarani', 'São Bernardo', 'Inter de Limeira', 'Ferroviária', 'Ituano', 'Portuguesa', 'Água Santa']},
  {uf: 'RJ', name: 'Campeonato Carioca', vagasD: 3, clubs: ['Flamengo', 'Fluminense', 'Botafogo', 'Vasco da Gama', 'Volta Redonda', 'Nova Iguaçu', 'Bangu', 'Boavista-RJ', 'Madureira', 'Portuguesa-RJ', 'Sampaio Corrêa-RJ', 'Maricá']},
  {uf: 'MG', name: 'Campeonato Mineiro', vagasD: 3, clubs: ['Atlético-MG', 'Cruzeiro', 'América Mineiro', 'Athletic', 'Uberlândia', 'Pouso Alegre', 'Tombense', 'Betim', 'Itabirito', 'Democrata-GV', 'Villa Nova-MG', 'Patrocinense']},
  {uf: 'RS', name: 'Campeonato Gaúcho', vagasD: 3, clubs: ['Grêmio', 'Internacional', 'Juventude', 'Caxias', 'Ypiranga de Erechim', 'São José-RS', 'Brasil de Pelotas', 'Novo Hamburgo', 'Avenida', 'Monsoon', 'Guarany de Bagé', 'Pelotas']},
  {uf: 'PR', name: 'Campeonato Paranaense', vagasD: 3, clubs: ['Athletico-PR', 'Coritiba', 'Operário PR', 'Londrina', 'Maringá', 'FC Cascavel', 'Azuriz', 'Cianorte', 'Andraus', 'Rio Branco-PR', 'São Joseense', 'Paraná Clube']},
  {uf: 'SC', name: 'Campeonato Catarinense', vagasD: 3, clubs: ['Criciúma', 'Chapecoense', 'Avaí', 'Brusque', 'Figueirense', 'Barra-SC', 'Joinville', 'Marcílio Dias', 'Hercílio Luz', 'Concórdia', 'Santa Catarina', 'Caravaggio']},
  {uf: 'BA', name: 'Campeonato Baiano', vagasD: 3, clubs: ['Bahia', 'Vitória', 'Juazeirense', 'Jacuipense', 'Atlético de Alagoinhas', 'Barcelona de Ilhéus', 'Jequié', 'Porto-BA', 'Colo-Colo-BA', 'Jacobina']},
  {uf: 'PE', name: 'Campeonato Pernambucano', vagasD: 2, clubs: ['Sport', 'Náutico', 'Santa Cruz', 'Retrô', 'Central-PE', 'Maguary', 'Afogados', 'Petrolina', 'Decisão', 'Jaguar']},
  {uf: 'CE', name: 'Campeonato Cearense', vagasD: 3, clubs: ['Fortaleza', 'Ceará', 'Floresta-CE', 'Ferroviário', 'Iguatu', 'Maracanã-CE', 'Horizonte', 'Tirol', 'Barbalha', 'Cariri']},
  {uf: 'GO', name: 'Campeonato Goiano', vagasD: 3, clubs: ['Vila Nova', 'Goiás', 'Atlético Goianiense', 'Anápolis', 'Goiatuba', 'Aparecidense', 'CRAC', 'Inhumas', 'ABECAT', 'Jataiense']},
  {uf: 'PA', name: 'Campeonato Paraense', vagasD: 2, clubs: ['Remo', 'Paysandu', 'Tuna Luso', 'Águia de Marabá', 'Castanhal', 'Bragantino-PA', 'Cametá', 'Independente-PA']},
  {uf: 'AL', name: 'Campeonato Alagoano', vagasD: 2, clubs: ['CRB', 'CSA', 'ASA', 'CSE', 'Murici', 'Coruripe', 'Penedense', 'Cruzeiro-AL']},
  {uf: 'RN', name: 'Campeonato Potiguar', vagasD: 2, clubs: ['ABC', 'América-RN', 'Potiguar de Mossoró', 'Santa Cruz de Natal', 'Globo-RN', 'Laguna-RN', 'Força e Luz', 'Baraúnas']},
  {uf: 'SE', name: 'Campeonato Sergipano', vagasD: 2, clubs: ['Confiança', 'Itabaiana', 'Sergipe', 'Lagarto', 'Falcon', 'América de Propriá', 'Dorense', 'Guarany-SE']},
  {uf: 'PB', name: 'Campeonato Paraibano', vagasD: 2, clubs: ['Botafogo-PB', 'Treze', 'Sousa', 'Campinense', 'Serra Branca', 'Nacional de Patos', 'Pombal', 'Esporte de Patos']},
  {uf: 'MA', name: 'Campeonato Maranhense', vagasD: 2, clubs: ['Maranhão', 'Sampaio Corrêa', 'Imperatriz', 'Moto Club', 'Pinheiro-MA', 'Tuntum', 'IAPE', 'Viana']},
  {uf: 'PI', name: 'Campeonato Piauiense', vagasD: 2, clubs: ['Altos-PI', 'Fluminense-PI', 'Parnahyba', 'River-PI', '4 de Julho', 'Piauí', 'Oeirense', 'Atlético-PI']},
  {uf: 'MT', name: 'Campeonato Mato-Grossense', vagasD: 2, clubs: ['Cuiabá', 'Mixto', 'Luverdense', 'União Rondonópolis', 'Operário VG', 'Primavera-MT', 'Nova Mutum', 'Sport Sinop']},
  {uf: 'MS', name: 'Campeonato Sul-Mato-Grossense', vagasD: 2, clubs: ['Operário-MS', 'Dourados', 'Costa Rica-MS', 'Ivinhema', 'Águia Negra', 'Corumbaense', 'Aquidauanense', 'Naviraiense']},
  {uf: 'ES', name: 'Campeonato Capixaba', vagasD: 2, clubs: ['Rio Branco-ES', 'Porto Vitória', 'Desportiva Ferroviária', 'Real Noroeste', 'Vitória-ES', 'Capixaba', 'Nova Venécia', 'Vilavelhense']},
  {uf: 'DF', name: 'Campeonato Brasiliense', vagasD: 2, clubs: ['Gama', 'Brasiliense', 'Capital-DF', 'Ceilândia', 'Paranoá', 'Sobradinho', 'Samambaia', 'Real Brasília']},
  {uf: 'AM', name: 'Campeonato Amazonense', vagasD: 2, clubs: ['Amazonas', 'Manaus', 'Nacional-AM', 'Manauara', 'Princesa do Solimões', 'Parintins', 'São Raimundo-AM', 'Sete FC']},
  {uf: 'AC', name: 'Campeonato Acreano', vagasD: 2, clubs: ['Independência-AC', 'Humaitá', 'Galvez', 'Rio Branco-AC', 'Vasco-AC', 'São Francisco-AC', 'Plácido de Castro', 'Adesg']},
  {uf: 'RR', name: 'Campeonato Roraimense', vagasD: 2, clubs: ['São Raimundo-RR', 'GAS', 'Monte Roraima', 'Atlético Roraima', 'Baré', 'Náutico-RR', 'Progresso-RR', 'Rio Negro-RR']},
  {uf: 'RO', name: 'Campeonato Rondoniense', vagasD: 2, clubs: ['Porto Velho', 'Guaporé', 'Ji-Paraná', 'Barcelona-RO', 'Vilhena', 'Genus', 'União Cacoalense', 'Rolim de Moura']},
  {uf: 'AP', name: 'Campeonato Amapaense', vagasD: 2, clubs: ['Trem-AP', 'Oratório', 'Independente-AP', 'Ypiranga-AP', 'Santos-AP', 'Santana-AP', 'Macapá', 'Cristal']},
  {uf: 'TO', name: 'Campeonato Tocantinense', vagasD: 2, clubs: ['Tocantinópolis', 'Araguaína', 'União-TO', 'Capital-TO', 'Gurupi', 'Batalhão', 'Bela Vista-TO', 'Tocantins']}
];

function clubsInNationalABC() {
  const set = new Set();
  for (const lid of ['bra', 'brb', 'brc']) {
    const l = byLeague[lid];
    if (!l) continue;
    for (const c of l.clubs) set.add(comparableName(c.name));
  }
  return set;
}

function simulateStateChampionship(uf) {
  const champ = BRAZIL_STATE_CHAMPS.find(c => c.uf === uf) ?? BRAZIL_STATE_CHAMPS[0];
  const matches = roundRobin(champ.clubs, false).map(([h, a]) => createTournamentMatch(h, a));
  const table = groupOrder(champ.clubs, matches, 'cbf');
  const leg1 = createTournamentMatch(table[1].name, table[0].name);
  const leg2 = createTournamentMatch(table[0].name, table[1].name);
  const score0 = leg1.ag + leg2.hg;
  const score1 = leg1.hg + leg2.ag;
  const winner = score0 >= score1 ? table[0].name : table[1].name;
  const runnerUp = winner === table[0].name ? table[1].name : table[0].name;
  const finalMatch = {winner, loser: runnerUp, games: [leg1, leg2]};
  const abc = clubsInNationalABC();
  const serieDQualifiers = table
    .filter(row => !abc.has(comparableName(row.name)))
    .slice(0, champ.vagasD)
    .map(row => row.name);
  return {champ, table, champion: winner, runnerUp, finalMatch, serieDQualifiers};
}

// Seleções Nacionais & Datas FIFA
const NATIONAL_TEAMS = [
  {id: 'BRA', name: 'Brasil', coach: 'Carlo Ancelotti', leagueIds: ['bra', 'brb', 'brc'], ranking: 4, primary: '#f5cb2f', secondary: '#009c3b'},
  {id: 'ARG', name: 'Argentina', coach: 'Lionel Scaloni', leagueIds: ['arg'], ranking: 1, primary: '#6cb4ee', secondary: '#ffffff'},
  {id: 'ESP', name: 'Espanha', coach: 'Luis de la Fuente', leagueIds: ['esp'], ranking: 2, primary: '#c8102e', secondary: '#f5cb2f'},
  {id: 'FRA', name: 'França', coach: 'Didier Deschamps', leagueIds: ['fra'], ranking: 3, primary: '#002395', secondary: '#ed2939'},
  {id: 'ENG', name: 'Inglaterra', coach: 'Thomas Tuchel', leagueIds: ['eng'], ranking: 5, primary: '#ffffff', secondary: '#c8102e'},
  {id: 'POR', name: 'Portugal', coach: 'Roberto Martínez', leagueIds: ['por'], ranking: 6, primary: '#c8102e', secondary: '#006600'},
  {id: 'GER', name: 'Alemanha', coach: 'Julian Nagelsmann', leagueIds: ['ger'], ranking: 7, primary: '#111111', secondary: '#f5cb2f'},
  {id: 'ITA', name: 'Itália', coach: 'Luciano Spalletti', leagueIds: ['ita'], ranking: 8, primary: '#0066cc', secondary: '#ffffff'},
  {id: 'NED', name: 'Holanda', coach: 'Ronald Koeman', leagueIds: ['ned'], ranking: 9, primary: '#ff6600', secondary: '#ffffff'},
  {id: 'COL', name: 'Colômbia', coach: 'Néstor Lorenzo', leagueIds: ['ligacolombia'], ranking: 10, primary: '#fcd116', secondary: '#003893'},
  {id: 'USA', name: 'Estados Unidos', coach: 'Mauricio Pochettino', leagueIds: ['usa'], ranking: 14, primary: '#0a3161', secondary: '#b31942'},
  {id: 'MEX', name: 'México', coach: 'Javier Aguirre', leagueIds: ['mex'], ranking: 15, primary: '#006847', secondary: '#ce1126'}
];

const FIFA_MONTHS = new Set([2, 5, 8, 9, 10]); // Mar, Jun, Set, Out, Nov

function buildNationalCallups(state) {
  const byTeam = {};
  const ownCalled = [];
  for (const nt of NATIONAL_TEAMS) {
    const candidates = state.players
      .filter(p => nt.leagueIds.includes(byClub[p.clubId]?.leagueId))
      .sort((a, b) => b.overall - a.overall);
    const pickPos = (pos, count) => candidates.filter(p => p.position === pos).slice(0, count);
    const squad = [
      ...pickPos('GOL', 3),
      ...pickPos('DEF', 7),
      ...pickPos('MEI', 7),
      ...pickPos('ATA', 6)
    ];
    byTeam[nt.id] = squad;
    for (const p of squad) {
      if (p.clubId === state.clubId) ownCalled.push({player: p, team: nt});
    }
  }
  return {byTeam, ownCalled};
}

function runFifaDate(state) {
  if (!FIFA_MONTHS.has(state.month)) return;
  const {byTeam, ownCalled} = buildNationalCallups(state);
  const shuffled = [...NATIONAL_TEAMS].sort(() => Math.random() - 0.5);
  const results = [];
  for (let i = 0; i < shuffled.length - 1; i += 2) {
    const a = shuffled[i], b = shuffled[i + 1];
    const sa = byTeam[a.id] ?? [], sb = byTeam[b.id] ?? [];
    const avgA = sa.reduce((s, p) => s + p.overall, 0) / Math.max(1, sa.length);
    const avgB = sb.reduce((s, p) => s + p.overall, 0) / Math.max(1, sb.length);
    const score = diff => Array.from({length: 5}, () => Number(Math.random() < clamp(0.24 + diff * 0.015, 0.05, 0.68))).reduce((x, y) => x + y, 0);
    const hg = score(avgA - avgB);
    const ag = score(avgB - avgA);
    results.push({home: a.name, away: b.name, hg, ag});
    for (const [sq, goals] of [[sa, hg], [sb, ag]]) {
      sq.slice(0, 14).forEach(p => { p.caps = (p.caps ?? 0) + 1; });
      const attackers = sq.filter(p => p.position === 'ATA' || p.position === 'MEI');
      for (let g = 0; g < goals; g++) {
        const scorer = pick(attackers.length ? attackers : sq);
        if (scorer) scorer.intGoals = (scorer.intGoals ?? 0) + 1;
      }
    }
  }
  state.intlResults = results;
  state.lastCallups = ownCalled.map(({player, team}) => ({playerId: player.id, playerName: player.name, teamName: team.name, overall: player.overall}));
  if (ownCalled.length) {
    const names = ownCalled.slice(0, 3).map(x => `${x.player.name} (${x.team.name})`).join(', ');
    addNews(state, `Data FIFA: ${ownCalled.length} convocado${ownCalled.length > 1 ? 's' : ''} do clube — ${names}${ownCalled.length > 3 ? '...' : ''}.`);
  }
}

function nationalTeamsPage() {
  const {byTeam, ownCalled} = buildNationalCallups(state);
  const results = state.intlResults ?? [];
  return `<div class="section-intro"><span class="kicker"><i></i> DATAS FIFA & CONVOCAÇÕES</span><h1>Seleções Nacionais</h1>
    <p class="muted">Convocações automáticas nos meses de Março, Junho, Setembro, Outubro e Novembro. Jogadores convocados somam jogos e gols pela seleção.</p></div>
    <div class="metrics">
      ${metric('Convocados do seu clube', String(ownCalled.length), ownCalled.length ? ownCalled.slice(0, 3).map(x => x.player.name).join(' · ') : 'Nenhum atleta na lista atual')}
      ${metric('Próxima Data FIFA', FIFA_MONTHS.has(state.month) ? 'Este mês!' : 'Calendário FIFA', 'Mar · Jun · Set · Out · Nov')}
      ${metric('Seleções monitoradas', String(NATIONAL_TEAMS.length), 'Principais seleções mundiais')}
    </div>
    ${results.length ? panel('Últimos resultados da Data FIFA', '<ul class="clean-list">' + results.map(r =>
      `<li class="result"><span>${escapeHtml(r.home)}</span><strong>${r.hg} × ${r.ag}</strong><span>${escapeHtml(r.away)}</span></li>`).join('') + '</ul>') : ''}
    <div class="staff-grid">${NATIONAL_TEAMS.map(nt => {
      const sq = (byTeam[nt.id] ?? []).slice(0, 6);
      return `<article class="panel nt-card">
        <div class="staff-card-top"><span class="club-badge" style="--primary:${nt.primary};--secondary:${nt.secondary}">${nt.id}</span><span class="staff-ger">#${nt.ranking}</span></div>
        <h2 style="margin:8px 0 2px">${escapeHtml(nt.name)}</h2>
        <p class="muted" style="font-size:.82rem;margin-bottom:8px">Técnico: ${escapeHtml(nt.coach)}</p>
        <ul class="clean-list nt-list">${sq.map(p => `<li>${playerButton(p)} <small class="muted">${p.position} · ${p.overall} GER${p.clubId === state.clubId ? ' ★' : ''}</small></li>`).join('')}</ul>
      </article>`;
    }).join('')}</div>`;
}

// Sistema de Negociação de Propostas — Jogadores
function openPlayerNegotiation(player, feedback = '', prevOffer = null) {
  if (!canManage(state) || player.clubId === state.clubId) return;
  if (!canSell(player)) return notify('O clube vendedor precisa manter o jogador no elenco.');
  const asking = priceOf(state, player);
  const defaultFee = prevOffer?.fee ?? Math.round(asking * 0.94 / 1000) * 1000;
  const defaultWage = prevOffer?.wage ?? Math.round(player.wage * 1.12 / 100) * 100;
  const defaultYears = prevOffer?.years ?? 3;
  showDialog('Negociar contratação', `
    <div class="profile-hero">
      <div class="profile-identity"><div><span class="kicker">${escapeHtml(byClub[player.clubId].name)} · ${player.position}</span><h3>${escapeHtml(player.name)}</h3>
      <p class="muted">Pedido estimado: <strong>${money(asking)}</strong> · Salário atual: ${money(player.wage)} / mês</p></div></div>
      <div class="profile-grade"><strong>${player.overall}</strong><small>GER</small></div>
    </div>
    ${feedback ? `<p class="staff-note">${escapeHtml(feedback)}</p>` : ''}
    <form id="player-offer-form" class="offer-form" data-id="${escapeHtml(player.id)}">
      <label>Valor da proposta (R$) <input type="number" name="fee" min="0" step="50000" value="${defaultFee}" required></label>
      <label>Salário mensal oferecido (R$) <input type="number" name="wage" min="1000" step="1000" value="${defaultWage}" required></label>
      <label>Duração do contrato (anos) <select name="years">${[1, 2, 3, 4, 5].map(y => `<option value="${y}" ${y === defaultYears ? 'selected' : ''}>${y} ano${y > 1 ? 's' : ''}</option>`).join('')}</select></label>
      <p class="muted">Caixa disponível: <strong>${money(state.cash)}</strong></p>
      <button class="primary" type="submit">Enviar proposta</button>
    </form>`, 'profile-dialog');
}

function evaluatePlayerOffer(player, fee, wage, years) {
  const asking = priceOf(state, player);
  if (fee > state.cash) return openPlayerNegotiation(player, 'Caixa insuficiente para o valor ofertado.', {fee, wage, years});
  const minClubAccept = Math.round(asking * 0.92);
  const minWageAccept = Math.round(player.wage * 1.05);

  if (fee < minClubAccept) {
    const counter = Math.round(((asking + fee) / 2) / 1000) * 1000;
    const msg = fee < asking * 0.72
      ? `${byClub[player.clubId].name} recusou de imediato: proposta muito abaixo do valor pedido (${money(asking)}).`
      : `${byClub[player.clubId].name} fez contraproposta: aceita liberar por ${money(Math.max(minClubAccept, counter))}.`;
    return openPlayerNegotiation(player, msg, {fee: Math.max(minClubAccept, counter), wage, years});
  }
  if (wage < minWageAccept) {
    return openPlayerNegotiation(player, `${player.name} gostou do projeto, mas pediu ao menos ${money(minWageAccept)} / mês de salário.`, {fee, wage: minWageAccept, years});
  }
  state.cash -= fee;
  player.transferHistory.push({season: state.year, fromClub: player.clubId, toClub: state.clubId, fee});
  player.clubId = state.clubId;
  player.wage = wage;
  player.contractUntil = state.year + years;
  addNews(state, `${player.name} fechou contrato de ${years} anos por ${money(fee)} (${money(wage)}/mês).`);
  dialog.close();
  save();
  render();
  notify(`Contratação fechada: ${player.name}!`);
}

// Sistema de Negociação de Propostas — Executivos & Diretores (Empregados ou Desempregados)
function openStaffNegotiation(person, feedback = '', prevOffer = null) {
  if (!canManage(state)) return notify('Contratações de diretoria ficam bloqueadas durante a oposição.');
  const employed = Boolean(person.clubId && person.clubId !== state.clubId);
  const buyout = employed ? Math.round(person.wage * 10 / 1000) * 1000 : 0;
  const defaultWage = prevOffer?.wage ?? Math.round(person.wage * (employed ? 1.18 : 1.05) / 1000) * 1000;
  const defaultRole = prevOffer?.role ?? person.role;
  const roleOptions = ['CEO', 'Diretor de Futebol', 'Diretor Técnico', 'Coordenador de Base', 'Diretor de Marketing', 'Treinador'];
  if (!roleOptions.includes(defaultRole)) roleOptions.unshift(defaultRole);

  const ent = typeof COACH_ENTOURAGE !== 'undefined' ? (COACH_ENTOURAGE[boardNorm(person.name)] ?? []) : [];
  const entNote = ent.length
    ? `<p class="muted"><strong>Comissão técnica fixa incluída:</strong> ${ent.map(e => `${escapeHtml(e.name)} (${escapeHtml(e.role)})`).join(', ')}.</p>`
    : '';

  showDialog('Proposta para dirigente', `
    <div class="profile-hero">
      <div class="profile-identity">${staffPortraitMarkup(person, 'profile-staff-photo')}
        <div><span class="kicker">${employed ? 'EMPREGADO · ' + escapeHtml(byClub[person.clubId].name) : 'LIVRE NO MERCADO'}</span>
        <h3>${escapeHtml(person.name)}</h3>
        ${traitChips(person.traits)}</div></div>
      <div class="profile-grade"><strong>${person.overall}</strong><small>GER</small></div>
    </div>
    ${feedback ? `<p class="staff-note">${escapeHtml(feedback)}</p>` : ''}
    <form id="staff-offer-form" class="offer-form" data-id="${escapeHtml(person.id)}">
      <label>Cargo oferecido <select name="role">${roleOptions.map(r => `<option ${r === defaultRole ? 'selected' : ''}>${escapeHtml(r)}</option>`).join('')}</select></label>
      <label>Salário mensal oferecido (R$) <input type="number" name="wage" min="5000" step="5000" value="${defaultWage}" required></label>
      ${entNote}
      ${employed ? `<p class="muted">Multa rescisória para tirar do ${escapeHtml(byClub[person.clubId].name)}: <strong>${money(buyout)}</strong></p>` : '<p class="muted">Profissional livre no mercado — <strong>sem multa rescisória</strong>.</p>'}
      <p class="muted">Caixa disponível: <strong>${money(state.cash)}</strong></p>
      <button class="primary" type="submit">Enviar proposta</button>
    </form>`, 'profile-dialog');
}

function evaluateStaffOffer(person, targetRole, wageOffer) {
  const employed = Boolean(person.clubId && person.clubId !== state.clubId);
  const buyout = employed ? Math.round(person.wage * 10 / 1000) * 1000 : 0;
  if (buyout > state.cash) return openStaffNegotiation(person, `Caixa insuficiente para pagar a multa rescisória de ${money(buyout)}.`, {role: targetRole, wage: wageOffer});

  const minWage = Math.round(person.wage * (employed ? 1.12 : 0.96) / 1000) * 1000;
  if (wageOffer < minWage) {
    return openStaffNegotiation(person, `${person.name} fez contraproposta salarial: aceita assinar por ${money(minWage)} / mês.`, {role: targetRole, wage: minWage});
  }

  state.cash -= buyout;
  state.hiredBoard ??= [];
  state.dismissedBoard ??= [];

  // Substitui o ocupante anterior do mesmo cargo (impede ter 2 treinadores ou 2 diretores no mesmo cargo!)
  const hiringCoach = isHeadCoachRole(targetRole);
  const currentMembers = activeClubBoard(state);
  const replaced = currentMembers.filter(m =>
    m.id !== person.id && (hiringCoach ? isHeadCoachRole(m.role) : boardNorm(m.role) === boardNorm(targetRole))
  );
  for (const old of replaced) {
    if (!state.dismissedBoard.includes(old.id)) state.dismissedBoard.push(old.id);
    state.hiredBoard = state.hiredBoard.filter(m => m.id !== old.id);
  }
  // Remove da lista de demitidos caso esteja recontratando alguém
  state.dismissedBoard = state.dismissedBoard.filter(id => id !== person.id);
  state.hiredBoard = state.hiredBoard.filter(m => m.id !== person.id);

  const hiredMember = {
    ...person,
    clubId: state.clubId,
    role: targetRole,
    category: roleCategory(targetRole),
    wage: wageOffer,
    freeAgent: false
  };
  state.hiredBoard.push(hiredMember);
  boardById.set(hiredMember.id, hiredMember);
  if (roles.includes(targetRole)) state.executives[targetRole] = hiredMember;

  const ent = hiringCoach ? (COACH_ENTOURAGE[boardNorm(person.name)] ?? []) : [];
  const entText = ent.length ? ` (com comissão fixa: ${ent.map(e => e.name).join(', ')})` : '';
  const repText = replaced.length ? ` Substituiu ${replaced.map(r => r.name).join(', ')}.` : '';
  addNews(state, `${person.name} (${person.overall} GER) assumiu como ${targetRole}${entText}.${repText}`);
  dialog.close();
  save();
  render();
  notify(`${person.name} contratado como ${targetRole}!`);
}

function dismissBoardMember(memberId) {
  if (!canManage(state)) return notify('Demissões ficam bloqueadas durante a oposição.');
  const current = activeClubBoard(state).find(m => m.id === memberId);
  if (!current) return;
  if (state.mode === 'president' && current.category === 'president') {
    return notify('No modo Presidente você não pode demitir o presidente eleito.');
  }
  const severance = Math.round(current.wage * 3 / 1000) * 1000;
  state.cash -= severance;
  state.dismissedBoard ??= [];
  if (!state.dismissedBoard.includes(current.id)) state.dismissedBoard.push(current.id);
  state.hiredBoard = (state.hiredBoard ?? []).filter(m => m.id !== current.id);
  for (const [r, exec] of Object.entries(state.executives ?? {})) {
    if (exec?.id === current.id) delete state.executives[r];
  }
  const ent = isHeadCoachRole(current.role) ? (COACH_ENTOURAGE[boardNorm(current.name)] ?? []) : [];
  addNews(state, `${current.name} (${current.role}) foi demitido${ent.length ? ' junto com sua comissão técnica fixa' : ''} (rescisão: ${shortMoney(severance)}).`);
  dialog.close();
  save();
  render();
  notify(`${current.name} demitido.`);
}
