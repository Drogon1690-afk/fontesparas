// Ported from source src/app/api/gerar-nomes/route.ts (Next.js route handler
// -> Cloudflare Pages Function). Prompts, fallback templates, request
// parsing, response shape ({ results } / { error } + status codes) are
// byte-identical to the source. Adaptations: onRequestPost signature,
// Response.json instead of NextResponse.json, and the Groq key passed
// via context.env (see ./_groq.ts) instead of process.env.
import { groqChat, type Env } from './_groq';

function generateFallbackNames(keywords: string, tone: string): string[] {
  const words = keywords.split(/[,\s]+/).filter(Boolean);
  const main = (words[0] ?? 'meu').toLowerCase().replace(/[^a-z0-9]/gi, '');
  const sub = (words[1] ?? 'oficial').toLowerCase().replace(/[^a-z0-9]/gi, '');

  const templates: Record<string, string[]> = {
    aesthetic: [
      `${main}.aesthetic`, `the.${main}.diary`, `${main}__vibes`,
      `soft.${main}.world`, `${main}.aesthetic.br`, `${main}.mood`,
      `dear.${main}`, `${main}.and.stars`,
    ],
    professional: [
      `${main}.oficial`, `${main}.pro`, `${main}${sub}`,
      `com.${main}`, `${main}.expert`, `${main}.digital`,
      `${main}.consultoria`, `sou.${main}`,
    ],
    funny: [
      `${main}.sem.vergonha`, `o.verdadeiro.${main}`, `${main}.e.pronto`,
      `nao.sou.o.${main}`, `${main}.humor`, `${main}.raiz`,
      `quase.${main}`, `${main}.do.role`,
    ],
    short: [
      `_${main}_`, `${main}.br`, `${main}__`,
      `${main}${sub.slice(0, 3)}`, `${main.slice(0, 6)}`, `${main}.x`,
      `${main}oo`, `${main}._`,
    ],
    unique: [
      `${main}.universe`, `${main}_xox`, `the${main}story`,
      `${main}.wonderland`, `${main}realm`, `${main}.exe`,
      `${main}.lab`, `${main}verse`,
    ],
    branded: [
      `${main}brand`, `${main}.studio`, `${main}co`,
      `${main}.creative`, `${main}hq`, `${main}.agency`,
      `use.${main}`, `${main}.store`,
    ],
    gamer: [
      `${main}.gg`, `xX${main}Xx`, `${main}pvp`,
      `${main}.plays`, `${main}zin`, `l${main}l`,
      `${main}.tv`, `${main}noscope`,
    ],
    cute: [
      `${main}.fofa`, `mini.${main}`, `${main}.love`,
      `${main}zinha`, `docinho.${main}`, `${main}.baby`,
      `princesa.${main}`, `${main}.bunny`,
    ],
    dark: [
      `${main}.dark`, `lost.${main}`, `${main}.noir`,
      `${main}.shadow`, `void.${main}`, `${main}.after.dark`,
      `${main}xnight`, `${main}.raven`,
    ],
    nature: [
      `${main}.nature`, `${main}.wild`, `wild.${main}`,
      `${main}.bloom`, `${main}.earth`, `${main}.ocean`,
      `${main}.forest`, `${main}.sunset`,
    ],
    vintage: [
      `${main}.retro`, `old.${main}`, `${main}.vintage`,
      `${main}.1998`, `${main}.classic`, `retro.${main}.br`,
      `${main}.oldschool`, `${main}._original`,
    ],
    luxury: [
      `${main}.luxe`, `${main}.gold`, `royal.${main}`,
      `${main}.premium`, `${main}.vip`, `lux.${main}`,
      `${main}.diamond`, `${main}.elite`,
    ],
    music: [
      `${main}.music`, `${main}.beats`, `${main}.sound`,
      `dj.${main}`, `${main}.melody`, `${main}.tunes`,
      `${main}.records`, `${main}.acoustic`,
    ],
    otaku: [
      `${main}.chan`, `${main}.kun`, `otaku.${main}`,
      `${main}.senpai`, `${main}.desu`, `${main}.anime`,
      `${main}.sensei`, `${main}.waifu`,
    ],
    fitness: [
      `${main}.fit`, `${main}.gym`, `fit.${main}`,
      `${main}.strong`, `${main}.workout`, `${main}.shape`,
      `${main}.training`, `${main}.power`,
    ],
    foodie: [
      `${main}.food`, `${main}.eats`, `chef.${main}`,
      `${main}.gourmet`, `${main}.kitchen`, `${main}.foodie`,
      `${main}.delicia`, `${main}.receitas`,
    ],
    travel: [
      `${main}.travels`, `${main}.wander`, `go.${main}`,
      `${main}.nomad`, `${main}.explore`, `${main}.trip`,
      `${main}.wanderlust`, `${main}.ontheroad`,
    ],
    royal: [
      `${main}.royal`, `queen.${main}`, `king.${main}`,
      `${main}.crown`, `${main}.majesty`, `lord.${main}`,
      `${main}.imperial`, `${main}.noble`,
    ],
  };

  return (templates[tone] ?? templates.aesthetic).slice(0, 8);
}

