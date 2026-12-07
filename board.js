// Sistema de Diretoria, Atributo Único (GER) e Características Marcantes do FUTCORP.

const BOARD_TRAITS = {
  base: {
    id: 'base',
    label: 'Base',
    tone: 'emerald',
    summary: 'Revela e lapida talentos das categorias de base, acelerando a evolução de jovens do elenco.',
    effect: '+Evolução anual de jovens (≤ 22 anos) e +receita de formação'
  },
  olheiro: {
    id: 'olheiro',
    label: 'Olheiro de Joias',
    tone: 'teal',
    summary: 'Identifica promessas subvalorizadas antes da concorrência.',
    effect: '-10% no preço pedido de jogadores ≤ 22 anos'
  },
  negociador: {
    id: 'negociador',
    label: 'Negociador',
    tone: 'gold',
    summary: 'Conduz tratativas firmes e reduz o valor pedido nas compras.',
    effect: '-7% no preço pedido em transferências'
  },
  vendedor: {
    id: 'vendedor',
    label: 'Vendedor Nato',
    tone: 'gold',
    summary: 'Maximiza negócios, vitrine de ativos e retorno comercial do clube.',
    effect: '+6% em receitas comerciais e patrocínio'
  },
  financas: {
    id: 'financas',
    label: 'Poder Financeiro',
    tone: 'amber',
    summary: 'Atrai grandes parceiros, crédito barato e fortalece o caixa.',
    effect: '+9% em patrocínio mensal'
  },
  austeridade: {
    id: 'austeridade',
    label: 'Austeridade',
    tone: 'slate',
    summary: 'Mantém disciplina orçamentária e controla a folha salarial.',
    effect: '-6% no custo efetivo da folha do elenco'
  },
  corporativo: {
    id: 'corporativo',
    label: 'Gestão Corporativa',
    tone: 'indigo',
    summary: 'Profissionaliza processos internos e gera confiança no conselho.',
    effect: '+Estabilidade de aprovação em meses superavitários'
  },
  blindagem: {
    id: 'blindagem',
    label: 'Blindagem',
    tone: 'violet',
    summary: 'Absorve pressão externa e protege o ambiente esportivo em fases difíceis.',
    effect: '-35% na perda de aprovação em meses negativos'
  },
  vencedor: {
    id: 'vencedor',
    label: 'Vencedor',
    tone: 'amber',
    summary: 'Mentalidade competitiva habituada a decisões e títulos.',
    effect: '+Força competitiva do time nas rodadas'
  },
  tatico: {
    id: 'tatico',
    label: 'Tático Moderno',
    tone: 'sky',
    summary: 'Modelo de jogo estruturado que potencializa o rendimento coletivo.',
    effect: '+Rendimento esportivo coletivo nas partidas'
  },
  grupo: {
    id: 'grupo',
    label: 'Gestão de Grupo',
    tone: 'teal',
    summary: 'Mantém o vestiário unido e extrai constância do elenco.',
    effect: '+Consistência esportiva e clima interno'
  },
  raiz: {
    id: 'raiz',
    label: 'Raiz',
    tone: 'rose',
    summary: 'Experiência de vestiário, leitura de elenco e poder de resgate em momentos críticos.',
    effect: '+Resiliência esportiva e recuperação de aprovação'
  },
  marketing: {
    id: 'marketing',
    label: 'Marketing & Marca',
    tone: 'rose',
    summary: 'Expande o alcance comercial da marca e impulsiona a bilheteria.',
    effect: '+8% em bilheteria e +5% em patrocínio'
  },
  scouting: {
    id: 'scouting',
    label: 'Scouting Internacional',
    tone: 'sky',
    summary: 'Rede global de observação para oportunidades fora do país.',
    effect: '-9% no preço de jogadores de ligas estrangeiras'
  }
};

const BOARD_TRAIT_LIST = Object.values(BOARD_TRAITS);

