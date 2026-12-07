// Layouts and interactions shared by the home screen and club offices.
const regionNames = new Intl.DisplayNames(['pt-BR'], {type: 'region'});
const mapRegions = {GBR:'GB',BRA:'BR',ESP:'ES',ITA:'IT',DEU:'DE',FRA:'FR',PRT:'PT',ARG:'AR',
  NLD:'NL',USA:'US',MEX:'MX',TUR:'TR',SAU:'SA',BEL:'BE',CHE:'CH',DNK:'DK',POL:'PL',AUT:'AT',
  SWE:'SE',CHN:'CN',KOR:'KR',NOR:'NO',AUS:'AU',GRC:'GR',CZE:'CZ',UKR:'UA',COL:'CO',BGR:'BG',
  ARE:'AE',HRV:'HR',HUN:'HU',AZE:'AZ',CYP:'CY',THA:'TH',FIN:'FI',IRL:'IE',IND:'IN'};
const placements = [
  ['BRA', -51,-10], ['ARG',-65,-36], ['USA',-98,41], ['MEX',-103,21], ['GBR',-4,56],
  ['PRT',-8,40], ['ESP',-4,37], ['FRA',2,46], ['DEU',11,52], ['ITA',14,42],
  ['TUR',35,39], ['SAU',45,24], ['IND',79,22], ['CHN',104,36], ['AUS',132,-24]
];
const pickByCountry = iso => leagues.filter(league => (clubhouse.geography[league.id] ?? 'INT') === iso);
const countryLabel = iso => mapRegions[iso] ? regionNames.of(mapRegions[iso]) : 'Competições internacionais';
const shortNumber = value => new Intl.NumberFormat('pt-BR').format(value);
const leagueCrest = (id, fallback = '') => clubhouse.leagueLogos[id]
  ? `<img class="league-emblem" src="${escapeHtml(clubhouse.leagueLogos[id])}" width="36" height="36" alt="">`
  : `<span class="league-emblem league-monogram" aria-hidden="true">${escapeHtml(fallback)}</span>`;
const clubEmblem = (club, extra = '') => clubhouse.crests[club.id]
  ? `<span class="crest-tile ${extra}"><span aria-hidden="true">${escapeHtml(club.code)}</span><img src="${escapeHtml(clubhouse.crests[club.id])}" alt="" width="42" height="42" referrerpolicy="no-referrer"></span>`
  : badge(club, extra);

