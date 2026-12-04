// Ported from source src/app/api/gerar-legenda/route.ts (Next.js route handler
// -> Cloudflare Pages Function). Prompts, fallback templates, request
// parsing, response shape ({ results } / { error } + status codes) are
// byte-identical to the source. Adaptations: onRequestPost signature,
// Response.json instead of NextResponse.json, and the Groq key passed
// via context.env (see ./_groq.ts) instead of process.env.
import { groqChat, type Env } from './_groq';

function generateFallbackCaptions(topic: string, tone: string): string[] {
  const t = topic;

  const templates: Record<string, string[]> = {
    viral: [
      `🔥 ${t}\n\nEssa foto diz mais do que mil palavras... você consegue entender?\n\n💬 Me conta nos comentários!\n\n#viral #trending #foryou`,
      `Alguém mais precisava ver isso? 👀\n\n${t}\n\nSalva pra não perder! 📌\n#viral #brasil`,
      `POV: ${t} 🎬\n\nMe marca quem se identifica!\n#POV #viral #trending`,
      `Isso foi real 😱\n\n${t}\n\nQuer ver mais assim? Comenta "SIM"! 👇`,
      `🚨 VOCÊ PRECISA VER ISSO:\n\n${t}\n\nConcorda? Deixa o ❤️`,
      `Ninguém falou que ${t} seria assim 👀\n\nComenta o que achou! 👇\n#viral #fyp`,
      `Guarda esse post 📌\n\n${t}\n\nVocê vai querer ver de novo 🔥`,
      `Isso mudou tudo 🤯\n\n${t}\n\nCompartilha com alguém que precisa ver!`,
    ],
    aesthetic: [
      `✨ ${t}\n\n"Beleza está nas pequenas coisas"\n\n🌙 #aesthetic #mood`,
      `${t} 🌸\n\nMomentos como esse que fazem a vida valer ✨\n#photography #aesthetic`,
      `꧁ ${t} ꧂\n\n"E em cada detalhe existe poesia" 🤍\n#aesthetic #minimalist`,
      `${t}\n\nObrigada por todos esses momentos 🌿✨\n#gratidao #aesthetic #vibes`,
      `✿ ${t} ✿\n\nSó paz, amor e boas vibrações 🌷\n#aesthetic #boavibes`,
      `☁️ ${t}\n\ncolecionando pequenos instantes bonitos\n#soft #aesthetic`,
      `${t} 🕊️\n\n"a calma também é um lugar"\n#slowliving #aesthetic`,
      `⋆｡˚ ${t} ˚｡⋆\n\nviver devagar e sentir tudo 🤍\n#mood #aesthetic`,
    ],
    casual: [
      `${t} 😊\n\nQuem mais? Comenta aqui! 👇`,
      `Mais um dia incrível! 🙌\n\n${t}\n\nTa bom demais!`,
      `${t} ✌️\n\nVida boa! Que semana foi essa hein... 😅`,
      `Passando pra compartilhar isso: ${t} 🤙\n\nBeijos pra todo mundo!`,
      `Bora que bora! 🎉\n\n${t}\n\nAmo demais isso! 💙`,
      `${t} 😄\n\nDia comum, felicidade nada comum ☀️`,
      `Só passando pra dizer oi 👋\n\n${t}\n\nComo vocês tão?`,
      `${t} 🙂\n\nAs melhores coisas são as simples, né?`,
    ],
    business: [
      `📊 ${t}\n\nResultados reais para pessoas reais.\n\n📩 Link na bio para saber mais.`,
      `💼 ${t}\n\nInvestir no conhecimento é o melhor negócio.\n\n🔗 Acesse o link na bio!`,
      `✅ ${t}\n\nSe você quer crescer, precisa ver isso.\n\n📈 Link na bio | DM aberto`,
      `${t}\n\nNão existe atalho para o sucesso: existe estratégia.\n\n💡 Saiba mais: link na bio`,
      `🚀 ${t}\n\nFocus. Consistência. Resultados.\n\nSiga para mais conteúdo de valor!`,
      `💡 ${t}\n\nConhecimento que gera resultado.\n\n📩 Chama no direct!`,
      `${t}\n\nQuem planeja, cresce. Quem executa, vence. 📈\n\n🔗 Link na bio`,
      `📈 ${t}\n\nO próximo nível começa com uma decisão.\n\nBora juntos?`,
    ],
    funny: [
      `${t} 😂\n\nNinguém:\nAbsolutamente ninguém:\nEu: *isso*\n\nMe marca quem também é assim! 🤡`,
      `${t}\n\nVida real > vida perfeita 😅\nConcorda? Deixa o like!`,
      `Eu e minha vida: ${t} 🤣\n\nSe você se identificou, você é um dos meus 😂`,
      `POV: você também faz ${t} 😭\n\nMe sinto menos sozinha agora 🤡`,
      `${t} 😩😂\n\nPor que isso é tão real?! Quem mais? 👇`,
      `Ninguém tá preparado pra ${t} 😂\n\nMarca aquele amigo caótico!`,
      `${t}\n\nEu tentando ser adulto: 🤡\nComenta se é você também 😅`,
      `Plot twist: ${t} 😆\n\nRi sozinho? Deixa o ❤️`,
    ],
    inspirational: [
      `💪 ${t}\n\n"O único impossível é aquele que você desiste antes de tentar."\n\nSiga para mais motivação!`,
      `${t} 🌟\n\n"Cada dia é uma nova oportunidade de ser melhor."\n\n#motivação #sucesso`,
      `🚀 ${t}\n\nNão pare. Nunca pare. O seu futuro agradece.\n\n#inspiração #foco`,
      `${t}\n\n"A vida recompensa quem não desiste."\n\nAcredite em você! 💫`,
      `💡 ${t}\n\nO sucesso começa na sua mente.\nVamos juntos! 🙌 #motivação`,
      `${t} 🔥\n\n"Grandes conquistas exigem grandes atitudes."\nComeça hoje!`,
      `🌟 ${t}\n\nVocê é mais forte do que imagina.\nSiga em frente 💪`,
      `${t}\n\n"Foco no processo, não só no resultado."\n#disciplina #evolução`,
    ],
    reflexiva: [
      `${t} 🌙\n\n"Às vezes a gente precisa parar pra sentir."\n\nE você, como tá de verdade? 💭`,
      `Fica a reflexão 🤍\n\n${t}\n\nO que isso significa pra você?`,
      `${t}\n\nNem tudo precisa de resposta. Alguns momentos só precisam ser vividos 🕊️`,
      `Pensando aqui... ${t} 💭\n\nComenta sua opinião, quero saber 👇`,
      `${t} ☕\n\n"O silêncio também ensina."\n#reflexão`,
      `Um lembrete gentil 🌿\n\n${t}\n\nSeja mais leve com você.`,
      `${t}\n\nA vida acontece nos detalhes que a gente quase não vê 🍃`,
      `Respira. ${t} 🤍\n\nTá tudo bem não estar tudo bem.`,
    ],
    gratidao: [
      `🙏 ${t}\n\nGratidão por cada momento como esse.\n\n#gratidao #blessed`,
      `${t} 🤍\n\nQue sorte a minha viver isso. Obrigada, sempre 🌷`,
      `Só tenho a agradecer 🙏\n\n${t}\n\nA vida é feita de momentos assim ✨`,
      `${t}\n\nGratidão transforma o que temos em suficiente 💫\n#gratidao`,
      `Coração cheio hoje ❤️\n\n${t}\n\nObrigada por tudo!`,
      `${t} 🌻\n\nAgradecer é o começo de tudo. #gratidão`,
      `Contando minhas bênçãos 🙏\n\n${t}`,
      `${t} ✨\n\n"A gratidão é a memória do coração."`,
    ],
    travel: [
      `✈️ ${t}\n\nColecionando lugares e histórias 🌍\n#viagem #wanderlust`,
      `${t} 🗺️\n\nA vida é curta demais pra ficar num lugar só!`,
      `Novo destino desbloqueado 📍\n\n${t}\n\n#viagem #trip`,
      `${t} 🌅\n\n"Viajar é a única coisa que compramos e que nos deixa mais ricos."`,
      `Perdida no melhor dos sentidos 🧭\n\n${t}\n#wanderlust`,
      `${t} ✈️\n\nCada lugar novo, uma versão nova da gente 🌍`,
      `Fazendo as malas de novo 🎒\n\n${t}\n\nBora pro próximo!`,
      `${t} 🌊\n\nO mundo é grande demais pra não explorar.`,
    ],
    fitness: [
      `💪 ${t}\n\nSuor de hoje é o orgulho de amanhã.\n#treino #foco`,
      `${t} 🏋️\n\nSem desculpas. Só resultado.`,
      `Mais um treino na conta 🔥\n\n${t}\n\nBora junto? #fitness`,
      `${t}\n\n"A disciplina vence o talento quando o talento não se disciplina." 💪`,
      `No pain, no gain 😤\n\n${t}\n#gym #saude`,
      `${t} 🥗\n\nCorpo e mente em construção. Todo dia um pouco.`,
      `Evoluindo 1% por dia 📈\n\n${t}\n#disciplina`,
      `${t} 🏆\n\nO shape é consequência da consistência.`,
    ],
    romantica: [
      `❤️ ${t}\n\n"O amor está nas pequenas coisas"\n💕 #amor #casal`,
      `${t} 🌹\n\nAo seu lado tudo faz sentido ❤️`,
      `Meu coração escolheu isso 💗\n\n${t}\n#amor`,
      `${t}\n\n"Você é meu lugar favorito" ❤️`,
      `💕 ${t}\n\nQue seja amor em cada detalhe 🌹`,
      `${t} ❤️\n\nGratidão por dividir a vida com você 🤍`,
    ],
    festa: [
      `🎉 ${t}\n\nBora comemorar! A vida é uma festa 🥳\n#festa #vibes`,
      `${t} 🥳\n\nQuem tá no clima? Marca a galera! 🎊`,
      `Modo festa: ON 🎉\n\n${t}\n\n🍻 Saúde!`,
      `${t} 🎊\n\nMomentos assim são pra guardar pra sempre! 🥂`,
      `🥂 ${t}\n\nRindo, dançando e vivendo 🎉`,
      `${t} 🎈\n\nA melhor companhia + o melhor rolê = perfeito!`,
    ],
    verao: [
      `☀️ ${t}\n\nVerão, sol e mar 🌊\n#verao #praia`,
      `${t} 🏖️\n\nVida melhor com os pés na areia ☀️`,
      `Bronzeada e feliz 🌞\n\n${t}\n#summer`,
      `${t} 🌊\n\nO verão combina com a gente 🐚`,
      `🍹 ${t}\n\nSol, praia e boas energias ☀️`,
      `${t} 🩴\n\nsaudade eterna desses dias de verão 🌅`,
    ],
    selfie: [
      `🤳 ${t}\n\nÀs vezes só um close pra alegrar o feed 💁`,
      `${t} 😌\n\nMe sentindo bem hoje ✨`,
      `Sorriso no rosto, paz no coração 😊\n\n${t}`,
      `${t} 💅\n\nfoto boa não se questiona, se posta 🤳`,
      `✨ ${t}\n\nAutoestima em alta! Quem mais? 💖`,
      `${t} 😎\n\nsó eu, meu ângulo favorito e a luz certa`,
    ],
    pet: [
      `🐶 ${t}\n\nA melhor companhia tem quatro patas 🐾\n#pet #dog`,
      `${t} 🐾\n\nAmor de verdade é o do meu pet 🐕`,
      `Meu melhor amigo é peludo 🐱\n\n${t}\n#petlovers`,
      `${t} 🐶\n\nEles não falam, mas dizem tudo com o olhar 🥰`,
      `🐾 ${t}\n\nquem tem pet entende essa felicidade 💛`,
      `${t} 🐕\n\numa vida, um focinho, muito amor 🐾`,
    ],
    moda: [
      `👗 ${t}\n\nO estilo é a forma de dizer quem você é 💃\n#moda #look`,
      `${t} 👠\n\nLook do dia on! O que acharam? 💁`,
      `Moda é atitude ✨\n\n${t}\n#ootd`,
      `${t} 🕶️\n\nMenos é mais, mas com estilo 👛`,
      `💄 ${t}\n\nvestindo confiança todos os dias 👗`,
      `${t} 👜\n\ntendência é o que eu digo que é 💅`,
    ],
    gastronomia: [
      `🍔 ${t}\n\nComida boa é felicidade no prato 😋\n#food #gastronomia`,
      `${t} 🍕\n\nquem resiste a isso? Marca quem comeria agora!`,
      `Sabor que abraça 🤤\n\n${t}\n#comida`,
      `${t} 🍰\n\na vida é curta, comece pela sobremesa 🍫`,
      `👩‍🍳 ${t}\n\nfeito com amor e muito tempero ❤️`,
      `${t} 🍜\n\ncomer bem é o melhor programa 😋`,
    ],
    sarcastica: [
      `${t} 🙃\n\nAh, que maravilha... (nem tanto) 😏`,
      `${t}\n\nSério, eu adoro quando isso acontece 🙄 (não)`,
      `${t} 😏\n\nporque a vida não teria graça sem uma ironia`,
      `Que dia produtivo... 😌\n\n${t}\n(spoiler: não foi)`,
      `${t} 🙃\n\nsorrindo por fora, julgando por dentro`,
      `${t}\n\nadoro desafios. disse ninguém nunca 😏`,
    ],
  };

  return (templates[tone] ?? templates.casual).slice(0, 8);
}

