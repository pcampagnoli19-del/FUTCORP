// Historical-edition simulations. None of these results affect career qualification.
const competitionFormats = {
  c: { name:'Série C', edition:'Brasil · 2026', source:'https://stcbfsiteprdimgbrs.blob.core.windows.net/img-site/cdn/REC_Brasileiro_Serie_C_2026_d2552ddc00.pdf',
    stages:[['Primeira fase','20 clubes em turno único. Os oito primeiros avançam e os dois últimos caem.'],['Quadrangulares','1º, 4º, 5º e 8º em uma chave. 2º, 3º, 6º e 7º na outra. Ida e volta.'],['Acesso e final','Dois por chave sobem à Série B. Os líderes disputam a final em ida e volta.']] },
  d: { name:'Série D', edition:'Brasil · 2026', source:'https://stcbfsiteprdimgbrs.blob.core.windows.net/img-site/cdn/REC_Brasileiro_Serie_D_2026_df281f18b7.pdf',
    stages:[['Primeira fase','96 clubes em 16 grupos geográficos. Dez jogos por equipe. Quatro avançam por grupo.'],['Chaveamento','64, 32, 16 e 8 clubes em duelos de ida e volta. Cruzamentos do Anexo B.'],['Seis acessos','Quatro semifinalistas sobem. Os perdedores das quartas disputam outras duas vagas.']] },
  paulista: { name:'Paulistão', edition:'São Paulo · 2026', source:'https://pt.wikipedia.org/wiki/Campeonato_Paulista_de_Futebol_de_2026',
    stages:[['Primeira fase','16 clubes, quatro potes e oito partidas por equipe. Tabela geral.'],['Quartas e semis','Oito classificados. Quartas e semifinais em jogo único.'],['Final','Ida e volta. Os dois últimos da fase inicial descem à A2.']] },
  carioca: { name:'Cariocão', edition:'Rio de Janeiro · 2026', source:'https://pt.wikipedia.org/wiki/Campeonato_Carioca_de_Futebol_de_2026',
    stages:[['Taça Guanabara','Dois grupos de seis. Cada clube enfrenta os seis da outra chave. O líder com mais pontos ganha a Taça Guanabara.'],['Fase final','Quatro de cada grupo avançam a quartas em jogo único dentro da chave. Semifinais em ida e volta; final em jogo único.'],['Taça Rio e Grupo X','Eliminados nas quartas disputam a Taça Rio. Os dois últimos de cada chave jogam o Grupo X em ida e volta.']] },
  libertadores: { name:'Libertadores', edition:'CONMEBOL · fase de grupos de 2026', source:'https://www.conmebol.com/conmebol-libertadores/',
    stages:[['Qualificação','Três fases preliminares. Quatro classificados entram na fase de grupos.'],['Fase de grupos','32 clubes em oito chaves. Dois por grupo avançam às oitavas.'],['Mata-mata','Oitavas, quartas e semifinais em ida e volta. Final em partida única.']] },
  champions: { name:'Champions League', edition:'UEFA · fase de liga 2026/27', source:'https://www.uefa.com/uefachampionsleague/competitionformat/',
    stages:[['Fase de liga','36 clubes. Oito adversários distintos, quatro partidas em casa e quatro fora.'],['Classificação','Os oito primeiros vão às oitavas. Do 9º ao 24º ao playoff.'],['Mata-mata','Playoff, oitavas, quartas e semifinais em ida e volta. Final em jogo único.']] },
  intercontinental: { name:'Intercontinental 2026', edition:'FIFA · edição dezembro/2026', source:'https://www.fifa.com/en/tournaments/mens/intercontinentalcup',
    stages:[['Playoffs 2026','Al-Ahli (AFC) venceu Auckland City (OFC) e caiu para o Mamelodi Sundowns (CAF).'],['Dérbi das Américas','Palmeiras (CONMEBOL) × Toluca (Concacaf) em Doha.'],['Copa Challenger & Final','Vencedor encara Mamelodi Sundowns; quem passar enfrenta o PSG (UEFA) na final.']] },
  estaduais: { name:'Estaduais (27 UF)', edition:'Brasil · 2027 · Regra Série D', source:'https://www.cbf.com.br',
    stages:[['Todas as 27 federações','Simule qualquer um dos 27 campeonatos estaduais do Brasil (SP a TO).'],['Regra oficial Série D','Os melhores colocados de cada estadual sem divisão nacional (Séries A, B ou C) garantem vaga na Série D.'],['Final Estadual','Os dois líderes da fase classificatória decidem o título estadual em ida e volta.']] },
  clubworld: { name:'Mundial de Clubes', edition:'FIFA · ciclo 2025–2029', source:'https://www.fifa.com/en/tournaments/mens/club-world-cup/usa-2025',
    stages:[['Ciclo de quatro anos','A edição de 2025 teve 32 clubes. O Palmeiras (Libertadores 2026) já está garantido em 2029.'],['Grupos','Oito chaves de quatro, em turno único. Os dois líderes avançam.'],['Mata-mata','Oitavas até a final em jogo único. Sem disputa de terceiro lugar.']] },
};