const CURATED_CLUB_BOARD = {
  'bra-PAL': [
    {name: 'Leila Pereira', role: 'Presidente', overall: 88, traits: ['financas', 'corporativo', 'marketing']},
    {name: 'JP Sampaio', role: 'Coordenador de Base', overall: 94, traits: ['base', 'olheiro', 'vendedor'], note: 'Referência nacional na formação e venda de talentos das categorias de base.'},
    {name: 'Anderson Barros', role: 'Diretor de Futebol', overall: 84, traits: ['negociador', 'blindagem', 'grupo']},
    {name: 'Abel Ferreira', role: 'Treinador', overall: 91, traits: ['vencedor', 'tatico', 'base']},
    {name: 'Paulo Buosi', role: 'Vice-Presidente', overall: 80, traits: ['corporativo', 'austeridade']}
  ],
  'bra-FLA': [
    {name: 'Luiz Eduardo Baptista', role: 'Presidente', overall: 86, traits: ['financas', 'corporativo', 'marketing']},
    {name: 'José Boto', role: 'Diretor de Futebol', overall: 89, traits: ['scouting', 'olheiro', 'negociador']},
    {name: 'Filipe Luís', role: 'Treinador', overall: 86, traits: ['tatico', 'base', 'grupo']},
    {name: 'Carlos Noval', role: 'Gerente de Transição e Base', overall: 84, traits: ['base', 'olheiro']}
  ],
  'bra-SAO': [
    {
      name: 'Marcelo Portugal Gouvêa',
      role: 'Presidente',
      overall: 85,
      traits: ['corporativo', 'base', 'blindagem'],
      image: 'https://conteudo.imguol.com.br/c/esporte/b9/2026/11/09/marcelo-portugal-gouvea-no-lancamento-da-campanha-a-presidencia-do-sao-paulo-1794267231735_v2_450x600.jpg',
      note: 'Candidato único e presidente do São Paulo FC para o triênio 2027–2029.'
    },
    {name: 'Dorival Júnior', role: 'Treinador', overall: 86, traits: ['vencedor', 'grupo', 'base']},
    {name: 'Muricy Ramalho', role: 'Coordenador Técnico', overall: 87, traits: ['vencedor', 'raiz', 'base']},
    {name: 'Rafinha', role: 'Gerente de Futebol', overall: 82, traits: ['grupo', 'raiz', 'blindagem'], wikiTitle: 'Rafinha (futebolista, 1985)'},
    {name: 'Rui Costa', role: 'Diretor Executivo de Futebol', overall: 83, traits: ['negociador', 'austeridade']},
    {name: 'Marcos Biasotto', role: 'Coordenador de Base', overall: 84, traits: ['base', 'olheiro']}
  ],
  'bra-COR': [
    {name: 'Osmar Stabile', role: 'Presidente', overall: 77, traits: ['blindagem', 'raiz']},
    {name: 'Fabinho Soldado', role: 'Diretor Executivo de Futebol', overall: 83, traits: ['negociador', 'grupo']},
    {name: 'Ramón Díaz', role: 'Treinador', overall: 83, traits: ['vencedor', 'grupo', 'raiz']},
    {name: 'Alex Brasil', role: 'Coordenador de Base', overall: 80, traits: ['base', 'olheiro']}
  ],
  'bra-BOT': [
    {name: 'John Textor', role: 'Proprietário SAF', overall: 88, traits: ['financas', 'scouting', 'marketing']},
    {name: 'João Paulo Magalhães', role: 'Presidente', overall: 79, traits: ['blindagem', 'corporativo']},
    {name: 'Thairo Arruda', role: 'CEO', overall: 85, traits: ['corporativo', 'vendedor', 'financas']},
    {name: 'Alessandro Brito', role: 'Diretor de Gestão Esportiva', overall: 87, traits: ['olheiro', 'scouting', 'negociador']},
    {name: 'Tite', role: 'Treinador', overall: 86, traits: ['tatico', 'grupo', 'vencedor']}
  ],
  'bra-CAM': [
    {name: 'Sérgio Batista Coelho', role: 'Presidente', overall: 80, traits: ['corporativo', 'blindagem']},
    {name: 'Bruno Muzzi', role: 'CEO', overall: 82, traits: ['financas', 'austeridade']},
    {name: 'Paulo Bracks', role: 'Diretor de Futebol', overall: 81, traits: ['negociador', 'scouting']},
    {name: 'Erasmo Damiani', role: 'Coordenador de Base', overall: 84, traits: ['base', 'olheiro']},
    {name: 'Eduardo Domínguez', role: 'Treinador', overall: 84, traits: ['tatico', 'vencedor']}
  ],
  'bra-CRU': [
    {name: 'Pedro Lourenço', role: 'Proprietário SAF', overall: 86, traits: ['financas', 'blindagem']},
    {name: 'Lidson Potsch', role: 'Presidente', overall: 78, traits: ['corporativo']},
    {name: 'Alexandre Mattos', role: 'CEO de Futebol', overall: 84, traits: ['negociador', 'vencedor']},
    {name: 'Adilson Batista', role: 'Coordenador de Base', overall: 81, traits: ['base', 'raiz']},
    {name: 'Artur Jorge', role: 'Treinador', overall: 85, traits: ['tatico', 'vencedor']}
  ],
  'bra-FLU': [
    {name: 'Mário Bittencourt', role: 'Presidente', overall: 83, traits: ['blindagem', 'negociador']},
    {name: 'Paulo Angioni', role: 'Diretor de Futebol', overall: 81, traits: ['raiz', 'grupo']},
    {name: 'Antônio Garcia', role: 'Coordenador de Base', overall: 89, traits: ['base', 'olheiro', 'vendedor'], note: 'Liderança da escola de Xerém na revelação de jovens talentos.'},
    {name: 'Luis Zubeldía', role: 'Treinador', overall: 82, traits: ['tatico', 'grupo']}
  ],
  'bra-GRE': [
    {name: 'Odorico Roman', role: 'Presidente', overall: 80, traits: ['corporativo', 'austeridade']},
    {name: 'Luís Vagner Vivian', role: 'Executivo de Futebol', overall: 80, traits: ['negociador', 'austeridade']},
    {name: 'Francesco Barletta', role: 'Coordenador de Base', overall: 83, traits: ['base', 'olheiro']},
    {name: 'Renato Portaluppi', role: 'Treinador', overall: 84, traits: ['raiz', 'grupo', 'vencedor']}
  ],
  'bra-INT': [
    {name: 'Alessandro Barcellos', role: 'Presidente', overall: 79, traits: ['corporativo', 'austeridade']},
    {name: "Andrés D'Alessandro", role: 'Diretor Esportivo', overall: 83, traits: ['raiz', 'grupo', 'blindagem']},
    {name: 'André Mazzuco', role: 'Diretor Executivo de Futebol', overall: 80, traits: ['negociador', 'scouting']},
    {name: 'Jorge Andrade', role: 'Coordenador de Base', overall: 82, traits: ['base', 'olheiro']},
    {name: 'Eduardo Baptista', role: 'Treinador', overall: 78, traits: ['tatico', 'grupo']}
  ],
  'bra-SAN': [
    {name: 'Marcelo Teixeira', role: 'Presidente', overall: 80, traits: ['raiz', 'marketing']},
    {name: 'Pedro Martins', role: 'CEO', overall: 82, traits: ['corporativo', 'scouting']},
    {name: 'Gustavo Ferreira', role: 'Coordenador de Base', overall: 88, traits: ['base', 'olheiro', 'vendedor'], note: 'Responsável pela tradição dos Meninos da Vila.'},
    {name: 'Juan Pablo Vojvoda', role: 'Treinador', overall: 84, traits: ['tatico', 'grupo', 'base']}
  ],
  'bra-VAS': [
    {name: 'Pedrinho', role: 'Presidente', overall: 80, traits: ['raiz', 'blindagem']},
    {name: 'Felipe Loureiro', role: 'Diretor Técnico', overall: 79, traits: ['base', 'raiz']},
    {name: "Marcelo Sant'Ana", role: 'Diretor de Futebol', overall: 80, traits: ['negociador', 'austeridade']},
    {name: 'Rodrigo Dias', role: 'Coordenador de Base', overall: 84, traits: ['base', 'olheiro']},
    {name: 'Fernando Diniz', role: 'Treinador', overall: 82, traits: ['tatico', 'base']}
  ],
  'bra-BAH': [
    {name: 'Emerson Ferretti', role: 'Presidente', overall: 78, traits: ['corporativo', 'marketing']},
    {name: 'Cadu Santoro', role: 'Diretor de Futebol', overall: 86, traits: ['scouting', 'olheiro', 'corporativo']},
    {name: 'Marcelo Teixeira', role: 'Coordenador de Base', overall: 83, traits: ['base', 'olheiro']},
    {name: 'Rogério Ceni', role: 'Treinador', overall: 84, traits: ['tatico', 'base']}
  ],
  'bra-CAP': [
    {name: 'Aguinaldo Coelho de Farias', role: 'Presidente', overall: 79, traits: ['corporativo', 'austeridade']},
    {name: 'Mário Celso Petraglia', role: 'Presidência do conselho', overall: 84, traits: ['vendedor', 'austeridade', 'blindagem']},
    {name: 'Rodrigo Possebon', role: 'Diretor de Futebol', overall: 78, traits: ['scouting', 'base']},
    {name: 'Odair Hellmann', role: 'Treinador', overall: 79, traits: ['grupo', 'tatico']}
  ],
  'bra-BRA': [
    {name: 'Marquinho Chedid', role: 'Presidente', overall: 77, traits: ['corporativo']},
    {name: 'Diego Cerri', role: 'Diretor Esportivo', overall: 82, traits: ['olheiro', 'vendedor', 'base']},
    {name: 'Vagner Mancini', role: 'Treinador', overall: 78, traits: ['raiz', 'grupo']}
  ],
  'bra-CFC': [
    {name: 'Lucas de Paula', role: 'CEO', overall: 78, traits: ['corporativo', 'austeridade']},
    {name: 'William Thomas', role: 'Diretor de Futebol', overall: 79, traits: ['scouting', 'base']}
  ],
  'bra-CHA': [
    {name: 'Alex Passos', role: 'Presidente', overall: 75, traits: ['austeridade', 'blindagem']},
    {name: 'João Carlos Maringá', role: 'Diretor de Futebol', overall: 76, traits: ['raiz', 'negociador']},
    {name: 'Vinícius Bergantin', role: 'Treinador', overall: 75, traits: ['tatico', 'base']}
  ],
  'bra-MIR': [
    {name: 'Edson Ermenegildo', role: 'Presidente', overall: 78, traits: ['austeridade', 'corporativo']},
    {name: 'Paulinho', role: 'Coordenador Técnico', overall: 81, traits: ['grupo', 'olheiro', 'base']},
    {name: 'Rafael Guanaes', role: 'Treinador', overall: 78, traits: ['tatico', 'base']}
  ],
  'bra-REMO': [
    {name: 'Antônio Carlos Teixeira', role: 'Presidente', overall: 75, traits: ['raiz', 'marketing']},
    {name: 'Sérgio Papellin', role: 'Executivo de Futebol', overall: 79, traits: ['negociador', 'raiz']},
    {name: 'Thiago Carpini', role: 'Treinador', overall: 78, traits: ['tatico', 'grupo']}
  ],
  'bra-VIT': [
    {name: 'Fábio Mota', role: 'Presidente', overall: 78, traits: ['blindagem', 'raiz']},
    {name: 'Manoel Tanajura Neto', role: 'Diretor de Futebol', overall: 77, traits: ['negociador', 'austeridade']},
    {name: 'Thiago Noronha', role: 'Coordenador de Base', overall: 79, traits: ['base', 'olheiro']}
  ],
  'brb-FOR': [
    {name: 'Marcelo Paz', role: 'CEO', overall: 88, traits: ['corporativo', 'austeridade', 'vendedor']},
    {name: 'Alex Santiago', role: 'Presidente', overall: 80, traits: ['corporativo', 'blindagem']},
    {name: 'Bruno Costa', role: 'Diretor de Futebol', overall: 81, traits: ['scouting', 'negociador']},
    {name: 'Erisson Matias', role: 'Coordenador de Base', overall: 81, traits: ['base', 'olheiro']}
  ],
  'esp-RMA': [
    {name: 'Florentino Pérez', role: 'Presidente', overall: 96, traits: ['financas', 'vencedor', 'corporativo']},
    {name: 'José Ángel Sánchez', role: 'CEO', overall: 92, traits: ['negociador', 'corporativo']},
    {name: 'Juni Calafat', role: 'Chefe de Scouting e Base', overall: 95, traits: ['base', 'olheiro', 'scouting'], note: 'Arquitetou a captação global de jovens estrelas para o Real Madrid.'}
  ],
  'esp-BAR': [
    {name: 'Joan Laporta', role: 'Presidente', overall: 86, traits: ['marketing', 'blindagem']},
    {name: 'Deco', role: 'Diretor de Futebol', overall: 87, traits: ['negociador', 'scouting', 'base']},
    {name: 'José Ramón Alexanko', role: 'Diretor de Base', overall: 93, traits: ['base', 'olheiro'], note: 'Comanda La Masia na formação de talentos de classe mundial.'},
    {name: 'Hansi Flick', role: 'Treinador', overall: 90, traits: ['tatico', 'vencedor', 'base']}
  ],
  'eng-MCI': [
    {name: 'Khaldoon Al Mubarak', role: 'Presidência do conselho', overall: 92, traits: ['financas', 'corporativo']},
    {name: 'Ferran Soriano', role: 'CEO', overall: 91, traits: ['corporativo', 'marketing', 'financas']},
    {name: 'Hugo Viana', role: 'Diretor de Futebol', overall: 89, traits: ['scouting', 'olheiro', 'vendedor']},
    {name: 'Pep Guardiola', role: 'Treinador', overall: 96, traits: ['tatico', 'vencedor', 'base']}
  ],
  'eng-ARS': [
    {name: 'Andrea Berta', role: 'Diretor de Futebol', overall: 90, traits: ['negociador', 'scouting', 'vendedor']},
    {name: 'Per Mertesacker', role: 'Diretor de Base', overall: 86, traits: ['base', 'grupo']},
    {name: 'Mikel Arteta', role: 'Treinador', overall: 90, traits: ['tatico', 'grupo', 'base']}
  ],
  'eng-LIV': [
    {name: 'Michael Edwards', role: 'CEO de Futebol', overall: 93, traits: ['scouting', 'vendedor', 'corporativo']},
    {name: 'Richard Hughes', role: 'Diretor de Futebol', overall: 86, traits: ['olheiro', 'negociador']},
    {name: 'Arne Slot', role: 'Treinador', overall: 89, traits: ['tatico', 'grupo']}
  ],
  'fra-PSG': [
    {name: 'Nasser Al-Khelaïfi', role: 'Presidente', overall: 89, traits: ['financas', 'marketing']},
    {name: 'Luís Campos', role: 'Conselheiro Esportivo', overall: 91, traits: ['olheiro', 'scouting', 'vendedor']},
    {name: 'Luis Enrique', role: 'Treinador', overall: 90, traits: ['tatico', 'base', 'vencedor']}
  ],
  'ger-MUN': [
    {name: 'Jan-Christian Dreesen', role: 'CEO', overall: 87, traits: ['financas', 'austeridade']},
    {name: 'Max Eberl', role: 'Diretor de Futebol', overall: 88, traits: ['negociador', 'scouting']},
    {name: 'Christoph Freund', role: 'Diretor Esportivo', overall: 87, traits: ['olheiro', 'base', 'vendedor']},
    {name: 'Vincent Kompany', role: 'Treinador', overall: 86, traits: ['tatico', 'grupo']}
  ],
  'ita-INT': [
    {name: 'Giuseppe Marotta', role: 'Presidente', overall: 94, traits: ['negociador', 'vencedor', 'austeridade']},
    {name: 'Piero Ausilio', role: 'Diretor de Futebol', overall: 89, traits: ['scouting', 'negociador']},
    {name: 'Javier Zanetti', role: 'Vice-Presidente', overall: 86, traits: ['blindagem', 'marketing', 'raiz']}
  ],
  'por-SLB': [
    {name: 'Rui Costa', role: 'Presidente', overall: 86, traits: ['vendedor', 'blindagem']},
    {name: 'Pedro Mil-Homens', role: 'Diretor de Base', overall: 92, traits: ['base', 'olheiro', 'vendedor'], note: 'Referência europeia na formação do Benfica Campus (Seixal).'}
  ],
  'arg-CABJ': [
    {name: 'Juan Román Riquelme', role: 'Presidente', overall: 85, traits: ['raiz', 'blindagem', 'base']}
  ],
  'arg-RIV-16': [
    {name: 'Jorge Brito', role: 'Presidente', overall: 84, traits: ['financas', 'corporativo']},
    {name: 'Enzo Francescoli', role: 'Diretor Esportivo', overall: 87, traits: ['olheiro', 'vencedor', 'base']},
    {name: 'Marcelo Gallardo', role: 'Treinador', overall: 90, traits: ['vencedor', 'tatico', 'base']}
  ]
};

