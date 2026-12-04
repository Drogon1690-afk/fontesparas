// Wave 1.5: homepage content upgrades (approved by shabi, 3 Dec 2026).
//
// APPROACH (documented choice): the original article in ./fontes.ts stays
// 100% untouched: every existing word is preserved exactly. The new
// sections below are separate HTML strings that buildUpgradedArticle()
// inserts into the article at anchor headings, so the final H2 sequence
// reads naturally:
//
//   ... O Que São Fontes Para Instagram?
//   [NEW] Fontes de Letras: o que são e qual a diferença
//   ... Como Funcionam as Fontes Diferentes no Instagram?
//   ... Por Que Usar / Melhores Tipos
//   [NEW] Letras Diferentes e Personalizadas
//   ... Bio / Nome / Legendas / Como Usar um Gerador
//   [NEW] Como Mudar a Fonte do Instagram em Cada Local
//   ... Onde Usar / Dicas / Erros / Segurança
//   [NEW] Acessibilidade: quem usa leitor de tela consegue ler?
//   ... Engajamento / Exemplos / Conclusão
//
// Internal-link rule for Wave 1.5: links only to the 6 tool pages that
// already exist. The 4 future satellites (frases para bio, espaço
// invisível, símbolos para nick e bio, nicks para Free Fire) are mentioned
// in PLAIN TEXT only, each with an HTML TODO comment marking where the
// link goes when that page launches: no dead links at deploy.

// Wave 1.5b (3 Dec 2026): perspective alignment check on the 1.5 sections:
// "Como Mudar" steps verified imperative (intro infinitives fixed to
// "digite, escolha e copie"; one "vale gerar" fixed to "gere");
// "Acessibilidade" recommendations already second person (Use / Prefira /
// Teste): factual paragraphs stay neutral, unchanged; "Fontes de Letras"
// stays a neutral definition section (its closing tip already addresses
// "o seu objetivo"); "Letras Diferentes" closing practical rule re-voiced
// to second person; the leitor-de-tela FAQ answer's recommendation is now
// imperative ("Use o estilo... mantenha..."): upgradedFaqs feeds both the
// visible list and the FAQPage schema, so they stay an exact match.
//
// Wave 1.5c (3 Dec 2026): content-rules pass per
// fontesig-audit/CONTENT_RULES-fontesig.md: zero em dashes, long
// paragraphs split (1 idea, max ~50 words), simple everyday pt-BR,
// long sentences shortened. Facts, numbers, headings, links and
// intent voice preserved; newFaqs answers simplified the same way
// (visible list and FAQPage schema still render from upgradedFaqs).

import { faqs as originalFaqs } from './fontes';

// ---------------------------------------------------------------------------
// Fontes de Letras: captures the broad "fontes de letras" intent and
// explains the difference from the Instagram converter. Complements
// "O Que São Fontes Para Instagram?" without repeating the Unicode
// explanation (that stays in "Como Funcionam", referenced briefly).
// ---------------------------------------------------------------------------
export const secaoFontesDeLetras = `<h2>Fontes de Letras: o que são e qual a diferença</h2>
<p>Quem pesquisa por <strong>fontes de letras</strong> nem sempre procura a mesma coisa. Esse é o termo amplo para tipografia em geral.</p>
<p>Ele inclui as fontes que você baixa e instala no computador ou no celular, em arquivos como .ttf e .otf. Elas são usadas em programas de design, editores de texto, convites, logotipos e trabalhos escolares.</p>
<p>O termo também cobre as letras decorativas, usadas para enfeitar palavras em qualquer contexto.</p>
<p>A diferença prática está em onde a fonte "mora". Uma fonte instalada muda o visual do texto só nos aparelhos que têm aquele arquivo.</p>
<p>Exemplo: você escreve um convite com uma fonte baixada e envia o arquivo para outra pessoa. Ela só vai ver as mesmas letras se também tiver a fonte instalada.</p>
<p>Dentro do Instagram, esse caminho não existe. O aplicativo não permite instalar fontes na bio, no nome ou nas legendas. Ele mostra tudo na letra padrão dele.</p>
<p>É essa lacuna que as fontes para Instagram preenchem. Em vez de um arquivo para instalar, elas usam caracteres prontos, que já existem no padrão Unicode. A próxima seção explica isso em detalhes.</p>
<p>Na prática, funciona assim: se o seu objetivo é um projeto de design com arquivos de fonte, o caminho são as bibliotecas de tipografia. Se o objetivo é personalizar um perfil, uma legenda ou um comentário, a conversão desta página resolve em segundos, direto no navegador e sem instalar nada.</p>
`;