const worldCupGroups = [
  ['Palmeiras','Porto','Al Ahly','Inter Miami'],
  ['Paris Saint-Germain','Atlético de Madrid','Botafogo','Seattle Sounders'],
  ['Bayern de Munique','Auckland City','Boca Juniors','Benfica'],
  ['Flamengo','Espérance de Tunis','Chelsea','Los Angeles FC'],
  ['River Plate','Urawa Red Diamonds','Monterrey','Inter de Milão'],
  ['Fluminense','Borussia Dortmund','Ulsan HD','Mamelodi Sundowns'],
  ['Manchester City','Wydad Casablanca','Al Ain','Juventus'],
  ['Real Madrid','Al Hilal','Pachuca','Red Bull Salzburg']
];
const internationalStrength = {'Palmeiras':83,'Porto':80,'Al Ahly':71,'Inter Miami':75,'Paris Saint-Germain':91,
  'Atlético de Madrid':87,'Botafogo':78,'Seattle Sounders':72,'Bayern de Munique':91,'Auckland City':50,
  'Boca Juniors':75,'Benfica':85,'Flamengo':84,'Espérance de Tunis':70,'Chelsea':86,'Los Angeles FC':73,
  'River Plate':80,'Urawa Red Diamonds':70,'Monterrey':76,'Inter de Milão':88,'Fluminense':78,'Borussia Dortmund':86,
  'Ulsan HD':70,'Mamelodi Sundowns':75,'Manchester City':92,'Wydad Casablanca':68,'Al Ain':72,'Juventus':86,
  'Real Madrid':93,'Al Hilal':81,'Pachuca':74,'Red Bull Salzburg':77,'Pyramids':73,'Al Ahli':79,'Cruz Azul':77,'Toluca':78};
const comparableName = name => name.normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]/gi,'').toLowerCase();

