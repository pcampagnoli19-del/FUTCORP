"""Busca fichas públicas e salva as revisões consultadas para o gerador visual."""
import json
from pathlib import Path
import re
import time
from urllib.request import Request, urlopen
from urllib.parse import urlencode
from urllib.error import HTTPError

OUT = Path('/tmp/fut-club-revisions')
OUT.mkdir(exist_ok=True)
BASE = 'https://{}.wikipedia.org/w/api.php'
UA = 'FUTCORP/1.0 (football management prototype; public club metadata)'

def request(lang, **params):
    params.update(format='json', formatversion=2)
    req = Request(BASE.format(lang) + '?' + urlencode(params), headers={'User-Agent': UA})
    with urlopen(req, timeout=25) as response:
        return json.load(response)

def read_leagues():
    text = Path('data.js').read_text()
    return json.loads(text.split('const leagues = ', 1)[1].split(';\nconst clubs', 1)[0])

BRA = {'São Paulo':'São Paulo Futebol Clube','Palmeiras':'Sociedade Esportiva Palmeiras',
'Flamengo':'Clube de Regatas do Flamengo','Corinthians':'Sport Club Corinthians Paulista',
'Fluminense':'Fluminense Football Club','Vasco da Gama':'Club de Regatas Vasco da Gama',
'Santos':'Santos Futebol Clube','Santos FC':'Santos Futebol Clube','Grêmio':'Grêmio Foot-Ball Porto Alegrense',
'Internacional':'Sport Club Internacional','Cruzeiro':'Cruzeiro Esporte Clube','Botafogo':'Botafogo de Futebol e Regatas',
'Atlético-MG':'Clube Atlético Mineiro','Atlético Mineiro':'Clube Atlético Mineiro',
'Athletico-PR':'Club Athletico Paranaense','Athletico Paranaense':'Club Athletico Paranaense',
'Bahia':'Esporte Clube Bahia','Vitória':'Esporte Clube Vitória','Red Bull Bragantino':'Red Bull Bragantino',
'Chapecoense':'Associação Chapecoense de Futebol','Remo':'Clube do Remo','Coritiba':'Coritiba Foot Ball Club',
'Mirassol':'Mirassol Futebol Clube','América Mineiro':'América Futebol Clube (Belo Horizonte)',
'Athletic':'Athletic Club (Minas Gerais)','Atlético Goianiense':'Atlético Clube Goianiense',
'Avaí':'Avaí Futebol Clube','Botafogo-SP':'Botafogo Futebol Clube (Ribeirão Preto)',
'CRB':'Clube de Regatas Brasil','Ceará':'Ceará Sporting Club','Criciúma':'Criciúma Esporte Clube',
'Cuiabá':'Cuiabá Esporte Clube','Fortaleza':'Fortaleza Esporte Clube','Goiás':'Goiás Esporte Clube',
'Juventude':'Esporte Clube Juventude','Londrina':'Londrina Esporte Clube','Novorizontino':'Grêmio Novorizontino',
'Náutico':'Clube Náutico Capibaribe','Operário PR':'Operário Ferroviário Esporte Clube',
'Ponte Preta':'Associação Atlética Ponte Preta','Sport':'Sport Club do Recife',
'São Bernardo':'São Bernardo Futebol Clube','Vila Nova':'Vila Nova Futebol Clube'}
ALIASES={'Real Madrid':'Real Madrid CF','Barcelona':'FC Barcelona','Atlético Madrid':'Atlético Madrid',
'Paris Saint-Germain':'Paris Saint-Germain FC','Bayern Munich':'FC Bayern Munich','RB Leipzig':'RB Leipzig',
'Juventus':'Juventus FC','AC Milan':'AC Milan','Inter Milan':'Inter Milan','Napoli':'SSC Napoli',
'Roma':'AS Roma','Benfica':'S.L. Benfica','FC Porto':'FC Porto','Sporting CP':'Sporting CP',
'Braga':'S.C. Braga','River Plate':'Club Atlético River Plate','Boca Juniors':'Boca Juniors',
'Racing Club':'Racing Club de Avellaneda','Independiente':'Club Atlético Independiente',
'Torino':'Torino FC','Como':'Como 1907','Nice':'OGC Nice','Monaco':'AS Monaco FC','Marseille':'Olympique de Marseille',
'Lyon':'Olympique Lyonnais','Lille':'Lille OSC','PSV Eindhoven':'PSV Eindhoven','Ajax Amsterdam':'AFC Ajax',
'Feyenoord Rotterdam':'Feyenoord','Inter Miami CF':'Inter Miami CF','Al Nassr':'Al Nassr FC',
'Tottenham':'Tottenham Hotspur F.C.','Newcastle United':'Newcastle United F.C.',
'Nottingham Forest':'Nottingham Forest F.C.','Wolverhampton Wanderers':'Wolverhampton Wanderers F.C.',
'Brighton':'Brighton & Hove Albion F.C.','Bournemouth':'AFC Bournemouth','Leeds United':'Leeds United F.C.'}
REQUESTS = []
for league in read_leagues():
    if league['id'] not in ('bra','brb','eng','esp','ita','ger','fra','por','arg','ned','usa','roshnsaudileague'):
        continue
    for club in league['clubs']:
        name = club['name']
        if league['id'] in ('bra','brb'):
            REQUESTS.append(('pt', club['id'], BRA.get(name, name + ' Futebol Clube')))
        elif league['id'] == 'eng' or name in ALIASES or club['reputation'] >= 76:
            title = ALIASES.get(name, name + ' F.C.' if league['id'] == 'eng' else name)
            REQUESTS.append(('en', club['id'], title))