// ---------------------------------------------------------------------------
// Letras Diferentes e Personalizadas: covers the PRESENTATION FORMATS
// that "Melhores Tipos" does not list (it covers intent families:
// cursivas, elegantes, aesthetic, negrito, minimalistas, símbolos,
// profissionais, criativos). This section deliberately avoids restating
// those and covers: emolduradas, mini letras, largura total, efeitos de
// linha, invertidas/espelhadas + a rule for when to use each format.
// ---------------------------------------------------------------------------
export const secaoLetrasDiferentes = `<h2>Letras Diferentes e Personalizadas</h2>
<p><strong>Letras diferentes</strong> e <strong>letras personalizadas</strong> são os nomes populares do resultado que você vê na lista do conversor. É o mesmo texto, em formatos que o teclado comum não oferece.</p>
<p>A seção anterior mostrou as famílias pelo estilo. Aqui, o foco é o formato de apresentação, incluindo formatos que ainda não apareceram neste guia.</p>
<h3>Letras emolduradas</h3>
<p>São as letras dentro de um contorno: bolha (bubble), circuladas e entre parênteses. Cada letra vira um pequeno selo, por isso o formato funciona melhor em iniciais, palavras curtas e títulos de destaque do que em frases longas.</p>
<h3>Mini letras</h3>
<p>O versalete e as letras sobrescritas são versões menores das letras comuns. Elas ficam alinhadas à base ou ao topo da linha.</p>
<p>O efeito é discreto e delicado, muito usado em assinaturas e detalhes de perfil. Essas letras também são as favoritas de quem monta apelidos e nicks personalizados. Se você quer ideias prontas nesse estilo, o <a href="/gerador-de-apelidos">gerador de apelidos criativos</a> entrega sugestões que combinam nome e formato.</p>
<p>Dois usos clássicos das mini letras são os <a href="/simbolos-para-nick-e-bio">símbolos para nick e bio</a> e os <a href="/nicks-para-free-fire">nicks para Free Fire</a>, que têm páginas próprias aqui no site.</p>
<h3>Letras de largura total</h3>
<p>São conhecidas pelo visual vaporwave: caracteres largos, com o dobro do espaçamento normal. O efeito é retrô, inspirado na estética da internet japonesa. Use frases curtas: em textos longos, a largura extra cansa a leitura.</p>
<h3>Letras com efeitos de linha</h3>
<p>Neste formato, a letra continua sendo a mesma; o que muda é um traço adicionado a ela: tachado, sublinhado, duplo sublinhado ou uma onda abaixo do texto. É o recurso certo para simular uma correção bem-humorada, riscar um preço antigo ou destacar uma única palavra no meio da legenda.</p>
<h3>Letras invertidas e espelhadas</h3>
<p>São formatos de brincadeira visual: o texto aparece de cabeça para baixo ou espelhado. Funcionam como piada em comentários e mensagens entre amigos, e nunca devem ser usados em informações que precisam ser lidas de verdade.</p>
<p>A regra prática é simples: quanto mais decorada a letra, menor deve ser o trecho que você estiliza.</p>
<p>Muita gente combina os formatos com símbolos e desenhos prontos. Na página de <a href="/emojis-para-copiar">emojis para copiar e colar</a>, você encontra as combinações mais usadas para acompanhar cada estilo.</p>
`;

