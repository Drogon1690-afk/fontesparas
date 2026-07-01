export interface HashtagNiche {
  id: string;
  label: string;
  icon: string;
  tags: string[];
}

export const hashtagNiches: HashtagNiche[] = [
  {
    id: 'geral',
    label: 'Geral / Engajamento',
    icon: '📸',
    tags: [
      'instagood','photooftheday','love','fashion','beautiful','happy','instadaily','picoftheday',
      'follow','like4like','instalike','me','smile','followforfollowback','instamood','bestoftheday',
      'cute','life','instapic','style','likeforlikes','photography','ootd','fun','instagram',
    ],
  },
  {
    id: 'moda',
    label: 'Moda e Estilo',
    icon: '👗',
    tags: [
      'moda','fashion','style','ootd','outfit','lookdodia','estilo','fashionista','tendencia',
      'modafeminina','modamasculina','streetstyle','look','fashionblogger','trend','roupas',
      'estilopessoal','fashionstyle','outfitoftheday','lookbook',
    ],
  },
  {
    id: 'fitness',
    label: 'Fitness e Saúde',
    icon: '💪',
    tags: [
      'fitness','academia','treino','saude','vidasaudavel','musculacao','gym','workout',
      'fitnessmotivation','emformadesejada','saudavel','exercicio','bemestar','shape','crossfit',
      'personaltrainer','fitfam','motivacao','foco','disciplina',
    ],
  },
  {
    id: 'viagem',
    label: 'Viagem e Turismo',
    icon: '✈️',
    tags: [
      'viagem','travel','viajar','turismo','wanderlust','viagens','instatravel','trip',
      'vidadeviagem','conhecendolugares','viajarfazbem','ferias','destino','explore','aventura',
      'viagemdossonhos','mochilao','viagemnacional','viageminternacional','paisagem',
    ],
  },
  {
    id: 'comida',
    label: 'Comida e Gastronomia',
    icon: '🍔',
    tags: [
      'comida','food','gastronomia','foodporn','instafood','delicia','receita','culinaria',
      'comidaboa','chef','food photography','gourmet','saboroso','comidadeverdade','doces',
      'foodie','restaurante','cozinha','receitas','nutricao',
    ],
  },
  {
    id: 'beleza',
    label: 'Beleza e Maquiagem',
    icon: '💄',
    tags: [
      'beleza','maquiagem','makeup','skincare','beauty','cuidadoscomapele','make','batom',
      'cabelo','pele','autoestima','maquiadora','beautyblogger','glow','visagismo',
      'esmalte','unhas','cilios','sobrancelha','tutorial',
    ],
  },
  {
    id: 'motivacional',
    label: 'Motivacional',
    icon: '🔥',
    tags: [
      'motivacao','foco','determinacao','sucesso','superacao','positividade','mindset',
      'disciplina','autoconhecimento','crescimento','inspiracao','forca','proposito','fe',
      'gratidao','evolucao','vencedores','empreendedorismo','resiliencia','autodesenvolvimento',
    ],
  },
  {
    id: 'negocios',
    label: 'Negócios e Empreendedorismo',
    icon: '💼',
    tags: [
      'empreendedorismo','negocios','marketing','vendas','empreender','sucesso','business',
      'marketingdigital','negociodigital','rendaextra','trabalhoremoto','gestao','lideranca',
      'inovacao','startup','investimento','financas','autonomo','produtividade','networking',
    ],
  },
  {
    id: 'pets',
    label: 'Pets e Animais',
    icon: '🐶',
    tags: [
      'pet','cachorro','gato','petlovers','dog','cat','doglover','catlover','animais',
      'petsofinstagram','filhote','adestramento','veterinario','pets','petshop','doguinho',
      'gatinho','amoranimal','melhoresamigos','vidadecachorro',
    ],
  },
  {
    id: 'games',
    label: 'Games e Gamer',
    icon: '🎮',
    tags: [
      'gamer','games','gaming','videogame','gamerbrasil','pcgamer','streamer','esports',
      'gameplay','twitch','fortnite','freefire','league of legends','playstation','xbox',
      'nintendo','jogos','gamergirl','setupgamer','livegaming',
    ],
  },
  {
    id: 'fotografia',
    label: 'Fotografia',
    icon: '📷',
    tags: [
      'fotografia','photography','fotografo','photo','fotografiabrasil','click','instaphoto',
      'photographer','arte','fotodoidia','luznatural','fotoprofissional','composicao','retrato',
      'paisagem','naturezaperfeita','captura','olhar','momentos','fotografiacriativa',
    ],
  },
  {
    id: 'namoro',
    label: 'Amor e Casais',
    icon: '❤️',
    tags: [
      'amor','casal','love','namorados','apaixonados','casalapaixonado','relacionamento',
      'meuamor','felizesparasempre','coupled','loveisintheair','romance','paquera','saudade',
      'juntos','cumplicidade','meuamornamorado','datenight','amoreterno','felicidade',
    ],
  },
];

export function generateHashtags(nicheIds: string[], count = 30): string[] {
  const pool: string[] = [];
  nicheIds.forEach(id => {
    const niche = hashtagNiches.find(n => n.id === id);
    if (niche) pool.push(...niche.tags);
  });
  const unique = Array.from(new Set(pool));
  return unique.slice(0, count);
}

export function generateFromKeyword(keyword: string, count = 30): string[] {
  const clean = keyword
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .trim();
  const base = clean.split(/\s+/).filter(Boolean);
  const variants = new Set<string>();
  base.forEach(word => {
    variants.add(word);
    variants.add(`${word}brasil`);
    variants.add(`${word}oficial`);
    variants.add(`${word}gram`);
    variants.add(`${word}daily`);
    variants.add(`amo${word}`);
    variants.add(`${word}lovers`);
    variants.add(`melhores${word}`);
    variants.add(`${word}life`);
    variants.add(`${word}style`);
  });
  const combined = base.join('');
  if (combined) {
    variants.add(combined);
    variants.add(`${combined}brasil`);
  }
  const general = hashtagNiches.find(n => n.id === 'geral')?.tags ?? [];
  const result = Array.from(variants).concat(general);
  return Array.from(new Set(result)).slice(0, count);
}
