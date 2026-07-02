export const siteConfig = {
  name: 'Fontes Para Instagram',
  tagline: 'Gerador de Fontes e Ferramentas para Instagram',
  description:
    'Gerador de fontes para Instagram grátis ✨ +200 letras bonitas para copiar e colar. Transforme sua bio, legendas e comentários com letras diferentes, cursivas, góticas, estéticas e muito mais!',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://fontesig.com',
  locale: 'pt_BR',
} as const;

export const navLinks = [
  { href: '/', label: 'Início', labelEs: 'Inicio', labelEn: 'Home' },
  { href: '/gerador-de-fontes', label: 'Fontes', labelEs: 'Fuentes', labelEn: 'Fonts' },
  { href: '/gerador-de-bio-instagram', label: 'Bio IG', labelEs: 'Bio IG', labelEn: 'Bio IG' },
  { href: '/gerador-de-legendas', label: 'Legendas', labelEs: 'Subtítulos', labelEn: 'Captions' },
  { href: '/gerador-de-nomes-instagram', label: 'Nomes', labelEs: 'Nombres', labelEn: 'Names' },
  { href: '/emojis-para-copiar', label: 'Emojis', labelEs: 'Emojis', labelEn: 'Emojis' },
  { href: '/gerador-de-hashtags', label: 'Hashtags', labelEs: 'Hashtags', labelEn: 'Hashtags' },
] as const;

export const toolsNav = [
  {
    href: '/gerador-de-fontes',
    label: 'Gerador de Fontes',
    labelEs: 'Generador de Fuentes',
    labelEn: 'Font Generator',
    description: '+200 letras bonitas para copiar e colar',
    descriptionEs: '+200 letras bonitas para copiar y pegar',
    descriptionEn: '+200 beautiful fonts to copy and paste',
    icon: '✍️',
    badge: 'Popular',
  },
  {
    href: '/gerador-de-bio-instagram',
    label: 'Bio Instagram',
    labelEs: 'Bio Instagram',
    labelEn: 'Instagram Bio',
    description: 'Crie bios únicas e bonitas com IA',
    descriptionEs: 'Crea bios únicas y bonitas con IA',
    descriptionEn: 'Create unique & beautiful bios with AI',
    icon: '🤖',
    badge: 'IA',
  },
  {
    href: '/gerador-de-legendas',
    label: 'Gerador de Legendas',
    labelEs: 'Generador de Subtítulos',
    labelEn: 'Caption Generator',
    description: 'Legendas virais geradas por IA',
    descriptionEs: 'Subtítulos virales generados por IA',
    descriptionEn: 'Viral captions powered by AI',
    icon: '📝',
    badge: 'IA',
  },
  {
    href: '/gerador-de-nomes-instagram',
    label: 'Gerador de Nomes',
    labelEs: 'Generador de Nombres',
    labelEn: 'Username Generator',
    description: 'Nomes únicos e criativos para o perfil',
    descriptionEs: 'Nombres únicos y creativos para el perfil',
    descriptionEn: 'Unique creative names for your profile',
    icon: '✨',
    badge: 'Novo',
  },
  {
    href: '/emojis-para-copiar',
    label: 'Emojis para Copiar',
    labelEs: 'Emojis para Copiar',
    labelEn: 'Emojis to Copy',
    description: 'Centenas de emojis prontos para copiar',
    descriptionEs: 'Cientos de emojis listos para copiar',
    descriptionEn: 'Hundreds of emojis ready to copy',
    icon: '😍',
    badge: 'Grátis',
  },
  {
    href: '/gerador-de-hashtags',
    label: 'Gerador de Hashtags',
    labelEs: 'Generador de Hashtags',
    labelEn: 'Hashtag Generator',
    description: 'Hashtags por nicho para mais alcance',
    descriptionEs: 'Hashtags por nicho para más alcance',
    descriptionEn: 'Niche hashtags for more reach',
    icon: '🏷️',
    badge: 'Novo',
  },
] as const;

export const locales = ['pt', 'es', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'pt';
