// Unicode character maps for font transformations

const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const DIGITS = '0123456789';

const maps: Record<string, { upper: string; lower: string; digits?: string }> = {
  bold: {
    upper: '𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙',
    lower: '𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳',
    digits: '𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗',
  },
  italic: {
    upper: '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡',
    lower: '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻',
  },
  boldItalic: {
    upper: '𝑨𝑩𝑪𝑫𝑬𝑭𝑮𝑯𝑰𝑱𝑲𝑳𝑴𝑵𝑶𝑷𝑸𝑹𝑺𝑻𝑼𝑽𝑾𝑿𝒀𝒁',
    lower: '𝒂𝒃𝒄𝒅𝒆𝒇𝒈𝒉𝒊𝒋𝒌𝒍𝒎𝒏𝒐𝒑𝒒𝒓𝒔𝒕𝒖𝒗𝒘𝒙𝒚𝒛',
  },
  script: {
    upper: '𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵',
    lower: '𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏',
  },
  boldScript: {
    upper: '𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩',
    lower: '𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃',
  },
  fraktur: {
    upper: '𝔄𝔅ℭ𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜ℨ',
    lower: '𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷',
  },
  boldFraktur: {
    upper: '𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅',
    lower: '𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟',
  },
  doubleStruck: {
    upper: '𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ',
    lower: '𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫',
    digits: '𝟘𝟙𝟚𝟛𝟜𝟝𝟞𝟟𝟠𝟡',
  },
  monospace: {
    upper: '𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉',
    lower: '𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣',
    digits: '𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿',
  },
  sansSerif: {
    upper: '𝖠𝖡𝖢𝖣𝖤𝖥𝖦𝖧𝖨𝖩𝖪𝖫𝖬𝖭𝖮𝖯𝖰𝖱𝖲𝖳𝖴𝖵𝖶𝖷𝖸𝖹',
    lower: '𝖺𝖻𝖼𝖽𝖾𝖿𝗀𝗁𝗂𝗃𝗄𝗅𝗆𝗇𝗈𝗉𝗊𝗋𝗌𝗍𝗎𝗏𝗐𝗑𝗒𝗓',
    digits: '𝟢𝟣𝟤𝟥𝟦𝟧𝟨𝟩𝟪𝟫',
  },
  sansSerifBold: {
    upper: '𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭',
    lower: '𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇',
    digits: '𝟬𝟭𝟮𝟯𝟰𝟱𝟲𝟳𝟴𝟵',
  },
  sansSerifItalic: {
    upper: '𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡',
    lower: '𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻',
  },
  sansSerifBoldItalic: {
    upper: '𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕',
    lower: '𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯',
  },
  fullwidth: {
    upper: 'ＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ',
    lower: 'ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚ',
    digits: '０１２３４５６７８９',
  },
  circledLight: {
    upper: 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ',
    lower: 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ',
    digits: '⓪①②③④⑤⑥⑦⑧⑨',
  },
  parenthesized: {
    upper: '🄐🄑🄒🄓🄔🄕🄖🄗🄘🄙🄚🄛🄜🄝🄞🄟🄠🄡🄢🄣🄤🄥🄦🄧🄨🄩',
    lower: '⒜⒝⒞⒟⒠⒡⒢⒣⒤⒥⒦⒧⒨⒩⒪⒫⒬⒭⒮⒯⒰⒱⒲⒳⒴⒵',
  },
};

const smallCapsMap: Record<string, string> = {
  A: 'ᴀ', B: 'ʙ', C: 'ᴄ', D: 'ᴅ', E: 'ᴇ', F: 'ꜰ', G: 'ɢ', H: 'ʜ',
  I: 'ɪ', J: 'ᴊ', K: 'ᴋ', L: 'ʟ', M: 'ᴍ', N: 'ɴ', O: 'ᴏ', P: 'ᴘ',
  Q: 'Q', R: 'ʀ', S: 'ꜱ', T: 'ᴛ', U: 'ᴜ', V: 'ᴠ', W: 'ᴡ', X: 'x',
  Y: 'ʏ', Z: 'ᴢ',
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ꜰ', g: 'ɢ', h: 'ʜ',
  i: 'ɪ', j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ',
  q: 'q', r: 'ʀ', s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x',
  y: 'ʏ', z: 'ᴢ',
};

const superscriptMap: Record<string, string> = {
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ',
  i: 'ⁱ', j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ',
  q: 'q', r: 'ʳ', s: 'ˢ', t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ',
  y: 'ʸ', z: 'ᶻ',
  A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ',
  I: 'ᴵ', J: 'ᴶ', K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ',
  Q: 'Q', R: 'ᴿ', S: 'ˢ', T: 'ᵀ', U: 'ᵁ', V: 'ᵛ', W: 'ᵂ', X: 'ˣ',
  Y: 'ʸ', Z: 'ᶻ',
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵',
  '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
};

const flipMap: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ',
  i: 'ᴉ', j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd',
  q: 'b', r: 'ɹ', s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x',
  y: 'ʎ', z: 'z',
  A: '∀', B: 'ᗺ', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'ᓰ', H: 'H',
  I: 'I', J: 'ᒋ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ',
  Q: 'Q', R: 'ᴚ', S: 'S', T: '┴', U: '∩', V: 'Λ', W: 'M', X: 'X',
  Y: '⅄', Z: 'Z',
  '1': 'Ɩ', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9',
  '7': 'ㄥ', '8': '8', '9': '6', '0': '0',
};

const ACCENTED_PASSTHROUGH = new Set([
  'ç','Ç','ã','Ã','õ','Õ','á','Á','é','É','í','Í','ó','Ó','ú','Ú',
  'â','Â','ê','Ê','î','Î','ô','Ô','û','Û','à','À','ü','Ü','ñ','Ñ',
]);

function applyMap(text: string, mapKey: string): string {
  const m = maps[mapKey];
  if (!m) return text;
  const upperArr = [...m.upper];
  const lowerArr = [...m.lower];
  const digitsArr = m.digits ? [...m.digits] : null;
  return [...text].map(ch => {
    if (ACCENTED_PASSTHROUGH.has(ch)) return ch;
    const ui = UPPER.indexOf(ch);
    if (ui >= 0) return upperArr[ui] ?? ch;
    const li = LOWER.indexOf(ch);
    if (li >= 0) return lowerArr[li] ?? ch;
    if (digitsArr) {
      const di = DIGITS.indexOf(ch);
      if (di >= 0) return digitsArr[di] ?? ch;
    }
    return ch;
  }).join('');
}

