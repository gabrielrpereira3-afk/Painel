/* ═══════════════════════════════════════════════════════════
   DATA — All research data extracted from the PDF report
   Pesquisa: Patrimônio Cultural, Economia e Sustentabilidade
   IPHAN / OBEC Bahia — Relatório 2ª Etapa, Seção 1
   ═══════════════════════════════════════════════════════════ */

const COLORS = {
  terracota: '#C4573A',
  ocre:      '#D4A24E',
  verde:     '#3A7D6A',
  azul:      '#2E5D8C',
  roxo:      '#6B4C8A',
  rosa:      '#C47A8A',
  marrom:    '#8B6F47',
  teal:      '#4A8B7F',
  cafe:      '#7A5C3D',
  azulClaro: '#5B8BA8',
};

const PAL = Object.values(COLORS);

// ────────────────────────────── 1.1 PERFIL ──────────────────────────────

const DATA_PERFIL = {
  labels: [
    'Agentes culturais e artísticos',
    'Inst. públicas e pesquisa',
    'Comércio, serviços, turismo e gastronomia',
    'Uso, governança e conservação do patrimônio',
    'Outros'
  ],
  values: [47, 39, 37, 30, 29],   // total 182
  pct:    [25.8, 21.4, 20.3, 16.5, 15.9]
};

const DATA_IDADE = {
  labels: ['18–24', '25–34', '35–44', '45–59', '60–74', '75+'],
  values: [2, 20, 51, 63, 38, 8],
  pct:    [1.1, 11.0, 28.0, 34.6, 20.9, 4.4]
};

const DATA_GENERO = {
  labels: ['Homem cisgênero', 'Mulher cisgênero', 'Outro / Não declarado'],
  values: [106, 73, 3],
  pct:    [58.2, 40.1, 1.6]
};

const DATA_RACA = {
  labels: ['Preta', 'Parda', 'Branca', 'Indígena', 'Outra / Não declarada'],
  values: [73, 58, 40, 5, 6],
  pct:    [40.1, 31.9, 22.0, 2.7, 3.3]
};

const DATA_TEMPO = {
  labels: ['Até 5 anos', '6–10 anos', '11–20 anos', '21–30 anos', '31–40 anos', '41+ anos'],
  values: [20, 25, 43, 30, 22, 32],   // approximate from text proportions
  pct:    [11.6, 14.5, 23.6, 17.4, 12.7, 17.6]
};

const DATA_RENDA = {
  labels: [
    'Até 1 SM',
    '1–2 SM\n(R$1.518–3.036)',
    '2–3 SM\n(R$3.036–4.554)',
    '3–5 SM',
    '5–10 SM',
    '10+ SM',
    'Não respondeu'
  ],
  values: [17, 29, 27, 23, 20, 11, 16],
  pct:    [11.9, 20.3, 18.9, 16.1, 14.0, 7.7, 11.2]
};

const DATA_RECOMPENSA = {
  labels: [
    'Reconhecimento pela comunidade',
    'Gerar renda com o bem cultural',
    'Reconhecimento pelos poderes públicos',
    'Contemplação em editais de fomento',
    'Premiações de trajetória'
  ],
  values: [114, 80, 51, 50, 41],
  pct:    [79.7, 55.9, 35.7, 35.0, 28.7]
};

// ────────────────────────── 1.2 TRABALHO E RENDA ──────────────────────────

const DATA_GERA_RENDA = {
  labels: ['Sim', 'Não'],
  values: [126, 17],
  pct:    [88.1, 11.9]
};

const DATA_PROP_RENDA = {
  labels: ['Até 25%', '26–50%', '51–75%', '76–99%', '100%'],
  values: [45, 20, 15, 12, 34],
  pct:    [35.7, 15.9, 11.9, 9.5, 27.0]
};

const DATA_HORAS = {
  labels: ['Até 10h', '11–20h', '21–30h', '31–40h', '40+ h'],
  values: [10, 12, 10, 20, 45],
  pct:    [10.3, 12.4, 10.3, 20.6, 46.4]
};

