"""Compila geografia, identidades e fichas verificáveis para a interface offline."""
import argparse
import base64
import hashlib
import io
import json
import re
import unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import quote, urlencode
from urllib.request import Request, urlopen

from PIL import Image

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--exportar-clubes', type=Path)
args = parser.parse_args()
ROOT = Path(__file__).resolve().parents[1]
CACHE = Path('/tmp/fut-club-revisions')
ESPN = 'https://a.espncdn.com/i'
WIKI_UA = 'FUTCORP/1.0 (football club information prototype)'
CLUB_ALIAS = {
    'saopaulo': 'saopaulofc', 'flamengo': 'crflamengo', 'atleticomg': 'atleticomineiro',
    'atleticopr': 'athleticoparanaense', 'spurs': 'tottenhamhotspur',
    'manutd': 'manchesterunited', 'stadebrestois29': 'brest', 'bragantino': 'redbullbragantino',
}
GEO = {
    'eng':'GBR','bra':'BRA','brb':'BRA','esp':'ESP','ita':'ITA','ger':'DEU','fra':'FRA','por':'PRT',
    'arg':'ARG','ned':'NLD','usa':'USA','mex':'MEX','tur':'TUR','roshnsaudileague':'SAU',
    'eflchampionship':'GBR','1aproleague':'BEL','laligahypermotion':'ESP','bundesliga2':'DEU',
    'bracksuperleague':'CHE','seriebkt':'ITA','superliga':'DNK','metropolitandivision':'ARG',
    'ligue2bkt':'FRA','ekstraklasa':'POL','obundesliga':'AUT','scottishpremiership':'GBR',
    'allsvenskan':'SWE','csl':'CHN','kleague1':'KOR','eliteserien':'NOR','isuzuutealeague':'AUS',
    'eflleagueone':'GBR','3liga':'DEU','eflleaguetwo':'GBR','hellasliga':'GRC','ceskaliga':'CZE',
    'ukrayinaliha':'UKR','ligacolombia':'COL','ligabulgaria':'BGR','unitedemiratesleague':'ARE',
    'ligahrvatska':'HRV','magyarliga':'HUN','ligaazerbaijan':'AZE','ligacyprus':'CYP',
    'thailandleague':'THA','finnliiga':'FIN','sseairtricitymenspremierdivision':'IRL','isl':'IND',
}
ESPN_KEYS = {'eng':'eng.1','bra':'bra.1','brb':'bra.2','esp':'esp.1','ita':'ita.1',
             'ger':'ger.1','fra':'fra.1','por':'por.1','arg':'arg.1','ned':'ned.1','usa':'usa.1',
             'mex':'mex.1','tur':'tur.1'}
LEAGUE_LOGO = {'eng':'23','bra':'85','brb':'2299','esp':'15','ita':'12','ger':'10',
               'fra':'9','por':'14','arg':'1','ned':'11','usa':'19','mex':'22','tur':'18'}


def normalized(value):
    return re.sub('[^a-z0-9]', '', unicodedata.normalize('NFKD', value.lower()))


def load(path):
    return json.loads(Path(path).read_text())


def fetch(url):
    with urlopen(Request(url, headers={'User-Agent': WIKI_UA}), timeout=10) as response:
        return response.read()


def summary(lang, title):
    key = CACHE / ('summary-' + lang + '-' + normalized(title)[:80] + '.json')
    if not key.exists():
        try:
            key.write_bytes(fetch(f'https://{lang}.wikipedia.org/api/rest_v1/page/summary/' + quote(title.replace(' ', '_'), safe='')))
        except OSError:
            return {}
    try:
        return load(key)
    except ValueError:
        return {}


def media(url, maxsize):
    if not url:
        return None
    try:
        key = CACHE / ('image-' + hashlib.sha1(url.encode()).hexdigest())
        if not key.exists():
            key.write_bytes(fetch(url))
        image = Image.open(key).convert('RGBA')
        image.thumbnail(maxsize)
        buffer = io.BytesIO()
        image.save(buffer, 'WEBP', quality=78)
        return 'data:image/webp;base64,' + base64.b64encode(buffer.getvalue()).decode()
    except (OSError, ValueError):
        return None


