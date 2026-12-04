// Biblioteca de símbolos para nick e bio (Wave S, 3 Dec 2026).
// Todos os caracteres são Unicode públicos, organizados por categoria
// para copiar e colar. Dados separados das páginas, como manda o plano.

export interface SimboloCategory {
id: string;
label: string;
icon: string;
symbols: string[];
}

export const SIMBOLO_CATEGORIES: SimboloCategory[] = [
{
id: 'coracoes',
label: 'Corações',
icon: '❤️',
symbols: ['♥', '♡', '❥', '❣', 'ღ', '❦', '❧', '❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💖', '💗', '💓', '💞', '💕', '💘', '💝', '💔', '❤️‍🔥'],
},
{
id: 'estrelas',
label: 'Estrelas',
icon: '⭐',
symbols: ['★', '☆', '✦', '✧', '✩', '✪', '✫', '✬', '✭', '✮', '✯', '✰', '⭐', '🌟', '✡', '🔯'],
},
{
id: 'setas',
label: 'Setas',
icon: '➜',
symbols: ['→', '←', '↑', '↓', '↔', '↕', '➜', '➤', '➔', '➣', '➢', '➸', '➳', '➼', '⬆', '⬇', '⬅', '⮕', '↗', '↘'],
},
{
id: 'coroas',
label: 'Coroas e Realeza',
icon: '👑',
symbols: ['👑', '♔', '♕', '♚', '♛', '⚜', '💎', '🏆'],
},
{
id: 'sobrescritas',
label: 'Letras Sobrescritas',
icon: 'ᵃ',
symbols: ['ᵃ', 'ᵇ', 'ᶜ', 'ᵈ', 'ᵉ', 'ᶠ', 'ᵍ', 'ʰ', 'ᶦ', 'ʲ', 'ᵏ', 'ˡ', 'ᵐ', 'ⁿ', 'ᵒ', 'ᵖ', 'ʳ', 'ˢ', 'ᵗ', 'ᵘ', 'ᵛ', 'ʷ', 'ˣ', 'ʸ', 'ᶻ'],
},
{
id: 'pequenas',
label: 'Letras Pequenas',
icon: 'ᴀ',
symbols: ['ᴀ', 'ʙ', 'ᴄ', 'ᴅ', 'ᴇ', 'ꜰ', 'ɢ', 'ʜ', 'ɪ', 'ᴊ', 'ᴋ', 'ʟ', 'ᴍ', 'ɴ', 'ᴏ', 'ᴘ', 'ǫ', 'ʀ', 'ꜱ', 'ᴛ', 'ᴜ', 'ᴠ', 'ᴡ', 'ʏ', 'ᴢ'],
},
{
id: 'decorativos',
label: 'Decorativos para Nick',
icon: '꧁',
symbols: ['꧁', '꧂', '༺', '༻', '『', '』', '', '❰', '❱', '◢', '◣', '◥', '◤', '乂', 'メ', '乡', 'ジ', 'ツ', 'シ', 'ッ', '・', '々', '〆'],
},
{
id: 'religiosos',
label: 'Religiosos',
icon: '✝',
symbols: ['✝', '✞', '☦', '♰', '♱', '☪', '✡', '🕉', '☮', '☯', '🙏', '🛐'],
},
{
id: 'zodiaco',
label: 'Zodíaco',
icon: '♈',
symbols: ['♈', '♉', '♊', '♋', '♌', '♍', '♎', '♏', '♐', '♑', '♒', '♓', '⛎'],
},
{
id: 'xadrez-cartas',
label: 'Xadrez e Cartas',
icon: '♞',
symbols: ['♔', '♕', '♖', '♗', '♘', '♙', '♚', '♛', '♜', '♝', '♞', '♟', '♠', '♥', '♦', '♣', '♤', '♡', '♢', '♧'],
},
{
id: 'musicais',
label: 'Musicais',
icon: '♪',
symbols: ['♩', '♪', '♫', '♬', '♭', '♮', '♯', '🎵', '🎶', '🎧', '🎤', '🎸'],
},
];

export const TOTAL_SIMBOLOS = SIMBOLO_CATEGORIES.reduce((sum, c) => sum + c.symbols.length, 0);