const DATA_VINCULO = {
  labels: [
    'Formal (CLT/PJ/autônomo)',
    'Informal regular',
    'Informal esporádico',
    'Voluntário'
  ],
  values: [60, 42, 11, 3],   // N=119 (3 missing = other)
  pct:    [50.4, 35.3, 9.2, 2.5]
};

const DATA_PREVIDENCIA = {
  labels: ['Contribui', 'Não contribui'],
  values: [98, 45],
  pct:    [68.5, 31.5]
};

const DATA_ORGANIZACAO = {
  labels: [
    'Grupo, coletivo ou comunidade',
    'Individualmente / conta própria',
    'Empresa privada',
    'OSC',
    'Instituição pública'
  ],
  values: [60, 48, 6, 5, 3],
  pct:    [47.6, 38.1, 4.8, 4.0, 2.4]
};

// ────────────────────── 1.3 ORGANIZAÇÃO PRODUTIVA ──────────────────────

const DATA_PRODUTOS = {
  labels: [
    'Cachê de apresentações',
    'Aulas, oficinas, cursos',
    'Produção de eventos/festivais',
    'Artesanato tradicional',
    'Publicações/gravações/mídias',
    'Alimentação e produtos típicos',
    'Roupas/adereços/figurinos',
    'Peças de design/decoração',
    'Serviços turísticos',
    'Instrumentos musicais/rituais',
    'Venda de ingressos',
    'Mediação cultural',
    'Consultorias e gestão',
    'Outros',
    'Outros serviços técnicos',
    'Conservação e restauração'
  ],
  values: [76, 63, 59, 53, 51, 50, 47, 41, 28, 23, 21, 17, 20, 14, 5, 6],
  pct:    [53.1, 44.1, 41.3, 37.1, 35.7, 35.0, 32.9, 28.7, 19.6, 16.1, 14.7, 11.9, 14.0, 9.8, 3.5, 4.2]
};

const DATA_GASTOS = {
  labels: [
    'Materiais, equip. e insumos',
    'Infraestrutura física',
    'Colaboradores/prestadores',
    'Circulação e formação',
    'Impostos e taxas',
    'Comunicação e divulgação'
  ],
  altoMuitoAlto: [54.4, 43.4, 29.7, 28.6, 26.4, 15.9],
  naoSeAplica:   [0, 0, 28.0, 0, 33.5, 27.5]
};

const DATA_CANAIS = {
  labels: [
    'Apresentações e eventos',
    'Redes sociais',
    'Atuação móvel (espaços públicos)',
    'Ponto de venda físico',
    'Correios/transportadoras',
    'Atravessadores',
    'Sites e lojas virtuais'
  ],
  comercializacao: [65.0, 54.5, 47.6, 46.2, 33.6, 32.2, 11.2],
  divulgacao:      [60.1, 82.5, 41.3, 30.1, 4.2, 0, 16.8]
};

const DATA_RESULTADO = {
  labels: ['Lucro', 'Equilíbrio', 'Prejuízo', 'Sem receitas/gastos'],
  values: [81, 41, 15, 6],
  pct:    [56.6, 28.7, 10.5, 4.2]
};

const DATA_PREJUIZO = {
  labels: ['Não', 'Sim', 'Não respondeu'],
  values: [81, 58, 4],
  pct:    [56.6, 40.6, 2.8]
};

const DATA_DESAFIOS = {
  labels: [
    'Falta de capital de giro',
    'Falta de reconhecimento do valor simbólico',
    'Barreiras legais e burocráticas',
    'Custo elevado de produção',
    'Falta de apoio técnico/capacitação',
    'Dificuldade de precificação',
    'Mão de obra qualificada',
    'Discriminação e desigualdades',
    'Acesso a insumos locais',
    'Logística e transporte',
    'Acesso a canais de venda',
    'Redes sociais e plataformas',
    'Atendimento ao público'
  ],
  values: [86, 85, 79, 77, 68, 56, 54, 52, 50, 41, 36, 25, 11],
  pct:    [60.1, 59.4, 55.2, 53.9, 47.6, 39.2, 37.8, 36.4, 35.0, 28.7, 25.2, 17.5, 7.7]
};

// ────────────────────── 1.4 FOMENTO ──────────────────────