function roundRobin(teams, doubleRound = false) {
  const rotation = [...teams];
  if (rotation.length % 2) rotation.push(null);
  const pairs = [];
  for (let day=0;day<rotation.length-1;day++) {
    for (let i=0;i<rotation.length/2;i++) {
      const pair = [rotation[i],rotation.at(-1-i)];
      if (pair.every(Boolean)) pairs.push((i+day)%2 ? pair.reverse() : pair);
    }
    rotation.splice(1,0,rotation.pop());
  }
  return doubleRound ? [...pairs,...pairs.map(([home,away])=>[away,home])] : pairs;
}
const newTeamRecord = name => ({name,p:0,w:0,gf:0,ga:0,yellow:0,red:0});
function updateTable(records, match) {
  const {home,away,hg,ag,hYellow,aYellow,hRed,aRed} = match;
  const a=records.get(home),b=records.get(away);
  a.gf+=hg; a.ga+=ag; b.gf+=ag; b.ga+=hg;
  a.yellow+=hYellow; b.yellow+=aYellow; a.red+=hRed; b.red+=aRed;
  a.p += hg > ag ? 3 : Number(hg===ag);
  b.p += ag > hg ? 3 : Number(hg===ag);
  a.w += Number(hg>ag); b.w += Number(ag>hg);
}
const commonOrder = (a,b) => b.p-a.p || b.w-a.w || (b.gf-b.ga)-(a.gf-a.ga) || b.gf-a.gf;
const generalFifaOrder = (a,b) => b.p-a.p || (b.gf-b.ga)-(a.gf-a.ga) || b.gf-a.gf;
const discipline = (a,b) => a.red-b.red || a.yellow-b.yellow;
function championsOrder(names,matches) {
  const records = new Map(names.map(name=>[name,{...newTeamRecord(name),awayGoals:0,awayWins:0,opponents:[]}]));
  for (const match of matches) {
    updateTable(records,match);
    const home=records.get(match.home),away=records.get(match.away);
    home.opponents.push(away); away.opponents.push(home);
    away.awayGoals+=match.ag; away.awayWins+=Number(match.ag>match.hg);
  }
  const sum = (team,score) => team.opponents.reduce((value,opponent)=>value+score(opponent),0);
  const fixturesOrder = (a,b) => sum(b,x=>x.p)-sum(a,x=>x.p) ||
    sum(b,x=>x.gf-x.ga)-sum(a,x=>x.gf-x.ga) || sum(b,x=>x.gf)-sum(a,x=>x.gf);
  const lessCards = (a,b)=>(a.yellow+3*a.red)-(b.yellow+3*b.red);
  const coefficient = team=>formatsData.uefaCoefficients[team.name] ?? 0;
  return [...records.values()].sort((a,b)=>generalFifaOrder(a,b) || b.awayGoals-a.awayGoals ||
    b.w-a.w || b.awayWins-a.awayWins || fixturesOrder(a,b) || lessCards(a,b) ||
    coefficient(b)-coefficient(a) || a.name.localeCompare(b.name));
}

function groupOrder(names,matches,rule='cbf') {
  if (rule==='uefa') return championsOrder(names,matches);

  const records = new Map(names.map(name=>[name,newTeamRecord(name)]));
  matches.forEach(match=>updateTable(records,match));
  const international = rule==='fifa' || rule==='conmebol';
  const compare = international ? (a,b)=>b.p-a.p : commonOrder;
  const standings = [...records.values()].sort(compare);
  const ordered = [];
  for (let start=0;start<standings.length;) {
    let end=start+1;
    while (end<standings.length && compare(standings[start],standings[end])===0) end++;
    const tie=standings.slice(start,end);
    const lots=new Map(tie.map(team=>[team.name,Math.random()]));
    if (tie.length>1) {
      const mini = new Map(tie.map(team=>[team.name,newTeamRecord(team.name)]));
      matches.filter(match=>mini.has(match.home)&&mini.has(match.away)).forEach(match=>updateTable(mini,match));
      tie.sort((a,b)=>{
        const h2h = international ? generalFifaOrder(mini.get(a.name),mini.get(b.name))
          : rule==='cbf' && tie.length===2 ? (mini.get(b.name).gf-mini.get(a.name).gf) : 0;
        const conduct = rule==='fifa' ? (a.yellow+4*a.red)-(b.yellow+4*b.red) : discipline(a,b);
        return h2h || (international ? generalFifaOrder(a,b) : 0) || conduct || lots.get(a.name)-lots.get(b.name);
      });
    }
    ordered.push(...tie);
    start=end;
  }
  return ordered;
}

