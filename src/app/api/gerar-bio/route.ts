import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

export const runtime = 'edge';

function generateBios(keywords: string, tone: string): string[] {
  const kw = keywords.split(/[,\s]+/).filter(Boolean).slice(0, 4);
  const kwStr = kw.join(' • ');

  const templates: Record<string, string[]> = {
    aesthetic: [
      `✨ ${kwStr}\n🌙 Apaixonada pela vida\n↓ Confira meu conteúdo`,
      `꧁ ${kw[0] ?? 'Criadora'} ꧂\n${kw.slice(1).join(' | ')}\n✨ Siga para mais`,
      `• ${kwStr} •\n"A vida é mais bonita assim"\n↓ me siga`,
      `✿ ${kw[0] ?? 'Criadora'} ✿\n${kw.slice(1).join(' 🌸 ')}\nSeja bem-vindo(a)! ↓`,
      `𝓔𝓼𝓽é𝓽𝓲𝓬𝓪 & ${kw[0] ?? 'única'}\n${kwStr}\n🤍 Link abaixo`,
    ],
    funny: [
      `${kw[0] ?? 'Ser humano'} de dia, ${kw[1] ?? 'sonhador'} à noite 😂\n${kwStr}\nSiga se aguentar 🤡`,
      `Alguém me para antes de ${kw[0] ?? 'enlouquecer'} de vez 😅\n${kwStr}`,
      `${kwStr} e sobrevivendo 😂\nNão me leve a sério (eu não me levo)\nVem me seguir! 👇`,
      `Especialista em ${kw[0] ?? 'fazer nada'} desde que nasci 🤣\n${kwStr}`,
      `Sou ${kw[0] ?? 'gente boa'}, confie em mim 🙃\n${kwStr}\nSeguindo que é de graça!`,
    ],
    professional: [
      `${kw[0] ?? 'Profissional'} | ${kw.slice(1).join(' | ')}\nConteúdo sobre ${kwStr}\n📩 Parcerias: link abaixo`,
      `💼 ${kwStr}\nEspecialista em resultados\n📈 Siga para conteúdo exclusivo`,
      `${kw[0] ?? 'Expert'} em ${kw.slice(1).join(' e ')}\nAjudo pessoas com ${kw[0] ?? 'soluções'}\n↓ Conheça meu trabalho`,
      `Profissional de ${kw[0] ?? 'mercado'}\n${kwStr}\n📊 Conteúdo diário de valor`,
      `${kwStr}\nFoco em resultados reais\n💡 Novidades toda semana`,
    ],
    viral: [
      `🔥 ${kwStr}\nSe você não me segue, está perdendo\n⬇️ CLICA AQUI`,
      `O perfil de ${kw[0] ?? 'conteúdo'} que vai mudar sua visão 🔥\n${kwStr}\nSiga AGORA 👇`,
      `${kw[0] ?? 'Conteúdo'} que ninguém quer que você veja 🤫\n${kwStr}\nJá me segue?`,
      `Viral na internet por ${kwStr} 🔥\nSe você ainda não segue, corre!`,
      `🚀 ${kwStr}\nMilhares de pessoas já descobriram\nVocê vai ser o próximo? 👇`,
    ],
    romantic: [
      `❤️ ${kwStr}\n"Amor é a resposta para tudo"\nSeja bem-vindo ao meu mundo 🌹`,
      `💕 Apaixonada por ${kwStr}\nVivendo de memórias e momentos\n🌹 Bem-vindo(a)!`,
      `${kwStr} 🌸\nAcredito em amor, sonhos e ${kw[0] ?? 'magia'}\n❤️ Siga para mais`,
      `"${kw[0] ?? 'Amor'} é a coisa mais bonita do mundo" 💕\n${kwStr}`,
      `💗 ${kwStr}\nVivendo cada momento com leveza e amor`,
    ],
    motivational: [
      `💪 ${kwStr}\n"Acredite, se esforce, conquiste"\nSua jornada começa aqui ↓`,
      `🚀 Transformando ${kw[0] ?? 'sonhos'} em realidade\n${kwStr}\nVenha crescer comigo!`,
      `${kwStr} 🏆\n"O sucesso é a soma de pequenos esforços"\nSiga para se inspirar!`,
      `Todos os dias melhor que ontem 💪\n${kwStr}\nSua motivação diária aqui ↓`,
      `🌟 ${kwStr}\n"Não existe limite para quem acredita"\nVamos juntos! 💪`,
    ],
  };

  return (templates[tone] ?? templates.aesthetic).slice(0, 5);
}

const toneDescs: Record<string, string> = {
  aesthetic: 'estética, minimalista e visualmente bonita com emojis sutis',
  funny: 'engraçada, descontraída e com humor brasileiro',
  professional: 'profissional, séria e focada em credibilidade',
  viral: 'viral, provocadora e com gatilhos de engajamento',
  romantic: 'romântica, apaixonada e emotiva',
  motivational: 'motivacional, inspiradora e positiva',
};

async function generateWithGroq(keywords: string, tone: string): Promise<string[]> {
  const toneDesc = toneDescs[tone] ?? toneDescs.aesthetic;
  const text = await groqChat(
    `Crie 5 bios para Instagram baseadas em: "${keywords}"

Tom: ${toneDesc}

Regras:
- Escreva em português brasileiro
- Máximo 150 caracteres por bio
- Use emojis estrategicamente
- Cada bio em uma linha separada por linha em branco
- NÃO numere as bios
- Seja criativo e original

Retorne APENAS as 5 bios, separadas por linha em branco.`,
    'Você é um especialista em marketing digital e criação de conteúdo para Instagram no Brasil.'
  );

  const bios = text
    .split(/\n\n+/)
    .map(b => b.trim())
    .filter(b => b.length > 0)
    .slice(0, 5);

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
