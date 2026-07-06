import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

export const runtime = 'edge';

function generateBios(keywords: string, tone: string): string[] {
  const kw = keywords.split(/[,\s]+/).filter(Boolean).slice(0, 4);
  const kwStr = kw.join(' • ');
  const k0 = kw[0] ?? 'Criadora';

  const templates: Record<string, string[]> = {
    aesthetic: [
      `✨ ${kwStr}\n🌙 Apaixonada pela vida\n↓ Confira meu conteúdo`,
      `꧁ ${k0} ꧂\n${kw.slice(1).join(' | ')}\n✨ Siga para mais`,
      `• ${kwStr} •\n"A vida é mais bonita assim"\n↓ me siga`,
      `✿ ${k0} ✿\n${kw.slice(1).join(' 🌸 ')}\nSeja bem-vindo(a)! ↓`,
      `𝓔𝓼𝓽é𝓽𝓲𝓬𝓪 & única\n${kwStr}\n🤍 Link abaixo`,
      `☁️ ${kwStr}\ncolecionando momentos e pôr do sol\n🕊️ seja leve`,
      `⋆｡˚ ${k0} ˚｡⋆\n${kw.slice(1).join(' · ')}\n🌷 bem-vinde ao meu cantinho`,
      `𝐬𝐨𝐟𝐭 & dreamy\n${kwStr}\n♡ novidades toda semana`,
    ],
    funny: [
      `${k0} de dia, ${kw[1] ?? 'sonhador'} à noite 😂\n${kwStr}\nSiga se aguentar 🤡`,
      `Alguém me para antes de enlouquecer de vez 😅\n${kwStr}`,
      `${kwStr} e sobrevivendo 😂\nNão me leve a sério (eu não me levo)\nVem me seguir! 👇`,
      `Especialista em fazer nada desde que nasci 🤣\n${kwStr}`,
      `Sou gente boa, confie em mim 🙃\n${kwStr}\nSeguindo que é de graça!`,
      `Profissional em dormir e procrastinar 😴\n${kwStr}\nBora rir junto? 👇`,
      `Minha vida é tipo novela, só que pior 😂\n${kwStr}`,
      `Aviso: contém ${kwStr} e piadas ruins 🤪\nSegue por sua conta e risco 😅`,
    ],
    professional: [
      `${k0} | ${kw.slice(1).join(' | ')}\nConteúdo sobre ${kwStr}\n📩 Parcerias: link abaixo`,
      `💼 ${kwStr}\nEspecialista em resultados\n📈 Siga para conteúdo exclusivo`,
      `${k0} em ${kw.slice(1).join(' e ')}\nAjudo pessoas com soluções\n↓ Conheça meu trabalho`,
      `Profissional de mercado\n${kwStr}\n📊 Conteúdo diário de valor`,
      `${kwStr}\nFoco em resultados reais\n💡 Novidades toda semana`,
      `${k0} • ${kw.slice(1).join(' • ')}\nTransformo conhecimento em resultado\n📩 Contato no link`,
      `Ajudo você com ${kwStr}\nExperiência e dedicação\n🔗 Agende uma conversa`,
      `Referência em ${kwStr}\n📚 Conteúdo que ensina de verdade\n↓ Saiba mais`,
    ],
    viral: [
      `🔥 ${kwStr}\nSe você não me segue, está perdendo\n⬇️ CLICA AQUI`,
      `O perfil de conteúdo que vai mudar sua visão 🔥\n${kwStr}\nSiga AGORA 👇`,
      `Conteúdo que ninguém quer que você veja 🤫\n${kwStr}\nJá me segue?`,
      `Viral na internet por ${kwStr} 🔥\nSe você ainda não segue, corre!`,
      `🚀 ${kwStr}\nMilhares de pessoas já descobriram\nVocê vai ser o próximo? 👇`,
      `Ninguém tá falando sobre isso... mas deveria 👀\n${kwStr}\nSegue já 🔥`,
      `Isso aqui vai bombar 🚀\n${kwStr}\nGuarda esse perfil!`,
      `+10 mil pessoas não podem estar erradas 🔥\n${kwStr}\nSua vez de descobrir 👇`,
    ],
    romantic: [
      `❤️ ${kwStr}\n"Amor é a resposta para tudo"\nSeja bem-vindo ao meu mundo 🌹`,
      `💕 Apaixonada por ${kwStr}\nVivendo de memórias e momentos\n🌹 Bem-vindo(a)!`,
      `${kwStr} 🌸\nAcredito em amor, sonhos e magia\n❤️ Siga para mais`,
      `"Amor é a coisa mais bonita do mundo" 💕\n${kwStr}`,
      `💗 ${kwStr}\nVivendo cada momento com leveza e amor`,
      `Feita de amor, café e sonhos ☕❤️\n${kwStr}`,
      `${kwStr} 🌹\n"O amor está nos detalhes"\nBem-vindo(a) ao meu mundo 💗`,
      `Coração cheio de amor e gratidão 💕\n${kwStr}`,
    ],
    motivational: [
      `💪 ${kwStr}\n"Acredite, se esforce, conquiste"\nSua jornada começa aqui ↓`,
      `🚀 Transformando sonhos em realidade\n${kwStr}\nVenha crescer comigo!`,
      `${kwStr} 🏆\n"O sucesso é a soma de pequenos esforços"\nSiga para se inspirar!`,
      `Todos os dias melhor que ontem 💪\n${kwStr}\nSua motivação diária aqui ↓`,
      `🌟 ${kwStr}\n"Não existe limite para quem acredita"\nVamos juntos! 💪`,
      `Construindo a melhor versão de mim 🚀\n${kwStr}\nBora evoluir junto?`,
      `Disciplina > motivação 💪\n${kwStr}\nTodo dia um passo à frente ↓`,
      `${kwStr} 🔥\n"Comece onde você está, use o que você tem"\nSua jornada começa aqui!`,
    ],
    minimalist: [
      `${kwStr}`,
      `${k0} · ${kw.slice(1).join(' · ')}`,
      `${kwStr}\n↓`,
      `— ${kwStr} —`,
      `${k0}\n${kw.slice(1).join(' / ')}`,
      `${kwStr}\nsem frescura.`,
      `apenas ${kwStr}`,
      `${k0}\n${kw[1] ?? ''}\n📍 Brasil`,
    ],
    gamer: [
      `🎮 ${kwStr}\nGG sempre, rage às vezes\n🕹️ Segue pra +conteúdo`,
      `${k0} nível hard 🎮\n${kwStr}\n⬇️ Lives e clipes`,
      `> ${kwStr}\n> respawn infinito\n🎯 Segue o main`,
      `🕹️ ${kwStr}\nDe noob a lenda\nMe segue pra evoluir 🚀`,
      `Vivo de games e café ☕🎮\n${kwStr}`,
      `🎮 Setup + skill = vitória\n${kwStr}\n🔴 Live todo dia`,
      `Player 1 ready 🎮\n${kwStr}\nBora upar juntos! 👾`,
      `${kwStr} 🎮\n"Só mais uma partida"\n🏆 GG`,
    ],
    fitness: [
      `💪 ${kwStr}\nSuor hoje, orgulho amanhã\n🏋️ Segue pra treinar junto`,
      `Foco • Força • Fé 💪\n${kwStr}\n🥗 Dicas todo dia`,
      `Transformando corpo e mente 🔥\n${kwStr}\n📲 Consultoria no link`,
      `🏋️ ${kwStr}\nSem desculpas, só resultados\nBora treinar? ↓`,
      `Vida saudável não é dieta, é estilo 🥗\n${kwStr}`,
      `💪 ${kwStr}\n"A dor é temporária, a conquista é eterna"\nSegue pra motivar!`,
      `No pain, no gain 🔥\n${kwStr}\n🏆 Sua evolução começa aqui`,
      `${kwStr} 💪\nTreino, dieta e disciplina\n📈 Resultados reais`,
    ],
    business: [
      `📈 ${kwStr}\nEmpreendendo com propósito\n🔗 Link na bio`,
      `${k0} | ${kw.slice(1).join(' | ')}\nDo zero ao próximo nível 🚀\n📩 Parcerias`,
      `💼 ${kwStr}\nNegócios, mindset e liberdade\n↓ Comece agora`,
      `Ajudo empresas a crescer com ${kwStr}\n📊 Resultados comprovados\n🔗 Fale comigo`,
      `🚀 ${kwStr}\nConstruindo algo maior que eu\nSegue a jornada!`,
      `Empreender é resolver problemas 💡\n${kwStr}\n📈 Conteúdo de valor`,
      `${kwStr} 💼\n"Sonhe grande, execute maior"\n🔗 Link abaixo`,
      `CEO de sonhos em construção 🚀\n${kwStr}`,
    ],
  };

  return (templates[tone] ?? templates.aesthetic).slice(0, 8);
}