function applyCharMap(text: string, charMap: Record<string, string>): string {
  return [...text].map(ch => {
    if (ACCENTED_PASSTHROUGH.has(ch)) return ch;
    return charMap[ch] ?? ch;
  }).join('');
}

function applyIndexedMap(text: string, upper: string, lower: string, digits?: string): string {
  const upperArr = [...upper];
  const lowerArr = [...lower];
  const digitsArr = digits ? [...digits] : null;
  return [...text].map(ch => {
    const ui = UPPER.indexOf(ch);
    if (ui >= 0) return upperArr[ui] ?? ch;
    const li = LOWER.indexOf(ch);
    if (li >= 0) return lowerArr[li] ?? ch;
    if (digitsArr) {
      const di = DIGITS.indexOf(ch);
      if (di >= 0) return digitsArr[di] ?? ch;
    }
    return ch;
  }).join('');
}

function strikethrough(text: string): string {
  return [...text].map(ch => ch + '̶').join('');
}
function underline(text: string): string {
  return [...text].map(ch => ch + '̲').join('');
}
function doubleUnderline(text: string): string {
  return [...text].map(ch => ch + '̳').join('');
}
function overline(text: string): string {
  return [...text].map(ch => ch + '̅').join('');
}
function waveBelow(text: string): string {
  return [...text].map(ch => ch + '̰').join('');
}
function glitch(text: string): string {
  const g = ['̴', '̵', '̶', '̷', '̸'];
  return [...text].map((ch, i) => ch === ' ' ? ch : ch + g[i % g.length]).join('');
}
function aestheticSpacing(text: string): string {
  return [...text].join(' ');
}
function reverseText(text: string): string {
  return [...text].reverse().join('');
}
function zalgoLight(text: string): string {
  const up = ['̍', '̎', '̄', '̅', '̿', '̑', '̆', '̐', '͒', '͗'];
  const dn = ['̖', '̗', '̘', '̙', '̜', '̝', '̞', '̟', '̠', '̤'];
  return [...text].map((ch, i) =>
    ch === ' ' ? ch : ch + up[i % up.length] + dn[i % dn.length]
  ).join('');
}
function dotsBetween(text: string): string {
  return [...text].filter(c => c !== ' ').join('·');
}

export interface FontStyle {
  id: string;
  name: string;
  category: string;
  transform: (text: string) => string;
  preview?: string;
  trending?: boolean;
}

function wrapStyle(prefix: string, suffix: string) {
  return (text: string) => `${prefix}${text}${suffix}`;
}
function wrapWithSpaces(prefix: string, suffix: string) {
  return (text: string) => `${prefix} ${text} ${suffix}`;
}

