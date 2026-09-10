// Águas Claras
import _ac_1 from '../assets/images/aguas-claras/passeio-aguas-claras-2.webp'
import _ac_2 from '../assets/images/aguas-claras/passeio-aguas-claras-3.webp'
import _ac_3 from '../assets/images/aguas-claras/passeio-aguas-claras-4.webp'
import _ac_4 from '../assets/images/aguas-claras/passeio-aguas-claras-5.webp'
import _ac_5 from '../assets/images/aguas-claras/passeio-aguas-claras-6.webp'
import _ac_6 from '../assets/images/aguas-claras/passeio-aguas-claras-7.webp'
import _ac_7 from '../assets/images/aguas-claras/passeio-aguas-claras-8.webp'
import _ac_8 from '../assets/images/aguas-claras/passeio-aguas-claras-9.webp'

// Cachoeira da Fumaça Por Cima
import _fpc_main from '../assets/images/cachoeira-fumaca-por-cima/banner-fumaca-por-cima.webp'
import _fpc_1 from '../assets/images/cachoeira-fumaca-por-cima/passeio-fumaca-por-cima.webp'
import _fpc_2 from '../assets/images/cachoeira-fumaca-por-cima/passeio-fumaca-por-cima-2.webp'
import _fpc_3 from '../assets/images/cachoeira-fumaca-por-cima/passeio-cachoeira-fumaca_05.webp'
import _fpc_4 from '../assets/images/cachoeira-fumaca-por-cima/passeio-cachoeira-fumaca_06.webp'
import _fpc_5 from '../assets/images/cachoeira-fumaca-por-cima/passeio-cachoeira-fumaca_07.webp'

// Cachoeira do Buracão
import _buracao_1 from '../assets/images/cachoeira-buracao/passeio-cachoeira-buracao_1.webp'
import _buracao_2 from '../assets/images/cachoeira-buracao/passeio-cachoeira-buracao_2.webp'
import _buracao_3 from '../assets/images/cachoeira-buracao/passeio-cachoeira-buracao_3.webp'
import _buracao_4 from '../assets/images/cachoeira-buracao/passeio-cachoeira-buracao_4.webp'
import _buracao_5 from '../assets/images/cachoeira-buracao/passeio-cachoeira-buracao_5.webp'
import _buracao_6 from '../assets/images/cachoeira-buracao/passeio-cachoeira-buracao_6.webp'
import _buracao_c1 from '../assets/images/cachoeira-buracao/cach_buracao_01.jpg'
import _buracao_c2 from '../assets/images/cachoeira-buracao/cach_buracao_02.jpg'
import _buracao_c3 from '../assets/images/cachoeira-buracao/cach_buracao_03.jpg'
import _buracao_c4 from '../assets/images/cachoeira-buracao/cach_buracao_04.jpg'
import _buracao_c5 from '../assets/images/cachoeira-buracao/cach_buracao_05.jpg'

// Roteiro Imponente da Chapada — banner como capa + galeria automática
import _imponenteBanner from '../assets/images/roteiro-imponente/banner-roteiro-imponente.webp'
const _imponenteGlob = import.meta.glob(
  '../assets/images/roteiro-imponente/roteiro-imponente-*.webp',
  { eager: true, import: 'default' }
)
const _imponenteGallery = [
  _imponenteBanner,
  ...Object.keys(_imponenteGlob).sort().map((key) => _imponenteGlob[key]),
]

// Parque da Muritiba e Ribeirão do Meio — banner como capa + galeria automática
import _muritibaBanner from '../assets/images/parque-muritiba-ribeirao-do-meio/banner_parque-muritiba.webp'
const _muritibaGlob = import.meta.glob(
  '../assets/images/parque-muritiba-ribeirao-do-meio/parque-muritiba-ribeirao-do-meio-*.webp',
  { eager: true, import: 'default' }
)
const _muritibaGallery = [
  _muritibaBanner,
  ...Object.keys(_muritibaGlob).sort().map((key) => _muritibaGlob[key]),
]

// Pantanal Marimbus Roncador — banner como capa + galeria automática
import _marimbusBanner from '../assets/images/pantanal-marimbus-roncador/banner_pantanal-marimbus-roncador.webp'
const _marimbusGlob = import.meta.glob(
  '../assets/images/pantanal-marimbus-roncador/pantanal-marimbus-roncador-*.webp',
  { eager: true, import: 'default' }
)
const _marimbusGallery = [
  _marimbusBanner,
  ...Object.keys(_marimbusGlob).sort().map((key) => _marimbusGlob[key]),
]

// Cachoeira do Mosquito e Poço do Diabo — banner como capa + galeria automática
import _mosquitoBanner from '../assets/images/cachoeira-do-mosquito-poco-diabo/banner-cachoeira-do-mosquito-poco-diabo.webp'
const _mosquitoGlob = import.meta.glob(
  '../assets/images/cachoeira-do-mosquito-poco-diabo/cachoeira-do-mosquito-poco-diabo-*.webp',
  { eager: true, import: 'default' }
)
const _mosquitoGallery = [
  _mosquitoBanner,
  ...Object.keys(_mosquitoGlob).sort().map((key) => _mosquitoGlob[key]),
]

// Sítio Arqueológico Serra das Paridas — galeria carregada automaticamente (1ª foto = capa)
const _paridasGlob = import.meta.glob(
  '../assets/images/sitio-arqueologico-serra-das-paridas/sitio-arqueologico-serra-das-paridas-*.webp',
  { eager: true, import: 'default' }
)
const _paridasGallery = Object.keys(_paridasGlob)
  .sort()
  .map((key) => _paridasGlob[key])

// Cachoeira do Mixila — galeria carregada automaticamente (1ª foto = capa)
const _mixilaGlob = import.meta.glob(
  '../assets/images/cachoeira-do-mixila/cachoeira-do-mixila-*.webp',
  { eager: true, import: 'default' }
)
const _mixilaGallery = Object.keys(_mixilaGlob)
  .sort()
  .map((key) => _mixilaGlob[key])

// Caverna da Torrinha e Pai Inácio — banner como capa + galeria automática
import _cavTorrinhaCover from '../assets/images/caverna-torrinha-pai-inacio/banner-torrinha.webp'
const _cavTorrinhaGlob = import.meta.glob(
  '../assets/images/caverna-torrinha-pai-inacio/*.webp',
  { eager: true, import: 'default' }
)
const _cavTorrinhaGallery = [
  _cavTorrinhaCover,
  ...Object.keys(_cavTorrinhaGlob)
    .sort()
    .filter((key) => !key.includes('banner-torrinha'))
    .map((key) => _cavTorrinhaGlob[key]),
]

// Gruta Lapa Doce, Pratinha e Pai Inácio — capa explícita + galeria automática
import _lapaCover from '../assets/images/lapa-doce-pratinha-pai-inacio/passeio-gruta-azul-capa.webp'
const _lapaGlob = import.meta.glob(
  '../assets/images/lapa-doce-pratinha-pai-inacio/*.webp',
  { eager: true, import: 'default' }
)
const _lapaGallery = [
  _lapaCover,
  ...Object.keys(_lapaGlob)
    .sort()
    .filter((key) => !key.includes('passeio-gruta-azul-capa'))
    .map((key) => _lapaGlob[key]),
]

