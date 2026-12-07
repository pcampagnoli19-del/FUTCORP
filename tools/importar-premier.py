"""Converte uma captura do FPL em elencos locais, sem copiar notas de outros jogos."""
import argparse
import csv
import json
from collections import defaultdict
from pathlib import Path
from statistics import median

SOURCE = 'https://github.com/footydeano/fpl-data/blob/118f31c47393/data/current/players.csv'
AS_OF = '2026-12-05'
POSITIONS = {'GKP': 'GOL', 'DEF': 'DEF', 'MID': 'MEI', 'FWD': 'ATA'}
TEAM_CODES = {'ARS': 'ARS', 'AVL': 'AVL', 'BOU': 'BOU', 'BRE': 'BRE', 'BHA': 'BHA',
              'CHE': 'CHE', 'COV': 'COV', 'CRY': 'CRY', 'EVE': 'EVE', 'FUL': 'FUL',
              'HUL': 'HUL', 'IPS': 'IPS', 'LEE': 'LEE', 'LIV': 'LIV', 'MCI': 'MCI',
              'MUN': 'MUN', 'NEW': 'NEW', 'NFO': 'NFO', 'TOT': 'TOT', 'SUN': 'SUN'}

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('csv', type=Path, help='Arquivo players.csv da captura fixada no código')
parser.add_argument('--saida', type=Path, required=True, help='Arquivo JS intermediário para o importador multiliga')
args = parser.parse_args()
with args.csv.open(encoding='utf-8-sig', newline='') as file:
    rows = list(csv.DictReader(file))

observed = defaultdict(list)
for row in rows:
    minutes = int(row['minutes'])
    if minutes >= 450:
        observed[row['pos']].append(90 * int(row['bps']) / minutes)
baseline = {position: median(rates) for position, rates in observed.items()}

squads = defaultdict(lambda: {'players': []})
ids = set()
for row in rows:
    player_id = 'fpl-' + str(int(row['id']))
    name = ' '.join(row['full_name'].split())
    if player_id in ids or not name:
        raise ValueError(f'Identidade inválida ou duplicada: {player_id}')
    ids.add(player_id)
    club_id = 'eng-' + TEAM_CODES[row['team_short']]
    position = row['pos']
    minutes = int(row['minutes'])
    reference = baseline[position]
    # 450 minutos de referência reduzem oscilações por poucas partidas.
    rate = (90 * int(row['bps']) + 450 * reference) / (minutes + 450) if minutes else reference
    overall = min(99, max(1, round(75 + 25 * (rate / reference - 1))))
    squads[club_id]['players'].append({'id': player_id, 'name': name,
        'age': None, 'position': POSITIONS[position], 'overall': overall, 'provisional': minutes < 450})

expected = {'eng-' + code for code in TEAM_CODES.values()}
if len(expected) != 20 or set(squads) != expected or len(ids) != 679:
    raise ValueError('Cobertura divergente da captura FPL de 5/12/2026.')
for club_id, squad in squads.items():
    if len(squad['players']) < 11 or not any(p['position'] == 'GOL' for p in squad['players']):
        raise ValueError(f'Elenco incompleto: {club_id}')
data = json.dumps({'asOf': AS_OF, 'source': SOURCE, 'squads': squads}, ensure_ascii=False, separators=(',', ':'))
target = args.saida
temporary = target.with_suffix('.tmp')
javascript = data.replace('<', r'\u003c')
temporary.write_text(f'const realRosters = {javascript};\n', encoding='utf-8')
temporary.replace(target)
print(f'{len(ids)} jogadores em {len(squads)} clubes.')