const FREE_AGENT_DIRECTORS = [
  {
    id: 'free-vanderlei-luxemburgo',
    name: 'Vanderlei Luxemburgo',
    role: 'Diretor Técnico',
    overall: 86,
    traits: ['base', 'raiz', 'grupo'],
    image: 'https://cdn.soccerwiki.org/images/manager/1644.png',
    profile: 'https://pt-br.soccerwiki.org/football-manager.php?mid=1644',
    formerClub: 'Corinthians',
    note: 'Histórico revelador de talentos da base e gestor de vestiário de estilo raiz.'
  },
  {
    id: 'free-txiki-begiristain',
    name: 'Txiki Begiristain',
    role: 'Diretor de Futebol',
    overall: 93,
    traits: ['scouting', 'tatico', 'vencedor'],
    formerClub: 'Manchester City',
    profile: 'https://en.wikipedia.org/wiki/Txiki_Begiristain',
    note: 'Arquitetou projetos dominantes no Barcelona e no Manchester City.'
  },
  {
    id: 'free-edu-gaspar',
    name: 'Edu Gaspar',
    role: 'Diretor de Futebol',
    overall: 89,
    traits: ['scouting', 'negociador', 'olheiro'],
    formerClub: 'Arsenal',
    note: 'Especialista em reestruturação esportiva e recrutamento internacional.'
  },
  {
    id: 'free-rodrigo-caetano',
    name: 'Rodrigo Caetano',
    role: 'Diretor Executivo de Futebol',
    overall: 87,
    traits: ['negociador', 'grupo', 'corporativo'],
    formerClub: 'Atlético-MG',
    note: 'Experiência consolidada em grandes clubes brasileiros e gestão de elencos campeões.'
  },
  {
    id: 'free-paolo-maldini',
    name: 'Paolo Maldini',
    role: 'Diretor Técnico',
    overall: 88,
    traits: ['olheiro', 'blindagem', 'vencedor'],
    image: 'https://cdn.soccerwiki.org/images/manager/9292.png',
    profile: 'https://pt-br.soccerwiki.org/football-manager.php?mid=9292',
    formerClub: 'AC Milan',
    note: 'Liderou a reconstrução campeã do Milan com apostas jovens de alto retorno.'
  },
  {
    id: 'free-monchi',
    name: 'Monchi',
    role: 'Diretor de Futebol',
    overall: 90,
    traits: ['olheiro', 'vendedor', 'scouting'],
    formerClub: 'Sevilla / Aston Villa',
    note: 'Ícone europeu de scouting e geração de lucro no mercado de transferências.'
  },
  {
    id: 'free-jurgen-klopp',
    name: 'Jürgen Klopp',
    role: 'Head Global de Futebol',
    overall: 94,
    traits: ['vencedor', 'base', 'grupo'],
    image: 'https://cdn.soccerwiki.org/images/manager/392.png',
    profile: 'https://pt-br.soccerwiki.org/football-manager.php?mid=392',
    formerClub: 'Liverpool',
    note: 'Referência mundial em identidade esportiva, desenvolvimento de jovens e gestão humana.'
  },
  {
    id: 'free-paulo-autuori',
    name: 'Paulo Autuori',
    role: 'Diretor Técnico',
    overall: 84,
    traits: ['base', 'corporativo', 'blindagem'],
    image: 'https://cdn.soccerwiki.org/images/manager/291.png',
    formerClub: 'Athletico-PR',
    note: 'Visão sistêmica de futebol, integração entre base e profissional.'
  },
  {
    id: 'free-leonardo',
    name: 'Leonardo Araújo',
    role: 'Diretor Esportivo',
    overall: 85,
    traits: ['scouting', 'marketing', 'negociador'],
    formerClub: 'Paris Saint-Germain',
    note: 'Trânsito livre no mercado europeu e contratações de impacto global.'
  },
  {
    id: 'free-les-ferdinand',
    name: 'Les Ferdinand',
    role: 'Diretor de Futebol',
    overall: 79,
    traits: ['base', 'raiz'],
    formerClub: 'Queens Park Rangers',
    profile: 'https://en.wikipedia.org/wiki/Les_Ferdinand',
    note: 'Foco em formação local e sustentabilidade esportiva.'
  },
  {
    id: 'free-rai',
    name: 'Raí',
    role: 'Diretor Executivo de Futebol',
    overall: 81,
    traits: ['marketing', 'blindagem', 'grupo'],
    formerClub: 'São Paulo',
    note: 'Forte representatividade institucional e gestão de imagem.'
  },
  {
    id: 'free-marcelo-medeiros',
    name: 'Marcelo Medeiros',
    role: 'CEO',
    overall: 80,
    traits: ['austeridade', 'corporativo'],
    formerClub: 'Internacional',
    note: 'Perfil focado em equilíbrio financeiro e governança.'
  }
];

