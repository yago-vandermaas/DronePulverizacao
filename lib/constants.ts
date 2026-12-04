export interface MetricItem {
  id: string;
  prefix?: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
  code: string;
}

export interface BentoItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  specs: string[];
  image: string;
  imageAlt: string;
  span: "wide" | "tall" | "standard";
}

export interface ProcessStep {
  number: string;
  code: string;
  title: string;
  shortTitle: string;
  description: string;
  parameters: { label: string; value: string }[];
  visualMode: "mapping" | "routing" | "spraying" | "telemetry";
}

export interface CropItem {
  id: string;
  name: string;
  tag: string;
  highlight?: boolean;
  headline: string;
  description: string;
  targets: string[];
  operationalGain: string;
  image: string;
  imageAlt: string;
}

export interface ComplianceItem {
  code: string;
  title: string;
  authority: string;
  description: string;
}

export const SITE_CONTACT = {
  company: "DronePulverização — Soluções Agropecuárias",
  shortName: "DronePulverização",
  cityBase: "Nanuque - MG",
  regionCoverage: "Vale do Mucuri, Extremo Sul da Bahia e Norte do Espírito Santo",
  whatsappNumber: "5533999842100",
  whatsappDisplay: "(33) 99984-2100",
  email: "contato@dronepulverizacao.com.br",
  instagram: "@dronepulverizacao",
  hours: "Segunda a Sábado • Operações no amanhecer e entardecer",
};

export const IMPACT_METRICS: MetricItem[] = [
  {
    id: "water",
    prefix: "-",
    value: 90,
    suffix: "%",
    label: "Volume de água na calda",
    detail:
      "Aplicação em ultra-baixo volume (UBV) com atomização controlada e alta concentração foliar, reduzindo drasticamente o transporte de água na fazenda.",
    code: "MODO UBV",
  },
  {
    id: "trampling",
    value: 0,
    suffix: "%",
    label: "Amassamento da lavoura",
    detail:
      "Elimina perdas médias de 3% a 7% causadas pelo rodado de tratores em lavouras adensadas, preservando ramos produtivos do café e o perfil do solo.",
    code: "IMPACTO ZERO",
  },
  {
    id: "rtk",
    prefix: "±",
    value: 2,
    suffix: " cm",
    label: "Precisão de rota RTK",
    detail:
      "Navegação georreferenciada com correção em tempo real que evita falhas de faixa e sobreposição dupla de defensivos ou fertilizantes foliares.",
    code: "PRECISÃO RTK",
  },
  {
    id: "rain",
    value: 100,
    suffix: "%",
    label: "Apto pós-chuva e em declives",
    detail:
      "Decolagem imediata mesmo com solo encharcado ou em morros onde máquinas terrestres atolam ou perdem estabilidade, garantindo a janela ideal.",
    code: "ALL-TERRAIN",
  },
];

