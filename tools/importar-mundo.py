"""Monta a base multiliga a partir dos arquivos públicos descritos em ELENCOS.md."""
import argparse
import csv
from colorsys import hls_to_rgb
import json
import re
import unicodedata
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GAFFER = 'https://github.com/omja-afk/gaffer/tree/f856a15e61cea0408988603da0b4b96e06fa480f/data/fc27'
BRASIM = 'https://github.com/glauber-molinari/BRASIM26/blob/f3babf077cea3dd53d8817377297960a4793314e/players.json'
SOFASCORE = 'https://github.com/wiUl/scrapping-brasileirao-sofascore/blob/3e07c4bacf4790bfd3f1b6e4cf205ff080d1a37d/data/brasileirao_2026_player_stats.csv'
LEAGUES = {
    'laligaeasports': ('esp', 'La Liga', 'Espanha', ('cf2946', 'ffffff')),
    'serieaenilive': ('ita', 'Serie A', 'Itália', ('245bb2', 'ffffff')),
    'bundesliga': ('ger', 'Bundesliga', 'Alemanha', ('d1213e', 'ffffff')),
    'ligue1mcdonalds': ('fra', 'Ligue 1', 'França', ('3158ae', 'ffffff')),
    'ligaportugal': ('por', 'Liga Portugal', 'Portugal', ('228552', 'ffffff')),
    'lpf': ('arg', 'Liga Profesional', 'Argentina', ('348cc4', 'ffffff')),
}
BRA_CLUBS = {
    'athleticopr': ('CAP', 78), 'atleticomineiro': ('CAM', 85), 'bahia': ('BAH', 77),
    'botafogo': ('BOT', 85), 'chapecoense': ('CHA', 66), 'corinthians': ('COR', 82),
    'coritiba': ('CFC', 71), 'cruzeiro': ('CRU', 81), 'flamengo': ('FLA', 90),
    'fluminense': ('FLU', 83), 'gremio': ('GRE', 82), 'internacional': ('INT', 84),
    'mirassol': ('MIR', 71), 'palmeiras': ('PAL', 90), 'redbullbragantino': ('RBB', 74),
    'remo': ('REM', 65), 'santos': ('SAN', 81), 'saopaulo': ('SAO', 85),
    'vascodagama': ('VAS', 77), 'vitoria': ('VIT', 70),
}
BRA_COLORS = {
    'CAP': ('cc1428','171717'), 'CAM': ('252525','ffffff'), 'BAH': ('1559ad','e72939'),
    'BOT': ('252525','ffffff'), 'CHA': ('22884e','ffffff'), 'COR': ('252525','ffffff'),
    'CFC': ('1e7449','ffffff'), 'CRU': ('155aba','ffffff'), 'FLA': ('d92337','171717'),
    'FLU': ('8d2546','1d694c'), 'GRE': ('258dce','252525'), 'INT': ('d62439','ffffff'),
    'MIR': ('edc82a','258347'), 'PAL': ('127450','ffffff'), 'RBB': ('d81938','ffffff'),
    'REM': ('1c3057','ffffff'), 'SAN': ('252525','ffffff'), 'SAO': ('e22739','1b1b1b'),
    'VAS': ('222222','ffffff'), 'VIT': ('d42634','222222'),
}
POSITION = {
    'GK': 'GOL', 'DF': 'DEF', 'MF': 'MEI', 'FW': 'ATA',
    'CB': 'DEF', 'LB': 'DEF', 'RB': 'DEF', 'LWB': 'DEF', 'RWB': 'DEF',
    'CDM': 'MEI', 'CM': 'MEI', 'CAM': 'MEI', 'LM': 'MEI', 'RM': 'MEI',
    'ST': 'ATA', 'CF': 'ATA', 'LW': 'ATA', 'RW': 'ATA',
}


def normalize(value):
    return re.sub('[^a-z0-9]', '', unicodedata.normalize('NFKD', value.lower()))


def code_for(name, used):
    words = re.findall(r'[A-Z]+', unicodedata.normalize('NFKD', name.upper()))
    compact = ''.join(words)
    initials = ''.join(word[0] for word in words)
    options = [compact[:3], (initials + compact)[:3], compact[-3:]]
    code = next((item for item in options if item and item not in used), None)
    if code is None:
        code = next(f'{compact[:3]}{n}' for n in range(2, 100) if f'{compact[:3]}{n}' not in used)
    used.add(code)
    return code


def color_hex(hsl):
    if re.fullmatch(r'#[0-9a-fA-F]{6}', hsl):
        return hsl[1:]
    hue, saturation, lightness = map(float, re.findall(r'[\d.]+', hsl))
    red, green, blue = hls_to_rgb((hue % 360) / 360, lightness / 100, saturation / 100)
    return ''.join(f'{round(channel * 255):02x}' for channel in (red, green, blue))


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def js_value(path, prefix):
    return json.loads(path.read_text(encoding='utf-8').removeprefix(prefix).strip().removesuffix(';'))


