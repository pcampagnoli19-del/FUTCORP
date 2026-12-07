const storageKey = 'futcorp-global-v1';
const app = document.querySelector('#app');
const dialog = document.querySelector('#dialog');
const notice = document.querySelector('#notice');
const currency = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL', maximumFractionDigits: 0});
const euros = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'EUR', maximumFractionDigits: 0});
const compact = new Intl.NumberFormat('pt-BR', {style: 'currency', currency: 'BRL', notation: 'compact', maximumFractionDigits: 1});
const months = ['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const pages = [
  ['overview', '◈', 'Gabinete'],
  ['board', '▤', 'Bastidores'],
  ['records', '◇', 'Clube e história'],
  ['squad', '♙', 'Elenco'],
  ['market', '⇄', 'Transferências'],
  ['national', '★', 'Seleções'],
  ['catalog', '◎', 'Catálogo mundial'],
  ['finance', '▥', 'Finanças'],
  ['league', '≡', 'Competições']
];
let state;
try {
  state = decodeCareer(JSON.parse(localStorage.getItem(storageKey)));
} catch {
  notice.textContent = 'O progresso salvo não pôde ser carregado.';
}
let page = 'overview';
let viewLeagueId = '';
let filters = {league: '', position: '', overall: 0, query: ''};
let marketPage = 0;
let previousSeason = false;
let setupFromOpposition = false;
let noticeTimer;
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const money = value => currency.format(value);
const shortMoney = value => compact.format(value);
const badge = (club, shape = '') => `<span class="club-badge ${shape}" style="--primary:${club.primary};--secondary:${club.secondary}">${club.code}</span>`;
const clubLink = (club, showEmblem = false) => club
  ? `<button type="button" class="club-link" data-action="club-view" data-id="${escapeHtml(club.id)}">${showEmblem ? clubEmblem(club) : ''}<span>${escapeHtml(club.name)}</span></button>`
  : '';