export const BENTO_SERVICES: BentoItem[] = [
  {
    id: "atomization",
    code: "ENGENHARIA DE GOTA",
    title: "Atomização Centrífuga & Penetração no Baixeiro",
    subtitle: "Bicos rotativos com espectro uniforme",
    description:
      "O fluxo de ar descendente gerado pelos rotores (vórtice) abre o dossel da planta e impulsiona microgotas uniformes até a face inferior das folhas — decisivo no controle de ferrugem, broca e bicho-mineiro no café.",
    specs: ["Espectro 60–300 micra", "Taxa variável programada", "Cobertura superior e inferior"],
    image: "/images/nozzle-atomization.jpg",
    imageAlt: "Bico centrífugo rotativo de drone agrícola pulverizando microgotas em alta precisão",
    span: "wide",
  },
  {
    id: "terrain",
    code: "RELEVO DE MINAS",
    title: "Domínio em Topografia Inclinada",
    subtitle: "Radar de acompanhamento de terreno em tempo real",
    description:
      "Leitura contínua do relevo mantendo altura constante sobre a copa mesmo em grotas, terraços, curvas de nível e encostas íngremes onde o trator não entra com segurança.",
    specs: ["Radar milimétrico ativo", "Desvio automático de árvores", "Altitude constante na copa"],
    image: "/images/steep-coffee-terrain.jpg",
    imageAlt: "Drone pulverizando lavoura de café em encosta inclinada seguindo curvas de nível",
    span: "standard",
  },
  {
    id: "mobile-unit",
    code: "AUTONOMIA TOTAL",
    title: "Unidade Móvel Autônoma na Fazenda",
    subtitle: "Estrutura própria do preparo de calda à recarga",
    description:
      "Nossa equipe chega à sua propriedade com veículo equipado, misturador dedicado de calda limpa, geradores de recarga rápida e estação meteorológica portátil. Você acompanha tudo sem parar o restante da fazenda.",
    specs: ["Misturador rápido de calda", "Geração própria em campo", "Logística zero para o produtor"],
    image: "/images/field-mobile-unit.jpg",
    imageAlt: "Unidade móvel autônoma da DronePulverização em operação de campo ao entardecer com operador RTK",
    span: "standard",
  },
  {
    id: "window",
    code: "JANELA FITOSSANITÁRIA",
    title: "Agilidade Extrema Após Chuvas",
    subtitle: "Aplique exatamente quando a praga exige",
    description:
      "Em períodos chuvosos no Vale do Mucuri, esperar o solo secar para entrar com trator custa produtividade. O drone entra logo após a estiagem da chuva, mantendo o controle sanitário no dia certo.",
    specs: ["Zero compactação do solo", "Operação no amanhecer e entardecer", "Atendimento a todos os portes"],
    image: "/images/hero-coffee-spray.jpg",
    imageAlt: "Drone de pulverização atuando ao amanhecer sobre lavoura de café com luzes técnicas azuis",
    span: "wide",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    code: "ETAPA 01 // RECONHECIMENTO",
    title: "Avaliação Técnica & Levantamento do Talhão",
    shortTitle: "Levantamento do Talhão",
    description:
      "Identificamos limites da área, desníveis, postes, cercas, árvores isoladas e condições de acesso junto ao produtor ou agrônomo responsável, dimensionando a equipe ideal para pequenas ou grandes glebas.",
    parameters: [
      { label: "Foco", value: "Demarcação de bordas e obstáculos" },
      { label: "Porte", value: "Pequenas, médias e grandes áreas" },
      { label: "Região", value: "Nanuque - MG e municípios vizinhos" },
    ],
    visualMode: "mapping",
  },
  {
    number: "02",
    code: "ETAPA 02 // PLANEJAMENTO DIGITAL",
    title: "Roteamento RTK & Calibração da Calda",
    shortTitle: "Plano de Voo RTK",
    description:
      "Traçamos as faixas de voo com precisão centimétrica, definindo largura de faixa, altura sobre o dossel, velocidade de cruzeiro, vazão por hectare (L/ha) e tamanho de gota ideal para o alvo biológico.",
    parameters: [
      { label: "Navegação", value: "Correção RTK ±2 cm" },
      { label: "Calibração", value: "Vazão e micragem sob demanda" },
      { label: "Clima", value: "Checagem de vento, T° e umidade" },
    ],
    visualMode: "routing",
  },
  {
    number: "03",
    code: "ETAPA 03 // EXECUÇÃO AÉREA",
    title: "Pulverização de Precisão Assistida",
    shortTitle: "Pulverização em Campo",
    description:
      "Com a unidade móvel montada na bordadura, a frota executa os voos autônomos sob supervisão constante do piloto e auxiliar técnico, garantindo deposição uniforme sem pisoteio nem deriva excessiva.",
    parameters: [
      { label: "Deposição", value: "Vórtice ativo no baixeiro" },
      { label: "Autonomia", value: "Recarga contínua via gerador" },
      { label: "Solo", value: "0% de compactação ou amassamento" },
    ],
    visualMode: "spraying",
  },
  {
    number: "04",
    code: "ETAPA 04 // RASTREABILIDADE",
    title: "Relatório Técnico Pós-Voo",
    shortTitle: "Relatório Pós-Voo",
    description:
      "Ao finalizar a aplicação, entregamos o registro completo da operação: mapa das faixas percorridas, área exata pulverizada em hectares, volume aplicado e horário das janelas climáticas.",
    parameters: [
      { label: "Entregável", value: "Mapa de cobertura executada" },
      { label: "Transparência", value: "Área exata aplicada em ha" },
      { label: "Histórico", value: "Registro para gestão da fazenda" },
    ],
    visualMode: "telemetry",
  },
];

