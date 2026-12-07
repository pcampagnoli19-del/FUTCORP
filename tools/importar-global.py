"""Gera os elencos jogáveis, a busca mundial e os históricos reais separados dos saves."""
import argparse
from base64 import b64encode
import csv
import gzip
import json
import math
import re
import statistics
import unicodedata
from collections import defaultdict
from datetime import date, datetime
from zoneinfo import ZoneInfo
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
WIKI = 'https://pt-br.soccerwiki.org'
ESPN = 'https://site.api.espn.com/apis/site/v2/sports/soccer'
FC_SOURCE = 'https://github.com/omja-afk/gaffer/tree/f856a15e61cea0408988603da0b4b96e06fa480f/data/fc27'
AS_OF = date(2026, 12, 6)
LEAGUES = {
    'bra.1': ('bra', 'Brasileirão Série A', 'Brasil', 68, None),
    'bra.2': ('brb', 'Brasileirão Série B', 'Brasil', 59, None),
    'esp.1': ('esp', 'La Liga', 'Espanha', 72, 'laligaeasports'),
    'ita.1': ('ita', 'Serie A', 'Itália', 72, 'serieaenilive'),
    'ger.1': ('ger', 'Bundesliga', 'Alemanha', 71, 'bundesliga'),
    'fra.1': ('fra', 'Ligue 1', 'França', 70, 'ligue1mcdonalds'),
    'por.1': ('por', 'Liga Portugal', 'Portugal', 65, 'ligaportugal'),
    'arg.1': ('arg', 'Liga Profesional', 'Argentina', 63, 'lpf'),
    'ned.1': ('ned', 'Eredivisie', 'Holanda', 65, 'eredivisie'),
    'usa.1': ('usa', 'MLS', 'Estados Unidos e Canadá', 64, 'mls'),
    'mex.1': ('mex', 'Liga MX', 'México', 64, 'ligabbvamx'),
    'tur.1': ('tur', 'Süper Lig', 'Turquia', 64, 'trendyolsuperlig'),
}
POSITION = {'G': 'GOL', 'D': 'DEF', 'M': 'MEI', 'F': 'ATA', 'GK': 'GOL', 'CB': 'DEF',
            'LB': 'DEF', 'RB': 'DEF', 'CDM': 'MEI', 'CM': 'MEI', 'CAM': 'MEI',
            'LM': 'MEI', 'RM': 'MEI', 'ST': 'ATA', 'LW': 'ATA', 'RW': 'ATA'}


def normalized(value):
    text = unicodedata.normalize('NFKD', value.casefold())
    return re.sub(r'[^a-z0-9]', '', text)


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def age_on(birth):
    if not birth:
        return None
    born = date.fromisoformat(birth[:10])
    return AS_OF.year - born.year - ((AS_OF.month, AS_OF.day) < (born.month, born.day))


def score(value):
    return max(35, min(92, round(value)))


def catalogue_grade(value):
    return score(value - max(1, (94 - value) * .17))


def espn_stats(player):
    return {stat['name']: stat['value'] for category in
            player.get('statistics', {}).get('splits', {}).get('categories', [])
            for stat in category['stats']}


def appearance_score(position, stats):
    apps = stats.get('appearances', 0)
    starts = apps - stats.get('subIns', 0)
    effective = max(0, starts) + 0.4 * stats.get('subIns', 0)
    goals, assists = stats.get('totalGoals', 0), stats.get('goalAssists', 0)
    if position == 'GOL':
        production = stats.get('saves', 0) * .32 - stats.get('goalsConceded', 0) * .42
    else:
        production = goals * (1.15 if position == 'ATA' else 1.7) + assists * 1.25
    return effective, production / max(1, effective)


def source(name, stamp, url):
    return {'name': name, 'date': stamp, 'url': url}


