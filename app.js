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
let filters = {league: '', position: '', overall: 0, query: ''};
let marketPage = 0;
let previousSeason = false;
let setupFromOpposition = false;
let noticeTimer;
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const money = value => currency.format(value);
const shortMoney = value => compact.format(value);
const badge = (club, shape = '') => `<span class="club-badge ${shape}" style="--primary:${club.primary};--secondary:${club.secondary}">${club.code}</span>`;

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
    if (state && !confirm('Iniciar outra carreira substituirá o progresso salvo. Continuar?')) return;
    state = newGame(clubId, form.get('mode'));
    page = 'overview';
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
  return `<section class="hero club-hero" style="--primary:${club.primary};--secondary:${club.secondary};${clubhouse.clubs[club.id]?.stadium?.image ? "--hero-image:url('" + clubhouse.clubs[club.id].stadium.image + "')" : ''}">
    <div><span class="eyebrow">${byLeague[club.leagueId].name}</span><h1>${club.name}</h1><p>${office()}</p></div>
    ${clubEmblem(club, 'large')}
  </section>
  <div class="metrics">
    ${metric('Caixa disponível', shortMoney(state.cash), recent ? 'Saldo operacional recente: ' + shortMoney(recent.net) : 'Orçamento inicial')}
    ${metric('Aprovação', state.approval + '%', `Torcida + Conselho<progress max="100" value="${state.approval}" aria-label="Aprovação"></progress>`)}
    ${metric('Próximo jogo', opponent?.name ?? 'Sem rodada', next ? (next[0] === club.id ? 'Em casa' : 'Fora de casa') : 'Acompanhe o calendário mensal')}
  </div>
  <div class="dashboard-grid">
    ${panel('Últimos resultados', state.results.length ? '<ul class="clean-list">' + state.results.map(({home, away, hg, ag}) =>
      `<li class="result"><span>${byClub[home].name}</span><strong>${hg} × ${ag}</strong><span>${byClub[away].name}</span></li>`).join('') + '</ul>' :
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
    return panel(role, `<p class="muted">${impact[index]}</p><p class="status">${hired ? 'Em exercício' : 'Candidato disponível'}</p>
      <p class="executive-name">${employee.name}</p><p>Habilidade <strong>${employee.skill}/20</strong></p><p>${money(employee.wage)} / mês</p>
      <button class="${hired ? 'secondary' : 'primary'}" data-action="${hired ? 'fire' : 'hire'}" data-id="${index}">${hired ? 'Demitir' : 'Nomear'}</button>
      ${hired ? '' : `<button class="text-button" data-action="candidate" data-id="${index}">Buscar outro candidato</button>`}`);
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
    `<tr><td>${playerButton(player)}</td><td>${byClub[player.clubId].name}</td><td>${player.position}</td><td>${rating(player)}</td>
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
  const recent = state.ledger[0];
  if (!recent) return `<h1>Finanças</h1>${metric('Caixa disponível', money(state.cash), 'Avance o mês para fechar o primeiro balanço.')}`;
  return `<h1>Finanças</h1><div class="metrics">
    ${metric('Caixa disponível', shortMoney(state.cash), 'Saldo atual do clube')}
    ${metric('Resultado operacional', shortMoney(recent.net), months[recent.month] + ' de ' + recent.year)}
    ${metric('Folha total', shortMoney(recent.payroll + recent.board), 'Jogadores e diretoria')}
    </div>${table(['Mês', 'Bilheteria', 'Patrocínio', 'TV', 'Folha do elenco', 'Diretoria', 'Resultado'], state.ledger.map(entry =>
    `<tr><td>${months[entry.month]} ${entry.year}</td>${['ticket','sponsor','tv','payroll','board','net'].map(key =>
      `<td class="${key === 'net' ? entry.net < 0 ? 'negative' : 'positive' : ''}">${money(entry[key])}</td>`).join('')}</tr>`), 'Balanço mensal')}`;
}
function competition() {
  const league = byLeague[byClub[state.clubId].leagueId];
  const source = previousSeason && state.previousTable ? state.previousTable : state.table;
  const year = state.year - Number(state.yearEnd) - Number(previousSeason && Boolean(state.previousTable));
  const standings = league.clubs.map(club => ({club, ...source[league.id][club.id]}))
    .sort((a, b) => b.p - a.p || (b.gp - b.gc) - (a.gp - a.gc) || b.gp - a.gp || a.club.name.localeCompare(b.club.name, 'pt-BR'));
  return `<div class="page-heading"><div><h1>${league.name}</h1><p class="muted">Classificação · Temporada ${year}</p></div><button class="secondary" data-action="formats-open">Competições e formatos</button>
    ${state.previousTable ? `<button class="secondary" data-action="season">${previousSeason ? 'Ver temporada atual' : 'Ver temporada anterior'}</button>` : ''}</div>` +
    table(['#', 'Clube', 'PTS', 'J', 'V', 'E', 'D', 'GP', 'GC', 'SG'], standings.map(({club, p, j, v, e, d, gp, gc}, index) =>
      `<tr class="${club.id === state.clubId ? 'own-club' : ''}"><td>${index + 1}</td><td><div class="club-cell">${clubEmblem(club)} ${club.name}</div></td><td><strong>${p}</strong></td><td>${j}</td><td>${v}</td><td>${e}</td><td>${d}</td><td>${gp}</td><td>${gc}</td><td>${gp - gc}</td></tr>`), 'Classificação da liga');
}
const renderPage = {catalog, overview, board: staffPage, records: recordsPage, squad: squadPage, market, finance: finances, league: competition};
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
  return photo?.startsWith('https://') || /^data:image\/(png|jpeg);base64,[A-Za-z0-9+/=]+$/.test(photo ?? '')
    ? `<img class="player-photo" src="${escapeHtml(photo)}" alt="Foto de ${escapeHtml(name)}" width="88" height="88" referrerpolicy="no-referrer">` : '';
}
document.addEventListener('error', event => {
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
function playerDetails(player) {
  const info = worldCatalog.details[player.id] ?? {};
  const history = player.transferHistory;
  const production = info.production;
  const realMoves = (info.history ?? []).map(([day, origin, destination, fee]) =>
    `<li>${day.split('-').reverse().join('/')} · ${escapeHtml(origin)} → ${escapeHtml(destination)} · ${fee === null ? 'Valor indisponível' : euros.format(fee)}</li>`);
  const links = [
    info.wikiId ? externalLink(wiki + '/player.php?pid=' + info.wikiId, 'Perfil e histórico na Soccer Wiki') : '',
    info.tmUrl ? externalLink(info.tmUrl, 'Perfil no Transfermarkt') : ''
  ].filter(Boolean).join(' · ');
  const club = byClub[player.clubId];
  const transferContent = `<h3>Transferências reais</h3>${realMoves.length ? '<p class="muted">Transfermarkt · registros importados até julho de 2026</p><ul class="clean-list movement-list">' + realMoves.join('') + '</ul>' : '<p class="muted">Histórico real indisponível na base importada.</p>'}
    <h3>Transferências da carreira</h3>${history.length ? '<ul class="clean-list movement-list">' + history.map(entry =>
      `<li>${entry.season} · ${escapeHtml(byClub[entry.fromClub].name)} → ${escapeHtml(byClub[entry.toClub].name)} · ${money(entry.fee)}</li>`).join('') + '</ul>' : '<p class="muted">Nenhuma transferência nesta carreira.</p>'}`;
  showDialog(escapeHtml(player.name), `<div class="profile-hero">
    <div class="profile-identity">${photoMarkup(info.embeddedPhoto ?? info.photo, player.name) || `<span class="profile-avatar">${escapeHtml(player.position)}</span>`}
      <div><span class="kicker">PERFIL DO JOGADOR</span><h3>${escapeHtml(player.name)}</h3>
      <div class="profile-club">${clubEmblem(club)} <span>${escapeHtml(club.name)} · ${player.position}${player.age === null ? '' : ' · ' + player.age + ' anos'}</span></div></div></div>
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
  if (['staff-query','staff-kind'].includes(event.target.id)) staffResults();
  if (['catalog-query', 'catalog-kind'].includes(event.target.id)) catalogResults();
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
    if (action === 'hire') state.executives[role] = state.candidates[role];
    if (action === 'fire') {
      delete state.executives[role];
      state.candidates[role] = executive();
    }
    if (action === 'candidate') state.candidates[role] = executive();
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
    if (action === 'bid') bid(player);
    if (action === 'buy') buy(player);
  }
});
render();
