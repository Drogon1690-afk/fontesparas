import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

export const runtime = 'edge';

function generateFallbackNicknames(name: string, style: string): string[] {
  const n = name.toLowerCase().replace(/\s+/g, '').replace(/[^a-záéíóúàãõç]/gi, '');
  const parts = name.toLowerCase().split(/\s+/);
  const first = parts[0] ?? n;
  const last = parts[parts.length - 1] ?? '';

  const templates: Record<string, string[]> = {
    cute: [
      `${first}inha`, `${first}zinha`, `baby ${first}`,
      `${first} 🌸`, `linda ${first}`, `doce ${first}`,
    ],
    funny: [
      `O Lendário ${first}`, `${first} de Verdade`, `${first} Master`,
      `${first} 🤡`, `Senhor ${first}`, `${first} o Grande`,
    ],
    aesthetic: [
      `𝓜𝓮𝓾 ${first}`, `✨${first}✨`, `${first} vibes`,
      `𝑀𝑒𝑢 ${first}`, `• ${first} •`, `꧁${first}꧂`,
    ],
    gaming: [
      `${first}XD`, `${first}_gamer`, `l${first}l`,
      `${first}Pro`, `xX${first}Xx`, `${first}PvP`,
    ],
    romantic: [
      `Meu ${first} ❤️`, `${first} do meu coração`, `Amor ${first}`,
      `💕 ${first}`, `${first} 🌹`, `${first} da minha vida`,
    ],
    short: [
      `${first.slice(0, 3)}`, `${first[0]}${last[0] ?? ''}`, `${n.slice(0, 5)}`,
      `${first.slice(0, 4)}z`, `${first[0]}${first.slice(-2)}`, `${n.slice(0, 3)}${n.length}`,
    ],
  };

  return (templates[style] ?? templates.cute).slice(0, 6);
}

async function generateWithGroq(name: string, style: string): Promise<string[]> {
  const styleDescs: Record<string, string> = {
    cute: 'fofos, carinhosos e com diminutivos em português',
    funny: 'engraçados, irônicos e bem-humorados',
    aesthetic: 'estéticos, minimalistas e com símbolos unicode',
    gaming: 'estilo gamer, com letras substituídas e nomenclaturas de jogos',
    romantic: 'românticos, apaixonados e emotivos',
    short: 'curtos (máximo 6 caracteres), diretos e fáceis de lembrar',
  };

  const text = await groqChat(
    `Crie 10 apelidos criativos para alguém chamado "${name}".

Estilo: ${styleDescs[style] ?? styleDescs.cute}

Regras:
- Escreva em português brasileiro
- Seja criativo e original
- Pode usar emojis
- NÃO numere os apelidos
- Um apelido por linha

Retorne APENAS os 10 apelidos, um por linha.`,
    'Você é especialista em criar apelidos criativos e divertidos em português brasileiro.'
  );

  const nicknames = text
    .split('\n')
    .map((n: string) => n.trim().replace(/^[-•*\d.]\s*/, ''))
    .filter((n: string) => n.length > 0)
    .slice(0, 10);

  if (nicknames.length < 1) throw new Error('Empty response');
  return nicknames;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, style } = body as { input: string; style: string };

    if (!input?.trim()) {
      return NextResponse.json({ error: 'Nome obrigatório.' }, { status: 400 });
    }

    let results: string[];
    try {
      results = await generateWithGroq(input.trim(), style ?? 'cute');
    } catch {
      results = generateFallbackNicknames(input.trim(), style ?? 'cute');
    }

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ error: 'Erro ao processar a requisição.' }, { status: 500 });
  }
}
