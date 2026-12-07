"""Baixa a lista de clubes e os elencos da temporada publicados pela ESPN."""
import argparse
import json
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import urlopen

HOST = 'https://site.api.espn.com/apis/site/v2/sports/soccer'
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('saida', type=Path)
parser.add_argument('ligas', nargs='+')
args = parser.parse_args()
args.saida.mkdir(parents=True, exist_ok=True)


def download(url, path):
    if path.exists():
        return json.loads(path.read_text())
    for attempt in range(2):
        try:
            with urlopen(url, timeout=25) as response:
                raw = response.read()
            data = json.loads(raw)
            path.write_bytes(raw)
            return data
        except HTTPError as error:
            retry = error.headers.get('Retry-After', '')
            if error.code != 429 or not retry.isdecimal() or attempt:
                raise
            time.sleep(int(retry))
    raise RuntimeError(url)


def league(code):
    listing = download(f'{HOST}/{code}/teams', args.saida / f'{code}.json')
    teams = listing['sports'][0]['leagues'][0]['teams']
    for entry in teams:
        team = entry['team']
        team_id = team['id']
        download(f'{HOST}/{code}/teams/{team_id}/roster?season=2026',
                 args.saida / f'{code}-{team_id}.json')
    return code, len(teams)


with ThreadPoolExecutor(max_workers=4) as pool:
    for code, count in pool.map(league, args.ligas):
        print(f'{code}: {count} elencos', flush=True)