def write_js(file, binding, payload, prefix=''):
    data = json.dumps(payload, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
    path = ROOT / file
    temp = path.with_suffix('.tmp')
    temp.write_text(f'{prefix}const {binding} = {data};\n', encoding='utf-8')
    temp.replace(path)


parser = argparse.ArgumentParser(description=__doc__)
for key in ('espn', 'premier', 'meta', 'clubs', 'players', 'wiki', 'historical_players', 'transfers'):
    parser.add_argument(key, type=Path)
parser.add_argument('--fotos-locais', type=Path, help='Retratos PNG ou JPEG nomeados pelo ID do jogador')
args = parser.parse_args()
wiki = read_json(args.wiki)
wiki_players = []
wiki_names = defaultdict(list)
for p in wiki['PlayerData']:
    names = ' '.join((p.get('Forename') or '', (p.get('Surname') or '').title())).strip()
    if names:
        wiki_players.append([p['ID'], names, p.get('ImageURL', '')])
        wiki_names[normalized(names)].append(p)
wiki_clubs = [[p['ID'], p['Name']] for p in wiki['ClubData'] if p.get('Name')]

fc_players = read_json(args.players)
fc_by_club, fc_by_name = defaultdict(list), defaultdict(list)
for row in fc_players['rows']:
    p = dict(zip(fc_players['fields'], row))
    fc_by_club[p['clubId']].append(p)
    for key in {normalized(p['name']), normalized(p['fullName'] or p['name'])}:
        fc_by_name[key].append(p)
fc_clubs = {club['id']: club for club in read_json(args.clubs)['clubs']}
meta = read_json(args.meta)

with gzip.open(args.historical_players, 'rt', encoding='utf-8', newline='') as file:
    players_history = defaultdict(list)
    for p in csv.DictReader(file):
        players_history[normalized(p['name'])].append(p)
history = defaultdict(list)
with gzip.open(args.transfers, 'rt', encoding='utf-8', newline='') as file:
    for row in csv.DictReader(file):
        day, origin, destination = (row[k] for k in ('transfer_date', 'from_club_name', 'to_club_name'))
        if '2000-01-01' <= day <= '2026-07-06' and origin and destination and origin != destination:
            fee = round(float(row['transfer_fee'])) if row['transfer_fee'] else None
            history[row['player_id']].append([day, origin, destination, fee])

leagues, squads, sources, details = [], {}, {}, {}
claimed_espn = set()
owned_catalogue = set()


def identify(name, age, candidates):
    candidates = list(candidates)
    if age is not None:
        candidates = [p for p in candidates if p.get('age') is not None and abs(p['age'] - age) <= 1]
    return candidates[0] if len(candidates) == 1 else None


def add_details(profile, name, club, age, reference=None, legal_name=None):
    names = {normalized(name), normalized(legal_name or name)}
    source_names = {normalized(club)}
    if len(names) == 1 and ' ' not in name:
        source_names = {normalized(club), normalized(club + ' Futebol Clube'), normalized(club + ' FC')}
    candidates = {p['player_id']: p for key in names for p in players_history[key]}
    matches = [p for p in candidates.values() if age is None or
               (age_on(p['date_of_birth']) is not None and abs(age_on(p['date_of_birth']) - age) <= 1)]
    if ' ' not in name and not legal_name:
        matches = [p for p in matches if normalized(p['current_club_name']) in source_names]
    if len(matches) > 1:
        matches = [p for p in matches if normalized(p['current_club_name']) in source_names]
    tm = matches[0] if len(matches) == 1 else None
    same_name = {p['ID']: p for key in names for p in wiki_names[key]}
    sw = next(iter(same_name.values())) if len(same_name) == 1 and (' ' in name or legal_name) else None
    attributes = {}
    if tm:
        attributes['tmUrl'] = tm['url']
        attributes['history'] = sorted({tuple(move) for move in history[tm['player_id']]}, key=lambda move: move[0], reverse=True)
        if tm['image_url'].startswith('https://') and 'default' not in tm['image_url']:
            attributes['photo'] = tm['image_url']
    if sw:
        attributes['wikiId'] = sw['ID']
        attributes.setdefault('photo', sw.get('ImageURL'))
    if reference:
        attributes.setdefault('photo', f"https://ratings-images-prod.pulse.ea.com/FC25/full/player-portraits/p{reference['id']}.png")
    if attributes:
        details[profile['id']] = attributes
    if reference:
        owned_catalogue.add(reference['id'])


def make_club(league, code, name, reputation, primary='39528a', secondary='ffffff'):
    return {'id': f'{league}-{code}', 'leagueId': league, 'code': code, 'name': name,
            'reputation': round(reputation), 'primary': f'#{primary}', 'secondary': f'#{secondary}'}


premier = json.loads(args.premier.read_text().removeprefix('const realRosters = ').strip().removesuffix(';'))
previous = (ROOT / 'data.js').read_text()
premier_rows = re.search(r"\['eng','Premier League','Inglaterra',`([^\x60]+)`\]", previous)
if premier_rows:
    rows = [line.split('|') for line in premier_rows[1].strip().splitlines()]
else:
    previous_obj = json.loads(previous.split('const leagues = ', 1)[1].split(';\nconst clubs', 1)[0])
    rows = [(c['name'], c['code'], c['reputation'], c['primary'][1:], c['secondary'][1:])
            for c in next(l for l in previous_obj if l['id'] == 'eng')['clubs']]
eng = {'id': 'eng', 'name': 'Premier League', 'country': 'Inglaterra', 'clubs': []}
leagues.append(eng)
sources['eng'] = source('Fantasy Premier League', '2026-12-05', premier['source'])
for name, code, rep, primary, secondary in rows:
    club = make_club('eng', code, name, float(rep), primary, secondary)
    eng['clubs'].append(club)
    members = premier['squads'][club['id']]['players']
    for player in members:
        reference = identify(player['name'], None, fc_by_name[normalized(player['name'])])
        # A forma FPL modifica uma referência individual sem premiar excessivamente amostras curtas.
        baseline = catalogue_grade(reference['ovr']) if reference else 64
        maximum_boost = 1 if baseline >= 86 else 4
        player['overall'] = score(baseline + max(-4, min(maximum_boost, (player['overall'] - 75) * .32)))
        add_details(player, player['name'], name, None, reference)
    squads[club['id']] = {'players': members}

for code, (key, name, country, anchor, fallback_league) in LEAGUES.items():
    league = {'id': key, 'name': name, 'country': country, 'clubs': []}
    listing = read_json(args.espn / f'{code}.json')['sports'][0]['leagues'][0]['teams']
    pending = []
    used_codes = set()
    for entry in listing:
        team = entry['team']
        id_ = team['id']
        data = read_json(args.espn / f'{code}-{id_}.json')
        club_code = 'SAO' if id_ == '2026' else team['abbreviation']
        if club_code in used_codes:
            club_code = f'{club_code}-{id_}'
        used_codes.add(club_code)
        color = team.get('color', '')
        alternate = team.get('alternateColor', '')
        club = make_club(key, club_code, team['displayName'], anchor + 8,
                         color if re.fullmatch(r'[\da-f]{6}', color, re.I) else '39528a',
                         alternate if re.fullmatch(r'[\da-f]{6}', alternate, re.I) else 'ffffff')
        current = [
            p for p in data['athletes'] if p.get('position', {}).get('abbreviation') in POSITION
            and p.get('status', {}).get('type', 'active') == 'active'
            and (not p.get('defaultTeam') or re.search(r'/teams/' + id_ + r'(?:\?|$)', p['defaultTeam'].get('$ref', '')))
        ]
        stamp = datetime.fromisoformat(data['timestamp']).astimezone(ZoneInfo('America/Sao_Paulo')).date()
        pending.append((club, current, stamp.isoformat()))
    production = defaultdict(list)
    for _, members, _ in pending:
        for p in members:
            position = POSITION[p['position']['abbreviation']]
            sample, rate = appearance_score(position, espn_stats(p))
            if sample >= 5:
                production[position].append(rate)
    benchmark = {pos: statistics.median(values) for pos, values in production.items()}
    for club, members, stamp in pending:
        roster = []
        for p in members:
            if p['id'] in claimed_espn:
                continue
            position = POSITION[p['position']['abbreviation']]
            age = p.get('age')
            legal = p.get('fullName') or p['displayName']
            reference = identify(legal, age, fc_by_name[normalized(legal)]) if ' ' in legal else None
            if reference is None and ' ' in p['displayName']:
                reference = identify(p['displayName'], age, fc_by_name[normalized(p['displayName'])])
            if reference and reference['id'] in owned_catalogue:
                continue
            stats = espn_stats(p)
            sample, rate = appearance_score(position, stats)
            baseline = catalogue_grade(reference['ovr']) if reference else anchor - 6 + 10 * (1 - math.exp(-sample / 10))
            form = (rate - benchmark.get(position, 0)) * 12 * sample / (sample + 10)
            # DEF tem menos ações registradas pela ESPN; não use gols como principal sinal.
            adjustment_limit = 1 if baseline >= 86 else 2 if position == 'DEF' else 4
            overall = score(baseline + max(-adjustment_limit, min(adjustment_limit, form)))
            profile = {'id': 'espn-' + p['id'], 'name': p['displayName'], 'age': age,
                       'position': position, 'overall': overall, 'provisional': sample < 5}
            add_details(profile, p['displayName'], club['name'], age, reference, legal)
            if stats.get('appearances'):
                details.setdefault(profile['id'], {})['production'] = [
                    round(stats['appearances']), round(stats.get('totalGoals', 0)),
                    round(stats.get('goalAssists', 0)), round(stats.get('saves', 0))]
            claimed_espn.add(p['id'])
            roster.append(profile)
        if len(roster) >= 11 and any(p['position'] == 'GOL' for p in roster):
            club['reputation'] = round(max(anchor + 5, statistics.mean(sorted((p['overall'] for p in roster), reverse=True)[:11]) + 7))
            league['clubs'].append(club)
            squads[club['id']] = {'players': roster}
    if len(league['clubs']) != len(listing):
        print(f'{code}: {len(league["clubs"])}/{len(listing)} elencos com cobertura mínima')
    if league['clubs']:
        sources[key] = source('ESPN · temporada 2026', max(row[2] for row in pending), f'https://www.espn.com.br/futebol/liga/_/nome/{code}')
        leagues.append(league)

replaced = {'premierleague'} | {entry[4] for entry in LEAGUES.values() if entry[4]}
excluded = replaced | {'ligadobrasil'}
for source_league in meta['leagues']:
    code = source_league['id']
    if code in excluded:
        continue
    # A base não cobre todos os clubes de algumas competições; esses recortes são indicados na interface.
    league = {'id': code, 'name': source_league['name'], 'country': 'Catálogo mundial', 'clubs': []}
    for club_id in source_league['clubs']:
        c = fc_clubs[club_id]
        roster = []
        for p in fc_by_club[club_id]:
            if p['id'] in owned_catalogue:
                continue
            name = p['fullName'] or p['name']
            profile = {'id': 'cat-' + str(p['id']), 'name': name, 'age': p['age'],
                       'position': POSITION[p['pos']], 'overall': catalogue_grade(p['ovr']), 'provisional': True}
            roster.append(profile)
        if len(roster) >= 11 and any(p['position'] == 'GOL' for p in roster):
            club = make_club(code, club_id, c['name'], c['rep'])
            short = ''.join(char for char in c['name'].upper() if char.isalnum())[:3]
            club['code'] = short
            league['clubs'].append(club)
            squads[club['id']] = {'players': roster}
            for profile, p in zip(roster, (p for p in fc_by_club[club_id] if p['id'] not in owned_catalogue)):
                add_details(profile, profile['name'], c['name'], profile['age'], p)
    if league['clubs']:
        leagues.append(league)
        sources[code] = source('Catálogo FC 27 · estimativas e cobertura variável', '2026-12-06', FC_SOURCE)

profiles = [p for squad in squads.values() for p in squad['players']]
club_ids = [club['id'] for league in leagues for club in league['clubs']]
if len(club_ids) != len(squads) or set(club_ids) != set(squads):
    raise ValueError('IDs de clubes repetidos ou sem elenco')
if len({p['id'] for p in profiles}) != len(profiles):
    raise ValueError('IDs de atletas repetidos na base jogável')
if args.fotos_locais:
    for path in args.fotos_locais.iterdir():
        if path.stem not in details or path.suffix not in ('.jpg', '.jpeg', '.png'):
            continue
        image = path.read_bytes()
        kind = 'png' if path.suffix == '.png' else 'jpeg'
        signature = b'\x89PNG\r\n\x1a\n' if kind == 'png' else b'\xff\xd8'
        if not image.startswith(signature) or len(image) > 500_000:
            raise ValueError(f'Retrato local inválido: {path}')
        details[path.stem]['embeddedPhoto'] = f'data:image/{kind};base64,' + b64encode(image).decode('ascii')
comment = '// Dados gerados por tools/importar-global.py.\n'
write_js('data.js', 'leagues', leagues, comment)
with (ROOT / 'data.js').open('a', encoding='utf-8') as file:
    file.write('const clubs = leagues.flatMap(league => league.clubs);\n')
write_js('rosters.js', 'realRosters', {'asOf': str(AS_OF), 'sources': sources, 'squads': squads}, comment)
write_js('catalog.js', 'worldCatalog', {'players': wiki_players, 'clubs': wiki_clubs, 'details': details}, comment)
print(f'{len(profiles)} atletas jogáveis, {len(squads)} clubes, {len(leagues)} ligas e recortes.')
print(f'{len(wiki_players)} perfis e {len(wiki_clubs)} clubes no catálogo; {sum(bool(p.get("history")) for p in details.values())} atletas jogáveis com histórico real.')