async function generateWithGroq(env: Env, keywords: string, tone: string): Promise<string[]> {
  const toneDescs: Record<string, string> = {
    aesthetic: 'estéticos, minimalistas e visualmente bonitos',
    professional: 'profissionais, sérios e que transmitam credibilidade',
    funny: 'engraçados, divertidos e com trocadilhos',
    short: 'curtos (máximo 15 caracteres) e fáceis de lembrar',
    unique: 'únicos, criativos e que se destaquem',
    branded: 'voltados para marca ou negócio, profissionais',
    gamer: 'estilo gamer, com referências a jogos e gírias geek',
    cute: 'fofos, delicados e carinhosos',
    dark: 'sombrios, misteriosos e com pegada dark/alternativa',
    nature: 'inspirados na natureza, com elementos como oceano, floresta e pôr do sol',
    vintage: 'vintage e retrô, com ar nostálgico e clássico',
    luxury: 'de luxo, sofisticados e premium',
    music: 'musicais, para músicos, DJs e amantes de música',
    otaku: 'otaku, com referências a anime, mangá e cultura japonesa',
    fitness: 'fitness, ligados a academia, treino e vida saudável',
    foodie: 'gastronômicos, para quem ama comida e culinária',
    travel: 'de viagem, com espírito nômade e aventureiro',
    royal: 'reais e elegantes, com pegada de realeza',
  };

  const text = await groqChat(env,
    `Sugira 12 nomes de usuário para Instagram baseados em: "${keywords}"

Estilo desejado: ${toneDescs[tone] ?? toneDescs.unique}

Regras:
- Apenas letras, números, pontos e underscores
- Máximo 30 caracteres cada
- Use apenas minúsculas
- Seja criativo e evite nomes genéricos
- Varie os padrões (com pontos, underscores, prefixos e sufixos diferentes)
- NÃO numere os nomes
- Um nome por linha

Retorne APENAS os 12 nomes, um por linha.`,
    'Você é um especialista em branding e criação de identidade digital para Instagram.'
  );

  const names = text
    .split('\n')
    .map((n: string) => n.trim().replace(/^[-•*]\s*/, ''))
    .filter((n: string) => n.length > 0 && n.length <= 30)
    .slice(0, 12);

  if (names.length < 1) throw new Error('Empty response');
  return names;
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  const { request, env } = context;
  try {
    const body = await request.json();
    const { input, tone } = body as { input: string; tone: string };

    if (!input?.trim()) {
      return Response.json({ error: 'Palavras-chave obrigatórias.' }, { status: 400 });
    }

    let results: string[];
    try {
      results = await generateWithGroq(env, input.trim(), tone ?? 'unique');
    } catch {
      results = generateFallbackNames(input.trim(), tone ?? 'unique');
    }

    return Response.json({ results });
  } catch {
    return Response.json({ error: 'Erro ao processar a requisição.' }, { status: 500 });
  }
}