const tournamentClubStrength = new Map(clubs.map(club=>[comparableName(club.name),club.reputation-5]));
function createTournamentMatch(home,away,neutral=false) {
  const strength = name => internationalStrength[name] ?? tournamentClubStrength.get(comparableName(name)) ?? 55;
  const diff = strength(home)-strength(away);
  const goals = expected => {
    let amount=0, product=Math.random();
    const threshold=Math.exp(-Math.max(.22,Math.min(3.7,expected)));
    while (product>threshold) { amount++; product*=Math.random(); }
    return amount;
  };
  return {home,away,hg:goals(1.18+diff*.035+(neutral?0:.19)),ag:goals(1.18-diff*.035),
    hYellow:Math.floor(6*Math.random()),aYellow:Math.floor(6*Math.random()),
    hRed:Number(Math.random()<.10),aRed:Number(Math.random()<.10)};
}

function runTournament(id) {
  const phases=[];
  let promoted=[], relegated=[], champion;
  const awards=[];
  const makePhase = (label, matches, standings = null) => { phases.push({label,matches,standings}); };
  const leagueStage = (label,names,pairs,rule) => {
    const matches=pairs.map(([home,away])=>createTournamentMatch(home,away,rule==='fifa'));
    const standings=groupOrder(names,matches,rule);
    makePhase(label,matches,standings);
    return standings.map(team=>team.name);
  };
  const totals = new Map();
  const ranking = names => {
    const lots = new Map(names.map(name=>[name,Math.random()]));
    return [...names].sort((a,b)=>commonOrder(totals.get(a),totals.get(b)) ||
      discipline(totals.get(a),totals.get(b)) || lots.get(a)-lots.get(b));
  };
  const stage = (label,pairs,{legs=1,neutral=false,extraTime=false,track=false}={}) => {
    const matches=[];
    const results=pairs.map(([home,away])=>{
      const first=createTournamentMatch(home,away,neutral);
      const second=legs===2 ? createTournamentMatch(away,home) : null;
      let a=first.hg+(second?.ag??0), b=first.ag+(second?.hg??0);
      if (extraTime && a===b) {
        const last=second??first;
        last.hg+=Number(Math.random()<.34);
        last.ag+=Number(Math.random()<.34);
        last.note='Após prorrogação';
        a=first.hg+(second?.ag??0); b=first.ag+(second?.hg??0);
      }
      matches.push(first);
      if (second) matches.push(second);
      if (track) {
        updateTable(totals,first);
        if (second) updateTable(totals,second);
      }
      const penalties=a===b;
      const winner=penalties ? (Math.random()<.5 ? home : away) : a>b ? home : away;
      if (penalties) (second??first).note=`Pênaltis · ${winner} avança`;
      return [winner,winner===home ? away : home];
    });
    makePhase(label,matches);
    return results;
  };
  const winners = (label,pairs,options) => stage(label,pairs,options).map(([winner])=>winner);
  if (id==='c') {
    const order=leagueStage('Primeira fase',formatsData.serieC,roundRobin(formatsData.serieC));
    relegated=order.slice(-2);
    const groups=[[0,3,4,7],[1,2,5,6]].map(indices=>indices.map(i=>order[i]));
    const ranks=groups.map((names,i)=>leagueStage(`Quadrangular ${'BC'[i]}`,names,roundRobin(names,true)));
    promoted=ranks.flatMap(group=>group.slice(0,2));
    champion=winners('Final',[[ranks[0][0],ranks[1][0]]],{legs:2})[0];
  }
  if (id==='d') {
    const groups=formatsData.serieD;
    groups.flat().forEach(name=>totals.set(name,newTeamRecord(name)));
    const qualifiers=groups.map((names,i)=>{
      const ordered=leagueStage(`Grupo A${i+1}`,names,roundRobin(names,true));
      phases.at(-1).matches.forEach(match=>updateTable(totals,match));
      return ordered;
    });
    const seeded=[];
    for (let i=0;i<qualifiers.length;i+=2) {
      const a=qualifiers[i],b=qualifiers[i+1];
      seeded.push([b[3],a[0]],[a[2],b[1]],[a[3],b[0]],[b[2],a[1]]);
    }
    const opts={legs:2,track:true};
    const homeSecond=names=>ranking(names).reverse();
    let alive=winners('Segunda fase',seeded,opts);
    for (const [label, count] of [['Terceira fase',16],['Oitavas',8]]) {
      const pairs=[];
      for (let i=0;i<count/2;i+=2) {
        pairs.push(homeSecond([alive[2*i],alive[2*i+5]]),homeSecond([alive[2*i+1],alive[2*i+4]]),
                   homeSecond([alive[2*i+2],alive[2*i+7]]),homeSecond([alive[2*i+3],alive[2*i+6]]));
      }
      alive=winners(label,pairs,opts);
    }
    const seeds=ranking(alive);
    const quarters=stage('Quartas',[[0,7],[3,4],[1,6],[2,5]].map(([a,b])=>[seeds[b],seeds[a]]),opts);
    const lastFour=quarters.map(([winner])=>winner);
    const repechage=ranking(quarters.map(([,loser])=>loser));
    promoted=[...lastFour,...winners('Playoffs de acesso',[[repechage[3],repechage[0]],[repechage[2],repechage[1]]],opts)];
    const finals=winners('Semifinais',[homeSecond(lastFour.slice(0,2)),homeSecond(lastFour.slice(2))],opts);
    champion=winners('Final',[homeSecond(finals)],opts)[0];
  }
  if (id==='paulista') {
    const pairs=formatsData.paulista;
    const names=[...new Set(pairs.flat())];
    const order=leagueStage('Primeira fase',names,pairs,'paulista');
    relegated=order.slice(-2);
    const four=winners('Quartas',[[0,7],[1,6],[2,5],[3,4]].map(([a,b])=>[order[a],order[b]]));
    const semis=four.sort((a,b)=>order.indexOf(a)-order.indexOf(b));
    const finals=winners('Semifinais',[[semis[0],semis[3]],[semis[1],semis[2]]]);
    champion=winners('Final',[finals],{legs:2})[0];
  }
  if (id==='carioca') {
    const a=['Fluminense','Vasco da Gama','Volta Redonda','Bangu','Portuguesa-RJ','Sampaio Corrêa-RJ'];
    const b=['Botafogo','Madureira','Boavista-RJ','Flamengo','Nova Iguaçu','Maricá'];
    const pairs=a.flatMap((home,i)=>b.map((away,j)=>(i+j)%2?[away,home]:[home,away]));
    const matches=pairs.map(([home,away])=>createTournamentMatch(home,away));
    const qualify=teams=>{
      const order=groupOrder([...a,...b],matches,'paulista').filter(row=>teams.includes(row.name));
      return order;
    };
    const ranks=[qualify(a),qualify(b)];
    ranks.forEach((standing,i)=>makePhase(`Taça Guanabara · Grupo ${'AB'[i]}`,matches.filter(m=>(i?a:b).includes(m.away)),standing));
    const guanabara=[ranks[0][0],ranks[1][0]].sort(commonOrder)[0].name;
    awards.push(['Taça Guanabara',guanabara]);
    const quarters=stage('Quartas',ranks.flatMap(group=>[[group[0].name,group[3].name],[group[1].name,group[2].name]]));
    const shuffle = list => {
      const order=[...list];
      for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
      return [[order[0],order[1]],[order[2],order[3]]];
    };
    const top=winners('Semifinais',shuffle(quarters.map(pair=>pair[0])),{legs:2});
    champion=winners('Final',[top])[0];
    const rio=winners('Taça Rio · Semifinais',shuffle(quarters.map(pair=>pair[1])),{legs:2});
    awards.push(['Taça Rio',winners('Taça Rio · Final',[rio])[0]]);
    const relegation=ranks.flatMap(group=>group.slice(4).map(row=>row.name));
    const order=leagueStage('Grupo X',relegation,roundRobin(relegation,true),'paulista');
    relegated=order.slice(-1);
    awards.push(['Repescagem com a Série A2',order.at(-2)]);
  }
  if (id==='libertadores') {
    const orders=formatsData.libertadores.map((teams,i)=>leagueStage(`Grupo ${'ABCDEFGH'[i]}`,teams,roundRobin(teams,true),'conmebol'));
    const seeds=orders.map(group=>group[0]);
    const runners=orders.map(group=>group[1]);
    // Representa o sorteio das oitavas com um clube de cada pote.
    for (let i=runners.length-1;i>0;i--) {
      const j=Math.floor(Math.random()*(i+1));
      [runners[i],runners[j]]=[runners[j],runners[i]];
    }
    const twoLeg={legs:2};
    const round=winners('Oitavas',seeds.map((name,i)=>[runners[i],name]),twoLeg);
    const pairAdjacent=names=>names.filter((_,i)=>i%2===0).map((name,i)=>[name,names[2*i+1]]);
    const quarter=winners('Quartas',pairAdjacent(round),twoLeg);
    const semis=winners('Semifinais',pairAdjacent(quarter),twoLeg);
    champion=winners('Final',[semis],{neutral:true,extraTime:true})[0];
  }
  if (id==='champions') {
    const names=[...new Set(formatsData.champions.flat())];
    const order=leagueStage('Fase de liga',names,formatsData.champions,'uefa');
    const playGroups=[[9,10,23,24],[11,12,21,22],[13,14,19,20],[15,16,17,18]];
    const mix = ([a,b]) => Math.random()<.5 ? [a,b] : [b,a];
    const playPairs=playGroups.flatMap(([a,b,c,d])=>mix([c,d]).map((seed,i)=>[order[seed-1],order[(i?b:a)-1]]));
    const twoLeg={legs:2,extraTime:true};
    const qualifiers=winners('Playoffs',playPairs,twoLeg);
    const seeded=[7,5,3,1];
    const roundPairs=seeded.flatMap((seed,i)=>mix([qualifiers[i*2],qualifiers[i*2+1]])
      .map((name,j)=>[name,order[seed+j-1]]));
    const r=winners('Oitavas',roundPairs,twoLeg);
    // Mantém os pares de cabeças de chave em lados opostos do quadro.
    const q=winners('Quartas',[[r[6],r[0]],[r[4],r[2]],[r[7],r[1]],[r[5],r[3]]],twoLeg);
    const finalists=winners('Semifinais',[[q[0],q[1]],[q[2],q[3]]],twoLeg);
    champion=winners('Final',[finalists],{neutral:true,extraTime:true})[0];
  }
  if (id==='clubworld') {
    const group=worldCupGroups.map((teams,i)=>leagueStage(`Grupo ${'ABCDEFGH'[i]}`,teams,roundRobin(teams),'fifa'));
    const pair = (a,b) => [group[a][0],group[b][1]];
    const options={neutral:true,extraTime:true};
    const r=winners('Oitavas',[[0,1],[2,3],[1,0],[3,2],[4,5],[6,7],[7,6],[5,4]].map(([a,b])=>pair(a,b)),options);
    const q=winners('Quartas',[[r[4],r[5]],[r[0],r[1]],[r[2],r[3]],[r[6],r[7]]],options);
    const s=winners('Semifinais',[[q[0],q[1]],[q[2],q[3]]],options);
    champion=winners('Final',[s],options)[0];
  }
  if (id==='intercontinental') {
    const first=winners('Playoff África–Ásia–Pacífico',[['Al Ahli','Auckland City']])[0];
    const cup=winners('Copa África–Ásia–Pacífico',[['Mamelodi Sundowns',first]])[0];
    const derby=winners('Dérbi das Américas · Doha',[['Palmeiras','Toluca']],{neutral:true})[0];
    const challenger=winners('Copa Challenger · Doha',[[cup,derby]],{neutral:true})[0];
    champion=winners('Final · Al Rayyan',[['Paris Saint-Germain',challenger]],{neutral:true,extraTime:true})[0];
  }
  if (id==='estaduais') {
    const uf = document.querySelector('#state-champ-uf')?.value || 'SP';
    const sim = simulateStateChampionship(uf);
    champion = sim.champion;
    promoted = sim.serieDQualifiers;
    awards.push([`Campeonato ${sim.champ.uf}`, `${sim.champ.name} · Vice: ${sim.runnerUp}`]);
    awards.push(['Classificados para a Série D (regra estadual)', sim.serieDQualifiers.length ? sim.serieDQualifiers.join(' · ') : 'Todos os primeiros já possuem divisão nacional']);
    makePhase(`${sim.champ.name} · Fase classificatória`, [], sim.table);
    makePhase('Final Estadual', sim.finalMatch.games);
  }
  return {phases,promoted,relegated,champion,awards};
}