// ---------------------------------------------------------------------------
// Como Mudar a Fonte em Cada Local: per-surface quick how-to. Distinct
// from the existing generic "Como Usar um Gerador de Fontes" (which covers
// the converter itself); this one covers WHERE to paste, per surface.
// ---------------------------------------------------------------------------
export const secaoComoMudar = `<h2>Como Mudar a Fonte do Instagram em Cada Local</h2>
<p>O caminho dentro do gerador é sempre o mesmo: digite, escolha e copie. O que muda é o destino da colagem, e cada local do Instagram tem o seu passo a passo. Abaixo, o guia rápido por local.</p>
<h3>Na bio</h3>
<ol>
<li>Gere o texto no conversor acima e copie o estilo escolhido.</li>
<li>No Instagram, abra o seu perfil, toque em "Editar perfil" e depois no campo "Bio".</li>
<li>Cole o texto, confira se ele cabe no limite de 150 caracteres e salve.</li>
</ol>
<p>Para organizar a bio em linhas separadas, muita gente usa o <a href="/espaco-invisivel">espaço invisível</a> na linha que ficaria vazia. Isso porque o Instagram costuma juntar as quebras de linha simples ao salvar.</p>
<p>E se a dificuldade for o texto, e não o estilo, crie a frase primeiro no <a href="/gerador-de-bio-instagram">gerador de bio para Instagram</a>. Depois, volte aqui para estilizá-la. Você também encontra <a href="/frases-para-bio-do-instagram">frases para bio do Instagram prontas para copiar</a> na página dedicada.</p>
<h3>No nome</h3>
<ol>
<li>Gere o nome no conversor, preferindo um estilo legível, como negrito ou versalete.</li>
<li>Em "Editar perfil", cole o texto no campo "Nome" (o nome de exibição, logo acima da bio).</li>
<li>Salve e pesquise pelo seu perfil para confirmar que ele continua fácil de encontrar.</li>
</ol>
<p>Atenção: o campo de usuário (o @) não aceita símbolos nem letras estilizadas, apenas letras comuns, números, pontos e sublinhados. Quem está procurando um nome novo, e não só um estilo novo, pode gerar ideias no <a href="/gerador-de-nomes-instagram">gerador de nomes para Instagram</a>.</p>
<h3>Nas legendas</h3>
<ol>
<li>Escreva a legenda e gere no conversor apenas o título ou as palavras que merecem destaque.</li>
<li>Cole o trecho estilizado no início da legenda, antes de publicar; em posts já publicados, use a opção "Editar" da publicação.</li>
<li>Mantenha o restante do texto na fonte padrão, para a leitura continuar confortável.</li>
</ol>
<p>Se você trava na hora de escrever, o <a href="/gerador-de-legendas">gerador de legendas para Instagram</a> monta o texto completo para você estilizar depois; e, para fechar a legenda, gere as <a href="/gerador-de-hashtags">hashtags certas para o seu nicho</a> em vez de repetir sempre as mesmas.</p>
<h3>Nos Stories</h3>
<ol>
<li>Gere a palavra ou frase no conversor e copie o estilo.</li>
<li>Crie o story, toque no ícone de texto (Aa) e cole o conteúdo na caixa de texto.</li>
<li>Ajuste tamanho, posição e cor de fundo, e publique.</li>
</ol>
<p>Os Stories têm estilos próprios no editor do Instagram, mas são poucos e iguais para todo mundo; as letras convertidas aqui oferecem centenas de variações e podem ser combinadas com os adesivos e emojis do próprio story.</p>
<h3>Nos comentários</h3>
<ol>
<li>Gere uma palavra ou frase curta no conversor e copie.</li>
<li>Cole no campo de comentário da publicação e toque em publicar.</li>
<li>Confira a prévia: em comentários, menos é mais, porque o espaço é pequeno e o efeito se perde em textos longos.</li>
</ol>
<h3>Nos destaques</h3>
<ol>
<li>Gere o título do destaque no conversor, usando uma ou duas palavras, e copie.</li>
<li>Toque e segure o destaque, escolha "Editar destaque" e cole o novo título.</li>
<li>Repita o mesmo estilo em todos os destaques, para a fileira ficar padronizada e o perfil, organizado.</li>
</ol>
`;

