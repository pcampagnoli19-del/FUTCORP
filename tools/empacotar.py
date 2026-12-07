"""Escreve a versão de arquivo HTML único do FUTCORP."""
import argparse
import re
from pathlib import Path

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('saida', type=Path)
args = parser.parse_args()
root = Path(__file__).resolve().parents[1]
html = (root / 'index.html').read_text(encoding='utf-8')
css = (root / 'styles.css').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="styles.css">', f'<style>\n{css}</style>')
script_tag = r'^  <script defer src="([^"]+)"></script>\n'
scripts = []
for name in re.findall(script_tag, html, flags=re.M):
    source = (root / name).read_text(encoding='utf-8')
    if '</script' in source.lower():
        raise ValueError(f'Encerramento HTML inesperado em {name}')
    scripts.append(f'<script>\n{source}</script>')
html = re.sub(script_tag, '', html, flags=re.M)
args.saida.write_text(html.replace('</body>', '\n'.join(scripts) + '\n</body>'), encoding='utf-8')