export function buildStyleCatalog(): FontStyle[] {
  const styles: FontStyle[] = [];

  // === CORE UNICODE MAP STYLES ===
  const unicodeFonts = [
    { id: 'bold', name: 'Negrito', category: 'Fontes Unicode', key: 'bold', trending: true },
    { id: 'italic', name: 'Itálico', category: 'Fontes Unicode', key: 'italic' },
    { id: 'bold-italic', name: 'Negrito Itálico', category: 'Fontes Unicode', key: 'boldItalic', trending: true },
    { id: 'script', name: 'Script', category: 'Fontes Cursivas', key: 'script', trending: true },
    { id: 'bold-script', name: 'Script Negrito', category: 'Fontes Cursivas', key: 'boldScript', trending: true },
    { id: 'fraktur', name: 'Gótico', category: 'Fontes Especiais', key: 'fraktur' },
    { id: 'bold-fraktur', name: 'Gótico Negrito', category: 'Fontes Especiais', key: 'boldFraktur' },
    { id: 'double-struck', name: 'Contorno Duplo', category: 'Fontes Especiais', key: 'doubleStruck' },
    { id: 'monospace', name: 'Mono', category: 'Fontes Técnicas', key: 'monospace' },
    { id: 'sans-serif', name: 'Sem Serifa', category: 'Fontes Unicode', key: 'sansSerif' },
    { id: 'sans-serif-bold', name: 'Sem Serifa Negrito', category: 'Fontes Unicode', key: 'sansSerifBold' },
    { id: 'sans-serif-italic', name: 'Sem Serifa Itálico', category: 'Fontes Unicode', key: 'sansSerifItalic' },
    { id: 'sans-serif-bold-italic', name: 'Sem Serifa Negrito Itálico', category: 'Fontes Unicode', key: 'sansSerifBoldItalic', trending: true },
    { id: 'fullwidth', name: 'Largura Total', category: 'Estético', key: 'fullwidth', trending: true },
    { id: 'bubble-light', name: 'Bolha / Bubble', category: 'Fontes Divertidas', key: 'circledLight', trending: true },
    { id: 'parenthesized', name: 'Parênteses', category: 'Fontes Divertidas', key: 'parenthesized' },
  ];
  for (const f of unicodeFonts) {
    styles.push({ id: f.id, name: f.name, category: f.category, transform: t => applyMap(t, f.key), trending: f.trending });
  }

  styles.push(
    { id: 'small-caps', name: 'Versalete', category: 'Fontes Unicode', transform: t => applyCharMap(t, smallCapsMap), trending: true },
    { id: 'circled', name: 'Circulado', category: 'Fontes Especiais', transform: t => applyIndexedMap(t, 'ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ', 'ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ', '⓪①②③④⑤⑥⑦⑧⑨') },
    { id: 'superscript', name: 'Sobrescrito', category: 'Fontes Especiais', transform: t => applyCharMap(t, superscriptMap) },
  );

  // === TEXT EFFECTS ===
  styles.push(
    { id: 'strikethrough', name: 'Tachado', category: 'Efeitos', transform: strikethrough },
    { id: 'underline', name: 'Sublinhado', category: 'Efeitos', transform: underline },
    { id: 'double-underline', name: 'Duplo Sublinhado', category: 'Efeitos', transform: doubleUnderline },
    { id: 'overline', name: 'Sobrelineado', category: 'Efeitos', transform: overline },
    { id: 'wave-below', name: 'Onda Abaixo', category: 'Efeitos', transform: waveBelow },
    { id: 'glitch', name: 'Glitch', category: 'Efeitos', transform: glitch, trending: true },
    { id: 'aesthetic', name: 'Estético Espaçado', category: 'Estético', transform: aestheticSpacing, trending: true },
    { id: 'reverse', name: 'Reverso', category: 'Efeitos', transform: reverseText },
    { id: 'zalgo-light', name: 'Zalgo Leve', category: 'Efeitos', transform: zalgoLight },
    { id: 'upside-down', name: 'De Cabeça Para Baixo', category: 'Efeitos', transform: t => applyCharMap(reverseText(t), flipMap) },
    { id: 'dots-between', name: 'Pontos Entre Letras', category: 'Efeitos', transform: dotsBetween },
    { id: 'mirror-aesthetic', name: 'Espelho / Mirror', category: 'Efeitos', transform: t => `${t} | ${[...t].reverse().join('')}`, trending: true },
    { id: 'wave-font', name: 'Onda / Wave', category: 'Efeitos', transform: t => [...t].map((ch, i) => i % 2 === 0 ? (superscriptMap[ch] ?? ch) : ch).join(''), trending: true },
    { id: 'gradient-illusion', name: 'Gradiente Ilusão', category: 'Efeitos', transform: t => t.split('').map((ch, i) => i % 2 === 0 ? applyMap(ch, 'bold') : applyMap(ch, 'sansSerif')).join(''), trending: true },
  );

  // === COMBINED UNICODE + EFFECTS ===
  styles.push(
    { id: 'bold-aesthetic', name: 'Negrito Estético', category: 'Combinados', transform: t => aestheticSpacing(applyMap(t, 'bold')), trending: true },
    { id: 'script-aesthetic', name: 'Cursiva Estética', category: 'Combinados', transform: t => aestheticSpacing(applyMap(t, 'boldScript')), trending: true },
    { id: 'fullwidth-aesthetic', name: 'Fullwidth Espaçado', category: 'Combinados', transform: t => aestheticSpacing(applyMap(t, 'fullwidth')) },
    { id: 'italic-underline', name: 'Itálico Sublinhado', category: 'Combinados', transform: t => underline(applyMap(t, 'italic')) },
    { id: 'bold-strikethrough', name: 'Negrito Tachado', category: 'Combinados', transform: t => strikethrough(applyMap(t, 'bold')) },
    { id: 'bold-script-underline', name: 'Script Sublinhado', category: 'Combinados', transform: t => underline(applyMap(t, 'boldScript')) },
    { id: 'double-underline-bold', name: 'Negrito Duplo Sublinhado', category: 'Combinados', transform: t => doubleUnderline(applyMap(t, 'bold')) },
    { id: 'reverse-bold', name: 'Negrito Reverso', category: 'Efeitos', transform: t => reverseText(applyMap(t, 'bold')) },
    { id: 'signature-style', name: '✒️ Assinatura', category: 'Fontes Cursivas', transform: t => { const w = t.split(' '); return w.map((wrd, i) => i % 2 === 0 ? applyMap(wrd, 'boldScript') : applyMap(wrd, 'italic')).join(' '); }, trending: true },
    { id: 'dots-bold', name: 'Negrito com Pontos', category: 'Combinados', transform: t => dotsBetween(applyMap(t, 'bold')) },
    { id: 'dots-script', name: 'Script com Pontos', category: 'Combinados', transform: t => dotsBetween(applyMap(t, 'boldScript')) },
    { id: 'thin-light-spaced', name: 'Fino Espaçado', category: 'Estético', transform: t => aestheticSpacing(applyMap(t, 'sansSerif')) },
    { id: 'sans-bold-spaced', name: 'Sans Bold Espaçado', category: 'Estético', transform: t => aestheticSpacing(applyMap(t, 'sansSerifBold')) },
    { id: 'fraktur-spaced', name: 'Gótico Espaçado', category: 'Estético', transform: t => aestheticSpacing(applyMap(t, 'fraktur')) },
    { id: 'double-struck-spaced', name: 'Duplo Espaçado', category: 'Estético', transform: t => aestheticSpacing(applyMap(t, 'doubleStruck')) },
  );

  // === DECORATIVE WRAPPERS ===
  const wrappers = [
    { id: 'brackets-1', name: '【 Colchetes 】', cat: 'Decorativo', fn: wrapWithSpaces('【', '】'), trending: true },
    { id: 'brackets-2', name: '『 Aspas Duplas 』', cat: 'Decorativo', fn: wrapWithSpaces('『', '』') },
    { id: 'brackets-3', name: '「 Aspas 」', cat: 'Decorativo', fn: wrapWithSpaces('「', '」') },
    { id: 'brackets-4', name: '《 Guilhemets 》', cat: 'Decorativo', fn: wrapWithSpaces('《', '》') },
    { id: 'brackets-5', name: '〖 Colchetes Leves 〗', cat: 'Decorativo', fn: wrapWithSpaces('〖', '〗') },
    { id: 'brackets-6', name: '❮ Setas ❯', cat: 'Decorativo', fn: wrapWithSpaces('❮', '❯') },
    { id: 'brackets-7', name: '〔 Especial 〕', cat: 'Decorativo', fn: wrapWithSpaces('〔', '〕') },
    { id: 'brackets-8', name: '⌈ Teto ⌉', cat: 'Decorativo', fn: wrapWithSpaces('⌈', '⌉') },
    { id: 'fancy-1', name: '꧁ Fancy ꧂', cat: 'Fancy', fn: wrapWithSpaces('꧁', '꧂'), trending: true },
    { id: 'fancy-2', name: '༺ Tibetano ༻', cat: 'Fancy', fn: wrapWithSpaces('༺', '༻') },
    { id: 'fancy-3', name: '꧁༺ Super Fancy ༻꧂', cat: 'Fancy', fn: wrapStyle('꧁༺ ', ' ༻꧂'), trending: true },
    { id: 'fancy-4', name: '•͙✧˖°✦ Estrelas ✦°˖✧•͙', cat: 'Fancy', fn: wrapWithSpaces('•͙✧˖°✦', '✦°˖✧•͙') },
    { id: 'fancy-5', name: '✦•·· Pontos ··•✦', cat: 'Fancy', fn: wrapWithSpaces('✦•··', '··•✦') },
    { id: 'fancy-6', name: '༒☬ Dark ☬༒', cat: 'Fancy', fn: wrapWithSpaces('༒☬', '☬༒'), trending: true },
    { id: 'fancy-7', name: '⋆˙⟡ Dreamy ⟡˙⋆', cat: 'Fancy', fn: wrapWithSpaces('⋆˙⟡', '⟡˙⋆'), trending: true },
    { id: 'fancy-8', name: '•°. Suave .°•', cat: 'Fancy', fn: wrapWithSpaces('•°.', '.°•') },
    { id: 'fancy-9', name: '⭑·.·⭑ Brilho ⭑·.·⭑', cat: 'Fancy', fn: wrapWithSpaces('⭑·.·⭑', '⭑·.·⭑'), trending: true },
    { id: 'fancy-10', name: '»»————— Lines —————««', cat: 'Fancy', fn: wrapWithSpaces('»»—————', '—————««') },
    { id: 'stars-1', name: '★ Estrelas ★', cat: 'Estrelas', fn: wrapWithSpaces('★', '★'), trending: true },
    { id: 'stars-2', name: '☆ Estrelas Vazias ☆', cat: 'Estrelas', fn: wrapWithSpaces('☆', '☆') },
    { id: 'stars-3', name: '✧ Brilho ✧', cat: 'Estrelas', fn: wrapWithSpaces('✧', '✧'), trending: true },
    { id: 'stars-4', name: '✦ Diamante ✦', cat: 'Estrelas', fn: wrapWithSpaces('✦', '✦') },
    { id: 'stars-5', name: '✯ Estrela Polaris ✯', cat: 'Estrelas', fn: wrapWithSpaces('✯', '✯') },
    { id: 'stars-6', name: '✮ Y2K ✮', cat: 'Estrelas', fn: wrapWithSpaces('✮', '✮'), trending: true },
    { id: 'stars-7', name: '⭐ Ouro ⭐', cat: 'Estrelas', fn: wrapWithSpaces('⭐', '⭐') },
    { id: 'stars-8', name: '🌟 Estrela Brilhante 🌟', cat: 'Estrelas', fn: wrapWithSpaces('🌟', '🌟') },
    { id: 'hearts-1', name: '❤ Coração ❤', cat: 'Corações', fn: wrapWithSpaces('❤', '❤'), trending: true },
    { id: 'hearts-2', name: '♡ Coração Vazio ♡', cat: 'Corações', fn: wrapWithSpaces('♡', '♡') },
    { id: 'hearts-3', name: '💕 Corações IG 💕', cat: 'Corações', fn: wrapWithSpaces('💕', '💕') },
    { id: 'hearts-4', name: '❦ Floral ❦', cat: 'Corações', fn: wrapWithSpaces('❦', '❦') },
    { id: 'hearts-5', name: '💗 Rosa 💗', cat: 'Corações', fn: wrapWithSpaces('💗', '💗') },
    { id: 'hearts-6', name: '💜 Roxo 💜', cat: 'Corações', fn: wrapWithSpaces('💜', '💜') },
    { id: 'hearts-7', name: '🖤 Preto 🖤', cat: 'Corações', fn: wrapWithSpaces('🖤', '🖤') },
    { id: 'hearts-8', name: '🤍 Branco 🤍', cat: 'Corações', fn: wrapWithSpaces('🤍', '🤍') },
    { id: 'arrows-1', name: '→ Setas →', cat: 'Setas', fn: wrapWithSpaces('→', '←') },
    { id: 'arrows-2', name: '≫ Duplo ≪', cat: 'Setas', fn: wrapWithSpaces('≫', '≪'), trending: true },
    { id: 'arrows-3', name: '⟶ Longo ⟵', cat: 'Setas', fn: wrapWithSpaces('⟶', '⟵') },
    { id: 'arrows-4', name: '➤ Cheio ➤', cat: 'Setas', fn: wrapStyle('➤ ', ' ➤') },
    { id: 'arrows-5', name: '⇒ Duplo ⇐', cat: 'Setas', fn: wrapWithSpaces('⇒', '⇐') },
    { id: 'dots-1', name: '• Ponto •', cat: 'Pontos', fn: wrapWithSpaces('•', '•') },
    { id: 'dots-2', name: '· · Pontos · ·', cat: 'Pontos', fn: wrapStyle('· · ', ' · ·') },
    { id: 'dots-3', name: '∙ Operador ∙', cat: 'Pontos', fn: wrapWithSpaces('∙', '∙') },
    { id: 'dots-4', name: '⁘ Quatro Pontos ⁘', cat: 'Pontos', fn: wrapWithSpaces('⁘', '⁘') },
    { id: 'flowers-1', name: '✿ Flor ✿', cat: 'Natureza', fn: wrapWithSpaces('✿', '✿') },
    { id: 'flowers-2', name: '❀ Flor Grande ❀', cat: 'Natureza', fn: wrapWithSpaces('❀', '❀') },
    { id: 'flowers-3', name: '✾ Floral ✾', cat: 'Natureza', fn: wrapWithSpaces('✾', '✾') },
    { id: 'flowers-4', name: '🌸 Sakura 🌸', cat: 'Natureza', fn: wrapWithSpaces('🌸', '🌸'), trending: true },
    { id: 'flowers-5', name: '🌺 Hibisco 🌺', cat: 'Natureza', fn: wrapWithSpaces('🌺', '🌺') },
    { id: 'flowers-6', name: '🌹 Rosa 🌹', cat: 'Natureza', fn: wrapWithSpaces('🌹', '🌹') },
    { id: 'flowers-7', name: '🌻 Girassol 🌻', cat: 'Natureza', fn: wrapWithSpaces('🌻', '🌻') },
    { id: 'flowers-8', name: '🌼 Margarida 🌼', cat: 'Natureza', fn: wrapWithSpaces('🌼', '🌼') },
    { id: 'crowns-1', name: '👑 Coroa 👑', cat: 'Real', fn: wrapWithSpaces('👑', '👑'), trending: true },
    { id: 'crowns-2', name: '♕ Coroa Xadrez ♕', cat: 'Real', fn: wrapWithSpaces('♕', '♕') },
    { id: 'crowns-3', name: '♛ Rainha ♛', cat: 'Real', fn: wrapWithSpaces('♛', '♛') },
    { id: 'crowns-4', name: '♔ Rei ♔', cat: 'Real', fn: wrapWithSpaces('♔', '♔') },
    { id: 'music-1', name: '♪ Música ♪', cat: 'Música', fn: wrapWithSpaces('♪', '♪') },
    { id: 'music-2', name: '♬ Notas ♬', cat: 'Música', fn: wrapWithSpaces('♬', '♬') },
    { id: 'music-3', name: '🎵 Nota 🎵', cat: 'Música', fn: wrapWithSpaces('🎵', '🎵') },
    { id: 'music-4', name: '🎶 Música 🎶', cat: 'Música', fn: wrapWithSpaces('🎶', '🎶') },
    { id: 'symbols-1', name: '✝ Cruz ✝', cat: 'Símbolos', fn: wrapWithSpaces('✝', '✝') },
    { id: 'symbols-2', name: '∞ Infinito ∞', cat: 'Símbolos', fn: wrapWithSpaces('∞', '∞'), trending: true },
    { id: 'symbols-3', name: '⚡ Raio ⚡', cat: 'Símbolos', fn: wrapWithSpaces('⚡', '⚡') },
    { id: 'symbols-4', name: '☯ Yin Yang ☯', cat: 'Símbolos', fn: wrapWithSpaces('☯', '☯') },
    { id: 'symbols-5', name: '⚜ Flor-de-lis ⚜', cat: 'Símbolos', fn: wrapWithSpaces('⚜', '⚜') },
    { id: 'symbols-6', name: '☮ Paz ☮', cat: 'Símbolos', fn: wrapWithSpaces('☮', '☮') },
    { id: 'emojis-1', name: '🔥 Fogo 🔥', cat: 'Emojis', fn: wrapWithSpaces('🔥', '🔥'), trending: true },
    { id: 'emojis-2', name: '💎 Diamante 💎', cat: 'Emojis', fn: wrapWithSpaces('💎', '💎'), trending: true },
    { id: 'emojis-3', name: '✨ Brilhante ✨', cat: 'Emojis', fn: wrapWithSpaces('✨', '✨'), trending: true },
    { id: 'emojis-4', name: '🌈 Arco-íris 🌈', cat: 'Emojis', fn: wrapWithSpaces('🌈', '🌈') },
    { id: 'emojis-5', name: '🌙 Lua 🌙', cat: 'Emojis', fn: wrapWithSpaces('🌙', '🌙') },
    { id: 'emojis-6', name: '🦋 Borboleta 🦋', cat: 'Emojis', fn: wrapWithSpaces('🦋', '🦋') },
    { id: 'emojis-7', name: '🌊 Onda 🌊', cat: 'Emojis', fn: wrapWithSpaces('🌊', '🌊') },
    { id: 'emojis-8', name: '🎀 Laço 🎀', cat: 'Emojis', fn: wrapWithSpaces('🎀', '🎀'), trending: true },
    { id: 'emojis-9', name: '🦄 Unicórnio 🦄', cat: 'Emojis', fn: wrapWithSpaces('🦄', '🦄') },
    { id: 'emojis-10', name: '🍀 Trevo 🍀', cat: 'Emojis', fn: wrapWithSpaces('🍀', '🍀') },
    { id: 'emojis-11', name: '💫 Cometa 💫', cat: 'Emojis', fn: wrapWithSpaces('💫', '💫') },
    { id: 'emojis-12', name: '🌿 Folha 🌿', cat: 'Emojis', fn: wrapWithSpaces('🌿', '🌿') },
    { id: 'lines-1', name: '━━━ Traços ━━━', cat: 'Bordas', fn: wrapStyle('━━━ ', ' ━━━') },
    { id: 'lines-2', name: '▀▄ Blocos ▄▀', cat: 'Bordas', fn: wrapStyle('▀▄▀ ', ' ▀▄▀') },
    { id: 'lines-3', name: '〜〜 Onda 〜〜', cat: 'Bordas', fn: wrapStyle('〜〜 ', ' 〜〜') },
    { id: 'lines-4', name: '· · · Pontos · · ·', cat: 'Bordas', fn: wrapStyle('· · · ', ' · · ·') },
    { id: 'lines-5', name: '◤◥ Triângulos ◤◥', cat: 'Bordas', fn: wrapStyle('◤◥ ', ' ◤◥') },
    { id: 'lines-6', name: '─── Fino ───', cat: 'Bordas', fn: wrapStyle('─── ', ' ───') },
  ];
  for (const w of wrappers) {
    styles.push({ id: w.id, name: w.name, category: w.cat, transform: w.fn, trending: w.trending });
  }

  // === COMBINED UNICODE + DECORATIVE ===
  const combos = [
    { id: 'fancy-bold-script', name: '꧁ Script Fancy ꧂', category: 'Aesthetic Premium', transform: (t: string) => `꧁༺ ${applyMap(t, 'boldScript')} ༻꧂`, trending: true },
    { id: 'stars-bold', name: '★ Negrito Estrelas ★', category: 'Aesthetic Premium', transform: (t: string) => `★ ${applyMap(t, 'bold')} ★`, trending: true },
    { id: 'fire-bold-script', name: '🔥 Script em Chamas 🔥', category: 'Aesthetic Premium', transform: (t: string) => `🔥 ${applyMap(t, 'boldScript')} 🔥`, trending: true },
    { id: 'diamond-double', name: '💎 Diamante Duplo 💎', category: 'Aesthetic Premium', transform: (t: string) => `💎 ${applyMap(t, 'doubleStruck')} 💎` },
    { id: 'sparkle-script', name: '✨ Script Brilhante ✨', category: 'Aesthetic Premium', transform: (t: string) => `✨ ${applyMap(t, 'boldScript')} ✨`, trending: true },
    { id: 'crown-bold', name: '👑 Realeza 👑', category: 'Aesthetic Premium', transform: (t: string) => `👑 ${applyMap(t, 'bold')} 👑`, trending: true },
    { id: 'heart-italic', name: '❤️ Amor Itálico ❤️', category: 'Aesthetic Premium', transform: (t: string) => `❤️ ${applyMap(t, 'italic')} ❤️` },
    { id: 'moon-script', name: '🌙 Script Lua 🌙', category: 'Aesthetic Premium', transform: (t: string) => `🌙 ${applyMap(t, 'boldScript')} 🌙` },
    { id: 'vaporwave', name: 'Vaporwave Aesthetic', category: 'Aesthetic Premium', transform: (t: string) => `✧･ﾟ: ${applyMap(t, 'fullwidth')} :･ﾟ✧`, trending: true },
    { id: 'luxury', name: 'Luxo', category: 'Aesthetic Premium', transform: (t: string) => `━━━━━━ ${applyMap(t, 'boldScript')} ━━━━━━`, trending: true },
    { id: 'minimal', name: 'Minimalista', category: 'Aesthetic Premium', transform: (t: string) => `— ${applyMap(t, 'italic')} —` },
    { id: 'dark-academia', name: 'Dark Academia', category: 'Aesthetic Premium', transform: (t: string) => `༄ ${applyMap(t, 'fraktur')} ༄`, trending: true },
    { id: 'soft-aesthetic', name: 'Soft Aesthetic', category: 'Aesthetic Premium', transform: (t: string) => `ˢᵒᶠᵗ ✿ ${applyMap(t, 'boldScript')} ✿` },
    { id: 'brackets-bold', name: '【 Negrito 】', category: 'Aesthetic Premium', transform: (t: string) => `【 ${applyMap(t, 'bold')} 】` },
    { id: 'guild-bold-italic', name: '《 Épico 》', category: 'Aesthetic Premium', transform: (t: string) => `《 ${applyMap(t, 'boldItalic')} 》`, trending: true },
    { id: 'sparkle-aesthetic', name: '✧ Estético Espaçado ✧', category: 'Aesthetic Premium', transform: (t: string) => `✧ ${aestheticSpacing(applyMap(t, 'boldScript'))} ✧`, trending: true },
    { id: 'flower-small-caps', name: '✿ Versalete Floral ✿', category: 'Aesthetic Premium', transform: (t: string) => `✿ ${applyCharMap(t, smallCapsMap)} ✿` },
    { id: 'ribbon-script', name: '🎀 Script Laço 🎀', category: 'Aesthetic Premium', transform: (t: string) => `🎀 ${applyMap(t, 'boldScript')} 🎀`, trending: true },
    { id: 'butterfly-italic', name: '🦋 Borboleta Itálica 🦋', category: 'Aesthetic Premium', transform: (t: string) => `🦋 ${applyMap(t, 'boldItalic')} 🦋` },
    { id: 'unicorn-fullwidth', name: '🦄 Unicórnio Fullwidth 🦄', category: 'Aesthetic Premium', transform: (t: string) => `🦄 ${applyMap(t, 'fullwidth')} 🦄` },
    { id: 'royal-script', name: '♚ Royal Script ♚', category: 'Aesthetic Premium', transform: (t: string) => `♚ ${applyMap(t, 'boldFraktur')} ♚`, trending: true },
    { id: 'neon-hearts', name: '💗 Neon Hearts 💗', category: 'Aesthetic Premium', transform: (t: string) => `💗${applyMap(t, 'boldScript')}💗`, trending: true },
    { id: 'neon-glow', name: '💡 Neon Glow', category: 'Tendências', transform: (t: string) => `꧁${applyMap(t, 'sansSerifBold')}꧂`, trending: true },
  ];
  styles.push(...combos);

  // === TREND STYLES ===
  const trendStyles = [
    { id: 'coquette', name: 'Coquette Aesthetic', category: 'Tendências', transform: (t: string) => `ᵕ̈ ${applyMap(t, 'boldScript')} ᵕ̈`, trending: true },
    { id: 'y2k', name: 'Y2K Style', category: 'Tendências', transform: (t: string) => `✮ ${applyMap(t, 'bold')} ✮`, trending: true },
    { id: 'clean-girl', name: 'Clean Girl', category: 'Tendências', transform: (t: string) => aestheticSpacing(applyCharMap(t.toLowerCase(), smallCapsMap)), trending: true },
    { id: 'grunge', name: 'Grunge', category: 'Tendências', transform: (t: string) => glitch(applyMap(t, 'boldFraktur')) },
    { id: 'cottagecore', name: 'Cottagecore', category: 'Tendências', transform: (t: string) => `❀ ${applyMap(t, 'script')} ❀` },
    { id: 'royalcore', name: 'Royal Core', category: 'Tendências', transform: (t: string) => `♚ ${applyMap(t, 'boldFraktur')} ♚` },
    { id: 'e-girl', name: 'E-Girl', category: 'Tendências', transform: (t: string) => `⊹ ${applyMap(t, 'bold')} ⊹`, trending: true },
    { id: 'indie', name: 'Indie', category: 'Tendências', transform: (t: string) => `ᥫᩣ ${applyMap(t, 'italic')} ᥫᩣ` },
    { id: 'dark-romantic', name: 'Dark Romantic', category: 'Tendências', transform: (t: string) => `🖤 ${applyMap(t, 'boldFraktur')} 🖤`, trending: true },
    { id: 'angel-core', name: 'Angelcore', category: 'Tendências', transform: (t: string) => `🤍 ${applyMap(t, 'boldScript')} 🤍`, trending: true },
    { id: 'fairycore', name: 'Fairycore', category: 'Tendências', transform: (t: string) => `🧚 ${applyMap(t, 'script')} 🧚` },
    { id: 'cottagecore-italic', name: '🌿 Cottagecore Itálico', category: 'Tendências', transform: (t: string) => `🌿 ${applyMap(t, 'italic')} 🌿` },
    { id: 'japanese-style', name: '⛩️ Estilo Japonês', category: 'Tendências', transform: (t: string) => `「 ${applyMap(t, 'boldScript')} 」` },
    { id: 'vaporwave-2', name: 'Vaporwave 2', category: 'Tendências', transform: (t: string) => `·͙*̩̩͙˚ ${applyMap(t, 'fullwidth')} ˚*̩̩͙·͙` },
  ];
  styles.push(...trendStyles);

  // === EMOJI INLINE STYLES ===
  const inlineStyles = [
    { id: 'fire-inline', name: '🔥 Fogo Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('🔥'), trending: true },
    { id: 'star-inline', name: '⭐ Estrela Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('⭐') },
    { id: 'heart-inline', name: '💖 Coração Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('💖'), trending: true },
    { id: 'sparkle-inline', name: '✨ Brilho Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('✨') },
    { id: 'diamond-inline', name: '💎 Diamante Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('💎') },
    { id: 'moon-inline', name: '🌙 Lua Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('🌙') },
    { id: 'flower-inline', name: '🌸 Flor Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('🌸') },
    { id: 'ribbon-inline', name: '🎀 Laço Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('🎀'), trending: true },
    { id: 'butterfly-inline', name: '🦋 Borboleta Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('🦋') },
    { id: 'dot-inline', name: '• Ponto Entre Letras', category: 'Emoji Inline', transform: (t: string) => [...t].filter(c => c !== ' ').join('•') },
  ];
  styles.push(...inlineStyles);

  // === BIO / MULTILINE STYLES ===
  const bioStyles = [
    { id: 'bio-fancy-1', name: 'Bio Fancy 1', category: 'Bio Instagram', transform: (t: string) => `꧁━━━━━━━━━━━━━━━━꧂\n   ${applyMap(t, 'boldScript')}   \n꧁━━━━━━━━━━━━━━━━꧂`, trending: true },
    { id: 'bio-fancy-2', name: 'Bio Fancy 2', category: 'Bio Instagram', transform: (t: string) => `『 ${applyMap(t, 'bold')} 』\n✦ ✦ ✦ ✦ ✦` },
    { id: 'bio-diamond', name: 'Bio Diamante', category: 'Bio Instagram', transform: (t: string) => `◇◆◇◆◇◆\n${applyMap(t, 'boldScript')}\n◆◇◆◇◆◇` },
    { id: 'bio-crown', name: 'Bio Realeza', category: 'Bio Instagram', transform: (t: string) => `──────────\n👑 ${applyMap(t, 'bold')} 👑\n──────────`, trending: true },
    { id: 'bio-stars', name: 'Bio Estrelas', category: 'Bio Instagram', transform: (t: string) => `✧✦✧✦✧\n${applyMap(t, 'boldScript')}\n✧✦✧✦✧` },
    { id: 'bio-minimal', name: 'Bio Minimalista', category: 'Bio Instagram', transform: (t: string) => `—————————\n${applyCharMap(t, smallCapsMap)}\n—————————` },
  ];
  styles.push(...bioStyles);

  // === NAME STYLES ===
  const nameStyles = [
    { id: 'name-1', name: 'Nome IG • Fancy', category: 'Nomes Instagram', transform: (t: string) => `꧁${applyMap(t, 'bold')}꧂`, trending: true },
    { id: 'name-2', name: 'Nome IG • Script', category: 'Nomes Instagram', transform: (t: string) => `⚜${applyMap(t, 'boldScript')}⚜` },
    { id: 'name-3', name: 'Nome IG • Crown', category: 'Nomes Instagram', transform: (t: string) => `♛${applyMap(t, 'boldFraktur')}♛` },
    { id: 'name-4', name: 'Nome IG • Stars', category: 'Nomes Instagram', transform: (t: string) => `★${applyMap(t, 'doubleStruck')}★` },
    { id: 'name-5', name: 'Nome IG • Vaporwave', category: 'Nomes Instagram', transform: (t: string) => `✿${applyMap(t, 'fullwidth')}✿` },
    { id: 'name-6', name: 'Nome IG • Dark', category: 'Nomes Instagram', transform: (t: string) => `༺${applyMap(t, 'boldFraktur')}༻` },
    { id: 'name-7', name: 'Nome IG • Minimal', category: 'Nomes Instagram', transform: (t: string) => `• ${applyCharMap(t, smallCapsMap)} •` },
    { id: 'name-8', name: 'Nome IG • Elite', category: 'Nomes Instagram', transform: (t: string) => `『${applyMap(t, 'boldScript')}』`, trending: true },
    { id: 'name-9', name: 'Nome IG • Fire', category: 'Nomes Instagram', transform: (t: string) => `🔥${applyMap(t, 'bold')}🔥` },
    { id: 'name-10', name: 'Nome IG • Diamond', category: 'Nomes Instagram', transform: (t: string) => `💎${applyMap(t, 'sansSerifBold')}💎` },
    { id: 'name-11', name: 'Nome IG • Sparkle', category: 'Nomes Instagram', transform: (t: string) => `✨${applyMap(t, 'boldScript')}✨`, trending: true },
    { id: 'name-12', name: 'Nome IG • Gothic', category: 'Nomes Instagram', transform: (t: string) => `🖤${applyMap(t, 'boldFraktur')}🖤` },
  ];
  styles.push(...nameStyles);

  // ============================================================
  // === MATRIX SECTION: Emoji Frames × Unicode Bases = 250+ ===
  // ============================================================
  const matrixEmoji: Array<[string, string, string, boolean?]> = [
    ['❤️', '❤️', 'Coração', true],
    ['💕', '💕', 'Dois Corações', true],
    ['💗', '💗', 'Rosa', true],
    ['💖', '💖', 'Brilhante'],
    ['💝', '💝', 'Amor'],
    ['💘', '💘', 'Cupido'],
    ['🤍', '🤍', 'Branco'],
    ['🖤', '🖤', 'Preto', true],
    ['💜', '💜', 'Roxo'],
    ['💙', '💙', 'Azul'],
    ['💚', '💚', 'Verde'],
    ['🧡', '🧡', 'Laranja'],
    ['💛', '💛', 'Amarelo'],
    ['✨', '✨', 'Brilho', true],
    ['⭐', '⭐', 'Estrela'],
    ['🌟', '🌟', 'Estrela Brilhante', true],
    ['💫', '💫', 'Cometa'],
    ['⚡', '⚡', 'Raio'],
    ['🔥', '🔥', 'Fogo', true],
    ['💥', '💥', 'Explosão'],
    ['💎', '💎', 'Diamante', true],
    ['👑', '👑', 'Coroa', true],
    ['🏆', '🏆', 'Troféu'],
    ['🌸', '🌸', 'Sakura', true],
    ['🌺', '🌺', 'Hibisco'],
    ['🌹', '🌹', 'Rosa'],
    ['🌻', '🌻', 'Girassol'],
    ['🌼', '🌼', 'Margarida'],
    ['🌷', '🌷', 'Tulipa'],
    ['🦋', '🦋', 'Borboleta', true],
    ['🌙', '🌙', 'Lua', true],
    ['☀️', '☀️', 'Sol'],
    ['🌈', '🌈', 'Arco-íris'],
    ['🌊', '🌊', 'Onda'],
    ['🌿', '🌿', 'Folha'],
    ['🍀', '🍀', 'Trevo'],
    ['🎀', '🎀', 'Laço', true],
    ['🎵', '🎵', 'Nota Musical'],
    ['🎶', '🎶', 'Música'],
    ['🦄', '🦄', 'Unicórnio'],
    ['🌙', '⭐', 'Lua Estrela'],
    ['✨', '🌙', 'Brilho Lua'],
    ['🔥', '💎', 'Fogo Diamante'],
    ['💎', '👑', 'Diamante Coroa'],
    ['❤️', '✨', 'Coração Brilho'],
    ['🌸', '💜', 'Flor Roxa'],
    ['⭐', '🔥', 'Estrela Fogo'],
    ['👑', '✨', 'Coroa Brilho', true],
    ['💕', '🌸', 'Corações Flor'],
    ['🦋', '✨', 'Borboleta Brilho'],
    ['🍓', '🍓', 'Morango'],
    ['🧁', '🧁', 'Cupcake'],
    ['🍒', '🍒', 'Cereja'],
    ['🎂', '🎂', 'Bolo'],
    ['🍭', '🍭', 'Pirulito'],
    ['🌵', '🌵', 'Cacto'],
    ['🍁', '🍁', 'Folha Outono'],
    ['🦢', '🦢', 'Cisne'],
    ['🐝', '🐝', 'Abelha'],
    ['🐚', '🐚', 'Concha'],
    ['🕊️', '🕊️', 'Pomba'],
    ['🧸', '🧸', 'Ursinho'],
    ['🎈', '🎈', 'Balão'],
    ['🎉', '🎉', 'Festa'],
    ['🥂', '🥂', 'Brinde'],
    ['🎯', '🎯', 'Alvo'],
    ['🎮', '🎮', 'Game'],
    ['📷', '📷', 'Câmera'],
    ['🎬', '🎬', 'Cinema'],
    ['📚', '📚', 'Livros'],
    ['✏️', '✏️', 'Lápis'],
    ['💌', '💌', 'Carta de Amor'],
    ['🔔', '🔔', 'Sino'],
    ['🔮', '🔮', 'Bola de Cristal'],
    ['🧿', '🧿', 'Olho Grego'],
    ['🪐', '🪐', 'Saturno'],
    ['🌌', '🌌', 'Galáxia'],
    ['🛸', '🛸', 'Nave'],
    ['🚀', '🚀', 'Foguete'],
    ['⚓', '⚓', 'Âncora'],
    ['🧭', '🧭', 'Bússola'],
    ['🗺️', '🗺️', 'Mapa'],
    ['🏝️', '🏝️', 'Ilha'],
    ['⛅', '⛅', 'Nuvem Sol'],
    ['❄️', '❄️', 'Floco de Neve'],
    ['☃️', '☃️', 'Boneco de Neve'],
    ['🎄', '🎄', 'Árvore de Natal'],
    ['🎁', '🎁', 'Presente'],
    ['🕯️', '🕯️', 'Vela'],
    ['🧵', '🧵', 'Linha'],
    ['👗', '👗', 'Vestido'],
    ['👠', '👠', 'Salto'],
    ['💄', '💄', 'Batom'],
    ['💅', '💅', 'Unha'],
    ['👛', '👛', 'Bolsa'],
    ['🕶️', '🕶️', 'Óculos'],
    ['⌚', '⌚', 'Relógio'],
    ['💍', '💍', 'Anel'],
    ['🔑', '🔑', 'Chave'],
    ['🏵️', '🏵️', 'Roseta'],
    ['🪶', '🪶', 'Pena'],
    ['🐬', '🐬', 'Golfinho'],
    ['🦩', '🦩', 'Flamingo'],
    ['🐦', '🐦', 'Pássaro'],
    ['🐇', '🐇', 'Coelho'],
    ['🐼', '🐼', 'Panda'],
    ['🐨', '🐨', 'Coala'],
    ['🦁', '🦁', 'Leão'],
    ['🦔', '🦔', 'Porco-espinho'],
    ['🐢', '🐢', 'Tartaruga'],
    ['🐉', '🐉', 'Dragão'],
    ['🍄', '🍄', 'Cogumelo'],
    ['🌾', '🌾', 'Trigo'],
    ['🎋', '🎋', 'Bambu'],
  ];

  const matrixBases = [
    { key: 'boldScript', suffix: 'Script' },
    { key: 'bold', suffix: 'Negrito' },
    { key: 'boldFraktur', suffix: 'Gótico' },
    { key: 'doubleStruck', suffix: 'Duplo' },
    { key: 'boldItalic', suffix: 'Itálico' },
    { key: 'sansSerifBold', suffix: 'Sans Bold' },
  ];

  for (let ei = 0; ei < matrixEmoji.length; ei++) {
    const [prefix, suffix, emojiName, isTrending] = matrixEmoji[ei];
    for (let bi = 0; bi < matrixBases.length; bi++) {
      const base = matrixBases[bi];
      styles.push({
        id: `mx-${ei}-${bi}`,
        name: `${prefix} ${emojiName} ${base.suffix} ${suffix}`,
        category: 'Emoji Premium',
        transform: (t: string) => `${prefix} ${applyMap(t, base.key)} ${suffix}`,
        trending: isTrending && bi === 0,
      });
    }
  }

  // ================================================================
  // === OVERLAY MATRIX: Unicode Bases × Combining Effects = 80+ ===
  // ================================================================
  const overlayBases = Object.keys(maps);
  const baseLabels: Record<string, string> = {
    bold: 'Negrito', italic: 'Itálico', boldItalic: 'Neg. Itálico',
    script: 'Script', boldScript: 'Script Bold', fraktur: 'Gótico',
    boldFraktur: 'Gótico Bold', doubleStruck: 'Duplo', monospace: 'Mono',
    sansSerif: 'Sans', sansSerifBold: 'Sans Bold', sansSerifItalic: 'Sans Itálico',
    sansSerifBoldItalic: 'Sans Bold It.', fullwidth: 'Fullwidth',
    circledLight: 'Circulado', parenthesized: 'Parênteses',
  };

  const overlays = [
    { id: 'st', fn: strikethrough, name: 'Tachado' },
    { id: 'ul', fn: underline, name: 'Sublinhado' },
    { id: 'dul', fn: doubleUnderline, name: 'Duplo Sub.' },
    { id: 'ol', fn: overline, name: 'Overline' },
    { id: 'wv', fn: waveBelow, name: 'Ondulado' },
  ];

  // Avoid duplicates with already-defined combined styles
  const skipCombos = new Set([
    'bold-st', 'bold-ul', 'bold-dul', 'italic-ul', 'boldScript-ul',
  ]);

  for (const baseKey of overlayBases) {
    for (const ov of overlays) {
      const comboKey = `${baseKey}-${ov.id}`;
      if (skipCombos.has(comboKey)) continue;
      const baseName = baseLabels[baseKey] ?? baseKey;
      styles.push({
        id: `ov-${baseKey}-${ov.id}`,
        name: `${baseName} ${ov.name}`,
        category: 'Efeitos Overlay',
        transform: (t: string) => ov.fn(applyMap(t, baseKey)),
      });
    }
  }

  return styles;
}

let cachedCatalog: FontStyle[] | null = null;

export function getStyleCatalog(): FontStyle[] {
  if (!cachedCatalog) cachedCatalog = buildStyleCatalog();
  return cachedCatalog;
}

export function transformText(text: string, styleId: string): string {
  return getStyleCatalog().find(s => s.id === styleId)?.transform(text) ?? text;
}

export function getAllStyles(text: string): Array<{ style: FontStyle; result: string }> {
  if (!text.trim()) return [];
  return getStyleCatalog().map(style => ({ style, result: style.transform(text) }));
}

export function getTrendingStyles(text: string): Array<{ style: FontStyle; result: string }> {
  if (!text.trim()) return [];
  return getStyleCatalog().filter(s => s.trending).map(style => ({ style, result: style.transform(text) }));
}

export function getStylesByCategory(text: string): Record<string, Array<{ style: FontStyle; result: string }>> {
  const result: Record<string, Array<{ style: FontStyle; result: string }>> = {};
  for (const style of getStyleCatalog()) {
    if (!result[style.category]) result[style.category] = [];
    result[style.category].push({ style, result: style.transform(text) });
  }
  return result;
}

export function getCategories(): string[] {
  return [...new Set(getStyleCatalog().map(s => s.category))];
}