(OUT / 'targets.json').write_text(json.dumps(REQUESTS, ensure_ascii=False))
for lang in ('pt','en'):
    titles = list(dict.fromkeys(title for lang_, _, title in REQUESTS if lang_ == lang))
    for start in range(0,len(titles),12):
        target = OUT / f'{lang}-{start}.json'
        if target.exists():
            continue
        try:
            batch = request(lang, action='query', prop='revisions|info', inprop='url', redirects='1', rvprop='content|timestamp', rvslots='main', titles='|'.join(titles[start:start+12]), maxlag='5')
            if 'error' in batch:
                raise RuntimeError(batch['error'])
            target.write_text(json.dumps(batch, ensure_ascii=False))
        except (HTTPError, OSError, RuntimeError) as err:
            print(lang, start, err, flush=True)
        time.sleep(1.3)
print(f'{len(REQUESTS)} fichas procuradas.', flush=True)

# A lista inicial privilegia clubes conhecidos. Completa as fichas das ligas
# que têm país e elenco, reaproveitando inclusive os redirecionamentos anteriores.
expanded = []
for league in read_leagues():
    if league['country'] == 'Catálogo mundial':
        continue
    for club in league['clubs']:
        if club['id'] in {item[1] for item in REQUESTS}:
            continue
        title = ALIASES.get(club['name'],club['name'])
        expanded.append(('en',club['id'],title))
(OUT / 'targets.json').write_text(json.dumps(REQUESTS+expanded,ensure_ascii=False))
for start in range(0,len(expanded),24):
    target=OUT/f'en-{1000+start}.json'
    if target.exists():
        continue
    titles=list(dict.fromkeys(item[2] for item in expanded[start:start+24]))
    try:
        batch=request('en',action='query',prop='revisions|info',inprop='url',redirects='1',
                      rvprop='content|timestamp',rvslots='main',titles='|'.join(titles),maxlag='5')
        if 'error' in batch:
            raise RuntimeError(batch['error'])
        target.write_text(json.dumps(batch,ensure_ascii=False))
    except (HTTPError,OSError,RuntimeError) as err:
        print('Cobertura adicional',start,err,flush=True)
    time.sleep(1.3)
print(f'{len(REQUESTS)+len(expanded)} fichas procuradas ao todo.',flush=True)