const toneDescs: Record<string, string> = {
  aesthetic: 'estética, minimalista e visualmente bonita com emojis sutis',
  funny: 'engraçada, descontraída e com humor brasileiro',
  professional: 'profissional, séria e focada em credibilidade',
  viral: 'viral, provocadora e com gatilhos de engajamento',
  romantic: 'romântica, apaixonada e emotiva',
  motivational: 'motivacional, inspiradora e positiva',
  minimalist: 'minimalista, curta e direta, com pouquíssimos emojis',
  gamer: 'estilo gamer, com gírias de jogos e referências geek',
  fitness: 'fitness, focada em treino, saúde e disciplina',
  business: 'empreendedora, voltada para negócios, marca e resultados',
};

async function generateWithGroq(keywords: string, tone: string): Promise<string[]> {
  const toneDesc = toneDescs[tone] ?? toneDescs.aesthetic;
  const text = await groqChat(
    `Crie 8 bios para Instagram baseadas em: "${keywords}"

Tom: ${toneDesc}

Regras:
- Escreva em português brasileiro
- Máximo 150 caracteres por bio
- Use emojis estrategicamente
- Cada bio em uma linha separada por linha em branco
- Varie a estrutura entre as bios (algumas com 1 linha, outras com 2-3 linhas)
- NÃO numere as bios
- Seja criativo e original

Retorne APENAS as 8 bios, separadas por linha em branco.`,
    'Você é um especialista em marketing digital e criação de conteúdo para Instagram no Brasil.'
  );

  const bios = text
    .split(/\n\n+/)
    .map(b => b.trim())
    .filter(b => b.length > 0)
    .slice(0, 8);

  if (bios.length < 1) throw new Error('Empty response');
  return bios;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, tone } = body as { input: string; tone: string };

    if (!input?.trim()) {
      return NextResponse.json({ error: 'Texto de entrada obrigatório.' }, { status: 400 });
    }

    let results: string[];
    try {
      results = await generateWithGroq(input.trim(), tone ?? 'aesthetic');
    } catch {
      results = generateBios(input.trim(), tone ?? 'aesthetic');
    }

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ error: 'Erro ao processar a requisição.' }, { status: 500 });
  }
}