let homeCountry = 'BRA';
function homeMarkup() {
  const countries = [...new Set(leagues.map(league => clubhouse.geography[league.id] ?? 'INT'))]
    .sort((a,b) => countryLabel(a).localeCompare(countryLabel(b),'pt-BR'));
  return `<main class="world-start">
    <header class="world-top">
      <a class="wordmark" href="#" aria-label="FUTCORP"><span class="brand-icon">F</span> FUTCORP</a>
      <div class="world-tools">
        <button type="button" class="text-button" data-action="catalog-open">Catálogo mundial</button>
        <button type="button" class="secondary" data-action="formats-open">Competições</button>
        ${state ? '<button class="primary" type="button" data-action="resume">Continuar carreira</button>' : ''}
      </div>
    </header>
    <div class="world-grid">
      <section class="world-main">
        <div class="world-hero" ${clubhouse.hero ? `style="--hero-image:url('${clubhouse.hero}')"` : ''}>
          <div class="world-hero-text"><span class="kicker"><i></i> CENTRAL DE CARREIRA</span>
            <h1>Escolha<br>seu clube<span>.</span></h1>
            <p>Selecione o país, a competição e o modelo de gestão.</p>
          </div>
          <div class="world-hero-meta"><strong>${shortNumber(clubs.length)} clubes</strong><span>${shortNumber(worldCatalog.players.length)} perfis no catálogo</span>${clubhouse.heroCredit ? externalLink(clubhouse.heroCredit, "Foto do Morumbi") : ""}</div>
        </div>
        <div class="world-map-panel">
          <div class="map-title"><div><h2>Mapa do futebol</h2><p>Selecione um país para ver suas ligas.</p></div>
            <span id="map-selection" class="map-selection"></span></div>
          <canvas id="world-map" width="1040" height="480" role="img" aria-label="Mapa dos países disponíveis. A seleção também está no campo País."></canvas>
        </div>
      </section>
      <form id="setup-form" class="career-panel">
        <div class="career-heading"><span class="kicker"><i></i> CONFIGURAÇÃO</span><h2>Nova carreira</h2></div>
        <label for="setup-country">País</label>
        <select id="setup-country">${countries.map(iso => `<option value="${iso}">${escapeHtml(countryLabel(iso))}</option>`).join('')}</select>
        <label for="setup-league">Competição</label>
        <div id="home-league-list" class="league-picker"></div>
        <div id="local-formats" class="local-formats" hidden></div>
        <select id="setup-league" class="compact-league" aria-label="Competição"></select>
        <label for="setup-club">Clube</label>
        <select id="setup-club" name="clubId"></select>
        <div id="home-club-card" class="home-club-card"></div>
        <fieldset><legend>Modelo de gestão</legend>
          <label class="mode"><input type="radio" name="mode" value="president" checked><span><strong>Presidente</strong><small>Mandato, aprovação e eleições.</small></span></label>
          <label class="mode"><input type="radio" name="mode" value="saf"><span><strong>Dono da SAF</strong><small>Controle direto e gestão de executivos.</small></span></label>
        </fieldset>
        <button class="primary start-career" type="submit">Iniciar carreira</button>
        <small id="setup-source" class="muted setup-source"></small>
      </form>
    </div>
  </main>`;
}

function paintMap(canvas, active) {
  const ctx = canvas.getContext('2d');
  const sx = canvas.width / 360, sy = canvas.height / 151;
  const project = ([x,y]) => [(x+180)*sx, (82-y)*sy];
  const paths = [];
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle = '#1d3442';
  ctx.lineWidth = .65;
  for (let lon=-150;lon<=150;lon+=30) {
    ctx.beginPath(); ctx.moveTo(...project([lon, 82])); ctx.lineTo(...project([lon,-69])); ctx.stroke();
  }
  for (let lat=-60;lat<=60;lat+=30) {
    ctx.beginPath(); ctx.moveTo(...project([-180,lat])); ctx.lineTo(...project([180,lat])); ctx.stroke();
  }
  const available = new Set(Object.values(clubhouse.geography));
  for (const [iso,,polygons] of clubhouse.world) {
    const path = new Path2D();
    for (const polygon of polygons) {
      if (!polygon.length) continue;
      path.moveTo(...project(polygon[0]));
      polygon.slice(1).forEach(point => path.lineTo(...project(point)));
      path.closePath();
    }
    const enabled = available.has(iso);
    ctx.fillStyle = iso===active ? '#f5cb79' : enabled ? '#3d8f92' : '#1d3544';
    ctx.fill(path);
    ctx.strokeStyle = '#102331';
    ctx.lineWidth = .65;
    ctx.stroke(path);
    if (enabled) paths.push([iso,path]);
  }
  const pins = placements.filter(([iso]) => available.has(iso)).map(([iso,x,y]) => [iso,...project([x,y])]);
  for (const [iso,x,y] of pins) {
    const selected = iso === active;
    ctx.beginPath(); ctx.arc(x,y,selected ? 7 : 3.5,0,Math.PI*2);
    ctx.fillStyle = selected ? '#fff0c4' : '#8de8da'; ctx.fill();
    ctx.strokeStyle = '#152730';ctx.lineWidth=1.2;ctx.stroke();
  }
  return (x,y) => {
    const pin = pins.find(([,px,py]) => Math.hypot(px-x,py-y) < 9);
    return pin?.[0] ?? paths.find(([,path]) => ctx.isPointInPath(path,x,y))?.[0];
  };
}

