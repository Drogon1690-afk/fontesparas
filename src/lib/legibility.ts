// Legibility ratings for the font converter (Wave 1.5: accessibility).
//
// This file is a NEW mapping layer that sits on top of the copied
// font-engine.ts. The engine itself is byte-identical to the Next.js
// source and must NOT be edited; all legibility knowledge lives here,
// keyed by the engine's style id / name / category.
//
// Rating logic (honest, letterform-first):
// - Alta:     clean letterforms that render as plain, well-formed letters
//             (bold, sans, mono, small caps) or plain text with a light
//             decorative frame. Easy to read on any screen.
// - Moderada: ornamental but still readable letterforms (script/cursive,
//             outlined, circled, fullwidth), text with combining marks
//             (underline/strikethrough overlays) or styled text with an
//             emoji frame. Best for short texts and highlights.
// - Baixa:    letterforms that fight reading: blackletter/gothic, glitch,
//             zalgo, reversed, upside-down, superscript, symbols inserted
//             between every letter. Decorative use only, never for
//             essential information.

export type LegibilityLevel = 'Alta' | 'Moderada' | 'Baixa';

export interface LegibilityInfo {
  level: LegibilityLevel;
  /** Short explanation shown in the badge tooltip. */
  hint: string;
}

const HINTS: Record<LegibilityLevel, string> = {
  Alta: 'Legibilidade alta: letras limpas, fáceis de ler em qualquer tela.',
  Moderada:
    'Legibilidade moderada: funciona melhor em textos curtos e destaques.',
  Baixa:
    'Legibilidade baixa: estilo decorativo, difícil de ler e problemático para leitores de tela. Use só como enfeite.',
};

// Ids whose letterforms are plain, clean substitutions.
const ALTA_IDS = new Set([
  'bold',
  'italic',
  'bold-italic',
  'sans-serif',
  'sans-serif-bold',
  'sans-serif-italic',
  'sans-serif-bold-italic',
  'monospace',
  'small-caps',
]);

// Categories that only add a frame/decoration AROUND plain, unchanged
// letters (wrap styles): the text itself stays in standard letterforms.
const FRAME_CATEGORIES = new Set([
  'Decorativo',
  'Fancy',
  'Estrelas',
  'Corações',
  'Setas',
  'Pontos',
  'Natureza',
  'Real',
  'Música',
  'Símbolos',
  'Emojis',
  'Bordas',
]);

// Hard-to-read letterforms and effects, regardless of category.
const BAIXA_PATTERNS: RegExp[] = [
  /zalgo|glitch|grunge/,
  /cabe[çc]a para baixo|upside|reverso|reverse|espelho|mirror/,
  /sobrescrito|superscript/,
  /entre letras/, // symbols inserted between every letter (Emoji Inline)
  /g[óo]tico|fraktur|dark academia|dark romantic|gothic/,
  /onda \/ wave/, // alternating superscript "wave" style
];

// Ornamental / noisy-but-readable patterns.
const MODERADA_PATTERNS: RegExp[] = [
  /script|cursiva|assinatura/,
  /bolha|bubble|circulado|circled|par[êe]nteses|parenthesized/,
  /largura total|fullwidth|vaporwave/,
  /contorno|duplo/,
  /tachado|sublinhado|sobrelineado|overline|ondulado|onda abaixo/,
  /pontos entre|espa[çc]ado|est[ée]tico|est[ée]tica/,
];

export function legibilityFor(style: {
  id: string;
  name: string;
  category: string;
}): LegibilityInfo {
  const id = style.id.toLowerCase();
  const name = style.name.toLowerCase();
  const haystack = `${id} ${name}`;

  // 1) Decorative extremes first: they win over everything else.
  if (style.category === 'Emoji Inline') return info('Baixa');
  for (const pattern of BAIXA_PATTERNS) {
    if (pattern.test(haystack)) return info('Baixa');
  }
  // Name styles built on blackletter are caught above by name; the two
  // dark name styles whose names hide the base are handled by id pattern.
  if (/^name-(3|6|12)$/.test(id)) return info('Baixa');

  // 2) Clean base letterforms.
  if (ALTA_IDS.has(id)) return info('Alta');
  if (/versalete/.test(name) && !/script|g[óo]tico/.test(name)) {
    // Small caps are clean; framed small-caps styles stay readable.
    if (style.category === 'Fontes Unicode') return info('Alta');
  }

  // 3) Plain text inside a decorative frame: letters are unchanged.
  if (FRAME_CATEGORIES.has(style.category)) return info('Alta');

  // 4) Emoji-frame matrix styles: level follows the BASE letterform named
  //    in the style name (the Baixa patterns above already filtered the
  //    Gótico base). Clean bases (Negrito, Sans Bold, Itálico) stay Alta
  //    even with an emoji on each side; ornamental bases (Script, Duplo)
  //    drop to Moderada.
  if (style.category === 'Emoji Premium') {
    if (/ (negrito|sans bold|it[áa]lico) /.test(` ${name} `)) return info('Alta');
    return info('Moderada');
  }

  // 5) Ornamental patterns.
  for (const pattern of MODERADA_PATTERNS) {
    if (pattern.test(haystack)) return info('Moderada');
  }

  // 6) Category defaults.
  switch (style.category) {
    case 'Fontes Unicode':
    case 'Fontes Técnicas':
      return info('Alta');
    default:
      // Fontes Cursivas, Fontes Especiais, Fontes Divertidas, Estético,
      // Combinados, Aesthetic Premium, Tendências, Bio Instagram,
      // Nomes Instagram, Efeitos, Efeitos Overlay and anything new.
      return info('Moderada');
  }
}

function info(level: LegibilityLevel): LegibilityInfo {
  return { level, hint: HINTS[level] };
}