def links(value):
    return [item.split('|')[0].strip() for item in re.findall(r'\[\[([^]]+)\]\]', value)]


def clean(text):
    text = re.sub(r'<ref\b[^>]*(?:/>|>.*?</ref>)', '', text, flags=re.I)
    text = re.sub(r'<!--.*?-->', '', text)
    text = re.sub(r'\[\[([^]]+)\]\]', lambda m: m[1].split('|')[-1], text)
    text = re.sub(r'\{\{[^{}]*\}\}', '', text)
    text = re.sub(r'<[^>]+>', '', text)
    return re.sub(r"\s+", ' ', text.replace("'''", '').replace("''", '')).strip(' ,;–-')


def facts(raw, lang, page):
    box = re.search(r'\{\{\s*(?:Infobox football club|Info/Futebol|Info/Clube de futebol|Infobox association football club)\b', raw, flags=re.I)
    if box is None:
        return {}
    start = box.start()
    end = re.search(r'^}}\s*$', raw[start:], re.M)
    segment = raw[start:start + end.start()] if end else raw[start:start+6000]
    fields = {match[0].lower().strip(): match[1].strip() for match in re.findall(r'^\|\s*([^=\n]+?)\s*=([^\n]*)', segment, re.M)}
    venue = next((fields[k] for k in ('estádio','estadio','stadium','ground') if fields.get(k)), '')
    capacity = re.sub(r'\D','',clean(fields.get('capacity') or fields.get('capacidade') or ''))[:6]
    info = {'source': page.get('fullurl'), 'revision': page.get('revisions',[{}])[0].get('timestamp','')[:10], 'staff':[], 'honours':[]}
    if clean(venue):
        info['stadium'] = {'name':clean(venue), 'article':next(iter(links(venue)), clean(venue)), 'capacity':int(capacity) if capacity else None}
    field_roles = {
        'presidente':'Presidente','chairman':'Presidência do conselho','chairperson':'Presidência do conselho',
        'manager':'Treinador','coach':'Treinador','treinador':'Treinador','técnico':'Treinador',
        'owner':'Proprietário','proprietário':'Proprietário','ceo':'CEO','diretor':'Diretor',
        'sporting director':'Diretor de futebol','president':'Presidente','director':'Diretor',
    }
    seen = set()
    for key, role in field_roles.items():
        value = fields.get(key, '')
        value_links = links(re.sub(r'<ref.*','',value))
        candidates = [(name,name) for name in value_links] if value_links else [(clean(value),None)]
        for name, article in candidates:
            if not name or len(name)>75 or (role,name) in seen or (role=='Treinador' and name.casefold() in ('vago','vacant','tba','none')):
                continue
            info['staff'].append({'role':role,'name':name,'article':article})
            seen.add((role,name))
    staff = re.search(r'^={2,4}\s*(?:First.team staff|Current staff|Coaching staff|Comissão técnica|Diretoria|Staff)\s*={2,4}.*?\n(.*?)(?=^={2,4}[^=]|\Z)', raw, re.M|re.S|re.I)
    if staff:
        for line in staff[1].split('\n'):
            result = re.search(r'\b(Chief executive officer|Chief executive|Sporting director|Technical director|Director of football|Director of football operations|Assistant coach|Assistant manager|Club doctor|Team doctor|Head of medical services|Head of performance|Goalkeeping coach|CEO|Diretor executivo de futebol|Diretor de futebol|Gerente de futebol|Médico|Preparador físico|Auxiliar técnico|Treinador de goleiros)\b\s*(?:\|\||\s*[:–]\s*)(.*)', line, re.I)
            if result and clean(result[2]):
                name = clean(result[2]).strip(' |')
                if len(name) <= 75 and not any(p['name']==name and p['role']==result[1] for p in info['staff']):
                    info['staff'].append({'role': result[1], 'name': name, 'article':next(iter(links(result[2])),None)})
    roles = r'(?:chief executive(?: officer)?|CEO|(?:assistant )?sporting director|technical director|director of football(?: operations| development)?|football coordinator|head of football operations|club doctors?|team doctors?|medical director(?: physiotherapy)?|(?:first.team )?(?:assistant (?:coach|manager)|goalkeeping coach|physiotherapists?)|head of (?:medical services|physical performance|performance|rehabilitation)|fitness coach|diretor(?: executivo)? de futebol|gerente de futebol|preparador físico|auxiliar técnico|médicos?)'
    sourced_rows = []
    for role, value in re.findall(r'^\|\s*([^|\n]+?)\|\|\s*([^\n]+)',raw,re.M):
        sourced_rows.append((role,value))
    for role, value in re.findall(r'^\|\s*([^\n]+?)\n\|\s*([^\n]+)',raw,re.M):
        sourced_rows.append((role,value))
    for role, value in re.findall(r'^\*\s*([^:\n]{2,55}):\s*([^\n]+)',raw,re.M):
        sourced_rows.append((role,value))
    for line in re.findall(r'^\{\{Fb cs staff[^\n]+',raw,re.M|re.I):
        entry = re.search(r'\|p\s*=\s*([^|]+)\|s\s*=\s*(.*)}}\s*$',line,re.I)
        if entry:
            sourced_rows.append((entry[1],entry[2]))
    for role, value in sourced_rows:
        role = clean(role).strip('| ')
        if not re.fullmatch(roles,role,re.I):
            continue
        for value_part in re.split(r'<br\s*/?>',value,flags=re.I):
            value_part = re.sub(r'<ref.*','',value_part,flags=re.I)
            name = clean(value_part).strip('| ')
            if not re.fullmatch(r"[\wÀ-ÖØ-öø-ÿ.'’()\- ]{4,65}",name) or len(name.split())>7:
                continue
            if not name[0].isupper() or name.casefold() in ('vago','vacant','tba','none','not appointed','unknown'):
                continue
            if any(normalized(p['name'])==normalized(name) and normalized(p['role'])==normalized(role) for p in info['staff']):
                continue
            info['staff'].append({'role':role,'name':name,'article':next(iter(links(value_part)),None)})
    section = re.search(r'^==\s*(?:Honou?rs|Títulos|Palmarés)\s*==[^\n]*\n(.*?)(?=^==[^=]|\Z)',raw,re.M|re.S|re.I)
    if section:
        current = ''
        for line in section[1].split('\n'):
            if re.match(r'^\*[^*:#]',line):
                current = next(iter(links(line)), '') or clean(line.lstrip('*'))
            if re.search(r'\b(?:Winners?|Campe(?:ão|ões)|Vencedores?)\b',line,re.I):
                name = current[:90].strip(' :')
                if name and not name.isdigit() and len(name)>2:
                    years = re.findall(r'(?<!\d)(?:18|19|20)\d{2}(?:[–-]\d{2})?(?!\d)',clean(line))
                    if years:
                        info['honours'].append({'name':name,'years':list(dict.fromkeys(years))})
    return info


