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
        <div id="home-hero" class="world-hero">
          <div class="world-hero-text"><span class="kicker"><i></i> CENTRAL DE CARREIRA · TEMPORADA 2027</span>
            <h1>Escolha<br>seu clube<span>.</span></h1>
            <p>Selecione o país, a divisão e o modelo de gestão.</p>
          </div>
          <div id="home-hero-meta" class="world-hero-meta"><strong>${shortNumber(clubs.length)} clubes</strong><span>${shortNumber(worldCatalog.players.length)} perfis no catálogo</span></div>
        </div>
        <div class="world-map-panel">
          <div class="map-title"><div><h2>Mapa do futebol</h2><p>Selecione um país para ver suas ligas.</p></div>
            <span id="map-selection" class="map-selection"></span></div>
          <canvas id="world-map" width="1040" height="480" role="img" aria-label="Mapa dos países disponíveis. A seleção também está no campo País."></canvas>
        </div>
      </section>
      <form id="setup-form" class="career-panel">
        <div class="career-heading"><span class="kicker"><i></i> CONFIGURAÇÃO · 2027</span><h2>Nova carreira</h2></div>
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
          <label class="mode"><input type="radio" name="mode" value="saf"><span><strong>Dono da SAF</strong><small>Escolha seu capital (R$ 100 mi a R$ 10 bi) e compre o clube.</small></span></label>
        </fieldset>
        <div id="saf-capital-box" class="saf-capital-box" hidden>
          <label for="setup-saf-capital">Capital inicial do investidor: <strong id="saf-capital-label">R$ 2,0 bi</strong></label>
          <input id="setup-saf-capital" name="safCapital" type="range" min="100" max="10000" step="50" value="2000">
          <div id="saf-purchase-summary" class="saf-purchase-summary"></div>
        </div>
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
  const safBox = document.querySelector('#saf-capital-box');
  const safInput = document.querySelector('#setup-saf-capital');
  const safLabel = document.querySelector('#saf-capital-label');
  const safSummary = document.querySelector('#saf-purchase-summary');
  const heroEl = document.querySelector('#home-hero');
  const heroMeta = document.querySelector('#home-hero-meta');
  const startBtn = document.querySelector('.start-career');
  let hit;
  country.value = homeCountry;
  const updateSafBox = () => {
    const selected = byClub[club.value];
    const mode = document.querySelector('input[name="mode"]:checked')?.value || 'president';
    const isSaf = mode === 'saf';
    if (safBox) safBox.hidden = !isSaf;
    if (!selected) {
      startBtn.disabled = true;
      return;
    }
    if (!isSaf) {
      startBtn.disabled = false;
      return;
    }
    const capital = Number(safInput.value) * 1e6;
    const comm = clubCommercialBase(selected.id);
    const remaining = capital - comm.valuation;
    safLabel.textContent = shortMoney(capital);
    safSummary.innerHTML = `<div><span>Valor do clube (SAF)</span><strong>${shortMoney(comm.valuation)}</strong></div>
      <div><span>Dívida herdada</span><strong class="negative">${shortMoney(comm.debt)}</strong></div>
      <div><span>Caixa após compra</span><strong class="${remaining < 0 ? 'negative' : 'positive'}">${remaining < 0 ? 'Capital insuficiente' : shortMoney(remaining)}</strong></div>`;
    startBtn.disabled = remaining < 0;
  };
  let stadiumReqId = 0;
  const updateClubCard = () => {
    const selected = byClub[club.value];
    const venue = selected && clubhouse.clubs[selected.id]?.stadium;
    const comm = selected ? clubCommercialBase(selected.id) : null;
    document.querySelector('#home-club-card').innerHTML = selected ? `${clubEmblem(selected)}<span>
      <strong>${escapeHtml(selected.name)}</strong><small>${escapeHtml(venue?.name ?? byLeague[selected.leagueId].name)}${comm ? ' · SAF: ' + shortMoney(comm.valuation) : ''}</small></span>` : '';
    if (selected && heroEl) {
      const req = ++stadiumReqId;
      const immediateImg = venue?.image || window.REAL_STADIUM_PHOTOS?.[selected.id] || '';
      heroEl.style.setProperty('--hero-image', immediateImg ? `url('${immediateImg}')` : 'none');
      if (heroMeta) {
        heroMeta.innerHTML = `<strong>${escapeHtml(venue?.name ?? selected.name)}</strong>
          <span>${venue?.capacity ? shortNumber(venue.capacity) + ' lugares · ' : ''}${shortNumber(clubs.length)} clubes jogáveis</span>
          ${venue?.imageSource ? externalLink(venue.imageSource, 'Foto do estádio') : `<span>${escapeHtml(byLeague[selected.leagueId].name)}</span>`}`;
      }
      if (!immediateImg && typeof window.resolveClubStadiumPhoto === 'function') {
        window.resolveClubStadiumPhoto(selected.id).then(img => {
          if (img && req === stadiumReqId && heroEl.isConnected) {
            heroEl.style.setProperty('--hero-image', `url('${img}')`);
          }
        });
      }
    }
    updateSafBox();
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
    formats.innerHTML = homeCountry === 'BRA' ? ['estaduais','intercontinental','paulista','carioca'].map(id =>
      `<button type="button" class="text-button" data-action="format-select" data-id="${id}">${competitionFormats[id].name} ↗</button>`).join('') : '';
    marker.textContent = countryLabel(homeCountry);
    hit = paintMap(map, homeCountry);
    updateClubs();
  };
  country.addEventListener('change',updateCountry);
  league.addEventListener('change',updateClubs);
  club.addEventListener('change',updateClubCard);
  safInput?.addEventListener('input', updateSafBox);
  document.querySelectorAll('input[name="mode"]').forEach(el => el.addEventListener('change', updateSafBox));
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
  [/série c/i,'seriec'], [/série a|série b|brasileirão/i,'brazil'], [/copa do brasil/i,'copabrasil'], [/paulista/i,'paulista'], [/sul-americana|sudamericana/i,'sudamericana']
];
function trophyImage(name) {
  const id = trophyNames.find(([pattern]) => pattern.test(name))?.[1];
  const asset = id && clubhouse.trophies?.[id];
  return asset?.image ? `<a href="${escapeHtml(asset.source)}" target="_blank" rel="noopener noreferrer" aria-label="Fonte da foto do troféu"><img class="trophy-image" src="${escapeHtml(asset.image)}" alt="" width="56" height="64" referrerpolicy="no-referrer"></a>`
    : `<span class="trophy-placeholder" aria-hidden="true">🏆</span>`;
}
function venuePanel(club) {
  const venue = clubhouse.clubs[club.id]?.stadium;
  const img = venue?.image || window.REAL_STADIUM_PHOTOS?.[club.id] || '';
  return `<section class="venue-panel ${img ? 'has-photo' : ''}" data-venue-club="${escapeHtml(club.id)}" ${img ? `style="--venue-image:url('${img}')"` : ''}>
    <div><span class="kicker"><i></i> ESTÁDIO</span><h2>${escapeHtml(venue?.name ?? 'Estádio sem ficha')}</h2>
     <p>${venue?.capacity ? shortNumber(venue.capacity) + ' lugares' : ''}${venue?.imageSource ? ' · ' + externalLink(venue.imageSource,'Foto e fonte') : ''}</p></div></section>`;
}
function hydrateVenuePhotos(root = document) {
  if (typeof window.resolveClubStadiumPhoto !== 'function') return;
  for (const el of root.querySelectorAll('[data-venue-club]')) {
    const cid = el.dataset.venueClub;
    if (el.classList.contains('has-photo')) continue;
    window.resolveClubStadiumPhoto(cid).then(img => {
      if (!img || !el.isConnected) return;
      el.style.setProperty('--venue-image', `url('${img}')`);
      el.classList.add('has-photo');
    });
  }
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
    <section class="club-records"><div class="page-heading"><div><h2>Uniforme & Patrocinadores</h2><p class="muted">Fornecedora: <strong>${escapeHtml(state.supplier || 'Oficial')}</strong> · Gerencie os espaços de patrocínio na aba Finanças.</p></div></div>
      <div class="panel kit-showcase">
        <div class="kit-preview">${clubKitSvg(club, state.supplier, state.sponsors, 'front')}<span>Frente</span></div>
        <div class="kit-preview">${clubKitSvg(club, state.supplier, state.sponsors, 'back')}<span>Costas</span></div>
      </div>
    </section>
    <section class="club-records"><div class="page-heading"><div><h2>Sala de troféus</h2></div>
      ${data.source ? externalLink(data.source,'Consultar história do clube') : ''}</div>
      ${honours.length ? `<div class="honour-grid">${honours.map(title => `<article class="panel trophy-card">
        ${trophyImage(title.name)}<div><h3>${escapeHtml(title.name)}</h3><p>${escapeHtml(title.years.join(' · '))}</p></div>
      </article>`).join('')}</div>` : '<p class="muted">Histórico de conquistas ainda sem registros importados.</p>'}
    </section>`;
}
function traitChip(traitId) {
  const trait = BOARD_TRAITS[traitId];
  if (!trait) return '';
  return `<span class="trait-chip tone-${trait.tone}" title="${escapeHtml(trait.summary + ' (' + trait.effect + ')')}">${escapeHtml(trait.label)}</span>`;
}
function traitChips(traits = []) {
  return traits.length ? `<div class="trait-list">${traits.map(traitChip).join('')}</div>` : '';
}
function staffPortraitMarkup(person, sizeClass = '') {
  const src = person.image || person.portrait;
  const fallback = person.portrait && person.image ? ` data-fallback="${escapeHtml(person.portrait)}"` : '';
  return `<img class="player-photo staff-photo ${sizeClass}" data-staff-id="${escapeHtml(person.id)}" src="${escapeHtml(src)}" alt="Foto de ${escapeHtml(person.name)}" width="64" height="72" referrerpolicy="no-referrer"${fallback}>`;
}
function openClubView(clubId) {
  const club = byClub[clubId];
  if (!club) return;
  const squad = squadOf(state, clubId).sort((a, b) => b.overall - a.overall);
  const members = buildClubBoard(clubId);
  const data = clubhouse.clubs[clubId] ?? {};
  const honours = data.honours ?? [];
  const comm = clubCommercialBase(clubId);
  const own = clubId === state.clubId;
  const squadRows = squad.map(p => `<tr>
    <td>${playerButton(p)}</td><td>${p.position}</td><td>${rating(p)}</td><td>${p.age ?? '—'}</td><td>${shortMoney(p.marketValue)}</td>
    <td>${own ? '<small class="muted">Seu elenco</small>' : `<button class="secondary small" data-action="bid" data-id="${p.id}" ${canManage(state) ? '' : 'disabled'}>Propor</button>`}</td>
  </tr>`);
  const boardCards = members.map(person => `<button type="button" class="panel staff-card staff-card-button" data-action="staff-member" data-id="${escapeHtml(person.id)}">
    ${staffPortraitMarkup(person)}
    <div class="staff-card-body">
      <div class="staff-card-top"><p class="kicker">${escapeHtml(person.role)}</p><span class="staff-ger">${person.overall}</span></div>
      <h2>${escapeHtml(person.name)}</h2>
      ${traitChips(person.traits)}
    </div></button>`).join('');
  showDialog(escapeHtml(club.name), `<div class="profile-hero">
    <div class="profile-identity">${clubEmblem(club, 'large')}
      <div><span class="kicker">${escapeHtml(byLeague[club.leagueId]?.name ?? '')}</span><h3>${escapeHtml(club.name)}</h3>
      <p class="muted">Valuation SAF: <strong>${shortMoney(comm.valuation)}</strong> · Dívida: ${shortMoney(comm.debt)} · Fornecedora: ${escapeHtml(comm.supplier)}</p></div></div>
    <div class="profile-grade"><strong>${club.reputation}</strong><small>REP</small></div></div>
    <div class="profile-tabs" role="tablist" aria-label="Informações do clube">
      ${[['club-squad', `Elenco (${squad.length})`], ['club-board', `Diretoria (${members.length})`], ['club-info', 'Estádio, Camisa e Troféus']].map(([id, label], i) =>
        `<button type="button" role="tab" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-action="profile-tab" data-id="${id}">${label}</button>`).join('')}
    </div>
    <div id="panel-club-squad" role="tabpanel" aria-labelledby="tab-club-squad">
      ${table(['Jogador', 'Pos.', 'GER', 'Idade', 'Valor', 'Ação'], squadRows, 'Elenco de ' + club.name)}
    </div>
    <div id="panel-club-board" role="tabpanel" aria-labelledby="tab-club-board" hidden>
      <section class="staff-grid">${boardCards}</section>
    </div>
    <div id="panel-club-info" role="tabpanel" aria-labelledby="tab-club-info" hidden>
      ${venuePanel(club)}
      <div class="panel kit-showcase compact-kit" style="margin-top:14px">
        <div class="kit-preview">${clubKitSvg(club, comm.supplier, comm.sponsors, 'front')}<span>Frente</span></div>
        <div class="kit-preview">${clubKitSvg(club, comm.supplier, comm.sponsors, 'back')}<span>Costas</span></div>
      </div>
      <h3 style="margin-top:16px">Sala de troféus</h3>
      ${honours.length ? `<div class="honour-grid">${honours.map(t => `<article class="panel trophy-card">${trophyImage(t.name)}<div><h3>${escapeHtml(t.name)}</h3><p>${escapeHtml(t.years.join(' · '))}</p></div></article>`).join('')}</div>` : '<p class="muted">Sem títulos cadastrados na base.</p>'}
    </div>`, 'profile-dialog wide-dialog athlete-dialog');
  hydrateStaffPhotos(dialog);
  hydrateVenuePhotos(dialog);
}
function staffDetails(person) {
  const club = person.clubId ? byClub[person.clubId] : null;
  const traits = (person.traits ?? []).map(id => BOARD_TRAITS[id]).filter(Boolean);
  const subtitle = club
    ? `<div class="profile-club">${clubEmblem(club)} <span>${escapeHtml(club.name)} · ${escapeHtml(person.role)}</span></div>`
    : `<div class="profile-club"><span>Livre no mercado de gestão · ${escapeHtml(person.role)}${person.formerClub ? ' · Ex-' + escapeHtml(person.formerClub) : ''}</span></div>`;
  const links = [
    person.profile ? externalLink(person.profile, 'Perfil de referência') : '',
    person.source && person.source !== person.profile ? externalLink(person.source, 'Fonte do clube') : ''
  ].filter(Boolean).join(' · ');
  const isOwnMember = state && activeClubBoard(state).some(m => m.id === person.id);
  const canRecruit = state && canManage(state) && !isOwnMember;
  const canDismiss = state && canManage(state) && isOwnMember && !(state.mode === 'president' && person.category === 'president');
  const ent = isHeadCoachRole(person.role) && typeof COACH_ENTOURAGE !== 'undefined' ? (COACH_ENTOURAGE[boardNorm(person.name)] ?? []) : [];
  showDialog(escapeHtml(person.name), `<div class="profile-hero">
    <div class="profile-identity">${staffPortraitMarkup(person, 'profile-staff-photo')}
      <div><span class="kicker">${escapeHtml(person.role)}</span><h3>${escapeHtml(person.name)}</h3>${subtitle}</div></div>
    <div class="profile-grade"><strong>${person.overall}</strong><small>GER</small></div></div>
    ${person.note ? `<p class="staff-note">${escapeHtml(person.note)}</p>` : ''}
    ${ent.length ? `<p class="staff-note"><strong>Comissão técnica fixa:</strong> ${ent.map(e => `${escapeHtml(e.name)} (${escapeHtml(e.role)})`).join(' · ')}</p>` : ''}
    <div class="metrics profile-metrics">
      ${metric('Atributo único', person.overall + ' GER', 'Nível de gestão')}
      ${metric('Salário estimado', shortMoney(person.wage), 'Por mês')}
      ${metric('Características', String(traits.length), traits.length ? traits.map(t => t.label).join(' · ') : 'Sem destaque')}
    </div>
    <h3>Características marcantes</h3>
    ${traits.length ? `<ul class="clean-list trait-detail-list">${traits.map(trait => `<li>
      <div class="trait-detail-head">${traitChip(trait.id)} <small class="muted">${escapeHtml(trait.effect)}</small></div>
      <p class="muted">${escapeHtml(trait.summary)}</p></li>`).join('')}</ul>` : '<p class="muted">Sem características marcantes registradas.</p>'}
    <div class="executive-actions">
      ${canRecruit ? `<button class="primary" data-action="staff-negotiate" data-id="${escapeHtml(person.id)}">${club ? 'Propor contratação (com multa)' : 'Fazer proposta (livre no mercado)'}</button>` : ''}
      ${canDismiss ? `<button class="secondary danger-btn" data-action="staff-dismiss" data-id="${escapeHtml(person.id)}">Demitir profissional</button>` : ''}
    </div>
    ${links ? `<p class="muted staff-links">${links}</p>` : ''}`, 'profile-dialog athlete-dialog');
}
function staffPage() {
  const club = byClub[state.clubId];
  const data = clubhouse.clubs[club.id] ?? {};
  const members = activeClubBoard(state);
  const avgOverall = Math.round(members.reduce((sum, m) => sum + m.overall, 0) / Math.max(1, members.length));
  const traitCounts = {};
  for (const m of members) for (const t of m.traits ?? []) traitCounts[t] = (traitCounts[t] || 0) + 1;
  const activeTraits = Object.keys(traitCounts).sort((a, b) => traitCounts[b] - traitCounts[a]);
  return `<div class="section-intro"><span class="kicker"><i></i> ORGANOGRAMA E DIREÇÃO</span><h1>Bastidores</h1>
    ${data.source ? `<p class="muted">${externalLink(data.source,'Ficha pública do clube')}${data.revision ? ' · revisão de ' + data.revision.split('-').reverse().join('/') : ''}</p>` : '<p class="muted">Clique em qualquer membro para ver detalhes ou demitir.</p>'}</div>
    <div class="metrics board-summary">
      ${metric('Força da direção', avgOverall + ' GER', members.length + ' profissionais no organograma')}
      ${metric('Características ativas', String(activeTraits.length), activeTraits.length ? activeTraits.slice(0, 4).map(id => BOARD_TRAITS[id]?.label).join(' · ') : 'Nenhuma')}
      ${metric('Diretoria mundial', shortNumber(clubs.length) + ' clubes', 'Negocie com dirigentes empregados ou livres')}
    </div>
    <section class="staff-grid">${members.map(person => `<button type="button" class="panel staff-card staff-card-button" data-action="staff-member" data-id="${escapeHtml(person.id)}">
      ${staffPortraitMarkup(person)}
      <div class="staff-card-body">
        <div class="staff-card-top"><p class="kicker">${escapeHtml(person.role)}</p><span class="staff-ger" title="Atributo único (GER)">${person.overall}</span></div>
        <h2>${escapeHtml(person.name)}</h2>
        ${traitChips(person.traits)}
      </div></button>`).join('')}</section>
    <div class="page-heading staff-directory"><h2>Diretoria mundial</h2><button class="secondary" data-action="staff-search">Pesquisar e contratar profissionais</button></div>
    ${governance()}`;
}
function staffDirectory() {
  return `<div class="filters directory-filters"><label>Nome, cargo ou clube<input id="staff-query" type="search" autocomplete="off" placeholder="Ex.: JP Sampaio, Luxemburgo, Base, Palmeiras"></label>
    <label>Base<select id="staff-kind"><option value="club">Diretorias dos clubes</option><option value="free">Livres / Mercado de gestão</option><option value="coach">Treinadores da Soccer Wiki</option></select></label>
    <label>Característica<select id="staff-trait"><option value="">Todas as características</option>${BOARD_TRAIT_LIST.map(t => `<option value="${t.id}">${escapeHtml(t.label)}</option>`).join('')}</select></label></div>
   <div id="staff-results" aria-live="polite"><p class="muted">Digite ao menos 2 caracteres ou escolha uma característica marcante (ex.: Base).</p></div>`;
}
function staffResults() {
  const input = document.querySelector('#staff-query');
  if (!input) return;
  const query = normalizeSearch(input.value.trim());
  const kind = document.querySelector('#staff-kind').value;
  const trait = document.querySelector('#staff-trait')?.value ?? '';
  const results = document.querySelector('#staff-results');
  if (kind === 'free') {
    const matches = freeAgentBoard.filter(person =>
      (!trait || person.traits.includes(trait)) &&
      (!query || normalizeSearch(`${person.name} ${person.role} ${person.formerClub ?? ''} ${person.traits.map(t => BOARD_TRAITS[t]?.label ?? '').join(' ')}`).includes(query)))
      .sort((a, b) => b.overall - a.overall);
    results.innerHTML = `<p class="muted">${matches.length} profissionais disponíveis no mercado de gestão</p>
      <ul class="clean-list">${matches.map(person => `<li class="staff-result">
        ${staffPortraitMarkup(person, 'small-staff-photo')}
        <div class="staff-result-body">
          <div class="staff-result-head"><button type="button" class="player-link" data-action="staff-member" data-id="${escapeHtml(person.id)}">${escapeHtml(person.name)}</button><span class="staff-ger">${person.overall}</span></div>
          <small class="muted">${escapeHtml(person.role)}${person.formerClub ? ' · Ex-' + escapeHtml(person.formerClub) : ''}</small>
          ${traitChips(person.traits)}
        </div></li>`).join('')}</ul>`;
    return;
  }
  if (kind === 'coach') {
    if (query.length < 2) {
      results.innerHTML = '<p class="muted">Digite pelo menos dois caracteres para pesquisar na Soccer Wiki.</p>';
      return;
    }
    const matches = clubhouse.coaches.filter(([,name]) => normalizeSearch(name).includes(query));
    const wikiBase = 'https://pt-br.soccerwiki.org/football-manager.php?mid=';
    results.innerHTML = `<p class="muted">${shortNumber(matches.length)} encontrados · vínculos atuais não fornecidos pelo catálogo</p>
      <ul class="clean-list">${matches.slice(0,35).map(([id,name,photo]) => `<li class="staff-result">${photoMarkup(photo,name)}${externalLink(wikiBase+id,name)}</li>`).join('')}</ul>`;
    return;
  }
  if (query.length < 2 && !trait) {
    results.innerHTML = '<p class="muted">Digite ao menos 2 caracteres ou escolha uma característica marcante (ex.: Base).</p>';
    return;
  }
  const pool = [...allClubBoardMembers(), ...freeAgentBoard];
  const matches = pool.filter(person => {
    if (trait && !person.traits.includes(trait)) return false;
    if (!query) return true;
    const clubName = person.clubId ? (byClub[person.clubId]?.name ?? '') : 'Livre mercado';
    const traitLabels = (person.traits ?? []).map(t => BOARD_TRAITS[t]?.label ?? '').join(' ');
    return normalizeSearch(`${person.name} ${person.role} ${clubName} ${traitLabels}`).includes(query);
  }).sort((a, b) => Number(Boolean(b.curated || b.freeAgent)) - Number(Boolean(a.curated || a.freeAgent)) || b.overall - a.overall);
  results.innerHTML = `<p class="muted">${shortNumber(matches.length)} resultados${matches.length > 40 ? ' · exibindo os 40 principais' : ''}</p>
    <ul class="clean-list">${matches.slice(0, 40).map(person => {
      const clubName = person.clubId ? (byClub[person.clubId]?.name ?? '') : 'Livre no mercado';
      return `<li class="staff-result">
        ${staffPortraitMarkup(person, 'small-staff-photo')}
        <div class="staff-result-body">
          <div class="staff-result-head"><button type="button" class="player-link" data-action="staff-member" data-id="${escapeHtml(person.id)}">${escapeHtml(person.name)}</button><span class="staff-ger">${person.overall}</span></div>
          <small class="muted">${escapeHtml(person.role)} · ${escapeHtml(clubName)}</small>
          ${traitChips(person.traits)}
        </div></li>`;
    }).join('')}</ul>`;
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