export const CROPS_LIST: CropItem[] = [
  {
    id: "cafe",
    name: "Cafeicultura (Destaque Regional)",
    tag: "CARRO-CHEFE • ARÁBICA & CONILON",
    highlight: true,
    headline: "Proteção completa do ponteiro ao baixeiro sem quebrar um único ramo.",
    description:
      "Lavouras de café adensadas ou em morros sofrem com o trator: quebra de galhos produtivos, derrubada de chumbinho e dificuldade de acesso após chuvas. A pulverização com drones DronePulverização entrega cobertura homogênea com vórtice descendente e zero dano mecânico.",
    targets: [
      "Fungicidas para ferrugem e cercosporiose",
      "Controle de broca e bicho-mineiro",
      "Adubação foliar e bioestimulantes",
      "Operação precisa em morros e ruas estreitas",
    ],
    operationalGain: "Preserva até 100% da integridade física da planta durante a florada e granação.",
    image: "/images/steep-coffee-terrain.jpg",
    imageAlt: "Pulverização com drone em cafezal montanhoso de Minas Gerais",
  },
  {
    id: "pastagem",
    name: "Pastagens & Pecuária",
    tag: "CONTROLE DE INVASORAS",
    headline: "Limpeza estratégica de pastos sujos, encostas e áreas de difícil acesso.",
    description:
      "Forte vocação do Vale do Mucuri, a pecuária exige manutenção constante contra plantas daninhas e cigarrinhas sem perder dias com aplicação costal ou danificar áreas de várzea e morro.",
    targets: [
      "Herbicidas seletivos em folha larga",
      "Aplicação localizada em reboleiras",
      "Controle de cigarrinha-das-pastagens",
      "Adubação foliar para recuperação de vigor",
    ],
    operationalGain: "Rendimento superior em áreas declivosas e acesso imediato após chuvas.",
    image: "/images/crops-pasture-aerial.jpg",
    imageAlt: "Vista aérea de pastagens verdes e topografia no Vale do Mucuri",
  },
  {
    id: "cana",
    name: "Cana-de-Açúcar",
    tag: "MANEJO & MATURAÇÃO",
    headline: "Aplicação de maturadores, inseticidas e controle pós-emergente sem pisoteio.",
    description:
      "Quando a cana fecha a entrelinha, o maquinário terrestre deixa de ser viável. O drone realiza aplicações aéreas de precisão em bordaduras, talhões irregulares e janelas de maturação.",
    targets: [
      "Aplicação de maturadores e reguladores",
      "Controle de cigarrinha e broca-da-cana",
      "Dessecação localizada e catação de daninhas",
      "Preservação total das soqueiras",
    ],
    operationalGain: "Elimina amassamento de soqueira em lavoura já desenvolvida.",
    image: "/images/hero-coffee-spray.jpg",
    imageAlt: "Drone realizando pulverização agrícola de alta precisão ao amanhecer",
  },
  {
    id: "eucalipto",
    name: "Eucalipto & Silvicultura",
    tag: "FLORESTAS PLANTADAS",
    headline: "Agilidade no manejo inicial e controle sanitário em maciços florestais.",
    description:
      "Aplicação precisa em talhões jovens e áreas acidentadas, superando tocos, galhadas e desníveis onde o trator encontra alto risco operacional.",
    targets: [
      "Controle pré e pós-plantio de invasoras",
      "Manejo de pragas foliares",
      "Aplicação de nutrientes foliares",
      "Adaptação automática à altura de copa",
    ],
    operationalGain: "Segurança operacional em terrenos com restos florestais e aclives.",
    image: "/images/crops-pasture-aerial.jpg",
    imageAlt: "Topografia rural e áreas produtivas vistas do alto no leste mineiro",
  },
  {
    id: "graos-frutas",
    name: "Milho, Grãos & Fruticultura",
    tag: "LAVOURAS REGIONAIS",
    headline: "Versatilidade para milho, mamão, citros, cacau e demais cultivos da região.",
    description:
      "Atendemos pequenos, médios e grandes produtores com a mesma rigorosidade técnica. Entre em contato para avaliarmos as especificidades da sua cultura e relevo.",
    targets: [
      "Cigarrinha-do-milho e lagartas no cartucho",
      "Manejo sanitário em pomares e frutíferas",
      "Dessecação pré-colheita sem trilhas de pneu",
      "Dimensionamento flexível para cada propriedade",
    ],
    operationalGain: "Atendimento sob medida independente do tamanho do talhão.",
    image: "/images/field-mobile-unit.jpg",
    imageAlt: "Equipe técnica DronePulverização preparando operação de voo na propriedade rural",
  },
];

export const COMPLIANCE_PILLARS: ComplianceItem[] = [
  {
    code: "REG-01",
    title: "Operação Homologada",
    authority: "ANAC • DECEA / SARPAS • MAPA",
    description:
      "Voos planejados dentro da legislação aeroagrícola vigente, com aeronaves cadastradas, solicitações de espaço aéreo quando aplicável e observância às normas do Ministério da Agricultura.",
  },
  {
    code: "CLIMA-02",
    title: "Monitoramento Anti-Deriva",
    authority: "TERMO-HIGRO-ANEMÔMETRO EM CAMPO",
    description:
      "Aferição contínua de velocidade do vento, temperatura e umidade relativa antes e durante cada decolagem. Não aplicamos fora da janela segura — o ativo fica na folha, não no ar.",
  },
  {
    code: "CAMPO-03",
    title: "Estrutura 100% Autônoma",
    authority: "UNIDADE MÓVEL PRÓPRIA",
    description:
      "Misturador de calda com água limpa, geradores dedicados e logística de baterias para manter ritmo contínuo de trabalho sem sobrecarregar a estrutura elétrica da fazenda.",
  },
  {
    code: "LOG-04",
    title: "Rastreabilidade por Talhão",
    authority: "LAUDO & MAPA PÓS-APLICAÇÃO",
    description:
      "Cada operação gera registro georreferenciado das passadas executadas, confirmando cobertura uniforme, área real trabalhada e transparência total para o produtor.",
  },
];

export const REGIONAL_MUNICIPALITIES = [
  "Nanuque - MG",
  "Carlos Chagas - MG",
  "Serra dos Aimorés - MG",
  "Teófilo Otoni - MG",
  "Mucuri - BA",
  "Teixeira de Freitas - BA",
  "Montanha - ES",
  "Pinheiros - ES",
];