function formatsMarkup(active='c',result=null) {
  const format=competitionFormats[active];
  const selectedUf = document.querySelector('#state-champ-uf')?.value || 'SP';
  const stateSelector = active==='estaduais' && typeof BRAZIL_STATE_CHAMPS !== 'undefined'
    ? `<label style="display:grid;gap:6px;max-width:320px;margin:10px 0 14px">Federação Estadual (27 UF)<select id="state-champ-uf">${BRAZIL_STATE_CHAMPS.map(c=>`<option value="${c.uf}" ${c.uf===selectedUf?'selected':''}>${escapeHtml(c.uf + ' — ' + c.name + ' (' + c.vagasD + ' vagas Série D)')}</option>`).join('')}</select></label>`
    : '';
  const rendered=result ? `<section class="format-result"><div class="panel"><h3>Campeão · ${escapeHtml(result.champion)}</h3>
    ${result.promoted.length ? `<p>${active==='estaduais' ? 'Vagas Série D' : 'Acessos'} · ${escapeHtml(result.promoted.join(' · '))}</p>` : ''}
    ${result.awards.map(([label,name])=>`<p>${escapeHtml(label)} · ${escapeHtml(name)}</p>`).join('')}
    ${result.relegated.length ? `<p>Rebaixados · ${escapeHtml(result.relegated.join(' · '))}</p>` : ''}</div>
    ${result.phases.map(p=>`<details class="panel" ${active==='estaduais'?'open':''}><summary>${escapeHtml(p.label)}${p.matches.length ? ' · ' + p.matches.length + ' jogos' : ''}</summary>
      ${p.standings ? table(['Clube','PTS','V','SG'],p.standings.map(row=>`<tr><td>${escapeHtml(row.name)}</td><td>${row.p}</td><td>${row.w}</td><td>${row.gf-row.ga}</td></tr>`),'Classificação da fase') : ''}
      ${p.matches.length ? `<ul class="clean-list">${p.matches.map(m=>`<li><div class="format-match"><span>${escapeHtml(m.home)}</span><strong>${m.hg} × ${m.ag}</strong><span>${escapeHtml(m.away)}</span></div>${m.note ? `<small class="muted">${escapeHtml(m.note)}</small>` : ''}</li>`).join('')}</ul>` : ''}</details>`).join('')}</section>` : '';
  return `<div class="format-nav">${Object.entries(competitionFormats).map(([id,item])=>
    `<button type="button" class="${id===active?'primary':'secondary'}" data-action="format-select" data-id="${id}">${escapeHtml(item.name)}</button>`).join('')}</div>
    <p class="kicker">${escapeHtml(format.edition)}</p><h3>${escapeHtml(format.name)}</h3>
    <div class="format-stages">${format.stages.map(([a,b])=>`<div class="panel"><strong>${escapeHtml(a)}</strong><span class="muted">${escapeHtml(b)}</span></div>`).join('')}</div>
    ${stateSelector}
    <p>${externalLink(format.source,'Consultar regulamento e edição')}</p>
    <button class="primary" data-action="format-simulate" data-id="${active}">Simular edição</button><small class="muted"> · Resultados independentes da carreira</small>
    ${rendered}`;
}