parser = argparse.ArgumentParser(description=__doc__)
for option in ('premier', 'premier_clubs', 'meta', 'clubs', 'players', 'brasil', 'producao'):
    parser.add_argument(option, type=Path)
args = parser.parse_args()

premier = js_value(args.premier, 'const realRosters = ')
# Os campos ingleses já foram conferidos no importador da Premier.
premier_rows = re.search(r"\['eng','Premier League','Inglaterra',`([^\x60]+)`\]", args.premier_clubs.read_text()).group(1)
league_rows = [('eng', 'Premier League', 'Inglaterra', premier_rows.strip().splitlines())]
squads = premier['squads']
sources = {'eng': {'name': 'Fantasy Premier League', 'date': premier['asOf'], 'url': premier['source']}}

catalogue = read_json(args.players)
players_by_club = defaultdict(list)
for row in catalogue['rows']:
    player = dict(zip(catalogue['fields'], row))
    players_by_club[player['clubId']].append(player)
clubs_by_id = {club['id']: club for club in read_json(args.clubs)['clubs']}
for league in read_json(args.meta)['leagues']:
    if league['id'] not in LEAGUES:
        continue
    league_id, name, country, colors = LEAGUES[league['id']]
    codes, rows = set(), []
    for key in league['clubs']:
        club = clubs_by_id[key]
        code = code_for(club['name'], codes)
        primary, secondary = map(color_hex, club["colours"]) if club.get("colours") else colors
        rows.append(f"{club['name']}|{code}|{club['rep']}|{primary}|{secondary}")
        squads[f'{league_id}-{code}'] = {'players': [{
            'id': f"catalogo-{player['id']}", 'name': player['fullName'] or player['name'],
            'age': player['age'], 'position': POSITION[player['pos']], 'overall': 75, 'provisional': True,
        } for player in players_by_club[key]]}
    sources[league_id] = {'name': 'Catálogo FC 27 via Gaffer', 'date': '2026-12-06', 'url': GAFFER}
    league_rows.append((league_id, name, country, rows))

with args.producao.open(encoding='utf-8-sig', newline='') as file:
    ratings = defaultdict(list)
    for row in csv.DictReader(file):
        ratings[(normalize(row['team_name']), normalize(row['player_name']))].append(row)
rows = []
for club in read_json(args.brasil):
    name = club['name']
    club_key = normalize(name)
    code, reputation = BRA_CLUBS[club_key]
    primary, secondary = BRA_COLORS[code]
    rows.append(f'{name}|{code}|{reputation}|{primary}|{secondary}')
    roster = []
    for player in club['squad']:
        matches = ratings[(club_key, normalize(player['n']))]
        data = matches[0] if len(matches) == 1 else {}
        rating = float(data['rating']) if data.get('rating') else None
        minutes = int(float(data.get('minutesPlayed') or 0))
        overall = min(99, max(1, round(75 + (rating - 6.5) * 10))) if rating else 75
        roster.append({'id': 'br-' + Path(player['photo']).stem, 'name': player['n'],
            'age': player['age'], 'position': POSITION[player['p']], 'overall': overall,
            'provisional': rating is None or minutes < 450})
    squads[f'bra-{code}'] = {'players': roster}
league_rows.insert(0, ('bra', 'Brasileirão Série A', 'Brasil', rows))
sources['bra'] = {'name': 'BRASIM26', 'date': '2026-06-10', 'url': BRASIM, 'productionUrl': SOFASCORE}

# Alguns vínculos antigos divergem da captura inglesa ou do catálogo posterior.
# Não retire atletas do elenco brasileiro apenas por coincidência de nome abreviado.
seen = set()
for club_id, squad in squads.items():
    roster = squad['players']
    if len(roster) < 11 or not any(p['position'] == 'GOL' for p in roster):
        raise ValueError(f'Elenco incompleto: {club_id}')
    for player in roster:
        if player['id'] in seen:
            raise ValueError(f'ID duplicado: {player["id"]}')
        seen.add(player['id'])

head = '// Clubes da edição multiliga; confira o recorte de cada fonte em rosters.js.\nconst leagues = [\n'
entries = []
for league_id, name, country, rows in league_rows:
    entries.append(f"  ['{league_id}','{name}','{country}',`\n" + '\n'.join(rows) + '`]')
tail = (ROOT / 'data.js').read_text().split('].map(([id, name, country, rows])', 1)[1]
(ROOT / 'data.js').write_text(head + ',\n'.join(entries) + '\n].map(([id, name, country, rows])' + tail, encoding='utf-8')
value = json.dumps({'asOf': premier['asOf'], 'sources': sources, 'squads': squads}, ensure_ascii=False, separators=(',', ':')).replace('<', r'\u003c')
(ROOT / 'rosters.js').write_text(f'const realRosters = {value};\n', encoding='utf-8')
print(f'{len(seen)} jogadores em {len(squads)} clubes e {len(league_rows)} ligas.')
