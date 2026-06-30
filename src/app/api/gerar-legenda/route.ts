import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

export const runtime = 'edge';

function generateFallbackCaptions(topic: string, tone: string): string[] {
  const t = topic;

  const templates: Record<string, string[]> = {
    viral: [
      `🔥 ${t}\n\nEssa foto diz mais do que mil palavras... você consegue entender?\n\n💬 Me conta nos comentários!\n\n#viral #trending #foryou`,
      `Alguém mais precisava ver isso? 👀\n\n${t}\n\nSalva pra não perder! 📌\n#viral #brasil`,
      `POV: ${t} 🎬\n\nMe marca quem se identifica!\n#POV #viral #trending`,
      `Isso foi real 😱\n\n${t}\n\nQuer ver mais assim? Comenta "SIM"! 👇`,
      `🚨 VOCÊ PRECISA VER ISSO:\n\n${t}\n\nConcorda? Deixa o ❤️`,
    ],
    aesthetic: [
      `✨ ${t}\n\n"Beleza está nas pequenas coisas"\n\n🌙 #aesthetic #mood`,
      `${t} 🌸\n\nMomentos como esse que fazem a vida valer ✨\n#photography #aesthetic`,
      `꧁ ${t} ꧂\n\n"E em cada detalhe existe poesia" 🤍\n#aesthetic #minimalist`,
      `${t}\n\nObrigada por todos esses momentos 🌿✨\n#gratidao #aesthetic #vibes`,
      `✿ ${t} ✿\n\nSó paz, amor e boas vibrações 🌷\n#aesthetic #boavibes`,
    ],
    casual: [
      `${t} 😊\n\nQuem mais? Comenta aqui! 👇`,
      `Mais um dia incrível! 🙌\n\n${t}\n\nTa bom demais!`,
      `${t} ✌️\n\nVida boa! Que semana foi essa hein... 😅`,
      `Passando pra compartilhar isso: ${t} 🤙\n\nBeijos pra todo mundo!`,
      `Bora que bora! 🎉\n\n${t}\n\nAmo demais isso! 💙`,
    ],
    business: [
      `📊 ${t}\n\nResultados reais para pessoas reais.\n\n📩 Link na bio para saber mais.`,
      `💼 ${t}\n\nInvestir no conhecimento é o melhor negócio.\n\n🔗 Acesse o link na bio!`,
      `✅ ${t}\n\nSe você quer crescer, precisa ver isso.\n\n📈 Link na bio | DM aberto`,
      `${t}\n\nNão existe atalho para o sucesso — existe estratégia.\n\n💡 Saiba mais: link na bio`,
      `🚀 ${t}\n\nFocus. Consistência. Resultados.\n\nSiga para mais conteúdo de valor!`,
    ],
    funny: [
      `${t} 😂\n\nNinguém:\nAbsolutamente ninguém:\nEu: *isso*\n\nMe marca quem também é assim! 🤡`,
      `${t}\n\nVida real > vida perfeita 😅\nConcorda? Deixa o like!`,
      `Eu e minha vida: ${t} 🤣\n\nSe você se identificou, você é um dos meus 😂`,
      `POV: você também faz ${t} 😭\n\nMe sinto menos sozinha agora 🤡`,
      `${t} 😩😂\n\nPor que isso é tão real?! Quem mais? 👇`,
    ],
    inspirational: [
      `💪 ${t}\n\n"O único impossível é aquele que você desiste antes de tentar."\n\nSiga para mais motivação!`,
      `${t} 🌟\n\n"Cada dia é uma nova oportunidade de ser melhor."\n\n#motivação #sucesso`,
      `🚀 ${t}\n\nNão pare. Nunca pare. O seu futuro agradece.\n\n#inspiração #foco`,
      `${t}\n\n"A vida recompensa quem não desiste."\n\nAcredite em você! 💫`,
      `💡 ${t}\n\nO sucesso começa na sua mente.\nVamos juntos! 🙌 #motivação`,
    ],
  };

  return (templates[tone] ?? templates.casual).slice(0, 5);
}

async function generateWithGroq(topic: string, tone: string): Promise<string[]> {
  const toneDescs: Record<string, string> = {
    viral: 'viral e que gere máximo engajamento com ganchos curiosos',
    aesthetic: 'estética, poética e visualmente harmoniosa',
    casual: 'casual, descontraída e amigável como conversa de amigos',
    business: 'profissional, focada em valor e conversão',
    funny: 'engraçada, bem-humorada e com referências à cultura brasileira',
    inspirational: 'motivacional, inspiradora e que levante o astral',
  };

  const text = await groqChat(
    `Crie 5 legendas para Instagram sobre: "${topic}"

Tom desejado: ${toneDescs[tone] ?? toneDescs.casual}

Regras:
- Escreva em português brasileiro
- Use emojis estrategicamente
- Inclua call-to-action quando relevante
- Varie o tamanho (curtas e longas)
- Pode incluir hashtags relevantes
- NÃO numere as legendas
- Separe cada legenda com linha em branco

Retorne APENAS as 5 legendas, separadas por linha em branco.`,
    'Você é um especialista em criação de conteúdo viral para Instagram no Brasil.'
  );

  const captions = text
    .split(/\n\n+/)
    .map((c: string) => c.trim())
    .filter((c: string) => c.length > 0)
    .slice(0, 5);

  if (captions.length < 1) throw new Error('Empty response');
  return captions;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, tone } = body as { input: string; tone: string };

    if (!input?.trim()) {
      return NextResponse.json({ error: 'Descrição do post obrigatória.' }, { status: 400 });
    }

    let results: string[];
    try {
      results = await generateWithGroq(input.trim(), tone ?? 'casual');
    } catch {
      results = generateFallbackCaptions(input.trim(), tone ?? 'casual');
    }

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ error: 'Erro ao processar a requisição.' }, { status: 500 });
  }
}