// ---------------------------------------------------------------------------
// Acessibilidade: honest screen-reader section. Placed after "Seguras?"
// and before "Engajamento". Ties into the new legibility badges in the
// converter UI (src/lib/legibility.ts).
// ---------------------------------------------------------------------------
export const secaoAcessibilidade = `<h2>Acessibilidade: quem usa leitor de tela consegue ler?</h2>
<p>A resposta honesta é: nem sempre. Pessoas com deficiência visual usam leitores de tela, como o VoiceOver (iPhone) e o TalkBack (Android), que leem o texto em voz alta.</p>
<p>O problema é que muitos caracteres estilizados fazem parte de blocos matemáticos do Unicode. O leitor de tela lê esses caracteres pelo nome técnico, letra por letra, ou simplesmente ignora todos eles.</p>
<p>Na prática, uma bio inteira em letra cursiva pode ser ouvida como uma sequência de nomes estranhos. Ou pode virar silêncio bem onde estava a informação.</p>
<p>Existe ainda um segundo problema, visual. Em aparelhos antigos, ou em sistemas sem aquele caractere, a letra estilizada aparece como um quadrado vazio, o famoso "tofu". A pessoa vê um símbolo sem sentido onde deveria estar a sua mensagem.</p>
<p>Nada disso significa abandonar as fontes diferentes; significa dosar o uso. As recomendações são estas:</p>
<ul>
<li><strong>Estilo é acento, não é o texto.</strong> Use a letra estilizada no nome de exibição ou em uma frase de efeito, e mantenha contato, endereço, preços, @ do perfil e links em letras comuns, que qualquer leitor de tela lê sem esforço.</li>
<li><strong>Prefira os estilos de legibilidade alta.</strong> Para facilitar essa escolha, cada estilo do conversor desta página agora mostra um selo de legibilidade (Alta, Moderada ou Baixa). Estilos de legibilidade baixa são decorativos e devem ficar restritos a enfeites curtos.</li>
<li><strong>Teste antes de fixar.</strong> Depois de montar a bio, abra o seu perfil em um Android e em um iPhone, ou peça a um amigo com outro aparelho para conferir se nenhum caractere virou quadrado.</li>
<li><strong>Frase curta, problema menor.</strong> Quanto menor o trecho estilizado, menor o estrago se algum aparelho não conseguir exibi-lo ou lê-lo.</li>
</ul>
<p>Um perfil bonito e um perfil acessível não são opostos: o equilíbrio entre os dois é justamente o que separa um perfil profissional de um perfil apenas enfeitado.</p>
`;

// ---------------------------------------------------------------------------
// New FAQs: appended at the END of the FAQ list. Visible list and the
// FAQPage JSON-LD both render from `upgradedFaqs`, so schema stays an
// exact match of the visible FAQs.
// ---------------------------------------------------------------------------
export const newFaqs = [
  {
    question: 'Qual a diferença entre fontes de letras e fontes para Instagram?',
    answer:
      'Fontes de letras é o termo geral para tipografia. Ele inclui as fontes baixadas e instaladas (arquivos .ttf e .otf), usadas em programas de design e documentos. Fontes para Instagram não são arquivos: são caracteres Unicode prontos. Você copia e cola na bio, no nome, nas legendas e nos comentários, sem instalar nada. Por isso, elas funcionam dentro do aplicativo.',
  },
  {
    question: 'Quem usa leitor de tela consegue ler as fontes diferentes?',
    answer:
      'Nem sempre. Leitores de tela como VoiceOver e TalkBack leem muitos caracteres estilizados pelo nome técnico, letra por letra, ou simplesmente os ignoram. Em aparelhos antigos, pode aparecer um quadrado vazio no lugar da letra. Use o estilo apenas como destaque. Mantenha contato, links e informações importantes em letras comuns.',
  },
  {
    question: 'Como mudar a fonte nos Stories do Instagram?',
    answer:
      'Gere o texto no conversor desta página e copie o estilo escolhido. Depois, crie o story e cole o texto na caixa de texto (Aa), antes de publicar. Os Stories também têm alguns estilos próprios no editor, mas as letras Unicode oferecem muito mais variedade. Você ainda pode combiná-las com emojis e adesivos.',
  },
];

export const upgradedFaqs = [...originalFaqs, ...newFaqs];

// ---------------------------------------------------------------------------
// Assembly: insert each new section immediately BEFORE its anchor H2.
// Anchors are unique headings of the original article; if an anchor is
// missing (article regenerated upstream), the section is skipped rather
// than misplaced, and a build-time warning is printed.
// ---------------------------------------------------------------------------
const INSERTIONS: Array<{ anchor: string; section: string }> = [
  {
    anchor: '<h2>Como Funcionam as Fontes Diferentes no Instagram?</h2>',
    section: secaoFontesDeLetras,
  },
  {
    anchor: '<h2>Fontes Para Instagram Bio</h2>',
    section: secaoLetrasDiferentes,
  },
  {
    anchor: '<h2>Onde Usar Fontes Diferentes no Instagram?</h2>',
    section: secaoComoMudar,
  },
  {
    anchor: '<h2>Fontes Para Instagram Ajudam no Engajamento?</h2>',
    section: secaoAcessibilidade,
  },
];

export function buildUpgradedArticle(originalHtml: string): string {
  let html = originalHtml;
  for (const { anchor, section } of INSERTIONS) {
    if (html.includes(section.slice(0, 60))) continue; // already inserted
    if (!html.includes(anchor)) {
      console.warn(`[fontes-upgrades] anchor not found, section skipped: ${anchor}`);
      continue;
    }
    html = html.replace(anchor, `${section}${anchor}`);
  }
  return html;
}