function notify(message) {
  clearTimeout(noticeTimer);
  notice.textContent = message;
  noticeTimer = setTimeout(() => { notice.textContent = ''; }, 6000);
}
function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(encodeCareer(state)));
  } catch {
    notify('O navegador não permitiu salvar o progresso.');
  }
}
function showDialog(title, content, kind = '') {
  dialog.className = kind;
  dialog.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">${title}</h2><form method="dialog"><button class="icon-button" aria-label="Fechar">×</button></form></div>${content}`;
  if (!dialog.open) dialog.showModal();
}
function sourceLink(leagueId) {
  const source = realRosters.sources[leagueId];
  if (!source) return '';
  const date = source.date.split('-').reverse().join('/');
  const production = source.productionUrl ? ` · <a href="${escapeHtml(source.productionUrl)}" target="_blank" rel="noopener noreferrer">Produção</a>` : '';
  return `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.name)}</a> · ${date}${production}`;
}
function setup() {
  app.innerHTML = homeMarkup();
  wireHome(event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const clubId = form.get('clubId');
    if (!byClub[clubId]) return;
    const mode = form.get('mode');
    const safCapital = Number(form.get('safCapital') || 2000) * 1e6;
    if (mode === 'saf' && safCapital < clubCommercialBase(clubId).valuation) {
      notify('Capital insuficiente para comprar a SAF deste clube.');
      return;
    }
    if (state && !confirm('Iniciar outra carreira substituirá o progresso salvo. Continuar?')) return;
    state = newGame(clubId, mode, safCapital);
    page = 'overview';
    viewLeagueId = byClub[clubId].leagueId;
    filters = {league: '', position: '', overall: 0, query: ''};
    marketPage = 0;
    previousSeason = false;
    setupFromOpposition = false;
    save();
    render();
  });
}
function office() {
  if (state.mode === 'saf') return 'Dono da SAF';
  return state.mandate ? 'Presidente' : 'Sem mandato · Oposição';
}
const panel = (title, body, className = '') => `<section class="panel ${className}"><h2>${title}</h2>${body}</section>`;
const metric = (label, value, detail) => `<div class="panel metric"><span>${label}</span><strong>${value}</strong><small>${detail}</small></div>`;
function overview() {
  const club = byClub[state.clubId];
  const next = fixturesAt(club.leagueId, state.month).find(pair => pair.includes(club.id));
  const opponent = next && byClub[next.find(id => id !== club.id)];
  const recent = state.ledger[0];
  const venue = clubhouse.clubs[club.id]?.stadium;
  const heroBg = venue?.image || window.REAL_STADIUM_PHOTOS?.[club.id] || '';
  return `<section class="hero club-hero ${heroBg ? 'has-photo' : ''}" data-venue-club="${escapeHtml(club.id)}" style="--primary:${club.primary};--secondary:${club.secondary};${heroBg ? "--hero-image:url('" + heroBg + "')" : ''}">
    <div><span class="eyebrow">${byLeague[club.leagueId].name}</span><h1>${club.name}</h1><p>${office()}</p></div>
    ${clubEmblem(club, 'large')}
  </section>
  <div class="metrics">
    ${metric('Caixa disponível', shortMoney(state.cash), recent ? 'Saldo operacional recente: ' + shortMoney(recent.net) : 'Orçamento inicial')}
    ${metric('Aprovação', state.approval + '%', `Torcida + Conselho<progress max="100" value="${state.approval}" aria-label="Aprovação"></progress>`)}
    ${metric('Próximo jogo', opponent ? clubLink(opponent) : 'Sem rodada', next ? (next[0] === club.id ? 'Em casa' : 'Fora de casa') : 'Acompanhe o calendário mensal')}
  </div>
  <div class="dashboard-grid">
    ${panel('Últimos resultados', state.results.length ? '<ul class="clean-list">' + state.results.map(({home, away, hg, ag}) =>
      `<li class="result"><span>${clubLink(byClub[home])}</span><strong>${hg} × ${ag}</strong><span>${clubLink(byClub[away])}</span></li>`).join('') + '</ul>' :
      '<p class="muted">Avance o mês para disputar as primeiras rodadas.</p>')}
    ${panel('Notícias do clube', '<ul class="clean-list news">' + state.news.slice(0, 6).map(item => `<li>${escapeHtml(item)}</li>`).join('') + '</ul>')}
  </div>`;
}
function governance() {
  if (state.mode === 'president') {
    const remaining = state.electionAt - state.processed;
    return `<h1>Governança</h1><div class="dashboard-grid">
      ${panel('Ciclo eleitoral', `<p class="muted">${office()}</p><p class="big">${remaining} meses</p><p>Até a próxima eleição.</p>
        <progress max="36" value="${36 - remaining}" aria-label="Progresso do ciclo eleitoral"></progress>
        ${state.mandate ? '' : '<p class="muted">As contratações ficam bloqueadas durante a oposição. Você pode acompanhar o clube e disputar o próximo ciclo.</p><button class="secondary" data-action="other">Nova carreira em outro clube</button>'}`)}
      ${panel('Aprovação da gestão', `<p class="big">${state.approval}%</p><progress max="100" value="${state.approval}" aria-label="Aprovação"></progress><p class="muted">Resultados esportivos e desempenho financeiro influenciam a aprovação da gestão em exercício.</p>`)}
    </div>`;
  }
  const impact = ['Reduz o custo efetivo da folha salarial.', 'Melhora a negociação de compras e o desempenho do elenco.', 'Aumenta as receitas de patrocínio.'];
  return '<h1>Governança</h1><div class="metrics">' + roles.map((role, index) => {
    const hired = state.executives[role];
    const candidate = state.candidates[role];
    const employee = hired ?? candidate;
    const ger = execOverall(employee);
    const portrait = employee.image || employee.portrait || boardPortraitSvg(employee.name, byClub[state.clubId], role);
    const fallback = employee.portrait && employee.image ? ` data-fallback="${escapeHtml(employee.portrait)}"` : '';
    return panel(role, `<p class="muted">${impact[index]}</p><p class="status">${hired ? 'Em exercício' : 'Candidato disponível'}</p>
      <div class="executive-head">
        <img class="player-photo staff-photo small-staff-photo" src="${escapeHtml(portrait)}" alt="Foto de ${escapeHtml(employee.name)}" width="54" height="60" referrerpolicy="no-referrer"${fallback}>
        <div><div class="staff-card-top"><p class="executive-name">${escapeHtml(employee.name)}</p><span class="staff-ger" title="Atributo único (GER)">${ger}</span></div>
        <p class="muted">${money(employee.wage)} / mês</p></div>
      </div>
      ${traitChips(employee.traits ?? [])}
      <div class="executive-actions">
        <button class="${hired ? 'secondary' : 'primary'}" data-action="${hired ? 'fire' : 'hire'}" data-id="${index}">${hired ? 'Demitir' : 'Nomear'}</button>
        ${hired ? '' : `<button class="text-button" data-action="candidate" data-id="${index}">Buscar outro candidato</button>`}
      </div>`);
  }).join('') + '</div>';
}
function table(headers, rows, caption) {
  return `<div class="table-scroll" tabindex="0" aria-label="${caption}"><table aria-label="${caption}"><thead><tr>${headers.map(label => '<th scope="col">' + label + '</th>').join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
}
const playerButton = player => `<button class="player-link" data-action="player" data-id="${player.id}">${escapeHtml(player.name)}</button>`;
const rating = player => `<span class="rating">${player.overall}</span>${player.provisional ? ' <small title="Produção insuficiente ou indisponível" aria-label="GER provisório">*</small>' : ''}`;
function squadPage() {
  const squad = squadOf(state);
  return `<h1>Elenco</h1><p class="muted">${squad.length} jogadores · ${sourceLink(byClub[state.clubId].leagueId)} · * GER provisório</p>` +
    table(['Jogador', 'Pos.', 'GER', 'Valor de mercado', 'Salário / mês', 'Jogos', 'Gols', 'Assist.'],
      squad.map(player => `<tr><td>${playerButton(player)}</td><td>${player.position}</td><td>${rating(player)}</td><td>${money(player.marketValue)}</td><td>${money(player.wage)}</td><td>${player.stats.matches}</td><td>${player.stats.goals}</td><td>${player.stats.assists}</td></tr>`), 'Elenco do clube');
}
function marketResults() {
  const players = state.players.filter(player => player.clubId !== state.clubId &&
    (!filters.league || byClub[player.clubId].leagueId === filters.league) &&
    (!filters.position || player.position === filters.position) &&
    player.overall >= filters.overall &&
    player.name.toLocaleLowerCase('pt-BR').includes(filters.query.trim().toLocaleLowerCase('pt-BR')))
    .sort((a, b) => b.overall - a.overall);
  const limit = 24;
  const totalPages = Math.max(1, Math.ceil(players.length / limit));
  marketPage = clamp(marketPage, 0, totalPages - 1);
  const rows = players.slice(marketPage * limit, (marketPage + 1) * limit).map(player =>
    `<tr><td>${playerButton(player)}</td><td>${clubLink(byClub[player.clubId], true)}</td><td>${player.position}</td><td>${rating(player)}</td>
      <td>${money(player.marketValue)}</td><td>${money(priceOf(state, player))}</td>
      <td><button class="secondary small" data-action="bid" data-id="${player.id}" ${canManage(state) ? '' : 'disabled'}>Propor compra</button></td></tr>`);
  return (rows.length ? table(['Jogador', 'Clube', 'Pos.', 'GER', 'Valor', 'Preço pedido', 'Ação'], rows, 'Mercado de transferências')
    : '<div class="panel"><p>Nenhum jogador corresponde aos filtros.</p></div>') +
    `<div class="pagination"><span>${players.length} jogadores · Página ${marketPage + 1} de ${totalPages}</span>
      <button class="secondary" data-action="previous" ${marketPage === 0 ? 'disabled' : ''}>Anterior</button>
      <button class="secondary" data-action="next" ${marketPage === totalPages - 1 ? 'disabled' : ''}>Próxima</button></div>`;
}
function market() {
  return `<h1>Transferências</h1><p class="muted">${canManage(state) ? 'Caixa disponível: ' + money(state.cash) : 'Você pode consultar o mercado durante a oposição.'}</p>
    <div class="panel filters">
      <label>Jogador<input id="query" data-filter="query" type="search" value="${escapeHtml(filters.query)}" placeholder="Buscar por nome"></label>
      <label>Liga<select data-filter="league"><option value="">Todas as ligas</option>${leagues.map(league => `<option value="${league.id}" ${filters.league === league.id ? 'selected' : ''}>${league.name}</option>`).join('')}</select></label>
      <label>Posição<select data-filter="position"><option value="">Todas</option>${Object.keys(positions).map(position => `<option ${filters.position === position ? 'selected' : ''}>${position}</option>`).join('')}</select></label>
      <label>GER mínimo<input data-filter="overall" type="number" min="0" max="99" value="${filters.overall}"></label>
    </div><div id="market-results">${marketResults()}</div>`;
}
function finances() {
  const club = byClub[state.clubId];
  const recent = state.ledger[0];
  const debt = state.debt ?? 0;
  const isBrazil = (clubhouse.geography[club.leagueId] ?? '') === 'BRA';
  const activeSponsorsTotal = Object.values(state.sponsors ?? {}).reduce((sum, deal) => sum + (deal.monthlyValue ?? 0), 0);
  const sponsorSlotsHtml = SPONSOR_SLOTS.map(slot => {
    const deal = state.sponsors?.[slot.id];
    return `<div class="sponsor-slot">
      <div><strong>${escapeHtml(slot.label)}</strong><small class="muted">${deal ? `${escapeHtml(deal.brandName)} · ${shortMoney(deal.monthlyValue)}/mês` : 'Espaço livre na camisa'}</small></div>
      <button class="secondary small" data-action="sponsor-open" data-id="${slot.id}" ${canManage(state) ? '' : 'disabled'}>${deal ? 'Trocar' : 'Negociar'}</button>
    </div>`;
  }).join('');
  const investorsHtml = INVESTOR_OFFERS.map(inv => {
    const inflow = Math.round((state.valuation ?? 200e6) * inv.factor);
    const debtAdd = Math.round((state.valuation ?? 200e6) * inv.debtAdd);
    const blocked = (inv.equity > 0 && (state.equitySold ?? 0) + inv.equity > 49) || !canManage(state);
    return `<div class="sponsor-slot">
      <div><strong>${escapeHtml(inv.name)}</strong><small class="muted">${escapeHtml(inv.desc)} (+${shortMoney(inflow)}${debtAdd ? ' · +' + shortMoney(debtAdd) + ' dívida' : ''})</small></div>
      <button class="secondary small" data-action="investor-deal" data-id="${inv.id}" ${blocked ? 'disabled' : ''}>Captar</button>
    </div>`;
  }).join('');
  return `<h1>Finanças & Comercial</h1>
    <div class="metrics">
      ${metric('Caixa disponível', shortMoney(state.cash), recent ? 'Resultado mensal: ' + shortMoney(recent.net) : 'Saldo atual do clube')}
      ${metric('Dívida real', shortMoney(debt), debt > 0 ? 'Juros ~0,85%/mês · ' + shortMoney(Math.round(debt * 0.0085)) : 'Clube sem dívidas!')}
      ${metric('Patrocínios ativos', shortMoney(activeSponsorsTotal) + '/mês', `Fornecedora: ${state.supplier || 'Oficial'} · ${Object.keys(state.sponsors ?? {}).length}/${SPONSOR_SLOTS.length} espaços`)}
    </div>
    <div class="dashboard-grid">
      ${panel('Camisa & Espaços de Patrocínio', `${isBrazil ? '<p class="muted" style="font-size:.82rem;margin-bottom:10px">Lei 2027: casas de apostas (bets) proibidas no futebol brasileiro. Apenas marcas reais autorizadas.</p>' : ''}
        <div class="kit-showcase compact-kit">
          <div class="kit-preview">${clubKitSvg(club, state.supplier, state.sponsors, 'front')}<span>Frente</span></div>
          <div class="kit-preview">${clubKitSvg(club, state.supplier, state.sponsors, 'back')}<span>Costas</span></div>
        </div>
        <div class="sponsor-list">${sponsorSlotsHtml}</div>`)}
      ${panel('Dívidas & Investidores', `<p class="muted">Valuation do clube: <strong>${shortMoney(state.valuation ?? 200e6)}</strong> · Participação vendida: <strong>${state.equitySold ?? 0}%</strong></p>
        <div class="debt-actions">
          <button class="secondary small" data-action="debt-pay" data-id="10" ${debt > 0 && canManage(state) ? '' : 'disabled'}>Amortizar 10%</button>
          <button class="secondary small" data-action="debt-pay" data-id="25" ${debt > 0 && canManage(state) ? '' : 'disabled'}>Amortizar 25%</button>
          <button class="primary small" data-action="debt-pay" data-id="100" ${debt > 0 && canManage(state) ? '' : 'disabled'}>Quitar dívida</button>
        </div>
        <h3 style="margin:14px 0 8px">Captação com investidores</h3>
        <div class="sponsor-list">${investorsHtml}</div>`)}
    </div>
    ${recent ? table(['Mês', 'Bilheteria', 'Patrocínio', 'TV', 'Elenco', 'Diretoria', 'Juros', 'Resultado'], state.ledger.map(entry =>
      `<tr><td>${months[entry.month]} ${entry.year}</td>${['ticket','sponsor','tv','payroll','board','debtInterest','net'].map(key =>
        `<td class="${key === 'net' ? entry.net < 0 ? 'negative' : 'positive' : ''}">${money(entry[key] ?? 0)}</td>`).join('')}</tr>`), 'Balanço mensal')
      : '<div class="panel"><p class="muted">Avance o mês para fechar o primeiro balanço financeiro de 2027.</p></div>'}`;
}
function competition() {
  const ownLeagueId = byClub[state.clubId].leagueId;
  const activeLeagueId = byLeague[viewLeagueId] ? viewLeagueId : ownLeagueId;
  const league = byLeague[activeLeagueId];
  const source = previousSeason && state.previousTable ? state.previousTable : state.table;
  const year = state.year - Number(Boolean(state.yearEnd)) - Number(previousSeason && Boolean(state.previousTable));
  const standings = sortedStandings(league.id, source);
  const promoRule = LEAGUE_PYRAMID.find(([, low]) => low === league.id);
  const relegRule = LEAGUE_PYRAMID.find(([up]) => up === league.id);
  const promoSpots = promoRule ? promoRule[2] : (league.id === 'bra' ? 4 : 0);
  const relegSpots = relegRule ? relegRule[2] : 0;
  const quickBr = ['bra', 'brb', 'brc', 'brd'].filter(id => byLeague[id]);
  const zoneClass = idx => {
    if (promoSpots && idx < promoSpots) return 'zone-up';
    if (relegSpots && idx >= standings.length - relegSpots) return 'zone-down';
    return '';
  };
  return `<div class="page-heading">
      <div class="comp-head">${leagueCrest(league.id, league.id.slice(0, 3).toUpperCase())}<div><h1>${escapeHtml(league.name)}</h1><p class="muted">Classificação ao vivo · Temporada ${year} · Clique em qualquer clube para ver elenco e diretoria</p></div></div>
      <div class="comp-controls">
        <button class="secondary" data-action="formats-open">Estaduais (27 UF) & Intercontinental 2026</button>
        ${state.previousTable ? `<button class="secondary" data-action="season">${previousSeason ? 'Ver temporada atual' : 'Ver temporada anterior'}</button>` : ''}
      </div>
    </div>
    <div class="panel comp-switcher">
      <div class="comp-quick">${quickBr.map(id => `<button type="button" class="${id === league.id ? 'primary' : 'secondary'} small" data-action="comp-league" data-id="${id}">${escapeHtml(byLeague[id].name.replace('Brasileirão ', ''))}</button>`).join('')}</div>
      <label class="comp-select-label"><span>Todas as competições (${leagues.length})</span>
        <select id="comp-league-select">${leagues.map(l => `<option value="${l.id}" ${l.id === league.id ? 'selected' : ''}>${escapeHtml(l.country + ' — ' + l.name)}</option>`).join('')}</select>
      </label>
    </div>
    <div class="zone-legend">
      ${promoSpots ? `<span class="legend-up">● ${promoRule ? `Acesso (${promoSpots} sobem)` : `G4 / Libertadores (${promoSpots})`}</span>` : ''}
      ${relegSpots ? `<span class="legend-down">● Rebaixamento (${relegSpots} caem)</span>` : ''}
    </div>` +
    table(['#', 'Clube', 'PTS', 'J', 'V', 'E', 'D', 'GP', 'GC', 'SG'], standings.map(({club, p, j, v, e, d, gp, gc}, index) =>
      `<tr class="${club.id === state.clubId ? 'own-club ' : ''}${zoneClass(index)}"><td>${index + 1}</td><td><div class="club-cell">${clubLink(club, true)}</div></td><td><strong>${p}</strong></td><td>${j}</td><td>${v}</td><td>${e}</td><td>${d}</td><td>${gp}</td><td>${gc}</td><td>${gp - gc}</td></tr>`), 'Classificação da liga');
}
const renderPage = {catalog, overview, board: staffPage, records: recordsPage, squad: squadPage, market, national: nationalTeamsPage, finance: finances, league: competition};
function render() {
  if (!state) return setup();
  const club = byClub[state.clubId];
  app.innerHTML = `<div class="shell">
    <aside class="sidebar"><div class="wordmark"><span class="brand-icon">F</span> FUTCORP</div>
      <div class="sidebar-club">${clubEmblem(club)}<span><strong>${club.name}</strong><small>${office()}</small></span></div>
      <nav aria-label="Gestão do clube">${pages.map(([id, icon, label]) =>
        `<button data-action="navigate" data-id="${id}" ${page === id ? 'aria-current="page"' : ''}><span aria-hidden="true">${icon}</span>${label}</button>`).join('')}</nav>
      <button class="text-button reset" data-action="reset">Novo jogo / Resetar</button>
    </aside>
    <div class="workspace"><header class="toolbar"><span>${months[state.month]} de ${state.year}</span><button class="primary" data-action="advance">Avançar mês <span aria-hidden="true">→</span></button></header>
      <main class="content">${renderPage[page]()}</main></div>
    </div>`;
  if (typeof hydrateStaffPhotos === 'function') hydrateStaffPhotos(app);
  if (typeof hydrateVenuePhotos === 'function') hydrateVenuePhotos(app);
}
const wiki = 'https://pt-br.soccerwiki.org';
const normalizeSearch = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('pt-BR');
const wikiSearch = {
  players: worldCatalog.players.map(([id, name, photo]) => ({id, name, photo, query: normalizeSearch(name)})),
  clubs: worldCatalog.clubs.map(([id, name]) => ({id, name, query: normalizeSearch(name)}))
};
const playableByWiki = new Map(Object.entries(worldCatalog.details).filter(([, info]) => info.wikiId)
  .map(([id, info]) => [info.wikiId, id]));

function externalLink(url, label) {
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
}
function photoMarkup(photo, name) {
  return photo?.startsWith('https://') || /^data:image\/(png|jpeg|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(photo ?? '')
    ? `<img class="player-photo" src="${escapeHtml(photo)}" alt="Foto de ${escapeHtml(name)}" width="88" height="88" referrerpolicy="no-referrer">` : '';
}
document.addEventListener('error', event => {
  if (event.target.matches('.player-photo[data-fallback]')) {
    const fallback = event.target.dataset.fallback;
    delete event.target.dataset.fallback;
    if (fallback && event.target.src !== fallback) {
      event.target.src = fallback;
      return;
    }
  }
  if (event.target.matches('.player-photo, .crest-tile img, img.league-emblem')) event.target.remove();
}, true);

function catalog(showHeading = true) {
  return `${showHeading ? '<h1>Catálogo mundial</h1>' : ''}
    <p class="muted">${worldCatalog.players.length.toLocaleString('pt-BR')} perfis e ${worldCatalog.clubs.length.toLocaleString('pt-BR')} clubes da Soccer Wiki.</p>
    <div class="panel filters">
      <label>Nome<input id="catalog-query" type="search" placeholder="Buscar por jogador ou clube" autocomplete="off"></label>
      <label>Tipo<select id="catalog-kind"><option value="players">Jogadores</option><option value="clubs">Clubes</option></select></label>
    </div>
    <div id="catalog-results" aria-live="polite"><p class="muted">Digite pelo menos dois caracteres.</p></div>`;
}
function catalogResults() {
  const query = normalizeSearch(document.querySelector('#catalog-query').value.trim());
  const kind = document.querySelector('#catalog-kind').value;
  const value = document.querySelector('#catalog-results');
  if (query.length < 2) {
    value.innerHTML = '<p class="muted">Digite pelo menos dois caracteres.</p>';
    return;
  }
  const results = wikiSearch[kind].filter(item => item.query.includes(query));
  const items = results.slice(0, 30).map(({id, name}) => {
    if (kind === 'clubs') return `<li>${externalLink(wiki + '/squad.php?clubid=' + id, name)}</li>`;
    return `<li><button class="player-link" data-action="wiki-player" data-id="${id}">${escapeHtml(name)}</button></li>`;
  }).join('');
  value.innerHTML = `<p class="muted">${results.length.toLocaleString('pt-BR')} resultados${results.length > 30 ? ' · primeiros 30' : ''}</p><ul class="clean-list">${items}</ul>`;
}
const clubByNormName = new Map(clubs.map(c => [normalizeSearch(c.name).replace(/[^a-z0-9]/g, ''), c]));
function findClubByName(rawName) {
  const cleaned = normalizeSearch(String(rawName ?? '').replace(/-(sp|rj|mg|rs|pr|sc|ba|pe|ce|go|pa|al|rn|se|pb|ma|pi|mt|ms|es|df|am|ac|rr|ro|ap|to)$/i, '')).replace(/[^a-z0-9]/g, '');
  if (!cleaned) return null;
  if (clubByNormName.has(cleaned)) return clubByNormName.get(cleaned);
  for (const [k, c] of clubByNormName) {
    if (k.includes(cleaned) || cleaned.includes(k)) return c;
  }
  return null;
}
function transferClubCell(nameOrId, isId = false) {
  const club = isId ? byClub[nameOrId] : findClubByName(nameOrId);
  if (club) {
    return `<button type="button" class="transfer-club-chip" data-action="club-view" data-id="${escapeHtml(club.id)}">${clubEmblem(club)}<span>${escapeHtml(club.name)}</span></button>`;
  }
  const initials = String(nameOrId || '?').split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('');
  return `<span class="transfer-club-chip muted"><span class="transfer-club-mono">${escapeHtml(initials)}</span><span>${escapeHtml(nameOrId)}</span></span>`;
}
function playerDetails(player) {
  const info = worldCatalog.details[player.id] ?? {};
  const history = player.transferHistory;
  const production = info.production;
  const formatFee = fee => {
    if (fee === null || fee === undefined) return '<span class="fee-badge muted">N/D</span>';
    if (fee === 0) return '<span class="fee-badge free">Livre / € 0</span>';
    return `<span class="fee-badge paid">${euros.format(fee)}</span>`;
  };
  const realMoves = (info.history ?? []).map(([day, origin, destination, fee]) =>
    `<tr><td class="transfer-date">${day.split('-').reverse().join('/')}</td>
      <td><div class="transfer-route">${transferClubCell(origin)}<span class="transfer-arrow">→</span>${transferClubCell(destination)}</div></td>
      <td class="transfer-fee">${formatFee(fee)}</td></tr>`);
  const careerMoves = history.map(entry =>
    `<tr><td class="transfer-date">${entry.season}</td>
      <td><div class="transfer-route">${transferClubCell(entry.fromClub, true)}<span class="transfer-arrow">→</span>${transferClubCell(entry.toClub, true)}</div></td>
      <td class="transfer-fee"><span class="fee-badge paid">${money(entry.fee)}</span></td></tr>`);
  const links = [
    info.wikiId ? externalLink(wiki + '/player.php?pid=' + info.wikiId, 'Perfil e histórico na Soccer Wiki') : '',
    info.tmUrl ? externalLink(info.tmUrl, 'Perfil no Transfermarkt') : ''
  ].filter(Boolean).join(' · ');
  const club = byClub[player.clubId];
  const transferContent = `<h3>Transferências reais</h3>${realMoves.length
      ? '<p class="muted" style="margin-bottom:10px">Transfermarkt · registros importados até julho de 2026</p>' + table(['Data', 'Clubes', 'Valor'], realMoves, 'Histórico real de transferências')
      : '<p class="muted">Histórico real indisponível na base importada.</p>'}
    <h3 style="margin-top:18px">Transferências da carreira</h3>${careerMoves.length
      ? table(['Ano', 'Clubes', 'Valor'], careerMoves, 'Transferências na carreira')
      : '<p class="muted">Nenhuma transferência nesta carreira.</p>'}`;
  showDialog(escapeHtml(player.name), `<div class="profile-hero">
    <div class="profile-identity">${photoMarkup(info.embeddedPhoto ?? info.photo, player.name) || `<span class="profile-avatar">${escapeHtml(player.position)}</span>`}
      <div><span class="kicker">PERFIL DO JOGADOR</span><h3>${escapeHtml(player.name)}</h3>
      <div class="profile-club">${clubLink(club, true)} <span>· ${player.position}${player.age === null ? '' : ' · ' + player.age + ' anos'}</span></div></div></div>
    <div class="profile-grade"><strong>${player.overall}</strong><small>${player.provisional ? 'GER estimado' : 'GER'}</small></div></div>
    <div class="profile-tabs" role="tablist" aria-label="Informações do jogador">
      ${[['summary','Visão geral'],['statistics','Números'],['history','Transferências'],['sources','Fontes']].map(([id,label],i)=>
        `<button type="button" role="tab" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-action="profile-tab" data-id="${id}">${label}</button>`).join('')}
    </div>
    <div id="panel-summary" role="tabpanel" aria-labelledby="tab-summary">
      <div class="metrics profile-metrics">
        ${metric('Valor de mercado',shortMoney(player.marketValue),'Estimativa da carreira')}
        ${metric('Salário',shortMoney(player.wage),'Por mês')}
        ${metric('Contrato',player.contractUntil,'Até o fim da temporada')}
      </div></div>
    <div id="panel-statistics" role="tabpanel" aria-labelledby="tab-statistics" hidden>
      <h3>Nesta carreira</h3><div class="metrics profile-metrics">${metric('Jogos',player.stats.matches,'Temporada atual')}${metric('Gols',player.stats.goals,'Temporada atual')}${metric('Assistências',player.stats.assists,'Temporada atual')}</div>
      ${production ? `<h3>Produção na liga real</h3><p>${production[0]} jogos · ${production[1]} gols · ${production[2]} assistências${player.position==='GOL'?' · '+production[3]+' defesas':''}</p>` : ''}
    </div>
    <div id="panel-history" role="tabpanel" aria-labelledby="tab-history" hidden>${transferContent}</div>
    <div id="panel-sources" role="tabpanel" aria-labelledby="tab-sources" hidden><p>${sourceLink(player.sourceLeagueId)}</p><p>${links}</p></div>`, 'profile-dialog athlete-dialog');
}
function canSell(player) {
  const squad = squadOf(state, player.clubId);
  return squad.length > 16 && (player.position !== "GOL" || squad.filter(member => member.position === "GOL").length > 1);
}
function bid(player) {
  if (!canManage(state) || player.clubId === state.clubId) return;
  const price = priceOf(state, player);
  if (!canSell(player)) return notify('O clube vendedor precisa manter o jogador no elenco.');
  if (state.cash < price) return notify('Caixa insuficiente para a proposta.');
  showDialog('Proposta de compra', `<p>Contratar <strong>${escapeHtml(player.name)}</strong> do ${byClub[player.clubId].name}?</p>
    <p>Transferência: <strong>${money(price)}</strong><br>Salário: ${money(player.wage)} / mês</p>
    <button class="primary" data-action="buy" data-id="${player.id}">Confirmar compra</button>`);
}
function buy(player) {
  if (!canManage(state) || player.clubId === state.clubId || !canSell(player)) return;
  const fee = priceOf(state, player);
  if (fee > state.cash) return notify('Caixa insuficiente para a proposta.');
  state.cash -= fee;
  player.transferHistory.push({season: state.year, fromClub: player.clubId, toClub: state.clubId, fee});
  player.clubId = state.clubId;
  player.contractUntil = state.year + 3;
  addNews(state, player.name + ' foi contratado por ' + money(fee) + '.');
  dialog.close();
  save();
  render();
  notify('Transferência concluída.');
}
document.addEventListener('input', event => {
  if (['staff-query', 'staff-kind', 'staff-trait'].includes(event.target.id)) staffResults();
  if (['catalog-query', 'catalog-kind'].includes(event.target.id)) catalogResults();
});
document.addEventListener('change', event => {
  if (['staff-kind', 'staff-trait'].includes(event.target.id)) staffResults();
  if (event.target.id === 'comp-league-select') {
    viewLeagueId = event.target.value;
    render();
  }
});
app.addEventListener('input', event => {
  const {filter} = event.target.dataset;
  if (!filter) return;
  filters[filter] = filter === 'overall' ? clamp(Number(event.target.value), 0, 99) : event.target.value;
  marketPage = 0;
  document.querySelector('#market-results').innerHTML = marketResults();
});
document.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button || button.disabled) return;
  const {action, id} = button.dataset;
  if (action === 'resume') {
    setupFromOpposition = false;
    render();
  }
  if (action === 'catalog-open') {
    showDialog('Catálogo mundial', catalog(false));
  }
  if (action === 'wiki-player') {
    const entry = wikiSearch.players.find(item => item.id === Number(id));
    if (!entry) return;
    const linked = state?.players.find(player => player.id === playableByWiki.get(entry.id));
    if (linked) playerDetails(linked);
    else showDialog(escapeHtml(entry.name), `${photoMarkup(entry.photo, entry.name)}
      <p>${externalLink(wiki + '/player.php?pid=' + entry.id, 'Consultar perfil e histórico de clubes')}</p>`);
  }
  if (action === 'staff-search') showDialog('Diretoria mundial', staffDirectory(), 'profile-dialog');
  if (action === 'staff-member') {
    const person = getBoardMemberById(id) || (state?.hiredBoard ?? []).find(m => m.id === id);
    if (person) {
      staffDetails(person);
      hydrateStaffPhotos(dialog);
    }
  }
  if (action === 'club-view') openClubView(id);
  if (action === 'comp-league') {
    viewLeagueId = id;
    render();
  }
  if (action === 'staff-negotiate') {
    const person = getBoardMemberById(id);
    if (person) openStaffNegotiation(person);
  }
  if (action === 'staff-dismiss') dismissBoardMember(id);
  if (action === 'sponsor-open') {
    const slot = SPONSOR_SLOTS.find(s => s.id === id);
    if (!slot || !canManage(state)) return;
    const offers = availableSponsorOffers(state, id);
    showDialog(`Patrocínio · ${slot.label}`, `<p class="muted">Selecione uma marca real para ocupar <strong>${escapeHtml(slot.label)}</strong> na camisa.</p>
      <ul class="clean-list">${offers.map(o => `<li class="sponsor-slot">
        <div><strong>${escapeHtml(o.brand.name)}</strong><small class="muted">${escapeHtml(o.brand.sector)} · ${money(o.monthlyValue)} / mês (${o.years} anos)</small></div>
        <button class="primary small" data-action="sponsor-sign" data-id="${slot.id}:${o.brand.id}">Assinar</button>
      </li>`).join('')}</ul>`, 'profile-dialog');
  }
  if (action === 'sponsor-sign') {
    const [slotId, brandId] = id.split(':');
    const slot = SPONSOR_SLOTS.find(s => s.id === slotId);
    const brand = BRAND_BY_ID[brandId];
    if (!slot || !brand || !canManage(state)) return;
    const val = sponsorMonthlyValue(byClub[state.clubId], slot, brand);
    state.sponsors ??= {};
    state.sponsors[slotId] = {brandId: brand.id, brandName: brand.name, monthlyValue: val, untilYear: state.year + 2};
    addNews(state, `Novo patrocínio: ${brand.name} assinou para ${slot.label} por ${shortMoney(val)}/mês.`);
    dialog.close();
    save();
    render();
    notify(`Patrocínio fechado com ${brand.name}!`);
  }
  if (action === 'debt-pay') {
    const pct = Number(id) / 100;
    const amount = Math.round((state.debt ?? 0) * pct);
    if (amount <= 0) return;
    if (state.cash < amount) return notify(`Caixa insuficiente para amortizar ${shortMoney(amount)}.`);
    state.cash -= amount;
    state.debt = Math.max(0, state.debt - amount);
    addNews(state, `Amortização de dívida: ${shortMoney(amount)} pagos. Dívida restante: ${shortMoney(state.debt)}.`);
    save();
    render();
    notify('Dívida amortizada com sucesso.');
  }
  if (action === 'investor-deal') {
    const inv = INVESTOR_OFFERS.find(i => i.id === id);
    if (!inv || !canManage(state)) return;
    if (inv.equity > 0 && (state.equitySold ?? 0) + inv.equity > 49) return notify('Limite de 49% de venda de participação atingido.');
    const inflow = Math.round((state.valuation ?? 200e6) * inv.factor);
    const debtAdd = Math.round((state.valuation ?? 200e6) * inv.debtAdd);
    state.cash += inflow;
    state.debt = (state.debt ?? 0) + debtAdd;
    state.equitySold = (state.equitySold ?? 0) + inv.equity;
    addNews(state, `Aporte captado (${inv.name}): +${shortMoney(inflow)} no caixa.`);
    save();
    render();
    notify(`Aporte de ${shortMoney(inflow)} creditado em caixa!`);
  }
  if (action === 'formats-open') showDialog('Competições e formatos', formatsMarkup(), 'profile-dialog wide-dialog');
  if (action === 'format-select') showDialog('Competições e formatos', formatsMarkup(id), 'profile-dialog wide-dialog');
  if (action === 'format-simulate') showDialog('Competições e formatos', formatsMarkup(id, runTournament(id)), 'profile-dialog wide-dialog');
  if (action === 'profile-tab') switchProfileTab(button);
  if (!state) return;
  if (action === 'navigate') {
    page = id;
    render();
    app.querySelector('[aria-current="page"]').focus();
  }
  if (action === 'advance') {
    const election = advance(state);
    save();
    render();
    if (election) showDialog('Resultado da eleição', `<p>${escapeHtml(election)}</p>`);
    else document.querySelector('[data-action="advance"]').focus();
  }
  if (action === 'season') {
    previousSeason = !previousSeason;
    render();
  }
  if (action === 'other' && !canManage(state)) {
    setupFromOpposition = true;
    setup();
  }
  if (action === 'reset') showDialog('Resetar carreira?', '<p>O progresso salvo será apagado.</p><button class="primary" data-action="delete">Apagar e iniciar novo jogo</button>');
  if (action === 'delete') {
    try {
      localStorage.removeItem(storageKey);
    } catch {
      notify('O navegador não permitiu apagar o progresso.');
      return;
    }
    state = null;
    page = 'overview';
    dialog.close();
    setup();
  }
  if (['hire', 'fire', 'candidate'].includes(action) && state.mode === 'saf') {
    const role = roles[Number(id)];
    if (!role) return;
    const taken = [...Object.values(state.executives), ...Object.values(state.candidates)].map(item => item?.id).filter(Boolean);
    if (action === 'hire') state.executives[role] = state.candidates[role];
    if (action === 'fire') {
      delete state.executives[role];
      state.candidates[role] = executive(role, taken);
    }
    if (action === 'candidate') state.candidates[role] = executive(role, taken);
    save();
    render();
  }
  if (action === 'previous' || action === 'next') {
    marketPage += action === 'next' ? 1 : -1;
    document.querySelector('#market-results').innerHTML = marketResults();
  }
  if (['player', 'bid', 'buy'].includes(action)) {
    const player = state.players.find(item => item.id === id);
    if (!player) return;
    if (action === 'player') playerDetails(player);
    if (action === 'bid') openPlayerNegotiation(player);
    if (action === 'buy') buy(player);
  }
});
document.addEventListener('submit', event => {
  if (event.target.id === 'player-offer-form') {
    event.preventDefault();
    const player = state?.players.find(item => item.id === event.target.dataset.id);
    if (!player) return;
    const form = new FormData(event.target);
    evaluatePlayerOffer(player, Number(form.get('fee')), Number(form.get('wage')), Number(form.get('years')));
  }
  if (event.target.id === 'staff-offer-form') {
    event.preventDefault();
    const person = getBoardMemberById(event.target.dataset.id);
    if (!person) return;
    const form = new FormData(event.target);
    evaluateStaffOffer(person, String(form.get('role')), Number(form.get('wage')));
  }
});
render();
