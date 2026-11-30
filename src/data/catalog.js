/**
 * Catálogo de traduções bíblicas livres ou em domínio público avaliadas
 * para uso em aplicativos abertos (como o biblereaderapp).
 */

export const SAMPLE_VERSES = [
  { id: 'jo-3-16', reference: 'João 3:16' },
  { id: 'sl-23-1', reference: 'Salmos 23:1' },
]

export const BIBLE_CATALOG = [
  {
    id: 'alm1911',
    name: 'Almeida 1911',
    fullName: 'João Ferreira de Almeida (Edição de 1911)',
    language: 'pt-BR',
    languageLabel: 'Português',
    year: 1911,
    status: 'bundled',
    statusLabel: 'Integrada no app',
    license: 'Domínio público',
    licenseType: 'public-domain',
    licenseUrl: 'https://pt.wikipedia.org/wiki/Dom%C3%ADnio_p%C3%BAblico',
    attribution: null,
    sourceName: 'BibliaJFAAL/JFAAL',
    sourceUrl: 'https://github.com/BibliaJFAAL/JFAAL',
    textTradition: 'Textus Receptus',
    orthography: 'Pré-reforma ortográfica (grafia de 1911)',
    formats: ['JSON (por livro)'],
    description:
      'Tradução clássica de Almeida na edição de 1911. Por ser anterior às reformas ortográficas, mantém grafias como "unigenito", "aquelle" e "n\'elle".',
    caveats:
      'Ortografia arcaica pode dificultar a leitura para parte do público atual, mas o texto é historicamente consolidado e livre de direitos autorais.',
    samples: {
      'jo-3-16':
        "Porque Deus amou o mundo de tal maneira, que deu o seu Filho unigenito, para que todo aquelle que n'elle crê não pereça, mas tenha a vida eterna.",
      'sl-23-1': 'O Senhor é o meu pastor, nada me faltará.',
    },
  },
  {
    id: 'blivre',
    name: 'Bíblia Livre',
    fullName: 'Bíblia Livre (2018)',
    language: 'pt-BR',
    languageLabel: 'Português',
    year: 2018,
    status: 'bundled',
    statusLabel: 'Integrada no app',
    license: 'CC BY 4.0 Brasil',
    licenseType: 'cc-by',
    licenseUrl: 'https://creativecommons.org/licenses/by/4.0/deed.pt_BR',
    attribution: 'Copyright © 2018 Diego Santos, Mario Sérgio e Marco Teles',
    sourceName: 'eBible.org — porbr2018',
    sourceUrl: 'https://ebible.org/find/show.php?id=porbr2018',
    textTradition: 'Textus Receptus',
    orthography: 'Ortografia atual (Acordo Ortográfico)',
    formats: ['USFM', 'JSON', 'ePub', 'Sword'],
    description:
      'Revisão do texto de Almeida feita sobre o Textus Receptus e publicada em ortografia atual. Mantém o vocabulário tradicional sem a grafia antiga.',
    caveats:
      'Exige atribuição explícita aos autores (CC BY 4.0) em local visível ao leitor.',
    samples: {
      'jo-3-16':
        'Porque Deus amou ao mundo de tal maneira, que deu o seu Filho unigênito; para que todo aquele que nele crê não pereça, mas tenha a vida eterna.',
      'sl-23-1': 'O SENHOR é meu pastor, nada me faltará.',
    },
  },
  {
    id: 'bpm',
    name: 'Bíblia Portuguesa Mundial',
    fullName: 'Bíblia Portuguesa Mundial (BPM / porbrbsl)',
    language: 'pt-BR',
    languageLabel: 'Português',
    year: 2026,
    status: 'candidate',
    statusLabel: 'Candidata para análise',
    license: 'Domínio público',
    licenseType: 'public-domain',
    licenseUrl: 'https://ebible.org/find/show.php?id=porbrbsl',
    attribution: null,
    sourceName: 'eBible.org — porbrbsl',
    sourceUrl: 'https://ebible.org/find/show.php?id=porbrbsl',
    textTradition: 'Tradução moderna (base aberta)',
    orthography: 'Português brasileiro atual',
    formats: ['USFM', 'HTML', 'ePub', 'Sword'],
    description:
      'Tradução em português brasileiro contemporâneo disponibilizada abertamente em domínio público no eBible.org (66 livros + deuterocanônicos).',
    caveats:
      'Projeto em revisão contínua (rascunho); inclui notas de rodapé no HTML/USFM que devem ser filtradas na importação.',
    samples: {
      'jo-3-16':
        'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.',
      'sl-23-1': 'O SENHOR é o meu pastor; nada me faltará.',
    },
  },
  {
    id: 'poronbv',
    name: 'Open Nova Bíblia Viva (2007)',
    fullName: 'Biblica® Open Nova Bíblia Viva 2007',
    language: 'pt-BR',
    languageLabel: 'Português',
    year: 2007,
    status: 'candidate',
    statusLabel: 'Candidata para análise',
    license: 'CC BY-SA 4.0',
    licenseType: 'cc-by-sa',
    licenseUrl: 'https://ebible.org/find/show.php?id=poronbv',
    attribution: 'Copyright © 2007, 2010 Biblica, Inc.',
    sourceName: 'eBible.org — poronbv',
    sourceUrl: 'https://ebible.org/find/show.php?id=poronbv',
    textTradition: 'Equivalência dinâmica (linguagem contemporânea)',
    orthography: 'Português brasileiro atual',
    formats: ['USFM', 'HTML', 'ePub', 'Sword'],
    description:
      'Edição aberta da Nova Bíblia Viva publicada pela Biblica sob licença Creative Commons para uso e redistribuição com atribuição e ShareAlike.',
    caveats:
      'Exige atribuição à Biblica, Inc. e compartilhamento pela mesma licença (CC BY-SA 4.0).',
    samples: {
      'jo-3-16':
        'Porque Deus amou tanto o mundo que deu o seu Filho único para que todo aquele que crer nele não pereça, mas tenha a vida eterna.',
      'sl-23-1': 'O Senhor é o meu pastor. Ele me dá tudo de que preciso!',
    },
  },
  {
    id: 't4t',
    name: 'Tradução para Tradutores (T4T)',
    fullName: 'A Bíblia Sagrada, Tradução para Tradutores',
    language: 'pt-BR',
    languageLabel: 'Português',
    year: 2018,
    status: 'candidate',
    statusLabel: 'Candidata para análise',
    license: 'CC BY-SA 4.0',
    licenseType: 'cc-by-sa',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.pt_BR',
    attribution: 'Copyright © 2018 Ellis W. Deibler, Jr. — eBible.org',
    sourceName: 'eBible.org — portft',
    sourceUrl: 'https://ebible.org/find/show.php?id=portft',
    textTradition: 'Tradução expandida orientada a significado',
    orthography: 'Português brasileiro atual',
    ntOnly: true,
    formats: ['USFM', 'HTML', 'ePub', 'Sword'],
    description:
      'Tradução explicativa pensada para tornar implícitos claros no texto. Útil como texto de apoio/estudo.',
    caveats:
      'Contém apenas o Novo Testamento (27 livros). Licença CC BY-SA 4.0 exige atribuição e ShareAlike.',
    samples: {
      'jo-3-16':
        'Deus nos amou tanto a nós, os habitantes do mundo, que deu seu único Filho como sacrifício por nós, para que todos os que crerem/confiarem nele possam não ficar separados de Deus para sempre. Pelo contrário, eles vão viver para sempre.',
    },
  },
  {
    id: 'porblt',
    name: 'Bíblia Livre Para Todos',
    fullName: 'Bíblia Livre Para Todos (Free Bible Version)',
    language: 'pt-BR',
    languageLabel: 'Português',
    year: 2022,
    status: 'candidate',
    statusLabel: 'Candidata para análise',
    license: 'Licença aberta (verificar termos)',
    licenseType: 'cc-by',
    licenseUrl: 'https://ebible.org/find/show.php?id=porblt',
    attribution: 'Copyright © 2022 Free Bible Ministry, Inc.',
    sourceName: 'eBible.org — porblt',
    sourceUrl: 'https://ebible.org/find/show.php?id=porblt',
    textTradition: 'Baseada na Free Bible Version com consulta ao grego/hebraico',
    orthography: 'Português brasileiro atual',
    ntOnly: true,
    formats: ['USFM', 'HTML', 'ePub', 'Sword'],
    description:
      'Tradução em linguagem natural e direta do Novo Testamento para o português brasileiro.',
    caveats:
      'Contém apenas o Novo Testamento (27 livros). Confirmar cláusula exata de redistribuição na página do projeto.',
    samples: {
      'jo-3-16':
        'Pois Deus amou tanto o mundo, que deu o seu único Filho, para que todos os que acreditam nele não morram, mas, sim, tenham a vida eterna.',
    },
  },
  {
    id: 'tb1917',
    name: 'Tradução Brasileira (1917)',
    fullName: 'Tradução Brasileira — Edição Histórica de 1917',
    language: 'pt-BR',
    languageLabel: 'Português',
    year: 1917,
    status: 'candidate',
    statusLabel: 'Candidata para análise',
    license: 'Domínio público (edição 1917)',
    licenseType: 'public-domain',
    licenseUrl: 'https://pt.wikisource.org/wiki/B%C3%ADblia_Sagrada_(Tradu%C3%A7%C3%A3o_Brasileira)',
    attribution: null,
    sourceName: 'Wikisource / CrossWire Sword',
    sourceUrl: 'https://pt.wikisource.org/wiki/B%C3%ADblia_Sagrada_(Tradu%C3%A7%C3%A3o_Brasileira)',
    textTradition: 'Texto Crítico / Originais (primeira tradução direta no Brasil)',
    orthography: 'Ortografia de época (1917)',
    formats: ['Wikisource', 'Sword'],
    description:
      'Primeira tradução completa da Bíblia realizada diretamente no Brasil a partir do hebraico, aramaico e grego.',
    caveats:
      'Atenção à fonte: apenas o texto histórico de 1917 está em domínio público. A edição moderna revisada pela SBB (2010) possui direitos autorais.',
    samples: {},
  },
  {
    id: 'ar',
    name: 'Almeida Recebida',
    fullName: 'Almeida Recebida (AR)',
    language: 'pt-BR',
    languageLabel: 'Português',
    year: 2011,
    status: 'evaluating',
    statusLabel: 'Em verificação de licença',
    license: 'Domínio público (alegado — verificar fonte)',
    licenseType: 'public-domain',
    licenseUrl: 'https://almeidarecebida.org/',
    attribution: null,
    sourceName: 'almeidarecebida.org / repositórios abertos',
    sourceUrl: 'https://almeidarecebida.org/',
    textTradition: 'Textus Receptus',
    orthography: 'Ortografia atual',
    formats: ['JSON', 'SQLite', 'Zefania XML'],
    description:
      'Revisão baseada na tradução de Almeida alinhada ao Textus Receptus.',
    caveats:
      'Alguns sites distribuidores apresentam termos mistos de uso; confirmar o cabeçalho de licença do arquivo-fonte específico antes da redistribuição.',
    samples: {},
  },
  {
    id: 'web',
    name: 'World English Bible (WEB)',
    fullName: 'World English Bible',
    language: 'en',
    languageLabel: 'Inglês',
    year: 2020,
    status: 'candidate',
    statusLabel: 'Candidata para análise',
    license: 'Domínio público',
    licenseType: 'public-domain',
    licenseUrl: 'https://ebible.org/find/show.php?id=engwebp',
    attribution: null,
    sourceName: 'eBible.org — engwebp',
    sourceUrl: 'https://ebible.org/find/show.php?id=engwebp',
    textTradition: 'Texto Majoritário / ASV 1901 atualizada',
    orthography: 'Inglês moderno',
    formats: ['USFM', 'HTML', 'ePub', 'Sword'],
    description:
      'Tradução moderna em inglês explicitamente dedicada ao domínio público, sem restrições de cópia ou uso comercial.',
    caveats:
      'Excelente opção caso o aplicativo passe a oferecer leitura paralela em inglês.',
    samples: {
      'jo-3-16':
        'For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.',
      'sl-23-1': 'The LORD is my shepherd; I shall lack nothing.',
    },
  },
  {
    id: 'bsb',
    name: 'Berean Standard Bible (BSB)',
    fullName: 'Berean Standard Bible',
    language: 'en',
    languageLabel: 'Inglês',
    year: 2023,
    status: 'candidate',
    statusLabel: 'Candidata para análise',
    license: 'Domínio público / CC0',
    licenseType: 'public-domain',
    licenseUrl: 'https://berean.bible/terms.htm',
    attribution: null,
    sourceName: 'scrollmapper/bible_databases',
    sourceUrl: 'https://github.com/scrollmapper/bible_databases/blob/master/formats/json/BSB.json',
    textTradition: 'Texto Crítico moderno',
    orthography: 'Inglês contemporâneo',
    formats: ['USFM', 'JSON', 'SQLite'],
    description:
      'Tradução contemporânea de alta legibilidade em inglês, dedicada ao domínio público (equivalente CC0).',
    caveats:
      'Ideal para comparação ou estudo paralelo em inglês com licença totalmente livre.',
    samples: {
      'jo-3-16':
        'For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish but have eternal life.',
      'sl-23-1': 'A Psalm of David. The LORD is my shepherd; I shall not want.',
    },
  },
]