const BOARD_FIRST_NAMES = {
  BRA: ['Carlos', 'Ricardo', 'Eduardo', 'Marcelo', 'Gustavo', 'Paulo', 'Fernando', 'Rodrigo', 'Marcos', 'Henrique', 'Sérgio', 'Cláudio', 'Fábio', 'Renato', 'Luciano', 'Márcio'],
  ESP: ['Javier', 'Alejandro', 'Miguel', 'Roberto', 'Sergio', 'David', 'Pablo', 'Raúl', 'Álvaro', 'Diego', 'Enrique', 'Antonio'],
  ENG: ['James', 'David', 'Richard', 'Andrew', 'Paul', 'Mark', 'Simon', 'Graham', 'Peter', 'Martin', 'Neil', 'Stuart'],
  ITA: ['Marco', 'Andrea', 'Stefano', 'Matteo', 'Paolo', 'Luca', 'Fabio', 'Simone', 'Daniele', 'Roberto', 'Gianluca', 'Massimo'],
  DEU: ['Thomas', 'Stefan', 'Michael', 'Markus', 'Christian', 'Andreas', 'Oliver', 'Tobias', 'Matthias', 'Frank', 'Jörg', 'Sven'],
  FRA: ['Laurent', 'Olivier', 'Christophe', 'Philippe', 'Nicolas', 'Stéphane', 'Julien', 'François', 'Sébastien', 'Frédéric', 'Éric', 'Pascal'],
  INT: ['Alex', 'Daniel', 'Martin', 'Victor', 'Gabriel', 'Lucas', 'André', 'Bruno', 'Rafael', 'Hugo', 'Matias', 'Tomas']
};