function wireHome(onSubmit) {
  const country = document.querySelector('#setup-country');
  const league = document.querySelector('#setup-league');
  const club = document.querySelector('#setup-club');
  const leagueCards = document.querySelector('#home-league-list');
  const map = document.querySelector('#world-map');
  const marker = document.querySelector('#map-selection');
  let hit;
  country.value = homeCountry;
  const updateClubCard = () => {
    const selected = byClub[club.value];
    const venue = selected && clubhouse.clubs[selected.id]?.stadium;
    document.querySelector('#home-club-card').innerHTML = selected ? `${clubEmblem(selected)}<span>
      <strong>${escapeHtml(selected.name)}</strong><small>${escapeHtml(venue?.name ?? byLeague[selected.leagueId].name)}</small></span>` : '';
    document.querySelector('.start-career').disabled = !selected;
  };
  const updateClubs = () => {
    const chosen = byLeague[league.value];
    document.querySelector('#setup-source').innerHTML = chosen ? sourceLink(chosen.id) : '';
    club.innerHTML = (chosen?.clubs ?? []).filter(item => !setupFromOpposition || item.id !== state.clubId)
      .map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`).join('');
    for (const button of leagueCards.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.league === league.value));
    }
    updateClubCard();
  };
  const updateCountry = () => {
    homeCountry = country.value;
    const options = pickByCountry(homeCountry);
    league.innerHTML = options.map(item => `<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`).join('');
    leagueCards.innerHTML = options.map(item => `<button type="button" class="league-option" data-league="${escapeHtml(item.id)}">
      ${leagueCrest(item.id, item.id.slice(0,3).toUpperCase())}<span>${escapeHtml(item.name)}</span><small>${item.clubs.length}</small></button>`).join('');
    const formats = document.querySelector('#local-formats');
    formats.hidden = homeCountry !== 'BRA';
    formats.innerHTML = homeCountry === 'BRA' ? ['c','d','paulista','carioca'].map(id =>
      `<button type="button" class="text-button" data-action="format-select" data-id="${id}">${competitionFormats[id].name} ↗</button>`).join('') : '';
    marker.textContent = countryLabel(homeCountry);
    hit = paintMap(map, homeCountry);
    updateClubs();
  };
  country.addEventListener('change',updateCountry);
  league.addEventListener('change',updateClubs);
  club.addEventListener('change',updateClubCard);
  leagueCards.addEventListener('click', event => {
    const button = event.target.closest('[data-league]');
    if (button) { league.value = button.dataset.league; updateClubs(); }
  });
  const mapCountry = event => {
    const bounds = map.getBoundingClientRect();
    return hit((event.clientX-bounds.left)*map.width/bounds.width, (event.clientY-bounds.top)*map.height/bounds.height);
  };
  map.addEventListener('pointermove',event => { map.style.cursor = mapCountry(event) ? 'pointer' : 'default'; });
  map.addEventListener('click',event => {
    const iso = mapCountry(event);
    if (iso) { country.value = iso; updateCountry(); }
  });
  updateCountry();
  document.querySelector('#setup-form').addEventListener('submit',onSubmit);
}

const trophyNames = [
  [/libertadores/i,'libertadores'], [/intercontinental/i,'intercontinental'],
  [/mundial|club world cup/i,'clubworld'], [/champions league|european cup/i,'ucl'],
  [/série a|brasileirão/i,'brazil'], [/copa do brasil/i,'copabrasil'], [/paulista/i,'paulista'], [/sul-americana|sudamericana/i,'sudamericana']
];
function trophyImage(name) {
  const id = trophyNames.find(([pattern]) => pattern.test(name))?.[1];
  const asset = id && clubhouse.trophies?.[id];
  return asset?.image ? `<a href="${escapeHtml(asset.source)}" target="_blank" rel="noopener noreferrer" aria-label="Fonte da foto do troféu"><img class="trophy-image" src="${escapeHtml(asset.image)}" alt="" width="56" height="64"></a>`
    : `<span class="trophy-placeholder" aria-hidden="true">🏆</span>`;
}
function venuePanel(club) {
  const venue = clubhouse.clubs[club.id]?.stadium;
  return `<section class="venue-panel ${venue?.image ? 'has-photo' : ''}" ${venue?.image ? `style="--venue-image:url('${venue.image}')"` : ''}>
    <div><span class="kicker"><i></i> ESTÁDIO</span><h2>${escapeHtml(venue?.name ?? 'Estádio sem ficha')}</h2>
     <p>${venue?.capacity ? shortNumber(venue.capacity) + ' lugares' : ''}${venue?.imageSource ? ' · ' + externalLink(venue.imageSource,'Foto e fonte') : ''}</p></div></section>`;
}
const staffRoleName = role => ({
  'Chief executive officer':'CEO','Chief executive':'CEO','Sporting director':'Diretor de futebol','Technical director':'Diretor técnico',
  'Director of football':'Diretor de futebol','Assistant coach':'Auxiliar técnico','Assistant manager':'Auxiliar técnico',
  'Club doctor':'Médico','Club doctors':'Médico','Club Doctors':'Médico','Team doctor':'Médico','Goalkeeping coach':'Treinador de goleiros',
  'Director of Football Operations':'Diretor de operações do futebol','Chief Executive Officer':'CEO',
  'Sporting Director':'Diretor de futebol','Football coordinator':'Coordenador de futebol',
  'Physiotherapist':'Fisioterapeuta','Physiotherapists':'Fisioterapeuta','Head of medical services':'Chefe do departamento médico'
})[role] ?? role;
function recordsPage() {
  const club = byClub[state.clubId];
  const data = clubhouse.clubs[club.id] ?? {};
  const honours = data.honours ?? [];
  return `<div class="section-intro"><span class="kicker"><i></i> IDENTIDADE DO CLUBE</span><h1>Clube e história</h1></div>
    ${venuePanel(club)}
    <section class="club-records"><div class="page-heading"><div><h2>Sala de troféus</h2></div>
      ${data.source ? externalLink(data.source,'Consultar história do clube') : ''}</div>
      ${honours.length ? `<div class="honour-grid">${honours.map(title => `<article class="panel trophy-card">
        ${trophyImage(title.name)}<div><h3>${escapeHtml(title.name)}</h3><p>${escapeHtml(title.years.join(' · '))}</p></div>
      </article>`).join('')}</div>` : '<p class="muted">Histórico de conquistas ainda sem registros importados.</p>'}
    </section>`;
}
function staffPage() {
  const club = byClub[state.clubId];
  const data = clubhouse.clubs[club.id] ?? {};
  const staff = data.staff ?? [];
  return `<div class="section-intro"><span class="kicker"><i></i> ORGANOGRAMA</span><h1>Bastidores</h1>
    ${data.source ? `<p class="muted">${externalLink(data.source,'Ficha pública do clube')}${data.revision ? ' · revisão de ' + data.revision.split('-').reverse().join('/') : ''}</p>` : ''}</div>
    ${staff.length ? `<section class="staff-grid">${staff.map(person => `<article class="panel staff-card">
      ${person.image ? photoMarkup(person.image,person.name) : `<span class="staff-initials" aria-hidden="true">${escapeHtml(person.name.split(' ').slice(0,2).map(word=>word[0]).join(''))}</span>`}
      <div><p class="kicker">${escapeHtml(staffRoleName(person.role))}</p><h2>${escapeHtml(person.name)}</h2>
      ${person.profile ? externalLink(person.profile,'Ver perfil') : person.source ? externalLink(person.source,'Diretoria oficial') : ''}</div></article>`).join('')}</section>` : '<p class="muted">A comissão deste clube ainda está sem registros de fonte pública na base.</p>'}
    <div class="page-heading staff-directory"><h2>Diretoria mundial</h2><button class="secondary" data-action="staff-search">Pesquisar profissionais</button></div>
    ${governance()}`;
}
function staffDirectory() {
  return `<div class="filters directory-filters"><label>Nome, cargo ou clube<input id="staff-query" type="search" autocomplete="off" placeholder="Ex.: diretor, técnico, Benfica"></label>
    <label>Base<select id="staff-kind"><option value="club">Equipes técnicas e diretorias</option><option value="coach">Treinadores da Soccer Wiki</option><option value="former">Último vínculo encerrado</option></select></label></div>
   <div id="staff-results" aria-live="polite"><p class="muted">Digite pelo menos dois caracteres.</p></div>`;
}
function staffResults() {
  const input = document.querySelector('#staff-query');
  const query = normalizeSearch(input.value.trim());
  const kind = document.querySelector('#staff-kind').value;
  const results = document.querySelector('#staff-results');
  if (kind === 'former') {
    const matches = clubhouse.former.filter(person => normalizeSearch(`${person.name} ${person.role} ${person.formerClub}`).includes(query));
    results.innerHTML = `<p class="muted">Há registro de saída do último clube listado. A disponibilidade atual precisa de confirmação.</p>
      <ul class="clean-list">${matches.map(person => `<li><strong>${escapeHtml(person.name)}</strong><br><small>${escapeHtml(person.role)} · ${escapeHtml(person.formerClub)} · ${externalLink(person.source,'Fonte')}</small></li>`).join('')}</ul>`;
    return;
  }
  if (query.length<2) {
    results.innerHTML='<p class="muted">Digite pelo menos dois caracteres.</p>';
    return;
  }
  if (kind === 'coach') {
    const matches = clubhouse.coaches.filter(([,name]) => normalizeSearch(name).includes(query));
    const wikiBase='https://pt-br.soccerwiki.org/football-manager.php?mid=';
    results.innerHTML = `<p class="muted">${shortNumber(matches.length)} encontrados · vínculos atuais não fornecidos pelo catálogo</p>
      <ul class="clean-list">${matches.slice(0,35).map(([id,name,photo]) => `<li class="staff-result">${photoMarkup(photo,name)}${externalLink(wikiBase+id,name)}</li>`).join('')}</ul>`;
    return;
  }
  const matches = Object.entries(clubhouse.clubs).flatMap(([id,record]) => record.staff.map(person => ({
    person,club:byClub[id]?.name ?? '',source:person.source ?? record.source
  }))).filter(item => normalizeSearch(`${item.person.name} ${staffRoleName(item.person.role)} ${item.club}`).includes(query));
  results.innerHTML = `<p class="muted">${matches.length} resultados</p><ul class="clean-list">${matches.slice(0,35).map(({person,club,source})=>`<li>
    <strong>${escapeHtml(person.name)}</strong><br><small>${escapeHtml(staffRoleName(person.role))} · ${escapeHtml(club)}${source ? ' · '+externalLink(source,'Fonte') : ''}</small></li>`).join('')}</ul>`;
}

function switchProfileTab(tab) {
  const tabs = [...tab.parentElement.querySelectorAll('[role="tab"]')];
  for (const item of tabs) {
    const active = item === tab;
    item.setAttribute('aria-selected',String(active));
    item.tabIndex = active ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
  }
  tab.focus();
}
document.addEventListener('keydown', event => {
  if (event.target.getAttribute?.('role') !== 'tab') return;
  const tabs = [...event.target.parentElement.querySelectorAll('[role="tab"]')];
  const current = tabs.indexOf(event.target);
  const step = {ArrowLeft:-1,ArrowRight:1}[event.key];
  const next = step ? (current+step+tabs.length)%tabs.length : {Home:0,End:tabs.length-1}[event.key];
  if (next !== undefined) {
    event.preventDefault();
    switchProfileTab(tabs[next]);
  }
});
