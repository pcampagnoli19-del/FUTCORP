// A temporada acompanha o ano civil. A agenda de ida e volta distribui
// as rodadas por 12 meses e mantém o mando de campo equilibrado.
const byClub = Object.fromEntries(clubs.map(club => [club.id, club]));
const byLeague = Object.fromEntries(leagues.map(league => [league.id, league]));
const roles = ['CEO', 'Diretor de Futebol', 'Diretor de Marketing'];
const positions = {GOL: 1, DEF: 4, MEI: 3, ATA: 3};
const firstNames = ['Lucas', 'Miguel', 'Rafael', 'Diego', 'Thiago', 'Nicolas', 'Alex', 'Gabriel', 'Daniel', 'Leo', 'Martin', 'André', 'Bruno', 'Enzo', 'Felipe', 'Vitor'];
const lastNames = ['Silva', 'Mendes', 'Costa', 'Santos', 'Torres', 'Ramos', 'Moreira', 'Lopes', 'Ribeiro', 'Alves', 'Souza', 'Coelho', 'Soares', 'Vargas', 'Reis', 'Pereira'];
const random = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const pick = items => items[random(0, items.length - 1)];
const name = () => pick(firstNames) + ' ' + pick(lastNames);
const emptyStats = () => ({matches: 0, goals: 0, assists: 0});
const emptyTable = league => Object.fromEntries(league.clubs.map(club => [club.id, {p: 0, j: 0, v: 0, e: 0, d: 0, gp: 0, gc: 0}]));
const tables = () => Object.fromEntries(leagues.map(league => [league.id, emptyTable(league)]));

function schedule(league) {
  const rotation = league.clubs.map(club => club.id);
  if (rotation.length % 2) rotation.push(null);
  const rounds = [];
  for (let round = 0; round < rotation.length - 1; round++) {
    const fixtures = rotation.slice(0, rotation.length / 2).map((club, i) => {
      const pair = [club, rotation[rotation.length - 1 - i]];
      return (i + round) % 2 ? pair.reverse() : pair;
    });
    rounds.push(fixtures.filter(pair => pair.every(Boolean)));
    rotation.splice(1, 0, rotation.pop());
  }
  return rounds.concat(rounds.map(round => round.map(([home, away]) => [away, home])));
}
const schedules = Object.fromEntries(leagues.map(league => [league.id, schedule(league)]));
function fixturesAt(leagueId, month) {
  const rounds = schedules[leagueId];
  return rounds.slice(Math.floor(month * rounds.length / 12), Math.floor((month + 1) * rounds.length / 12)).flat();
}

const wageFor = overall => Math.round(overall ** 3 * 0.31 / 100) * 100;
function setValuation(player) {
  const positionFactor = {GOL: 0.76, DEF: 0.92, MEI: 1.08, ATA: 1.22};
  player.marketValue = Math.round(player.overall ** 4 * 0.64 * positionFactor[player.position] *
    (player.age === null ? 1 : clamp(1.24 - Math.abs(24 - player.age) * 0.055, 0.45, 1.24)) / 1000) * 1000;
}
const firstSeasonYear = Number(realRosters.asOf.slice(0, 4)) + 1;

function playersFromRoster(year) {
  return clubs.flatMap(club => realRosters.squads[club.id].players.map(profile => {
    const player = {...profile, clubId: club.id, sourceLeagueId: club.leagueId, wage: wageFor(profile.overall),
      age: profile.age === null ? null : profile.age + year - firstSeasonYear,
      contractUntil: firstSeasonYear + 2, stats: emptyStats(), transferHistory: []};
    setValuation(player);
    return player;
  }));
}

// A base pública está no HTML. O save contém apenas dados que mudam.
function encodeCareer(state) {
  const {players, ...career} = state;
  return {...career, players: players.map(player => [
    player.id, player.clubId, player.contractUntil,
    player.stats.matches, player.stats.goals, player.stats.assists,
    player.transferHistory.length ? player.transferHistory : null
  ])};
}

function decodeCareer(saved) {
  if (!saved) return null;
  const players = playersFromRoster(saved.year);
  const changes = new Map(saved.players.map(row => [row[0], row]));
  if (changes.size !== players.length || !byClub[saved.clubId]) throw new Error('Base da carreira incompatível.');
  for (const player of players) {
    const row = changes.get(player.id);
    if (!row || !byClub[row[1]]) throw new Error('Jogador ou clube ausente no save.');
    const [, clubId, contractUntil, matches, goals, assists, transferHistory] = row;
    Object.assign(player, {clubId, contractUntil, stats: {matches, goals, assists}, transferHistory: transferHistory ?? []});
  }
  return {...saved, players};
}

function newGame(clubId, mode) {
  const year = firstSeasonYear;
  const players = playersFromRoster(year);
  return {
    clubId, mode, year, rosterAsOf: realRosters.asOf, month: 0, processed: 0, electionAt: 36, mandate: true, approval: 55,
    players, table: tables(), previousTable: null, executives: {}, candidates: Object.fromEntries(roles.map(role => [role, executive()])),
    cash: Math.round(byClub[clubId].reputation ** 2 * 9500), ledger: [], news: ['A nova gestão começa agora.'], results: []
  };
}
function executive() {
  const skill = random(1, 20);
  return {name: name(), skill, wage: 45000 + skill * 8000};
}
const skillFor = (state, role) => state.executives[role]?.skill ?? 0;
const canManage = state => state.mode === 'saf' || state.mandate;
const squadOf = (state, clubId = state.clubId) => state.players.filter(player => player.clubId === clubId);
const priceOf = (state, player) => Math.round(player.marketValue * (1.12 - skillFor(state, roles[1]) * 0.012));
function addNews(state, message) {
  state.news.unshift(message);
  state.news.length = Math.min(state.news.length, 18);
}