const DATA_FONTES = {
  labels: [
    'Comercialização de produtos/serviços',
    'Recursos públicos (editais, incentivos, subsídios)',
    'Cessão de espaços e infraestrutura pública',
    'Trocas e redes de ajuda',
    'Empresas privadas ou pessoas',
    'Inst. de ensino e pesquisa',
    'OSCs e redes colaborativas',
    'Campanhas e vaquinhas',
    'Licenciamento e direitos autorais'
  ],
  values: [145, 119, 104, 97, 90, 75, 69, 52, 35],
  pct:    [79.7, 65.4, 57.2, 53.3, 49.5, 41.2, 37.9, 28.8, 19.2]
};

const DATA_EDITAIS = {
  labels: [
    'Submeteu e foi aprovado',
    'Submeteu, não foi aprovado',
    'Nunca submeteu — limitações técnicas',
    'Nunca submeteu — desconhecimento',
    'Nunca submeteu — insegurança',
    'Nunca submeteu — outras razões'
  ],
  values: [84, 14, 11, 9, 5, 7],
  pct:    [58.7, 9.8, 7.7, 6.3, 3.5, 4.9]
};

const DATA_DIREITOS = {
  labels: [
    'Já registrou/protegeu',
    'Não fez',
    'Considerou mas não avançou',
    'Não respondeu'
  ],
  values: [40, 54, 35, 14],
  pct:    [28.0, 37.8, 24.5, 9.8]
};

const DATA_FREQ_FOMENTO = {
  labels: [
    'Editais (fomento direto)',
    'Cursos/oficinas/capacitações',
    'Convênios com órgãos públicos',
    'Prêmios',
    'Leis de incentivo'
  ],
  recorrente:  [32.9, 27.3, 21.0, 10.0, 12.6],
  esporadico:  [30.8, 32.9, 29.4, 17.5, 12.6],
  nunca:       [31.5, 27.3, 35.0, 49.0, 63.6]
};

const DATA_ORIGEM_FOMENTO = {
  labels: [
    'Órgãos municipais de cultura',
    'Órgãos estaduais de cultura',
    'Ministério da Cultura',
    'Outro órgão municipal',
    'Outro órgão estadual',
    'Outro órgão federal',
    'IPHAN',
    'Órgãos internacionais',
    'Não se aplica'
  ],
  values: [65, 61, 45, 29, 23, 21, 13, 5, 41],
  pct:    [45.5, 42.7, 31.5, 20.3, 16.1, 14.7, 9.1, 3.5, 28.7]
};

const DATA_APOIO = {
  labels: [
    'Geração de renda para mestres',
    'Editais pelo IPHAN',
    'Capacitação de gestores',
    'Garantia de aposentadoria',
    'Subsídios para reforma de imóveis'
  ],
  values: [81, 58, 42, 41, 41],
  pct:    [44.5, 31.9, 23.1, 22.5, 22.5]
};

// ────────────────────── RISCOS ──────────────────────

const DATA_RISCOS = {
  labels: [
    'Sustentabilidade econômica',
    'Falta de reconhecimento/valorização',
    'Conflitos políticos/institucionais',
    'Desinteresse da juventude',
    'Falta de pessoas para continuar',
    'Sustentabilidade ambiental',
    'Conflitos internos',
    'Não identifica riscos'
  ],
  values: [117, 97, 95, 86, 74, 45, 35, 6],
  pct:    [64.3, 53.3, 52.2, 47.3, 40.7, 24.7, 19.3, 3.3]
};

// ────────────────── COMPARE DATA MAP ──────────────────
const COMPARE_MAP = {
  perfil:    { title: 'Perfil de Agentes Vinculados (N=182)', data: DATA_PERFIL },
  idade:     { title: 'Faixa Etária (N=182)',                  data: DATA_IDADE },
  genero:    { title: 'Gênero (N=182)',                        data: DATA_GENERO },
  raca:      { title: 'Cor / Raça (N=182)',                    data: DATA_RACA },
  renda:     { title: 'Faixa de Renda Mensal (N=143)',         data: DATA_RENDA },
  horas:     { title: 'Horas Semanais Dedicadas (N=97)',       data: DATA_HORAS },
  resultado: { title: 'Resultado Econômico (N=143)',           data: DATA_RESULTADO }
};