const BOARD_LAST_NAMES = {
  BRA: ['Almeida', 'Ferreira', 'Costa', 'Oliveira', 'Ribeiro', 'Martins', 'Barbosa', 'Teixeira', 'Carvalho', 'Mendes', 'Nogueira', 'Cavalcante', 'Azevedo', 'Machado', 'Pinto', 'Rocha'],
  ESP: ['García', 'Martínez', 'López', 'Sánchez', 'Fernández', 'González', 'Rodríguez', 'Pérez', 'Gómez', 'Ruiz', 'Navarro', 'Torres'],
  ENG: ['Edwards', 'Taylor', 'Wilson', 'Davies', 'Evans', 'Roberts', 'Wright', 'Walker', 'Green', 'Hall', 'Wood', 'Clarke'],
  ITA: ['Rossi', 'Bianchi', 'Conti', 'Moretti', 'Marchetti', 'Barbieri', 'Fontana', 'Rinaldi', 'Lombardi', 'Galli', 'De Luca', 'Ferri'],
  DEU: ['Weber', 'Wagner', 'Becker', 'Schulz', 'Hoffmann', 'Schäfer', 'Koch', 'Bauer', 'Richter', 'Klein', 'Wolf', 'Neumann'],
  FRA: ['Moreau', 'Laurent', 'Simon', 'Michel', 'Lefebvre', 'Leroy', 'Roux', 'David', 'Bertrand', 'Morel', 'Fournier', 'Girard'],
  INT: ['Silva', 'Morales', 'Vargas', 'Kowalski', 'Novak', 'Jansen', 'Lindqvist', 'Keller', 'Santos', 'Castro', 'Mendez', 'Ramos']
};

function boardHash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function boardNorm(value) {
  return String(value ?? '').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
}

function cleanStaffName(raw) {
  let cleaned = String(raw ?? '').replace(/\s*\([^)]*\)\s*/g, ' ').replace(/\s+/g, ' ').trim();
  return cleaned;
}

function isInvalidStaffEntry(name) {
  const lower = boardNorm(name);
  if (!lower || lower.length < 3) return true;
  const blocked = [
    'lista de presidentes', 'sociedade anonima do futebol', 'vago', 'vacant', 'tba', 'none',
    'unknown', 'not appointed', 'city football group', 'red bull gmbh', 'fenway sports group',
    'qatar sports investments', 'abu dhabi united group', 'public investment fund',
    'ineos', 'clearlake capital', 'blueco', 'oaktree capital', 'redbird capital'
  ];
  return blocked.some(term => lower.includes(term));
}

const coachPhotoIndex = (() => {
  const map = new Map();
  if (typeof clubhouse !== 'undefined' && Array.isArray(clubhouse.coaches)) {
    for (const [id, name, photo] of clubhouse.coaches) {
      if (!photo) continue;
      const key = boardNorm(name);
      if (!map.has(key)) map.set(key, {id, photo});
    }
  }
  return map;
})();

const coachPhotoAliases = {
  'renato portaluppi': 'renato gaucho',
  'tite': 'adenor tite',
  'cuca': 'alexi stival cuca',
  'abel ferreira': 'abel ferreira',
  'vanderlei luxemburgo': 'vanderlei luxemburgo',
  'filipe luis': 'filipe luis',
  'muricy ramalho': 'muricy ramalho',
  'rogerio ceni': 'rogerio ceni',
  'dorival junior': 'dorival junior',
  'artur jorge': 'artur jorge',
  'pep guardiola': 'pep guardiola',
  'mikel arteta': 'mikel arteta',
  'hansi flick': 'hansi flick',
  'luis enrique': 'luis enrique',
  'arne slot': 'arne slot',
  'vincent kompany': 'vincent kompany',
  'marcelo gallardo': 'marcelo gallardo',
  'luis zubeldia': 'luis zubeldia',
  'juan pablo vojvoda': 'juan pablo vojvoda',
  'fernando diniz': 'fernando diniz',
  'paolo maldini': 'paolo maldini',
  'enzo francescoli': 'enzo francescoli',
  'jurgen klopp': 'jurgen klopp'
};

function findCoachMedia(name) {
  const key = boardNorm(name);
  const direct = coachPhotoIndex.get(key) ?? coachPhotoIndex.get(coachPhotoAliases[key]);
  if (direct) return {image: direct.photo, profile: `https://pt-br.soccerwiki.org/football-manager.php?mid=${direct.id}`};
  return null;
}

function boardRoleLabel(role) {
  const map = {
    'Chief executive officer': 'CEO',
    'Chief Executive Officer': 'CEO',
    'Chief executive': 'CEO',
    'Sporting director': 'Diretor de Futebol',
    'Sporting Director': 'Diretor de Futebol',
    'Director of football': 'Diretor de Futebol',
    'Director of Football Operations': 'Diretor de Operações',
    'Technical director': 'Diretor Técnico',
    'Technical Director': 'Diretor Técnico',
    'Football coordinator': 'Coordenador de Futebol',
    'Assistant coach': 'Auxiliar Técnico',
    'Assistant Coach': 'Auxiliar Técnico',
    'Assistant manager': 'Auxiliar Técnico',
    'Goalkeeping coach': 'Treinador de Goleiros',
    'Goalkeeping Coach': 'Treinador de Goleiros',
    'Fitness coach': 'Preparador Físico',
    'Club doctor': 'Médico',
    'Club doctors': 'Médico',
    'Club Doctors': 'Médico',
    'Team doctor': 'Médico',
    'Physiotherapist': 'Fisioterapeuta',
    'Physiotherapists': 'Fisioterapeuta',
    'First Team Physiotherapists': 'Fisioterapeuta',
    'Head of medical services': 'Chefe Médico'
  };
  return map[role] ?? role;
}