pages = {}
for file in CACHE.glob('??-[0-9]*.json'):
    lang = file.name[:2]
    batch = load(file).get('query',{})
    for page in batch.get('pages',[]):
        pages[lang, page.get('title')] = page
    for item in batch.get('redirects',[]):
        if (lang,item['to']) in pages:
            pages[lang,item['from']] = pages[lang,item['to']]
    for item in batch.get('normalized',[]):
        if (lang,item['to']) in pages:
            pages[lang,item['from']] = pages[lang,item['to']]
records = {}
for lang, club_id, title in load(CACHE / 'targets.json'):
    page = pages.get((lang,title),{})
    content = page.get('revisions',[{}])[0].get('slots',{}).get('main',{}).get('content','')
    info = facts(content,lang,page)
    if info:
        info['lang'] = lang
        records[club_id] = info
if 'bra-SAO' in records:
    sao_official = 'https://www.saopaulofc.net/diretoria/'
    records['bra-SAO']['staff'].extend(
        {'role':role,'name':name,'source':sao_official} for role,name in [
            ('Diretor executivo de finanças','Sergio Augusto Fonseca Pimenta'),
            ('Diretora executiva do jurídico','Érica Duarte'),
            ('Diretor executivo de ESG, riscos e compliance','Roberto Soares Armelin'),
            ('Diretor executivo de infraestrutura','Eduardo Rebouças Monteiro'),
            ('Diretor executivo de comunicação','Felipe Espindola'),
            ('Diretor executivo de marketing','André Marques Nunes Gonçalves'),
        ])
    records['bra-SAO']['honours'] = [
        {'name':'Copa Libertadores','years':['1992','1993','2005']},
        {'name':'Copa Intercontinental','years':['1992','1993']},
        {'name':'Mundial de Clubes da FIFA','years':['2005']},
        {'name':'Brasileirão Série A','years':['1977','1986','1991','2006','2007','2008']},
        {'name':'Copa do Brasil','years':['2023']},
        {'name':'Copa Sul-Americana','years':['2012']},
        {'name':'Supercopa Rei','years':['2024']},
        {'name':'Recopa Sul-Americana','years':['1993','1994']},
        {'name':'Supercopa Libertadores','years':['1993']},
        {'name':'Copa CONMEBOL','years':['1994']},
        {'name':'Copa Master da CONMEBOL','years':['1996']},
        {'name':'Campeonato Paulista','years':['1931','1943','1945','1946','1948','1949','1953','1957','1970','1971','1975','1980','1981','1985','1987','1989','1991','1992','1998','2000','2005','2021']},
    ]
