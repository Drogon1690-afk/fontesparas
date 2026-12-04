// Ported from source src/app/api/gerar-apelido/route.ts (Next.js route handler
// -> Cloudflare Pages Function). Prompts, fallback templates, request
// parsing, response shape ({ results } / { error } + status codes) are
// byte-identical to the source. Adaptations: onRequestPost signature,
// Response.json instead of NextResponse.json, and the Groq key passed
// via context.env (see ./_groq.ts) instead of process.env.
import { groqChat, type Env } from './_groq';

function generateFallbackNicknames(name: string, style: string): string[] {
  const n = name.toLowerCase().replace(/\s+/g, '').replace(/[^a-záéíóúàãõç]/gi, '');
  const parts = name.toLowerCase().split(/\s+/);
  const first = parts[0] ?? n;
  const last = parts[parts.length - 1] ?? '';

  const templates: Record<string, string[]> = {
    cute: [
      `${first}inha`, `${first}zinha`, `baby ${first}`, `${first} 🌸`,
      `linda ${first}`, `doce ${first}`, `${first} fofis`, `nenê ${first}`,
    ],
    funny: [
      `O Lendário ${first}`, `${first} de Verdade`, `${first} Master`, `${first} 🤡`,
      `Senhor ${first}`, `${first} o Grande`, `${first} da Zoeira`, `Doutor ${first}`,
    ],
    aesthetic: [
      `𝓜𝓮𝓾 ${first}`, `✨${first}✨`, `${first} vibes`, `𝑀𝑒𝑢 ${first}`,
      `• ${first} •`, `꧁${first}꧂`, `☁️ ${first}`, `${first} ⋆`,
    ],
    gaming: [
      `${first}XD`, `${first}_gamer`, `l${first}l`, `${first}Pro`,
      `xX${first}Xx`, `${first}PvP`, `${first}GG`, `${first}Noob`,
    ],
    romantic: [
      `Meu ${first} ❤️`, `${first} do meu coração`, `Amor ${first}`, `💕 ${first}`,
      `${first} 🌹`, `${first} da minha vida`, `Bem ${first}`, `${first} amado`,
    ],
    short: [
      `${first.slice(0, 3)}`, `${first[0]}${last[0] ?? ''}`, `${n.slice(0, 5)}`,
      `${first.slice(0, 4)}z`, `${first[0]}${first.slice(-2)}`, `${n.slice(0, 3)}${n.length}`,
      `${first.slice(0, 2)}zin`, `${first[0]}zi`,
    ],
    cool: [
      `${first} Style`, `King ${first}`, `${first} 🔥`, `Mr. ${first}`,
      `${first} Prime`, `${first} Elite`, `${first} Vibes`, `${first} On Fire`,
    ],
    nerd: [
      `${first} 2.0`, `${first}.exe`, `Dr. ${first}`, `${first} Coder`,
      `${first} 🤓`, `Nerd ${first}`, `${first}bug`, `${first} Sci`,
    ],
    zoeira: [
      `${first} do Rolê`, `${first} Zueira`, `${first} Caótico`, `${first} sem Noção`,
      `${first} 😜`, `Rei do Meme ${first}`, `${first} Lokão`, `${first} da Bagunça`,
    ],
    forte: [
      `${first} Warrior`, `${first} Titan`, `${first} 💪`, `${first} Alpha`,
      `Fúria ${first}`, `${first} Beast`, `${first} Lendário`, `${first} Imortal`,
    ],
    casal: [
      `${first} & Amor`, `${first} do coração`, `Meu ${first}`,
      `${first} pra sempre`, `${first} ❤️`, `Alma gêmea ${first}`,
      `${first} meu bem`, `Xodó ${first}`,
    ],
    fitness: [
      `${first} Fit`, `${first} Strong`, `Coach ${first}`,
      `${first} 💪`, `${first} Beast Mode`, `${first} no Shape`,
      `${first} Monstro`, `${first} Power`,
    ],
    diva: [
      `${first} Diva`, `Rainha ${first}`, `${first} 💅`,
      `${first} Glam`, `Miss ${first}`, `${first} Slay`,
      `${first} Poderosa`, `${first} Chic`,
    ],
    mano: [
      `Mano ${first}`, `${first} da Quebrada`, `${first} 021`,
      `${first} Style`, `${first} das Ruas`, `${first} Chapa`,
      `${first} Truta`, `${first} Parça`,
    ],
    otaku: [
      `${first}-chan`, `${first}-kun`, `${first} Senpai`,
      `${first} 🌸`, `Otaku ${first}`, `${first}-sama`,
      `${first}-san`, `${first} Waifu`,
    ],
    surfista: [
      `${first} Surf`, `${first} das Ondas`, `${first} 🏄`,
      `${first} Praiano`, `${first} Beach`, `${first} Maré`,
      `${first} Radical`, `${first} Free`,
    ],
    dark: [
      `${first} Sombrio`, `Dark ${first}`, `${first} 🖤`,
      `${first} Noturno`, `${first} das Trevas`, `${first} Corvo`,
      `${first} Void`, `${first} Eclipse`,
    ],
    vip: [
      `${first} VIP`, `${first} Premium`, `${first} 👑`,
      `${first} Top`, `${first} Ouro`, `${first} Elite`,
      `${first} Luxo`, `${first} Prime`,
    ],
  };

  return (templates[style] ?? templates.cute).slice(0, 8);
}