function roleCategory(role) {
  const r = boardNorm(boardRoleLabel(role));
  if (r.includes('base') || r.includes('academy') || r.includes('youth') || r.includes('transicao')) return 'base';
  if (r.includes('scout') || r.includes('olheiro')) return 'scout';
  if (r.includes('president') || r.includes('proprietario') || r.includes('owner') || r.includes('conselho')) return 'president';
  if (r.includes('ceo') || r.includes('financ') || r.includes('juridic') || r.includes('esg') || r.includes('infraestrutura')) return 'ceo';
  if (r.includes('marketing') || r.includes('comunicacao') || r.includes('negocios')) return 'marketing';
  if (r.includes('diretor') || r.includes('executivo') || r.includes('gerente') || r.includes('coordenador') || r.includes('conselheiro')) return 'director';
  if (r.includes('treinador') || r.includes('tecnico') || r.includes('auxiliar') || r.includes('goleiro') || r.includes('preparador')) return 'coach';
  return 'staff';
}

function defaultTraitsForRole(role, seed) {
  const pools = {
    base: [['base', 'olheiro'], ['base', 'vendedor'], ['base', 'grupo']],
    scout: [['olheiro', 'scouting'], ['scouting', 'negociador'], ['olheiro', 'base']],
    president: [['corporativo', 'blindagem'], ['financas', 'corporativo'], ['austeridade', 'blindagem'], ['raiz', 'marketing']],
    ceo: [['corporativo', 'austeridade'], ['financas', 'corporativo'], ['vendedor', 'austeridade']],
    marketing: [['marketing', 'financas'], ['marketing', 'vendedor'], ['marketing', 'corporativo']],
    director: [['negociador', 'scouting'], ['negociador', 'grupo'], ['olheiro', 'vendedor'], ['austeridade', 'negociador']],
    coach: [['tatico', 'grupo'], ['vencedor', 'tatico'], ['raiz', 'grupo'], ['tatico', 'base']],
    staff: [['grupo'], ['corporativo'], ['austeridade']]
  };
  const list = pools[roleCategory(role)] ?? pools.staff;
  return list[seed % list.length];
}

function defaultOverallFor(club, role, seed) {
  const rep = club?.reputation ?? 65;
  const cat = roleCategory(role);
  const roleBonus = {president: 2, ceo: 2, director: 3, base: 2, scout: 2, coach: 3, marketing: 1, staff: -2}[cat] ?? 0;
  const spread = (seed % 11) - 5;
  return Math.min(95, Math.max(54, Math.round(rep + roleBonus + spread)));
}

function boardWageFor(overall, role) {
  const cat = roleCategory(role);
  const factor = {president: 0.9, ceo: 1.25, director: 1.15, coach: 1.35, base: 0.72, scout: 0.78, marketing: 0.95, staff: 0.55}[cat] ?? 0.7;
  return Math.round((22000 + Math.max(0, overall - 50) ** 2 * 135) * factor / 1000) * 1000;
}

function regionBucketForClub(club) {
  const iso = (typeof clubhouse !== 'undefined' && clubhouse.geography?.[club.leagueId]) || 'INT';
  if (iso === 'BRA' || iso === 'PRT') return 'BRA';
  if (iso === 'ESP' || iso === 'ARG' || iso === 'MEX' || iso === 'COL') return 'ESP';
  if (iso === 'GBR' || iso === 'USA' || iso === 'AUS' || iso === 'IRL') return 'ENG';
  if (iso === 'ITA') return 'ITA';
  if (iso === 'DEU' || iso === 'AUT' || iso === 'CHE') return 'DEU';
  if (iso === 'FRA' || iso === 'BEL') return 'FRA';
  return 'INT';
}

function syntheticPersonName(club, roleKey) {
  const bucket = regionBucketForClub(club);
  const firsts = BOARD_FIRST_NAMES[bucket] ?? BOARD_FIRST_NAMES.INT;
  const lasts = BOARD_LAST_NAMES[bucket] ?? BOARD_LAST_NAMES.INT;
  const h = boardHash(`${club.id}:${roleKey}`);
  const first = firsts[h % firsts.length];
  const last = lasts[(h >>> 8) % lasts.length];
  return `${first} ${last}`;
}

