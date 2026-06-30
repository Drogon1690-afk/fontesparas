import { NextRequest, NextResponse } from 'next/server';
import { groqChat } from '@/lib/groq';

export const runtime = 'edge';

function generateFallbackNames(keywords: string, tone: string): string[] {
  const words = keywords.split(/[,\s]+/).filter(Boolean);
  const main = (words[0] ?? 'meu').toLowerCase().replace(/[^a-z0-9]/gi, '');
  const sub = (words[1] ?? 'oficial').toLowerCase().replace(/[^a-z0-9]/gi, '');

  const templates: Record<string, string[]> = {
    aesthetic: [
      `${main}.aesthetic`, `the.${main}.diary`, `${main}__vibes`,
      `soft.${main}.world`, `${main}.aesthetic.br`,
    ],
    professional: [
      `${main}.oficial`, `${main}.pro`, `${main}${sub}`,
      `com.${main}`, `${main}.expert`,
    ],
    funny: [
      `${main}.sem.vergonha`, `o.verdadeiro.${main}`, `${main}.e.pronto`,
      `nao.sou.o.${main}`, `${main}.humor`,
    ],
    short: [
      `_${main}_`, `${main}.br`, `${main}__`,
      `${main}${sub.slice(0, 3)}`, `${main.slice(0, 6)}`,
    ],
    unique: [
      `${main}.universe`, `${main}_xox`, `the${main}story`,
      `${main}.wonderland`, `${main}realm`,
    ],
    branded: [
      `${main}brand`, `${main}.studio`, `${main}co`,
      `${main}.creative`, `${main}hq`,
    ],
  };

  return (templates[tone] ?? templates.aesthetic).slice(0, 5);
}

async function generateWithGroq(keywords: string, tone: string): Promise<string[]> {
  const toneDescs: Record<string, string> = {
    aesthetic: 'estéticos, minimalistas e visualmente bonitos',
    professional: 'profissionais, sérios e que transmitam credibilidade',
    funny: 'engraçados, divertidos e com trocadilhos',
    short: 'curtos (máximo 15 caracteres) e fáceis de lembrar',
    unique: 'únicos, criativos e que se destaquem',
    branded: 'voltados para marca ou negócio, profissionais',
  };

  const text = await groqChat(
    `Sugira 10 nomes de usuário para Instagram baseados em: "${keywords}"

Estilo desejado: ${toneDescs[tone] ?? toneDescs.unique}

Regras:
- Apenas letras, números, pontos e underscores
- Máximo 30 caracteres cada
- Use apenas minúsculas
- Seja criativo e evite nomes genéricos
- NÃO numere os nomes
- Um nome por linha

Retorne APENAS os 10 nomes, um por linha.`,
    'Você é um especialista em branding e criação de identidade digital para Instagram.'
  );

  const names = text
    .split('\n')
    .map((n: string) => n.trim().replace(/^[-•*]\s*/, ''))
    .filter((n: string) => n.length > 0 && n.length <= 30)
    .slice(0, 10);

  if (names.length < 1) throw new Error('Empty response');
  return names;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { input, tone } = body as { input: string; tone: string };

    if (!input?.trim()) {
      return NextResponse.json({ error: 'Palavras-chave obrigatórias.' }, { status: 400 });
    }

    let results: string[];
    try {
      results = await generateWithGroq(input.trim(), tone ?? 'unique');
    } catch {
      results = generateFallbackNames(input.trim(), tone ?? 'unique');
    }

    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ error: 'Erro ao processar a requisição.' }, { status: 500 });
  }
}