leagues = json.loads((ROOT / 'data.js').read_text().split('const leagues = ',1)[1].split(';\nconst clubs',1)[0])
crests = {}
for league in leagues:
    code = ESPN_KEYS.get(league['id'])
    if not code or not (Path('/tmp/fut-espn') / f'{code}.json').exists():
        continue
    listing = load(Path('/tmp/fut-espn') / f'{code}.json')['sports'][0]['leagues'][0]['teams']
    names = {normalized(item['team']['displayName']): item['team'] for item in listing}
    by_code = {item['team']['abbreviation']: item['team'] for item in listing}
    for club in league['clubs']:
        team = names.get(normalized(club['name'])) or by_code.get(club['code'])
        if team and team.get('logos'):
            crests[club['id']] = team['logos'][0]['href']
club_assets = {c['id']:c for c in load('/tmp/fut-world-clubs.json')['clubs']}
def club_key(value):
    return CLUB_ALIAS.get(normalized(value), normalized(value))
remaining_names = {club_key(c['name']):c for c in club_assets.values()}
for league in leagues:
    for c in league['clubs']:
        asset = club_assets.get(c['id'].removeprefix(league['id']+'-')) or remaining_names.get(club_key(c['name']))
        if asset and asset.get('crest'):
            crests.setdefault(c['id'], asset['crest'])

world = []
for feature in load('/tmp/fut-map-simple.json')['features']:
    p = feature['properties']
    iso = p['ISO_A3'] if p['ISO_A3'] != '-99' else p['ADM0_A3']
    if iso in ('ATA',):
        continue
    geom = feature['geometry']
    parts = geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]
    polygons = [[[round(x,2),round(y,2)] for x,y in part[0]] for part in parts]
    world.append([iso, p.get('NAME_PT') or p['ADMIN'], polygons])

priority = ['bra-SAO','eng-ARS','esp-MAD','bra-FLA','bra-PAL','bra-COR','eng-LIV','eng-MCI','esp-BAR','ger-BAY','fra-PSG','por-BEN']
def enrich(club_id):
    info = records.get(club_id)
    if not info:
        return
    lang = info['lang']
    if venue := info.get('stadium'):
        if club_id in priority:
            page = summary(lang,venue['article'])
            img = page.get('thumbnail',{}).get('source')
            venue['image'] = media(img,(800,460))
            venue['imageUrl'] = img
            venue['imageSource'] = page.get('content_urls',{}).get('desktop',{}).get('page')
    for member in info['staff']:
        if club_id in priority and member.get('article'):
            page = summary(lang,member['article'])
            member['image'] = media(page.get('thumbnail',{}).get('source'),(112,112))
            member['profile'] = page.get('content_urls',{}).get('desktop',{}).get('page')
with ThreadPoolExecutor(max_workers=4) as pool:
    list(pool.map(enrich,priority))
local_crests = {}
preferred_clubs = [c['id'] for l in leagues if l['id'] in ('bra','brb','eng') for c in l['clubs']]
def embed_crest(id):
    return id, media(crests.get(id),(68,68))
with ThreadPoolExecutor(max_workers=6) as pool:
    local_crests.update((key,img) for key,img in pool.map(embed_crest, preferred_clubs) if img)