async function generateWithGroq(env: Env, name: string, style: string): Promise<string[]> {
  const styleDescs: Record<string, string> = {
    cute: 'fofos, carinhosos e com diminutivos em português',
    funny: 'engraçados, irônicos e bem-humorados',
    aesthetic: 'estéticos, minimalistas e com símbolos unicode',
    gaming: 'estilo gamer, com letras substituídas e nomenclaturas de jogos',
    romantic: 'românticos, apaixonados e emotivos',
    short: 'curtos (máximo 6 caracteres), diretos e fáceis de lembrar',
    cool: 'estilosos, descolados e com pegada confiante',
    nerd: 'geeks, nerds, com referências a tecnologia e ciência',
    zoeira: 'brincalhões, zoeiros e cheios de humor brasileiro',
    forte: 'fortes, poderosos e com pegada de guerreiro',
    casal: 'românticos para casais, carinhosos e apaixonados',
    fitness: 'fitness, com pegada de academia, treino e força',
    diva: 'de diva, glamourosos, poderosos e cheios de atitude',
    mano: 'estilo mano/street, com gíria e pegada urbana brasileira',
    otaku: 'otaku, com sufixos japoneses e referências a anime',
    surfista: 'de surfista e praia, descolados e livres',
    dark: 'sombrios, misteriosos e com estética dark',
    vip: 'exclusivos, premium e com ar de realeza',
  };

  const text = await groqChat(env,
    `Crie 12 apelidos criativos para alguém chamado "${name}".

Estilo: ${styleDescs[style] ?? styleDescs.cute}

Regras:
- Escreva em português brasileiro
- Seja criativo e original
- Varie bastante as formas (prefixos, sufixos, símbolos, diminutivos)
- Pode usar emojis
- NÃO numere os apelidos
- Um apelido por linha

Retorne APENAS os 12 apelidos, um por linha.`,
    'Você é especialista em criar apelidos criativos e divertidos em português brasileiro.'
  );

  const nicknames = text
    .split('\n')
    .map((n: string) => n.trim().replace(/^[-•*\d.]\s*/, ''))
    .filter((n: string) => n.length > 0)
    .slice(0, 12);

  if (nicknames.length < 1) throw new Error('Empty response');
  return nicknames;
}

export async function onRequestPost(context: { request: Request; env: Env }) {
  const { request, env } = context;
  try {
    const body = await request.json();
    const { input, style } = body as { input: string; style: string };

    if (!input?.trim()) {
      return Response.json({ error: 'Nome obrigatório.' }, { status: 400 });
    }

    let results: string[];
    try {
      results = await generateWithGroq(env, input.trim(), style ?? 'cute');
    } catch {
      results = generateFallbackNicknames(input.trim(), style ?? 'cute');
    }

    return Response.json({ results });
  } catch {
    return Response.json({ error: 'Erro ao processar a requisição.' }, { status: 500 });
  }
}
