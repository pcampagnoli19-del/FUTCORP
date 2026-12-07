# Fontes da edição mundial

## Base jogável

A edição contém 20.227 atletas, 707 clubes e 50 competições ou recortes de competição. A Série A e a Série B brasileiras têm 20 clubes cada. A temporada da simulação usa o ano civil. As competições marcadas como recortes seguem a composição do catálogo, com calendário de ida e volta no jogo.

| Fonte | Uso | Recorte |
| --- | --- | --- |
| [Fantasy Premier League](https://github.com/footydeano/fpl-data/blob/118f31c47393/data/current/players.csv) | Elencos ingleses e BPS por posição | Captura de 05/12/2026 |
| [ESPN](https://www.espn.com.br/futebol/) | Elencos e produção da temporada de Brasil A e B, Espanha, Itália, Alemanha, França, Portugal, Argentina, Holanda, MLS, México e Turquia | Consulta em 06/12/2026, horário de Brasília. O endpoint registra a hora em UTC. |
| [Catálogo FC 27 via Gaffer](https://github.com/omja-afk/gaffer/tree/f856a15e61cea0408988603da0b4b96e06fa480f/data/fc27) | Identidade, posição e referência de habilidade para o restante da base e correspondências da ESPN e do FPL | Catálogo publicado em 06/12/2026. A data de atualização de cada vínculo não é fornecida. |

O jogo usa um único GER por jogador. A referência do catálogo passa por uma escala mais baixa, com redução maior para notas médias. A produção ESPN compara o atleta à mediana da posição na liga, com ajuste limitado por amostra e por posição. A Premier usa a contribuição BPS para ajustar a referência do jogador. Onde falta observação de partidas, o GER é estimado. Valores de mercado, salários e contratos são parâmetros da carreira.

## Catálogo, fotos e transferências

O [download público da Soccer Wiki](https://pt-br.soccerwiki.org/download.php) acrescenta 104.586 perfis e 7.094 clubes pesquisáveis, inclusive registros históricos. Esse export contém nomes e identificadores, mas deixa de fora o vínculo jogador–clube, a posição e as transferências. Os perfis do catálogo levam à página original.

O [arquivo público do Transfermarkt](https://github.com/dcaribou/transfermarkt-datasets) acrescenta transferências com data, origem, destino e valores quando disponíveis. A edição inclui as movimentações registradas até 06/07/2026 para correspondências de identidade encontradas com segurança. O histórico da carreira é salvo separadamente. Algumas fotos estão embutidas no HTML. As demais carregam do site de origem quando têm conexão.

Para atualizar dados, use `baixar-espn.py` para coletar as ligas ESPN, `importar-premier.py` para preparar a captura inglesa e `importar-global.py --help` para ver os arquivos de entrada das demais fontes. Para reconstruir o HTML portátil, execute `python3 tools/empacotar.py caminho/FUTCORP-Mundo.html`.