async function generateWithGroq(env: Env, topic: string, tone: string): Promise<string[]> {
  const toneDescs: Record<string, string> = {
    viral: 'viral e que gere máximo engajamento com ganchos curiosos',
    aesthetic: 'estética, poética e visualmente harmoniosa',
    casual: 'casual, descontraída e amigável como conversa de amigos',
    business: 'profissional, focada em valor e conversão',
    funny: 'engraçada, bem-humorada e com referências à cultura brasileira',
    inspirational: 'motivacional, inspiradora e que levante o astral',
    reflexiva: 'reflexiva, introspectiva e que convide o leitor a pensar',
    gratidao: 'de gratidão, emotiva e que valorize os bons momentos',
    travel: 'sobre viagem, com espírito aventureiro e wanderlust',
    fitness: 'fitness, focada em treino, disciplina e saúde',
    romantica: 'romântica e apaixonada, ideal para casais e declarações',
    festa: 'de festa e comemoração, animada e vibrante',
    verao: 'de verão, praia e sol, com clima leve e descontraído',
    selfie: 'para selfies e autoestima, confiante e leve',
    pet: 'sobre pets e animais, fofa e cheia de amor',
    moda: 'de moda e estilo, para looks e tendências',
    gastronomia: 'gastronômica, para pratos e comidas deliciosas',
    sarcastica: 'sarcástica e irônica, com humor ácido brasileiro',
  };

  const text = await groqChat(env,
    `Crie 8 legendas para Instagram sobre: "${topic}"

Tom desejado: ${toneDescs[tone] ?? toneDescs.casual}

Regras:
- Escreva em português brasileiro
- Use emojis estrategicamente
- Inclua call-to-action quando relevante
- Varie o tamanho (algumas curtas de 1 linha, outras mais longas)
- Pode incluir hashtags relevantes
- NÃO numere as legendas
- Separe cada legenda com linha em branco

Retorne APENAS as 8 legendas, separadas por linha em branco.`,
    'Você é um especialista em criação de conteúdo viral para Instagram no Brasil.'
  );

  const captions = text
    .split(/\n\n+/)
    .map((c: string) => c.trim())
    .filter((c: string) => c.length > 0)
    .slice(0, 8);

  if (captions.length < 1) throw new Error('Empty response');
  return captions;
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  const { request, env } = context;
  try {
    const body = await request.json();
    const { input, tone } = body as { input: string; tone: string };

    if (!input?.trim()) {
      return Response.json({ error: 'Descrição do post obrigatória.' }, { status: 400 });
    }

    let results: string[];
    try {
      results = await generateWithGroq(env, input.trim(), tone ?? 'casual');
    } catch {
      results = generateFallbackCaptions(input.trim(), tone ?? 'casual');
    }

    return Response.json({ results });
  } catch {
    return Response.json({ error: 'Erro ao processar a requisição.' }, { status: 500 });
  }
}