// Gruta Torrinha, Pratinha e Mirante — banner como capa + galeria automática
import _torrinhaCover from '../assets/images/torrinha-pratinha-mirante/banner-torrinha.webp'
const _torrinhaGlob = import.meta.glob(
  '../assets/images/torrinha-pratinha-mirante/*.webp',
  { eager: true, import: 'default' }
)
const _torrinhaGallery = [
  _torrinhaCover,
  ...Object.keys(_torrinhaGlob)
    .sort()
    .filter((key) => !key.includes('banner-torrinha'))
    .map((key) => _torrinhaGlob[key]),
]

// Cachoeira da Fumaça por Baixo — galeria carregada automaticamente (1ª foto = capa)
const _fumacaBaixoGlob = import.meta.glob(
  '../assets/images/cachoeira-fumaca-por-baixo/cachoeira-fumaca-por-baixo-*.webp',
  { eager: true, import: 'default' }
)
const _fumacaBaixoGallery = Object.keys(_fumacaBaixoGlob)
  .sort()
  .map((key) => _fumacaBaixoGlob[key])

// Cachoeira do Sossego — banner como capa + galeria carregada automaticamente
import _sossegoBanner from '../assets/images/cachoeira-do-sossego/banner_topo-cach-sossego.webp'
const _sossegoGlob = import.meta.glob(
  '../assets/images/cachoeira-do-sossego/cachoeira-do-sossego-*.webp',
  { eager: true, import: 'default' }
)
const _sossegoGallery = [
  _sossegoBanner,
  ...Object.keys(_sossegoGlob).sort().map((key) => _sossegoGlob[key]),
]

// Cachoeira da Fumacinha — banner como capa + galeria carregada automaticamente
import _fumacinhaBanner from '../assets/images/cachoeira-fumacinha/banner_topo-cach-fumacinha.webp'
const _fumacinhaGlob = import.meta.glob(
  '../assets/images/cachoeira-fumacinha/cachoeira-fumacinha-*.webp',
  { eager: true, import: 'default' }
)
const _fumacinhaGallery = [
  _fumacinhaBanner,
  ...Object.keys(_fumacinhaGlob).sort().map((key) => _fumacinhaGlob[key]),
]

// Poço Azul e Poço Encantado — banner como capa + galeria automática
import _pocoAzulEncBanner from '../assets/images/poco-azul-e-poco-encantado/banner-poco-encantado-e-poco-azul.webp'
const _pocoAzulEncGlob = import.meta.glob(
  '../assets/images/poco-azul-e-poco-encantado/poco-azul-e-poco-encantado-*.webp',
  { eager: true, import: 'default' }
)
const _pocoAzulEncGallery = [
  _pocoAzulEncBanner,
  ...Object.keys(_pocoAzulEncGlob).sort().map((key) => _pocoAzulEncGlob[key]),
]

// Vale do Pati 3 Dias — banner como capa + galeria automática
import _vp3Banner from '../assets/images/vale-do-pati-3-dias/banner-vale-do-pati-3-dias.webp'
const _vp3Glob = import.meta.glob(
  '../assets/images/vale-do-pati-3-dias/vale-do-pati-3-dias-*.webp',
  { eager: true, import: 'default' }
)
const _vp3Gallery = [
  _vp3Banner,
  ...Object.keys(_vp3Glob).sort().map((key) => _vp3Glob[key]),
]

// Vale do Pati 5 Dias — carrega as 23 fotos automaticamente, ordenadas pelo nome (01..23)
const _valePati5Glob = import.meta.glob(
  '../assets/images/vale-do-pati-5-dias/vale-do-pati-5-dias-*.webp',
  { eager: true, import: 'default' }
)
const _valePati5Gallery = Object.keys(_valePati5Glob)
  .sort()
  .map((key) => _valePati5Glob[key])

