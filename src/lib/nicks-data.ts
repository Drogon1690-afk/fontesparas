// Dados do gerador de nicks para Free Fire (Wave S, 3 Dec 2026):
// molduras decorativas e listas de nicks prontos, tudo escrito do zero.
// Os estilos de letra vêm do font-engine (não modificado).

export interface NickDecoration {
name: string;
prefix: string;
suffix: string;
}

// Molduras só com símbolos de texto: o Free Fire não aceita emojis no nick.
export const NICK_DECORATIONS: NickDecoration[] = [
{ name: 'Clássica', prefix: '꧁༺ ', suffix: ' ༻꧂'},
{ name: 'Colchetes JP', prefix: '『', suffix: '』'},
{ name: 'Colchetes', prefix: '[', suffix: ']'},
{ name: 'Estrelas', prefix: '★ ', suffix: ' ★'},
{ name: 'Coroas', prefix: '♛ ', suffix: ' ♛'},
{ name: 'X duplo', prefix: '乂 ', suffix: ' 乂'},
{ name: 'Setas', prefix: '❰ ', suffix: ' ❱'},
{ name: 'Cantos', prefix: '◥ ', suffix: ' ◤'},
{ name: 'Katakana', prefix: 'ツ ', suffix: ' ツ'},
{ name: 'Fecho', prefix: '〆 ', suffix: ' 〆'},
];

export interface NickList {
id: string;
label: string;
icon: string;
nicks: string[];
}

export const NICK_LISTS: NickList[] = [
{
id: 'masculinos',
label: 'Masculinos',
icon: '👦',
nicks: ['Rafa亗', 'Duduツ', 'Kaique 〆', 'O Brabo', 'Leo᭄Sniper', 'Fera Solta', 'Capitão Rafa', 'Zé Pequeno', 'Trovãoツ', 'Marcos 亗', 'O Terror', 'Guga᭄', 'Rei do Rush', 'Pedro 〆', 'Sombraツ'],
},
{
id: 'femininos',
label: 'Femininos',
icon: '👧',
nicks: ['Lunaツ', 'Bia 亗', 'Mia᭄', 'Princesa Bia', 'Jujuツ', 'Dona Encrenca', 'Lia 〆', 'Moranguinho', 'Estrelaツ', 'Nina᭄', 'Rainha Lia', 'Flor de Lis', 'Gabi 亗', 'Poderosaツ', 'Lua Cheia'],
},
{
id: 'engracados',
label: 'Engraçados',
icon: '😂',
nicks: ['Seu Madruga', 'Zé Ruela', 'Capitão Cueca', 'Tio Patinhas', 'Come Quieto', 'Rei do Migué', 'Tio do Pavê', 'Mão Leve', 'Zé Ninguém', 'General Bobeira', 'Seu Barriga', 'Mata Mosquito'],
},
{
id: 'tryhard',
label: 'Profissionais e Tryhard',
icon: '🎯',
nicks: ['RFX亗', 'SNIPERツ', 'VORTEX', 'NxRafa', 'GHOST〆', 'BLITZ亗', 'ONYXツ', 'RaptorX', 'VIPER〆', 'TITAN亗', 'Nexoツ', 'FALCON', 'ORION〆', 'KODA亗', 'STORMツ'],
},
{
id: 'simbolos',
label: 'Com Símbolos',
icon: '꧁',
nicks: ['꧁༺Luna༻꧂', '『Rafa』', '★Fera★', '♛Rei♛', '', '乂Sombra乂', '❰Mia❱', '◥Blitz◤', '꧁Bia꧂', '『GHOST』', '★Lia★', '♛Rainha♛', 'ツSniperツ', '꧁༺RFX༻꧂', '❰ONYX❱'],
},
{
id: 'curtos',
label: 'Curtos',
icon: '⚡',
nicks: ['Rafa', 'Luna', 'Bia', 'RFX', 'Nyx', 'Leo', 'Mia', 'Koda', 'Zion', 'Ivy', 'Thor', 'Lua'],
},
];

export const TOTAL_NICKS_PRONTOS = NICK_LISTS.reduce((sum, l) => sum + l.nicks.length, 0);