function boardPortraitSvg(name, club, role) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('') || 'FC';
  const primary = club?.primary || '#1e4656';
  const secondary = club?.secondary || '#f3d28d';
  const cat = roleCategory(role);
  const accent = cat === 'base' ? '#63e6be' : cat === 'coach' ? '#74c0fc' : secondary;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 88 96" role="img" aria-label="${initials}">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${primary}" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="#0d1e29"/>
      </linearGradient>
    </defs>
    <rect width="88" height="96" rx="10" fill="url(#bg)"/>
    <circle cx="44" cy="34" r="16" fill="#e9eef2" fill-opacity="0.16"/>
    <path d="M16 92c3-19 15-28 28-28s25 9 28 28" fill="#09151e" fill-opacity="0.72"/>
    <path d="M37 64l7 11 7-11" fill="${accent}" fill-opacity="0.88"/>
    <text x="44" y="40" text-anchor="middle" font-family="Segoe UI,system-ui,sans-serif" font-size="16" font-weight="800" fill="#f5f6ed">${initials}</text>
  </svg>`;
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
}

const boardCache = new Map();
const boardById = new Map();

function buildClubBoard(clubId) {
  if (boardCache.has(clubId)) return boardCache.get(clubId);
  const club = typeof byClub !== 'undefined' ? byClub[clubId] : clubs.find(c => c.id === clubId);
  if (!club) return [];

  const rawClub = (typeof clubhouse !== 'undefined' && clubhouse.clubs?.[clubId]) || {};
  const wikiStaff = Array.isArray(rawClub.staff) ? rawClub.staff : [];
  const curated = CURATED_CLUB_BOARD[clubId] ?? [];

  const members = [];
  const seenNames = new Set();

  const registerMember = (entry, sourceLabel) => {
    const cleanName = cleanStaffName(entry.name);
    if (isInvalidStaffEntry(cleanName)) return;
    const normName = boardNorm(cleanName);
    if (seenNames.has(normName)) return;
    seenNames.add(normName);

    const role = boardRoleLabel(entry.role);
    const seed = boardHash(`${clubId}:${normName}:${role}`);
    const wikiMatch = wikiStaff.find(w => boardNorm(cleanStaffName(w.name)) === normName);
    const coachMedia = findCoachMedia(cleanName);
    const image = entry.image || wikiMatch?.image || coachMedia?.image || null;
    const profile = entry.profile || wikiMatch?.profile || coachMedia?.profile || null;
    const source = entry.source || wikiMatch?.source || rawClub.source || null;
    const overall = entry.overall ?? defaultOverallFor(club, role, seed);
    const traits = (entry.traits?.length ? entry.traits : defaultTraitsForRole(role, seed)).filter(t => BOARD_TRAITS[t]);
    const id = entry.id || `board-${clubId}-${normName.replace(/\s+/g, '-')}`;

    const member = {
      id,
      clubId,
      name: cleanName,
      role,
      category: roleCategory(role),
      overall,
      traits,
      wage: entry.wage ?? boardWageFor(overall, role),
      image,
      portrait: image || boardPortraitSvg(cleanName, club, role),
      profile,
      source,
      note: entry.note || '',
      wikiTitle: entry.wikiTitle || '',
      curated: sourceLabel === 'curated'
    };
    members.push(member);
    boardById.set(id, member);
  };

  for (const item of curated) registerMember(item, 'curated');
  const hasCuratedPresident = members.some(m => m.category === 'president');
  for (const item of wikiStaff) {
    if (hasCuratedPresident && roleCategory(item.role) === 'president') continue;
    registerMember(item, 'wiki');
  }

  // Garante que TODO clube do jogo tenha pelo menos os pilares essenciais de direção.
  const essentialRoles = [
    ['president', 'Presidente'],
    ['director', 'Diretor de Futebol'],
    ['base', 'Coordenador de Base']
  ];
  for (const [cat, label] of essentialRoles) {
    if (!members.some(m => m.category === cat)) {
      registerMember({
        name: syntheticPersonName(club, cat),
        role: label
      }, 'generated');
    }
  }

  const order = {president: 1, ceo: 2, director: 3, base: 4, scout: 5, marketing: 6, coach: 7, staff: 8};
  members.sort((a, b) => (order[a.category] ?? 9) - (order[b.category] ?? 9) || b.overall - a.overall);
  boardCache.set(clubId, members);
  return members;
}

const freeAgentBoard = FREE_AGENT_DIRECTORS.map(entry => {
  const coachMedia = findCoachMedia(entry.name);
  const image = entry.image || coachMedia?.image || null;
  const member = {
    ...entry,
    clubId: null,
    category: roleCategory(entry.role),
    wage: entry.wage ?? boardWageFor(entry.overall, entry.role),
    image,
    portrait: image || boardPortraitSvg(entry.name, {primary: '#1c3e4c', secondary: '#f3d28d'}, entry.role),
    profile: entry.profile || coachMedia?.profile || null,
    source: entry.source || entry.profile || null,
    freeAgent: true
  };
  boardById.set(member.id, member);
  return member;
});

function getBoardMemberById(id) {
  if (boardById.has(id)) return boardById.get(id);
  for (const club of clubs) buildClubBoard(club.id);
  return boardById.get(id) ?? null;
}

function allClubBoardMembers() {
  return clubs.flatMap(club => buildClubBoard(club.id));
}

function clubBoardSummary(clubId, extraExecutives = []) {
  const members = [...buildClubBoard(clubId), ...extraExecutives.filter(Boolean)];
  const avgOverall = Math.round(members.reduce((sum, m) => sum + m.overall, 0) / Math.max(1, members.length));
  const traitCounts = {};
  for (const m of members) {
    for (const t of m.traits ?? []) {
      traitCounts[t] = (traitCounts[t] || 0) + 1;
    }
  }
  const activeTraits = Object.keys(traitCounts).sort((a, b) => traitCounts[b] - traitCounts[a]);
  return {members, avgOverall, traitCounts, activeTraits};
}

function boardEffectsFor(state) {
  const extras = [...Object.values(state.executives ?? {}), ...(state.hiredBoard ?? [])];
  const {members, traitCounts} = clubBoardSummary(state.clubId, extras);
  const has = id => (traitCounts[id] ?? 0) > 0;
  const bestIn = (...cats) => members.filter(m => cats.includes(m.category)).reduce((max, m) => Math.max(max, m.overall), 0);
  const directorOverall = bestIn('director', 'scout', 'base');
  const ceoOverall = bestIn('ceo', 'president');
  const coachOverall = bestIn('coach');

  return {
    transferDiscount: (has('negociador') ? 0.07 : 0) + Math.max(0, (directorOverall - 70) * 0.002),
    youthTransferDiscount: has('olheiro') ? 0.10 : 0,
    foreignTransferDiscount: has('scouting') ? 0.09 : 0,
    sponsorBonus: (has('financas') ? 0.09 : 0) + (has('vendedor') ? 0.06 : 0) + (has('marketing') ? 0.05 : 0),
    ticketBonus: has('marketing') ? 0.08 : 0,
    payrollDiscount: (has('austeridade') ? 0.06 : 0) + Math.max(0, (ceoOverall - 72) * 0.0015),
    sportingBonus: (has('vencedor') ? 0.7 : 0) + (has('tatico') ? 0.6 : 0) + (has('grupo') ? 0.45 : 0) + (has('raiz') ? 0.4 : 0) + Math.max(0, (coachOverall - 75) * 0.04),
    approvalShield: has('blindagem') ? 0.35 : 0,
    corporateBonus: has('corporativo') ? 0.6 : 0,
    basePower: members.filter(m => m.traits?.includes('base')).reduce((max, m) => Math.max(max, m.overall), 0),
    baseLeader: members.find(m => m.traits?.includes('base')) ?? null
  };
}

const COACH_ENTOURAGE = {
  'dorival junior': [
    {name: 'Lucas Silvestre', role: 'Auxiliar Técnico', overall: 79, traits: ['tatico', 'grupo'], note: 'Auxiliar fixo e filho de Dorival Júnior.'},
    {name: 'Pedro Sotero', role: 'Auxiliar Técnico', overall: 77, traits: ['tatico']},
    {name: 'Celso Resende', role: 'Preparador Físico', overall: 78, traits: ['grupo']}
  ],
  'tite': [
    {name: 'Matheus Bachi', role: 'Auxiliar Técnico', overall: 80, traits: ['tatico', 'base'], note: 'Auxiliar fixo e filho de Tite.'},
    {name: 'Cléber Xavier', role: 'Auxiliar Técnico', overall: 82, traits: ['tatico', 'grupo']},
    {name: 'Fábio Mahseredjian', role: 'Preparador Físico', overall: 83, traits: ['grupo']}
  ],
  'abel ferreira': [
    {name: 'João Martins', role: 'Auxiliar Técnico', overall: 84, traits: ['tatico', 'vencedor']},
    {name: 'Vitor Castanheira', role: 'Auxiliar Técnico', overall: 82, traits: ['grupo', 'base']},
    {name: 'Carlos Martinho', role: 'Auxiliar Técnico', overall: 80, traits: ['tatico']}
  ],
  'filipe luis': [
    {name: 'Iván Palanco', role: 'Auxiliar Técnico', overall: 80, traits: ['tatico', 'base']},
    {name: 'Márcio Torres', role: 'Auxiliar Técnico', overall: 77, traits: ['grupo']}
  ],
  'fernando diniz': [
    {name: 'Eduardo Barros', role: 'Auxiliar Técnico', overall: 78, traits: ['tatico', 'base']},
    {name: 'Wagner Bertelli', role: 'Preparador Físico', overall: 77, traits: ['grupo']}
  ],
  'renato portaluppi': [
    {name: 'Alexandre Mendes', role: 'Auxiliar Técnico', overall: 78, traits: ['raiz', 'grupo']},
    {name: 'Marcelo Salles', role: 'Auxiliar Técnico', overall: 76, traits: ['grupo']}
  ],
  'rogerio ceni': [
    {name: 'Charles Hembert', role: 'Auxiliar Técnico', overall: 79, traits: ['tatico', 'scouting']},
    {name: 'Leandro Macagnan', role: 'Auxiliar Técnico', overall: 76, traits: ['grupo']}
  ],
  'ramon diaz': [
    {name: 'Emiliano Díaz', role: 'Auxiliar Técnico', overall: 80, traits: ['raiz', 'grupo'], note: 'Auxiliar fixo e filho de Ramón Díaz.'}
  ],
  'marcelo gallardo': [
    {name: 'Matías Biscay', role: 'Auxiliar Técnico', overall: 83, traits: ['vencedor', 'tatico']},
    {name: 'Hernán Buján', role: 'Auxiliar Técnico', overall: 81, traits: ['grupo']}
  ],
  'pep guardiola': [
    {name: 'Juanma Lillo', role: 'Auxiliar Técnico', overall: 86, traits: ['tatico']},
    {name: 'Carlos Vicens', role: 'Auxiliar Técnico', overall: 83, traits: ['tatico', 'base']}
  ]
};

function entourageForCoach(coach, clubId) {
  const list = COACH_ENTOURAGE[boardNorm(coach?.name)];
  if (!list) return [];
  const club = clubId ? byClub[clubId] : null;
  return list.map(item => {
    const id = `entourage-${boardNorm(coach.name).replace(/\s+/g, '-')}-${boardNorm(item.name).replace(/\s+/g, '-')}`;
    const member = {
      id,
      clubId,
      name: item.name,
      role: item.role,
      category: 'staff',
      overall: item.overall,
      traits: item.traits,
      wage: boardWageFor(item.overall, item.role),
      image: null,
      portrait: boardPortraitSvg(item.name, club || {primary: '#1c3e4c', secondary: '#f3d28d'}, item.role),
      note: item.note || `Comissão técnica fixa de ${coach.name}.`,
      tiedToCoachId: coach.id
    };
    boardById.set(id, member);
    return member;
  });
}

function isHeadCoachRole(role) {
  const r = boardNorm(boardRoleLabel(role));
  return r === 'treinador' || r === 'tecnico' || r === 'manager' || r === 'coach';
}

function activeClubBoard(state) {
  const clubId = state.clubId;
  const dismissed = new Set(state.dismissedBoard ?? []);
  const hired = (state.hiredBoard ?? []).filter(m => !dismissed.has(m.id));
  const base = buildClubBoard(clubId).filter(m => !dismissed.has(m.id) && !hired.some(h => h.id === m.id));

  // Cargos únicos: se contratou novo Treinador / Diretor de Futebol / CEO / Coordenador de Base, substitui o da base
  const hiredHasCoach = hired.some(m => isHeadCoachRole(m.role));
  const hiredSingleRoles = new Set(hired.map(m => boardNorm(m.role)));
  const filteredBase = base.filter(m => {
    if (hiredHasCoach && isHeadCoachRole(m.role)) return false;
    if (hiredSingleRoles.has(boardNorm(m.role)) && ['president', 'ceo', 'director', 'base', 'marketing'].includes(m.category)) return false;
    return true;
  });

  const combined = [...hired, ...filteredBase];
  // Adiciona comissão técnica fixa do treinador atualmente ativo no clube
  const activeCoach = combined.find(m => isHeadCoachRole(m.role));
  if (activeCoach) {
    const ent = entourageForCoach(activeCoach, clubId);
    for (const member of ent) {
      if (!dismissed.has(member.id) && !combined.some(c => boardNorm(c.name) === boardNorm(member.name))) {
        combined.push(member);
      }
    }
  }
  const order = {president: 1, ceo: 2, director: 3, base: 4, scout: 5, marketing: 6, coach: 7, staff: 8};
  return combined.sort((a, b) => (order[a.category] ?? 9) - (order[b.category] ?? 9) || b.overall - a.overall);
}

function hydrateStaffPhotos(root = document) {
  if (typeof window === 'undefined' || typeof window.fetchWikiThumbnail !== 'function') return;
  const imgs = [...root.querySelectorAll('img.staff-photo[data-staff-id]')];
  for (const img of imgs) {
    const id = img.dataset.staffId;
    const person = getBoardMemberById(id);
    if (!person || person.image || person._wikiTried) continue;
    person._wikiTried = true;
    const isBra = person.clubId ? (clubhouse.geography[byClub[person.clubId]?.leagueId] ?? '') === 'BRA' : true;
    const langs = isBra ? ['pt', 'en'] : ['en', 'pt'];
    const query = person.wikiTitle || person.name;
    window.fetchWikiThumbnail(query, langs, 'person').then(url => {
      if (!url) return;
      person.image = url;
      for (const el of document.querySelectorAll(`img.staff-photo[data-staff-id="${CSS.escape(id)}"]`)) {
        el.dataset.fallback = person.portrait;
        el.src = url;
      }
    });
  }
}