export const roteiros = [
  {
    id: 'aguas-claras',
    slug: 'aguas-claras',
    title: 'Águas Claras',
    shortDescription: 'Mergulhe em piscinas naturais de água cristalina em meio à vegetação exuberante da Chapada. Um roteiro refrescante ideal para famílias e iniciantes.',
    fullDescription: `## Trilha das Águas Claras

A Trilha das Águas Claras passa por um vale cercado de lindas montanhas e de vegetação rasteira típica da Chapada, até chegar a uma piscina natural com uma pequena queda-d'água de águas cristalinas, localizada dentro do Parque Nacional da Chapada Diamantina, próxima à base do incrível Morrão.

Durante o percurso, teremos uma vista de tirar o fôlego do impressionante Morro do Pai Inácio e do Morrão, belos cartões-postais da Chapada Diamantina.

A caminhada é feita, em grande parte, por terreno plano e de fácil acesso, até chegar à piscina natural, onde é possível tomar um banho revigorante e desfrutar de um descanso merecido.

São 14 km de trilha, ida e volta, e 60 km de carro (ida e volta), saindo de Lençóis.`,
    duration: '1 dia',
    difficulty: 'Fácil',
    category: 'Cachoeira',
    price: '460,00',
    highlights: ['Piscinas naturais de água cristalina', 'Trilha leve pela Mata Atlântica', 'Poços de profundidades variadas para banho'],
    included: ['Guia especializado certificado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Taxa de entrada no parque', 'Equipamentos de mergulho'],
    image: _ac_1,
    gallery: [_ac_1, _ac_2, _ac_3, _ac_4, _ac_5, _ac_6, _ac_7, _ac_8],
    tags: ['água', 'natureza', 'piscina natural', 'família', 'iniciante'],
    featured: false,
  },
  {
    id: 'cachoeira-da-fumaca-por-baixo',
    slug: 'cachoeira-da-fumaca-por-baixo',
    title: 'Cachoeira da Fumaça Por Baixo',
    shortDescription: 'Uma aventura imersiva de 3 dias no coração da Chapada Diamantina, com trilhas íngremes, rios, mirantes, cachoeiras escondidas e acampamentos 100% selvagens.',
    fullDescription: `A Cachoeira da Fumaça por Baixo é um dos treks mais desafiadores e recompensadores da Chapada Diamantina. São três dias de trekking intenso, combinando cachoeiras escondidas, vales exuberantes e acampamentos 100% selvagens — uma experiência completa para quem busca aventura, natureza e superação. Ao longo do caminho, trilhas íngremes, rios, mirantes e quedas d'água impressionantes se revelam a cada passo, com duas noites de pernoite em meio à natureza selvagem.

Dia 1 — Partimos de Lençóis passando pelo Ribeirão do Meio e iniciamos a escalada da Serra do Veneno. No Mirante da Toca da Onça, fazemos uma parada para apreciar a Cachoeira do Capivari ao longe. Em seguida, descemos até a Cachoeira do Palmital para um banho revigorante e montamos o acampamento na Cachoeira do Capivari. Distância do dia: 12 km.

Dia 2 — Após o café da manhã no acampamento, seguimos em caminhada até a majestosa Cachoeira da Fumaça por Baixo, deixando as mochilas na Toca do Macaco para um trajeto mais leve. Depois de contemplar a maior queda d'água em queda livre do Brasil de baixo para cima, retornamos ao acampamento para o preparo do jantar. Distância do dia: 2,8 km.

Dia 3 — Desmontamos o acampamento e encaramos a subida da Serra do Macaco até alcançar a vista da Cachoeira da Fumaça por Cima — a recompensa final da travessia. Em seguida, descemos rumo ao Vale do Capão, de onde seguimos com o transporte de retorno a Lençóis. Distância do dia: 15 km.

Devido à intensidade das trilhas e às condições climáticas variáveis, este roteiro exige boa condição física e preparação adequada. Nossos guias garantem toda a segurança e o suporte necessário ao longo dos três dias de aventura.`,
    duration: '3 dias',
    difficulty: 'Difícil',
    category: 'Multi-dias',
    price: '1.860,00',
    highlights: [
      'Serra do Veneno e mirante da Toca da Onça',
      'Banho na Cachoeira do Palmital',
      'Chegada à majestosa Cachoeira da Fumaça por Baixo',
      'Subida da Serra do Macaco até a Fumaça por Cima',
      'Finalização no Vale do Capão',
      'Duas noites em acampamentos selvagens',
    ],
    included: ['Guia especializado de travessia', 'Transporte (ida e retorno a Lençóis)', 'Acampamento e estrutura de pernoite', 'Refeições durante a travessia', 'Seguro de acidentes pessoais'],
    notIncluded: ['Passagem de avião/ônibus até Lençóis', 'Itens pessoais e equipamentos de trekking (ver "O que levar")', 'Despesas extras não mencionadas no roteiro'],
    whatToBring: [
      'Mochila resistente para trekking',
      'Calçado apropriado (bota de trilha)',
      'Roupas leves para caminhada e roupa de banho',
      'Toalha, chapéu ou boné',
      'Protetor solar e repelente',
      'Lanterna de cabeça',
      'Saco estanque ou saco plástico para eletrônicos e roupas',
      'Câmera fotográfica ou celular',
      'Power bank (opcional)',
      'Produtos de higiene pessoal',
      'Remédios de uso pessoal',
    ],
    image: _fumacaBaixoGallery[0],
    gallery: _fumacaBaixoGallery,
    tags: ['cachoeira', 'aventura', 'trekking', 'travessia', 'multi-dias', 'fumaça', 'acampamento'],
    featured: true,
  },
  {
    id: 'cachoeira-da-fumaca-por-cima',
    slug: 'cachoeira-da-fumaca-por-cima',
    title: 'Cachoeira da Fumaça Por Cima',
    shortDescription: 'Vista panorâmica deslumbrante da maior cachoeira do Brasil. Do alto da falésia, o mirante revela um dos cenários mais épicos da Chapada Diamantina.',
    fullDescription: `Se "Por Baixo" é avassalador, "Por Cima" é sublime. O roteiro até o mirante da Cachoeira da Fumaça oferece uma das vistas panorâmicas mais espetaculares de toda a Chapada Diamantina, com o vale do Capão se abrindo em toda sua grandiosidade diante dos seus olhos.

A trilha inicia próxima a vila do capão sendo 6 km de ida sendo cerca de 2 km de subida íngreme e forte exigência física no começo. E os 4 km restantes até o mirante são em terreno plano e mais tranquilo pelos gerais, passando por campos de afloramentos rochosos e vegetação rupestre típica da Chapada — especialmente lindos durante a estação chuvosa, quando as flores silvestres colorem tudo ao redor.

No mirante, a 340 metros acima do vale, a sensação é de estar no topo do mundo. A água que surge do nada no chapadão e despenca para o vale abaixo cria uma cena de rara beleza. Nos dias de vento, a queda se transforma literalmente em névoa antes de chegar à base, fenômeno que explica o nome icônico.

Este roteiro requer boa preparo físico devido ao desnível e à extensão da trilha. A recompensa, porém, é total: poucas experiências na natureza brasileira se comparam ao que se vê do topo da Fumaça.`,
    duration: '1 dia',
    difficulty: 'Difícil',
    category: 'Trilha',
    price: '430,00',
    highlights: ['Vista panorâmica do topo da falésia a 340m', 'Campos de altitude com flores silvestres', 'Paisagem épica do Vale do Capão'],
    included: ['Guia especializado certificado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Bastões de caminhada (recomendados)'],
    image: _fpc_main,
    gallery: [_fpc_main, _fpc_1, _fpc_2, _fpc_3, _fpc_4, _fpc_5],
    tags: ['mirante', 'trilha', 'altitude', 'panorâmica', 'fumaça'],
    featured: false,
  },
  {
    id: 'cachoeira-da-fumacinha',
    slug: 'cachoeira-da-fumacinha',
    title: 'Cachoeira da Fumacinha',
    shortDescription: 'A "irmã menor" da Fumaça guarda um charme todo especial: uma cachoeira de 110 metros com piscina natural formada em uma gruta encantadora.',
    fullDescription: `Engana-se quem pensa que a Fumacinha é apenas uma versão menor da famosa Cachoeira da Fumaça. Com seus 110 metros de altura e uma piscina natural formada em uma lapa rochosa, a Fumacinha tem personalidade e beleza próprias que a tornam uma das favoritas de quem a conhece.

A trilha para chegar à Fumacinha tem cerca de 18 km de extensão (ida e volta) e percorre um terreno de mata e leito de rio. O caminho atravessa matas fechadas e águas de cor escura predominante na chapada Diamantina com paisagens que já valem o esforço antes mesmo de chegar à cachoeira principal.

A grande surpresa é a formação geológica ao redor da queda: um anfiteatro natural de pedra que cria uma acústica impressionante. O barulho da água ecoando nas paredes rochosas, combinado com a névoa que se forma na piscina, cria uma atmosfera quase mágica. Banhar-se ali é uma experiência completamente imersiva.

ideal para aventureiros quem buscam trilhas longas com percurso de 1 dias e muita agitação, a Fumacinha combina beleza natural intensa com uma trilha mais acessível e um ambiente mais intimista. Costuma ter muito menos visitantes, tornando a experiência ainda mais especial.`,
    duration: '1 dia',
    difficulty: 'Moderado',
    category: 'Cachoeira',
    price: '000,00',
    highlights: ['Cachoeira de 110m em anfiteatro de pedra', 'Piscina natural em gruta rochosa', 'Trilha intimista com pouco fluxo de turistas'],
    included: ['Guia especializado certificado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Taxa de entrada'],
    image: _fumacinhaBanner,
    gallery: _fumacinhaGallery,
    tags: ['cachoeira', 'gruta', 'piscina natural', 'natureza'],
    featured: false,
  },
  {
    id: 'cachoeira-do-buracao',
    slug: 'cachoeira-do-buracao',
    title: 'Cachoeira do Buracão',
    shortDescription: 'Um cânion espetacular com paredes de 100 metros e uma cachoeira que parece brotar do fim do mundo. Um dos cenários mais dramáticos da Chapada Diamantina.',
    fullDescription: `O Buracão é uma das formações geológicas mais impressionantes de toda a Chapada Diamantina. Com paredes de quartzito que se erguem a quase 100 metros de altura, o cânion forma um ambiente grandioso e quase místico que deixa qualquer visitante em silêncio reverente diante do poder da natureza.

A trilha até o Buracão começa na cidade de Ibicoara e percorre cerca de 6 km por terreno relativamente plano, o que torna o acesso surpreendentemente acessível para um cenário tão monumental. O caminho passa por vegetação de cerrado e campos rupestres, com a imponência do cânion crescendo gradualmente à medida que você avança.

Dentro do cânion, um rio percorre a base das imponentes paredes rochosas criando uma experiência única: nadar pela água entre os paredões do cânion, com raios de sol que cortam o espaço entre as pedras em determinados horários do dia, cria uma cena cinematográfica inesquecível. A cachoeira ao fundo, com cerca de 80 metros de queda livre, completa o cenário perfeito.

O Buracão é considerado por muitos visitantes como o roteiro mais fotogênico da Chapada Diamantina. A combinação de geologia dramática, água cristalina e vegetação nativa resulta em imagens absolutamente deslumbrantes em qualquer horário do dia.`,
    duration: '1 dia',
    difficulty: 'Moderado',
    category: 'Cachoeira',
    price: '1.530,00',
    highlights: ['Cânion de 100m de altura em quartzito', 'Caminhada pelo leito do rio dentro do cânion', 'Cenário cinematográfico único na Chapada'],
    included: ['Guia especializado certificado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Sandálias aquáticas (recomendadas)'],
    image: _buracao_1,
    gallery: [
      _buracao_1, _buracao_2, _buracao_3, _buracao_4, _buracao_5, _buracao_6,
      _buracao_c1, _buracao_c2, _buracao_c3, _buracao_c4, _buracao_c5,
    ],
    tags: ['cânion', 'cachoeira', 'geologia', 'aventura', 'fotografia'],
    featured: true,
  },
  {
    id: 'cachoeira-do-mixila',
    slug: 'cachoeira-do-mixila',
    title: 'Cachoeira do Mixila',
    shortDescription: 'Um trekking avançado de 2 dias com acampamento selvagem e travessia de poços, levando às piscinas naturais em tons de esmeralda no coração da Chapada Diamantina.',
    fullDescription: `A Cachoeira do Mixila é uma das joias mais escondidas da Chapada Diamantina — e chegar até ela é uma aventura à altura da sua beleza. Este roteiro de 2 dias é um trekking avançado, com acampamento 100% selvagem, voltado para quem tem boa forma física, experiência em trilhas e vontade de viver uma imersão profunda na natureza intocada da região.

No primeiro dia, encaramos cerca de 16 km de trilha por mata preservada, habitat de diversas espécies de pássaros endêmicos da Chapada. O caminho atravessa córregos e exige a travessia de poços de águas cristalinas até alcançarmos o ponto de acampamento, montado em meio à natureza selvagem. Ao cair da noite, o céu estrelado longe de qualquer luz artificial é um espetáculo à parte.

As piscinas naturais do Mixila exibem uma coloração escura característica das águas da chapada com poços acompanhado de paredões rochosos e profundidades e temperaturas diferentes — o cenário perfeito para banhos revigorantes em meio à mata virgem. Pedras lisas bordadas por samambaias e bromélias completam a atmosfera serena e quase intocada do lugar.

No segundo dia, percorremos cerca de 12 km de volta, fechando uma travessia inesquecível. Toda a estrutura de acampamento e a alimentação completa (com opções vegana e vegetariana) são fornecidas, e nossos guias especializados garantem segurança e suporte do início ao fim da aventura.`,
    duration: '2 dias',
    difficulty: 'Difícil',
    category: 'Multi-dias',
    price: '1.800,00',
    highlights: ['Piscinas de águas escuras entre paredões rochosos', 'Acampamento selvagem sob o céu estrelado', 'Travessia de poços de águas cristalinas', 'Observação de pássaros endêmicos'],
    details: [
      { label: 'Duração', value: '2 dias / 1 noite em acampamento selvagem' },
      { label: 'Dificuldade', value: 'Avançado — exige boa forma física e experiência em trekking' },
      { label: 'Distância de carro', value: '18 km (ida e volta até o início da trilha)' },
      { label: 'Distância da trilha', value: '16 km no 1º dia e 12 km no 2º dia' },
    ],
    warning: 'Em dias de chuva, o passeio não é realizado por segurança.',
    included: ['Guias especializados', 'Barraca, saco de dormir e isolante térmico', 'Alimentação completa (opções vegana e vegetariana)', 'Transporte de carro até o início da trilha', 'Seguro de acidentes pessoais'],
    notIncluded: ['Passagem de avião/ônibus até Lençóis', 'Itens pessoais (ver "O que levar")', 'Despesas extras não mencionadas no roteiro'],
    whatToBring: [
      'Bota de trilha e sandália',
      'Mochila cargueira',
      'Capa de chuva e jaqueta impermeável',
      'Barraca, saco de dormir e isolante térmico (fornecidos)',
      'Mudas de roupas leves',
      'Garrafas de água e toalha',
      'Produtos de higiene pessoal',
      'Saco estanque ou plástico para roupas e eletrônicos (para travessia dos poços)',
      'Câmera fotográfica ou celular',
      'Power bank (opcional)',
      'Lanterna, repelente e protetor solar',
      'Boné ou chapéu',
      'Remédios de uso pessoal',
    ],
    image: _mixilaGallery[0],
    gallery: _mixilaGallery,
    tags: ['cachoeira', 'trekking', 'acampamento', 'multi-dias', 'piscina natural', 'pássaros', 'avançado'],
    featured: false,
  },
  {
    id: 'cachoeira-do-mosquito-e-poco-do-diabo',
    slug: 'cachoeira-do-mosquito-e-poco-do-diabo',
    title: 'Cachoeira do Mosquito e Poço do Diabo',
    shortDescription: 'Dois destinos épicos em um único dia: a elegante Cachoeira do Mosquito e o misterioso Poço do Diabo, com suas águas escuras e profundas.',
    fullDescription: `Este roteiro combina dois dos destinos mais fascinantes da região de Lençóis em uma única excursão. A Cachoeira do Mosquito deslumbra pela sua beleza clássica é um dos encantos naturais da região. Com aproximadamente 50 metros de altura, sua queda d'água proporciona um banho refrescante, enquanto sua parte inferior é um ótimo lugar para descansar e aproveitar o ambiente.

Por que ela se chama "Cachoeira do Mosquito"?

Apesar do nome curioso, a cachoeira não recebeu esse nome por causa dos insetos. A origem está ligada à época do garimpo na região, quando pequenos diamantes eram encontrados no local. Por serem muito pequenos, essas pedras ficaram conhecidas pelos garimpeiros como "mosquitinhos".

Já o Poço do Diabo carrega no nome um toque de mistério que a realidade confirma completamente. Suas águas escuras e profundas têm uma aparência quase sobrenatural, resultado da concentração de taninos vegetais — substâncias que escurecem a água sem nenhum prejuízo para a saúde. O contraste entre a escuridão das águas e a vegetação verde ao redor cria um cenário genuinamente misterioso.

A trilha conectando os dois pontos percorre um terreno variado, com trechos de mata fechada, campos abertos e passagens ao longo do rio. São aproximadamente 8 km no total, com pontos de parada estratégicos para descanso e contemplação.

O roteiro duplo oferece uma riqueza de paisagens e sensações que seria impossível obter em apenas um destino. É uma das melhores formas de vivenciar a diversidade natural da Chapada em um único dia de aventura.`,
    duration: '1 dia',
    difficulty: 'Moderado',
    category: 'Cachoeira',
    price: '490,00',
    highlights: ['Cachoeira do Mosquito com 50m de queda', 'Poço do Diabo com águas escuras e misteriosas', 'Dois destinos em um único dia'],
    included: ['Guia especializado certificado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Taxa de entrada'],
    image: _mosquitoBanner,
    gallery: _mosquitoGallery,
    tags: ['cachoeira', 'poço', 'aventura', 'combo', 'mistério'],
    featured: false,
  },
  {
    id: 'cachoeira-do-sossego',
    slug: 'cachoeira-do-sossego',
    title: 'Cachoeira do Sossego',
    shortDescription: 'O nome diz tudo: um lugar de paz absoluta onde uma cachoeira deslizante cria o ambiente perfeito para relaxar e se reconectar com a natureza.',
    fullDescription: `A Cachoeira do Sossego é um convite ao descanso em sua forma mais pura. Com uma queda d'água que desliza suavemente por uma rocha inclinada — diferente das quedas verticais mais comuns na Chapada — o Sossego cria um ambiente de rara tranquilidade que justifica completamente seu nome.

A trilha de acesso é uma das mais agradáveis da Chapada Diamantina, com 14 km de ida e volta em terreno que atravessa uma mata ciliar exuberante. O caminho é sombreado durante grande parte do percurso, tornando a caminhada confortável mesmo em dias mais quentes. Ao longo do trajeto, o barulho do rio vai crescendo gradualmente, criando uma trilha sonora natural que antecipa a chegada.

Na volta há a possibilidade de passar pelo Ribeirão do Meio, uma cachoeira que em vez de cair verticalmente, a água escorrega por uma rampa de pedra lisa de cerca de 15 metros, criando um escorregador natural gigante. O poço formado na base tem temperatura agradável e profundidade suficiente para mergulhos.

Exige condicionamento físico não é ideal para crianças e idosos local de leito de rio escorregadias o que torna trilha um pouco mais técnica e de nível moderada avançada. O Sossego combina acessibilidade com uma beleza natural genuína e inesquecível.`,
    duration: '1 dia',
    difficulty: 'Fácil',
    category: 'Cachoeira',
    price: '350,00',
    highlights: ['Cachoeira deslizante — escorregador natural de pedra', 'Trilha sombreada de 14 km (ida e volta)', 'Ideal para crianças e toda a família'],
    included: ['Guia especializado certificado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Taxa de entrada'],
    image: _sossegoBanner,
    gallery: _sossegoGallery,
    tags: ['cachoeira', 'família', 'fácil', 'relaxamento', 'crianças'],
    featured: false,
  },
  {
    id: 'caverna-da-torrinha-e-pai-inacio',
    slug: 'caverna-da-torrinha-e-pai-inacio',
    title: 'Caverna da Torrinha e Pai Inácio',
    shortDescription: 'Uma combinação perfeita entre o mundo subterrâneo e o panorâmico: as formações espeleológicas da Torrinha e a vista 360° do Morro do Pai Inácio.',
    fullDescription: `Este roteiro duplo une duas das experiências mais emblemáticas da Chapada Diamantina. A Caverna da Torrinha é considerada a maior caverna calcária em extensão do Brasil, com mais de 6 km de galerias mapeadas. Suas estalactites e estalagmites centenárias formam paisagens subterrâneas de tirar o fôlego, com câmaras que podem ter até 40 metros de altura.

A visita à caverna é feita com equipamentos adequados e acompanhamento de guias especializados em espeleologia. O percurso interno dura cerca de 1h30 e passa pelas principais câmaras e formações, incluindo espeleotemas únicos que levam milhares de anos para se formar. A temperatura interna constante de 18°C proporciona um alívio bem-vindo em dias mais quentes.

Depois da aventura subterrânea, o grupo sobe para o Morro do Pai Inácio — o símbolo máximo da Chapada Diamantina. Do alto de seus 1.120 metros, abre-se uma vista de 360 graus que abrange toda a extensão da chapada, o vale e as formações rochosas que fazem desta região um dos destinos mais fotografados do Brasil.

A combinação dos dois ambientes — o interior misterioso da caverna e a grandiosidade do panorama lá de cima — torna este roteiro uma das experiências mais completas e inesquecíveis de toda a Chapada Diamantina.`,
    duration: '1 dia',
    difficulty: 'Moderado',
    category: 'Caverna',
    price: '000,00',
    highlights: ['Maior caverna calcária do Brasil em extensão', 'Vista 360° do Morro do Pai Inácio', 'Formações de estalactites e estalagmites milenares'],
    included: ['Guia especializado em espeleologia', 'Equipamento de iluminação para a caverna', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Taxa de entrada nas cavernas (R$ 50/pessoa)'],
    image: _cavTorrinhaCover,
    gallery: _cavTorrinhaGallery,
    tags: ['caverna', 'espeleologia', 'mirante', 'pai inácio', 'combo'],
    featured: false,
  },
  {
    id: 'gruta-lapa-doce-pratinha-pai-inacio',
    slug: 'gruta-lapa-doce-pratinha-pai-inacio',
    title: 'Gruta Lapa Doce, Pratinha e Pai Inácio',
    shortDescription: 'Três ícones da Chapada Diamantina em um único dia: a Gruta Lapa Doce, o mergulho nas águas azuis da Pratinha e o mirante do Pai Inácio.',
    fullDescription: `Um dos roteiros mais completos da Chapada Diamantina, este itinerário de dia inteiro combina três experiências completamente diferentes que juntas formam um retrato rico e diversificado de tudo o que a região tem de melhor para oferecer.

A Gruta Lapa Doce é uma das maiores grutas calcárias do Brasil, com uma entrada monumental que impressiona já nos primeiros metros. Seu interior esconde formações espeleotêmicas únicas, incluindo colunas e cortinas de calcita que se destacam pela delicadeza e pela escala impressionante. A visita guiada percorre as principais galerias em um roteiro de aproximadamente 1 hora.

O Poço da Pratinha é uma experiência completamente diferente: um poço de água azul-turquesa de uma clareza sobrenatural, onde é possível ver o fundo a 1,8 metros de profundidade. A mergulho livre nas suas águas frias e transparentes é uma sensação que não tem comparação. A iluminação natural que penetra pela abertura cria reflexos de luz na água que parecem mágicos.

O dia termina com a subida ao Morro do Pai Inácio, onde o pôr do sol transforma a Chapada em um espetáculo de cores quentes que encerra a jornada de forma absolutamente perfeita.`,
    duration: '1 dia',
    difficulty: 'Fácil',
    category: 'Caverna',
    price: '510,00',
    highlights: ['Gruta Lapa Doce com formações espeleotêmicas únicas', 'Mergulho no cristalino Poço da Pratinha', 'Pôr do sol no Morro do Pai Inácio'],
    included: ['Guia especializado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Taxa de entrada nas grutas', 'Equipamento de snorkel (recomendado)'],
    image: _lapaCover,
    gallery: _lapaGallery,
    tags: ['gruta', 'pratinha', 'mergulho', 'combo', 'pai inácio'],
    featured: false,
  },
  {
    id: 'caverna-torrinha-pratinha-mirante',
    slug: 'caverna-torrinha-pratinha-mirante',
    title: 'Caverna Torrinha, Pratinha e Mirante',
    shortDescription: 'A maior caverna do Brasil, o poço de água mais cristalina da Chapada e um mirante deslumbrante — a trindade perfeita para um dia inesquecível.',
    fullDescription: `Uma variação especial do roteiro das cavernas, este itinerário substitui o Pai Inácio por um mirante menos visitado mas igualmente espetacular, garantindo uma experiência mais exclusiva e com menos aglomeração de turistas.

A Caverna da Torrinha abre o dia com toda a sua grandiosidade. Com mais de 6 km de extensão mapeada, a caverna impressiona pela escala de suas câmaras internas e pela riqueza de suas formações. O percurso guiado inclui as mais belas galerias, com destaque para a Câmara dos Espelhos, onde o teto coberto de cristais de calcita cria um efeito visual absolutamente surreal.

A Pratinha surge depois como um contraste perfeito: da escuridão fria da caverna para a clareza absoluta do poço turquesa. Banhar-se na Pratinha depois de explorar as cavernas tem uma dimensão quase ritualística — é como emergir de um mundo subterrâneo para a luminosidade do dia.

O mirante escolhido para encerrar o roteiro oferece uma perspectiva diferente e privilegiada da Chapada, com menos visitantes que os pontos tradicionais. A experiência de contemplar a imensidão da chapada com quase ninguém ao redor tem um valor que vai muito além do visual.`,
    duration: '1 dia',
    difficulty: 'Fácil',
    category: 'Caverna',
    price: '660,00',
    highlights: ['Câmara dos Espelhos na Caverna Torrinha', 'Natação no cristalino Poço da Pratinha', 'Mirante exclusivo com vista privilegiada'],
    included: ['Guia especializado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Taxa de entrada nas cavernas', 'Equipamento de snorkel'],
    image: _torrinhaCover,
    gallery: _torrinhaGallery,
    tags: ['caverna', 'pratinha', 'mirante', 'exclusivo'],
    featured: false,
  },
  {
    id: 'pantanal-marimbus-roncador',
    slug: 'pantanal-marimbus-roncador',
    title: 'Pantanal Marimbus Roncador',
    shortDescription: 'Explore o "Pantanal Baiano" — um ecossistema único de dendezais e alagados que abriga uma fauna impressionante, em passeio de canoa por uma paisagem mágica.',
    fullDescription: `O Pantanal Marimbus é um dos segredos mais bem guardados da Chapada Diamantina. Este ecossistema único, formado pelo alagamento sazonal do Rio Santo Antônio com o Riacho do Roncador, criou um ambiente de dendezais, taboa e vegetação aquática que lembra o famoso Pantanal Mato-Grossense, mas com toda a energia e biodiversidade do Nordeste brasileiro.

O passeio começa com um trajeto de canoa pelos canais entre os dendezeiros — palmeiras imponentes que se erguem acima da lâmina d'água, criando corredores verdes de uma beleza absolutamente singular. A sensação de navegar silenciosamente entre esses gigantes vegetais ao amanhecer é uma das mais especiais que a Chapada pode oferecer.

A fauna do Marimbus é extraordinária: dezenas de espécies de aves se misturam em uma sinfonia visual e sonora única. Os guias especializados ajudam a identificar as espécies e explicam o delicado equilíbrio ecológico deste bioma.

O roteiro também inclui um trecho de trilha pelas margens dos alagados, com oportunidade de banho no rio e observação mais detalhada da vegetação rupestre. Uma experiência completamente diferente de qualquer outra na Chapada.`,
    duration: '1 dia',
    difficulty: 'Fácil',
    category: 'Trilha',
    price: '580,00',
    highlights: ['Passeio de canoa entre dendezeiros centenários', 'Ecossistema único que não existe em outro lugar da Chapada'],
    included: ['Guia especializado em ecoturismo', 'Passeio de canoa', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Repelente (essencial — levar de casa)'],
    image: _marimbusBanner,
    gallery: _marimbusGallery,
    tags: ['canoa', 'pantanal', 'fauna', 'aves', 'ecossistema único'],
    featured: false,
  },
  {
    id: 'parque-muritiba-ribeirao-meio',
    slug: 'parque-muritiba-ribeirao-meio',
    title: 'Parque da Muritiba e Ribeirão do Meio',
    shortDescription: 'Um clássico de Lençóis: as corredeiras naturais do Ribeirão do Meio formam escorregadores de pedra onde adultos e crianças brincam com a mesma alegria.',
    fullDescription: `A poucos quilômetros do centro de Lençóis, o Ribeirão do Meio e o Parque da Muritiba formam um dos destinos mais amados e acessíveis da Chapada Diamantina — e com razão. As corredeiras do Ribeirão do Meio criaram, ao longo de milhões de anos, escorregadores naturais na pedra polida pelo rio que são simplesmente impossíveis de resistir.

O percurso começa com uma trilha de 3 km que parte do próprio centro de Lençóis, tornando este um dos poucos roteiros que pode ser feito sem transporte específico. O caminho atravessa uma mata ciliar bem conservada e acompanha o Ribeirão, com diversas oportunidades de mergulho e banho ao longo do caminho.

Os escorregadores naturais — chamados localmente de "rodo" — são a grande atração. A pedra lisa, polida pela água durante séculos, cria rampas de diferentes tamanhos e inclinações onde os visitantes escorregam diretamente para poços naturais. A alegria é contagiante e a cena se torna um festival de risadas e mergulhos.

O Parque da Muritiba complementa a experiência com uma área de preservação bem cuidada, com piscinas naturais mais calmas e um ambiente propício para piquenique e descanso. Um programa completo para toda a família que mistura natureza, diversão e autenticidade.`,
    duration: '1 dia',
    difficulty: 'Fácil',
    category: 'Cachoeira',
    price: '290,00',
    highlights: ['Escorregadores naturais de pedra no Ribeirão do Meio', 'Trilha saindo do centro histórico de Lençóis', 'Piscinas naturais ideais para toda a família'],
    included: ['Guia especializado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas'],
    image: _muritibaBanner,
    gallery: _muritibaGallery,
    tags: ['lençóis', 'escorregador', 'família', 'rio', 'acessível'],
    featured: false,
  },
  {
    id: 'poco-encantado-e-poco-azul',
    slug: 'poco-encantado-e-poco-azul',
    title: 'Poço Azul e Poço Encantado',
    shortDescription: 'A dupla mais mágica da Chapada: o misterioso Poço Encantado e as águas cristalinas do Poço Azul, com um feixe de luz deslumbrante entre abril e setembro.',
    fullDescription: `## Poço Encantado
O Poço Encantado é um destino incrível para quem ama a natureza! Embora o banho nas águas do poço seja proibido, a visita vale muito a pena, especialmente entre os meses de abril e setembro. Nessa época, os raios solares criam um feixe de luz deslumbrante, deixando a água ainda mais azulada e amarelada, que se reflete nas águas cristalinas, proporcionando um espetáculo visual único.
### Detalhes da Visita
Nível de Dificuldade: Leve.
Distância da Trilha a Pé: A trilha é curta e inclui uma escadaria longa que leva até o interior do Poço Encantado.
### O que Levar 📸🥾

* Câmera fotográfica ou celular: Para registrar a beleza do local.
* Tênis ou botas de trilha: Para uma melhor experiência durante a caminhada.
* Lanterna: Especialmente se você planeja explorar áreas mais escuras da gruta.

Preparado para uma aventura mágica? O Poço Encantado promete momentos inesquecíveis e fotos incríveis!
## Poço Azul
O Poço Azul é um encantador poço com águas cristalinas e azuladas. Entre abril e setembro, ele fica ainda mais azul com os raios solares que incidem sobre as águas. Este é um dos principais atrativos da região, ideal para quem busca contato com a natureza e um pouco de aventura em um poço formado por rochas calcárias.
### Atrações
Flutuação: A principal atividade nas águas do poço, com um belo feixe de luz refletindo nas águas.
### Dificuldade da Trilha
Nível: A trilha até o poço é considerada de grau leve, com escadas de madeira.
Distância: São apenas 300 metros.
### Informações Práticas
Distância de Lençóis: Aproximadamente 180 km (ida e volta).
Melhor Época para Visitar: Os meses de abril a setembro são recomendados para aproveitar ao máximo a beleza do poço.
Tempo de permanência no local: Aproximadamente 20 minutos.
### Dicas
Prepare-se: Leve roupa de banho e toalha.
Câmera: Não esqueça a câmera para registrar os melhores momentos desse passeio e a beleza do lugar!
### Conclusão
Visitar o Poço Azul é uma experiência mágica que combina natureza, aventura e momentos de relaxamento. Aproveite para se conectar com a beleza natural da Chapada Diamantina.`,
    duration: '1 dia',
    difficulty: 'Fácil',
    category: 'Cachoeira',
    price: '540,00',
    highlights: ['Feixe de luz solar deslumbrante entre abril e setembro', 'Flutuação nas águas cristalinas do Poço Azul', 'Contemplação do misterioso Poço Encantado'],
    included: ['Guia especializado', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Taxa de entrada em ambos os poços', 'Equipamento de snorkel para o Poço Azul (opcional)'],
    image: _pocoAzulEncBanner,
    gallery: _pocoAzulEncGallery,
    tags: ['poço azul', 'poço encantado', 'grotto', 'mergulho', 'imperdível'],
    featured: true,
  },
  {
    id: 'roteiro-imponente-chapada',
    slug: 'roteiro-imponente-chapada',
    title: 'Roteiro Imponente da Chapada Diamantina',
    shortDescription: 'A experiência mais completa da Chapada Diamantina em 7 dias: do Vale do Pati ao Buracão, passando por cachoeiras gigantes, poços de águas azuis e vilarejos históricos.',
    fullDescription: `O Imponente da Chapada Diamantina é a nossa expedição mais completa: 7 dias reunindo os destinos mais espetaculares da região em um único roteiro. Cachoeiras impressionantes, trilhas desafiadoras e vilarejos históricos se combinam em uma jornada que une aventura, contemplação e contato profundo com a natureza e a cultura local. É um roteiro desafiador, com trilhas que chegam a 18 km e terreno montanhoso, recomendado para quem tem boa aptidão física.

Dia 1 — Vale do Pati: trilha de 12 km pelos Gerais do Rio Preto, com passagem pelo Mirante do Pati e pelas Cachoeiras das Lages, dos Funis e das Bananeiras. Pernoite em casas de nativos do vale.

Dia 2 — Morro do Castelo: trilha de 9 km com banhos em rios e cachoeiras ao longo do caminho. Nova noite em casas de nativos.

Dia 3 — Cachoeirão: trilha de 18 km até a impressionante cachoeira de 285 metros de queda livre. Ao fim do dia, deslocamento para Ibicoara, onde fazemos o pernoite.

Dia 4 — Cachoeira do Buracão: trilha de 6 km até a queda de 80 metros dentro do cânion. Pernoite no Baixão.

Dia 5 — Cachoeira do Mosquito (trilha de 2 km até a queda de 30 m), Poço do Diabo (trilha de 2 km) e Morro do Pai Inácio (1 km), com pôr do sol no alto se o clima permitir.

Dia 6 — Poço Encantado e Poço Azul: visita e banho nas cavernas de águas azuis cristalinas. Em seguida, deslocamento para a vila histórica de Igatu, onde pernoitamos.

Dia 7 — Cachoeira da Fumacinha: com saída às 7h, encaramos uma trilha de 18 km (sendo 4 km pelo leito do rio) até a queda de 110 metros. Ao final, deslocamento para Mucugê, encerrando a expedição.`,
    duration: '7 dias',
    difficulty: 'Difícil',
    category: 'Multi-dias',
    price: '4.800,00',
    highlights: [
      'Travessia do Vale do Pati com pernoite em casas de nativos',
      'Cachoeirão com 285 m de queda livre',
      'Cachoeira do Buracão dentro do cânion',
      'Poço Encantado e Poço Azul de águas cristalinas',
      'Cachoeira da Fumacinha e vilarejos históricos de Igatu e Mucugê',
      'Pôr do sol no Morro do Pai Inácio',
    ],
    included: ['Guia especializado para todos os dias', '6 noites de hospedagem (pousadas e casas de nativos)', '3 jantares', '3 piqueniques', 'Transporte em todos os trajetos', 'Seguro de acidentes pessoais'],
    notIncluded: ['Passagem de avião/ônibus até Lençóis', 'Refeições não mencionadas no roteiro', 'Taxas de entrada nos parques e atrativos', 'Itens pessoais e equipamentos (ver "O que levar")'],
    whatToBring: [
      'Mochila resistente para trekking',
      'Roupas leves e roupa de banho',
      'Calçado apropriado para trekking',
      'Agasalho leve',
      'Protetor solar, repelente e boné',
      'Lanterna frontal',
      'Câmera fotográfica ou celular',
      'Medicamentos de uso pessoal',
    ],
    image: _imponenteBanner,
    gallery: _imponenteGallery,
    tags: ['multi-dias', 'completo', 'combo', '7 dias', 'travessia', 'chapada'],
    featured: false,
  },
  {
    id: 'sitio-arqueologico-serra-das-paridas',
    slug: 'sitio-arqueologico-serra-das-paridas',
    title: 'Sítio Arqueológico Serra das Paridas',
    shortDescription: 'Uma viagem no tempo: pinturas rupestres com milhares de anos revelam os habitantes originais da Chapada em um cenário de beleza natural singular.',
    fullDescription: `A Serra das Paridas guarda um dos mais importantes sítios arqueológicos da Chapada Diamantina, com pinturas rupestres que têm entre 8 a 12 mil anos de idade. Estas marcas dos primeiros habitantes da região são um portal direto para um passado remoto que conecta o visitante com a história profunda do Brasil.

A trilha de acesso tem 800m e percorre um terreno de campos rupestres com visões panorâmicas deslumbrantes da Serra. A vegetação de caatinga e cerrado deste trecho é especialmente rica em espécies endêmicas, e a fauna local inclui lagartos e aves pouco comuns que habitam as fendas e paredões rochosos.

As pinturas rupestres estão distribuídas em vários painéis ao longo da trilha, cada um com características próprias. As representações incluem figuras humanas, animais, cenas de caça e padrões geométricos. Nossos guias, treinados em arqueologia regional, explicam o contexto histórico e cultural de cada grupo de pinturas, tornando a visita uma experiência genuinamente educativa.

O pôr do sol visto da Serra das Paridas é um espetáculo que poucos turistas conhecem: com a luz dourada iluminando os paredões que abrigam as pinturas, cria-se uma atmosfera quase sagrada que conecta o presente com o passado milenar deste lugar extraordinário.`,
    duration: '1 dia',
    difficulty: 'Fácil',
    category: 'Arqueológico',
    price: '560,00',
    highlights: ['Pinturas rupestres com até 12 mil anos de idade', 'Vegetação rupestre com espécies endêmicas', 'Guia especializado em arqueologia regional'],
    included: ['Guia especializado em patrimônio arqueológico', 'Transporte saindo de Lençóis', 'Seguro de acidentes pessoais'],
    notIncluded: ['Alimentação e bebidas', 'Taxa de entrada no sítio arqueológico'],
    image: _paridasGallery[0],
    gallery: _paridasGallery,
    tags: ['arqueologia', 'rupestre', 'história', 'cultura', 'educativo'],
    featured: false,
  },
  {
    id: 'vale-do-pati-3-dias',
    slug: 'vale-do-pati-3-dias',
    title: 'Vale do Pati 3 Dias',
    shortDescription: 'Uma imersão de 3 dias no Vale do Pati, considerado por muitos a trilha mais bonita do Brasil. Cerca de 42 km de paisagens épicas e hospedagem em casas de nativos.',
    fullDescription: `O Vale do Pati é considerado por muitos aventureiros como a trilha mais bonita do Brasil. Isolado entre serras de quartzito, o vale preserva um estilo de vida rural autêntico e paisagens que parecem pinturas. Esta travessia de 3 dias, com cerca de 42 km no total, é a forma ideal de vivenciar o Pati em profundidade — dormindo em casas de moradores locais e vivenciando o cotidiano do vale ao longo do caminho.

Dia 1 — Saímos de Lençóis e seguimos cerca de 2 horas de transporte até o ponto inicial da trilha. Ao longo do dia, passamos por mirantes deslumbrantes, com paradas para descanso e contemplação. Ao fim da jornada, somos recebidos para o pernoite em casas de nativos do vale. Distância do dia: 12 km.

Dia 2 — Depois do café da manhã, encaramos uma subida desafiadora de cerca de 2 horas até o Morro do Castelo, uma das formações mais imponentes do Pati. Exploramos a Gruta da Lapinha e desfrutamos de um banho de rio revigorante antes de retornar à hospedagem para o jantar e o descanso. Distância do dia: 8 km.

Dia 3 — No último dia, percorremos a trilha do Cachoeirão por Cima, um dos cenários mais impressionantes de toda a região, antes de iniciar o retorno a Lençóis. Distância do dia: 18 km.

Pela extensão das trilhas e pelos desníveis enfrentados, esta é uma travessia que exige bom preparo físico. Em troca, oferece uma das experiências mais transformadoras e autênticas que a Chapada Diamantina pode proporcionar.`,
    duration: '3 dias',
    difficulty: 'Difícil',
    category: 'Multi-dias',
    price: '1.900,00',
    highlights: [
      'Subida ao imponente Morro do Castelo',
      'Exploração da Gruta da Lapinha',
      'Trilha do Cachoeirão por Cima',
      'Pernoite em casas de nativos do vale',
      'Cerca de 42 km de travessia em 3 dias',
    ],
    included: ['Guia especializado de travessia', 'Transporte (ida e retorno a Lençóis)', 'Hospedagem em casas de moradores do vale', 'Jantares das noites 1 e 2', 'Cafés da manhã nos 3 dias', 'Seguro de acidentes pessoais'],
    notIncluded: ['Passagem de avião/ônibus até Lençóis', 'Almoços durante a travessia', 'Itens pessoais e equipamentos de trekking (ver "O que levar")'],
    whatToBring: [
      'Roupa de banho',
      'Calçado apropriado para trilha',
      'Água para a caminhada',
      'Protetor solar e repelente',
      'Óculos de sol e chapéu ou boné',
    ],
    image: _vp3Banner,
    gallery: _vp3Gallery,
    tags: ['vale do pati', 'travessia', 'multi-dias', 'trekking', 'aventura'],
    featured: false,
  },
  {
    id: 'vale-do-pati-5-dias',
    slug: 'vale-do-pati-5-dias',
    title: 'Vale do Pati 5 Dias',
    shortDescription: 'A experiência completa e definitiva do Vale do Pati: 5 dias de imersão total nas paisagens mais épicas do Brasil, com cachoeiras exclusivas e comunidades tradicionais.',
    fullDescription: `A travessia completa do Vale do Pati em 5 dias é, sem dúvida, a experiência de trekking mais transformadora que a Chapada Diamantina pode oferecer. Considerada por especialistas em turismo de aventura como uma das 10 melhores trilhas do Brasil, esta travessia recompensa cada passo com paisagens de uma grandiosidade que dificilmente se encontra em outro lugar do mundo.

O itinerário de 5 dias permite explorar o vale em um ritmo mais tranquilo, com desvios para cachoeiras e mirantes que a versão de 3 dias precisa pular. O Cachoeirão — uma queda d'água de 100 metros dentro do próprio vale — é uma das recompensas exclusivas desta versão mais longa e é, por si só, motivo suficiente para escolher os 5 dias.

A convivência com os moradores do vale ao longo de 5 dias cria vínculos genuínos e revela aspectos da vida no Pati que uma visita rápida nunca permitiria. As histórias contadas pelos guias locais — sobre a origem das famílias, as tradições, os desafios e as alegrias de viver em um dos lugares mais isolados e belos do Brasil — são tão ricas quanto as paisagens.

O dia final da travessia, com saída às 06:00 da manhã com destino à cidade de Andaraí, subindo a serra do Império e descendo a serra do Ramalho, encerra a jornada com a sensação de ter vivido algo verdadeiramente extraordinário.`,
    duration: '5 dias',
    difficulty: 'Difícil',
    category: 'Multi-dias',
    price: '2.890,00',
    highlights: ['Cachoeirão de 100m exclusivo da versão de 5 dias', 'Imersão cultural com moradores tradicionais do vale', 'Saída por Andaraí, subindo a serra do Império e descendo a serra do Ramalho'],
    included: ['Guia especializado de travessia por todos os dias', 'Hospedagem em casas de moradores do vale', 'Todas as refeições durante a travessia', 'Seguro de acidentes pessoais'],
    notIncluded: ['Passagem de avião/ônibus até Lençóis', 'Equipamento de trekking (mochila de 40L, botas impermeáveis, bastões)'],
    image: _valePati5Gallery[0],
    gallery: _valePati5Gallery,
    tags: ['vale do pati', 'travessia', '5 dias', 'épico', 'trekking', 'aventura'],
    featured: true,
  },
]

export const featuredRoteiros = roteiros.filter((r) => r.featured)

export function getRoteiroBySlug(slug) {
  return roteiros.find((r) => r.slug === slug) || null
}