logo_url = {key:f'{ESPN}/leaguelogos/soccer/500/{id}.png' for key,id in LEAGUE_LOGO.items()}
with ThreadPoolExecutor(max_workers=4) as pool:
    league_local = dict(pool.map(lambda item:(item[0],media(item[1],(62,62))),logo_url.items()))
hero = media('https://commons.wikimedia.org/wiki/Special:FilePath/Est%C3%A1dio_do_Morumbi.jpg?width=960',(960,680))
crest_sources = crests.copy()
crests.update(local_crests)
files = {
    'libertadores':'Taca-libertadores-2021-exibicao-palmeiras.jpg',
    'intercontinental':'Trofeo Copa Intercontinental 1960-2004.png',
    'clubworld':'2000 FIFA Club World Championship Trophy.png',
    'ucl':'UEFA Champions League Trophy - cropped.JPG',
    'brazil':'BrasileiraoA2014-.png',
    'copabrasil':'12.11.2025 - Troféu Copa do Brasil - Flamengo.jpg',
}
def trophy(entry):
    ident,title=entry
    path=quote(title.replace(' ','_'),safe='')
    return ident,{'source':'https://commons.wikimedia.org/wiki/File:'+path,
                  'image':media('https://commons.wikimedia.org/wiki/Special:FilePath/'+path+'?width=330',(105,128))}
with ThreadPoolExecutor(max_workers=3) as pool:
    trophies = dict(pool.map(trophy,files.items()))
coaches = [[p['ID'],' '.join((p.get('Forename') or '',(p.get('Surname') or '').title())).strip(),p.get('ImageURL')]
           for p in load('/tmp/fut-managers.json')['ManagerData']]
from collections import defaultdict
coach_matches = defaultdict(list)
for id,name,image in coaches:
    if image:
        coach_matches[normalized(name)].append((id,image))
for info in records.values():
    for person in info['staff']:
        if person['role'].lower() not in ('treinador','coach','manager'):
            continue
        matches = coach_matches[normalized(person['name'])]
        if len(matches)==1:
            id,image = matches[0]
            if not person.get('image'):
                person['image'] = image
            person.setdefault('profile',f'https://pt-br.soccerwiki.org/football-manager.php?mid={id}')
former = [
    {'name':'Txiki Begiristain','role':'Diretor de futebol','formerClub':'Manchester City','source':'https://en.wikipedia.org/wiki/Txiki_Begiristain'},
    {'name':'Les Ferdinand','role':'Diretor de futebol','formerClub':'Queens Park Rangers','source':'https://en.wikipedia.org/wiki/Les_Ferdinand'},
]
payload = {'former':former,'trophies':trophies,'coaches':coaches,'geography':GEO,'world':world,'clubs':records,'crests':crests,'leagueLogos':{k:league_local.get(k) or u for k,u in logo_url.items()},
           'hero':hero,'heroCredit':'https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Morumbi.jpg'}
(ROOT / 'clubhouse.js').write_text('const clubhouse = '+json.dumps(payload,ensure_ascii=False,separators=(',',':')).replace('<',r'\u003c')+';\n')
if args.exportar_clubes:
    exported = {
        'clubes': [
            {'id':club['id'],'nome':club['name'],'competicao':league['name'],
             'escudo':crest_sources.get(club['id']),'ficha':records.get(club['id'])}
            for league in leagues for club in league['clubs']
        ],
        'escudosCompeticoes': logo_url,
        'trofeus': {id:{'fonte':v['source'],'imagem':v['image']} for id,v in trophies.items()},
        'catalogoTreinadores': [{'id':id,'nome':name,'foto':image,
                               'perfil':f'https://pt-br.soccerwiki.org/football-manager.php?mid={id}'}
                              for id,name,image in coaches],
        'ultimosVinculosEncerrados':former,
    }
    args.exportar_clubes.write_text(json.dumps(exported,ensure_ascii=False,indent=2),encoding='utf-8')
print(f'{len(records)} clubes com ficha, {sum(len(p["staff"]) for p in records.values())} atribuições, {sum(bool(p.get("stadium")) for p in records.values())} estádios, {len(crests)} escudos.',flush=True)