function recordMatch(squad, goals) {
  const lineup = Object.entries(positions)
    .flatMap(([position, count]) => squad.filter(player => player.position === position)
      .map(player => ({player, form: player.overall + random(0, 12)}))
      .sort((a, b) => b.form - a.form).slice(0, count).map(entry => entry.player));
  const selected = new Set(lineup);
  lineup.push(...squad.filter(player => !selected.has(player)).slice(0, 11 - lineup.length));
  lineup.forEach(player => player.stats.matches++);
  const attackers = lineup.filter(player => player.position === 'ATA' || player.position === 'MEI');
  for (let goal = 0; goal < goals; goal++) {
    const scorer = pick(attackers.length ? attackers : lineup);
    if (!scorer) break;
    scorer.stats.goals++;
    const assistants = lineup.filter(player => player !== scorer && player.position !== 'GOL');
    if (assistants.length && random(1, 100) <= 78) pick(assistants).stats.assists++;
  }
}
function tally(row, scored, conceded) {
  row.j++;
  row.gp += scored;
  row.gc += conceded;
  if (scored > conceded) { row.v++; row.p += 3; }
  else if (scored === conceded) { row.e++; row.p++; }
  else row.d++;
}
function simulateMonth(state) {
  const squads = {};
  for (const player of state.players) (squads[player.clubId] ??= []).push(player);
  const strength = Object.fromEntries(clubs.map(club => {
    const squad = squads[club.id] ?? [];
    const average = squad.reduce((sum, player) => sum + player.overall, 0) / Math.max(1, squad.length);
    const bonus = club.id === state.clubId && canManage(state) ? skillFor(state, roles[1]) * 0.18 : 0;
    return [club.id, average + bonus];
  }));
  state.results = [];
  for (const league of leagues) {
    for (const [home, away] of fixturesAt(league.id, state.month)) {
      const gap = strength[home] - strength[away];
      const score = (advantage, homeBonus) => {
        const chance = clamp(0.25 + advantage * 0.012 + homeBonus, 0.04, 0.72);
        return Array.from({length: 5}, () => Number(Math.random() < chance)).reduce((sum, goal) => sum + goal, 0);
      };
      const hg = score(gap, 0.06);
      const ag = score(-gap, 0);
      tally(state.table[league.id][home], hg, ag);
      tally(state.table[league.id][away], ag, hg);
      recordMatch(squads[home] ?? [], hg);
      recordMatch(squads[away] ?? [], ag);
      if (home === state.clubId || away === state.clubId) state.results.push({home, away, hg, ag});
    }
  }
}
function advance(state) {
  if (state.yearEnd) {
    state.previousTable = state.table;
    state.table = tables();
    state.players.forEach(player => { player.stats = emptyStats(); });
    state.yearEnd = false;
  }
  simulateMonth(state);
  const club = byClub[state.clubId];
  const reputation = club.reputation;
  const homeGames = state.results.filter(result => result.home === club.id).length;
  const turnover = {
    ticket: Math.round(homeGames * reputation ** 2 * 180),
    sponsor: Math.round(reputation ** 2 * 285 * (1 + skillFor(state, roles[2]) * 0.036)),
    tv: Math.round(reputation ** 2 * 420)
  };
  const payroll = Math.round(squadOf(state).reduce((sum, player) => sum + player.wage, 0) * (1 - skillFor(state, roles[0]) * 0.012));
  const board = Object.values(state.executives).reduce((sum, employee) => sum + employee.wage, 0);
  const net = turnover.ticket + turnover.sponsor + turnover.tv - payroll - board;
  state.cash += net;
  state.ledger.unshift({year: state.year, month: state.month, ...turnover, payroll, board, net});
  state.ledger.length = Math.min(state.ledger.length, 24);
  const points = state.results.reduce((sum, {home, hg, ag}) => sum + (hg === ag ? 1 : (home === club.id) === (hg > ag) ? 3 : 0), 0);
  const sportingEffect = state.results.length ? (points / state.results.length - 1.45) * 4 : 0;
  state.approval = clamp(Math.round(state.approval + sportingEffect + (net < 0 ? -1 : 0.5)), 0, 100);
  state.processed++;
  state.month++;
  if (state.month === 12) {
    state.year++;
    state.month = 0;
    state.yearEnd = true;
    state.players.forEach(player => {
      if (player.age !== null) player.age++;
      // Renovações automáticas mantêm os elencos utilizáveis no protótipo.
      if (player.contractUntil < state.year) {
        player.contractUntil = state.year + random(1, 3);
        player.wage = wageFor(player.overall);
      }
      setValuation(player);
    });
    addNews(state, 'Temporada ' + (state.year - 1) + ' encerrada. Os elencos foram atualizados.');
  }
  if (state.mode === 'president' && state.processed === state.electionAt) {
    const votes = clamp(Math.round((state.mandate ? state.approval : 100 - state.approval) + random(-8, 8)), 0, 100);
    state.mandate = votes >= 50;
    state.electionAt += 36;
    addNews(state, 'Eleição · ' + votes + '% dos votos. ' + (state.mandate ? 'Você venceu e assume o próximo mandato.' : 'Você está na oposição até o próximo ciclo.'));
    return state.news[0];
  }
  return '';
}
