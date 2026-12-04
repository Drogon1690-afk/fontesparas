// Página nova (Wave S, 3 Dec 2026): /espaco-invisivel.
// Artigo escrito do zero para "espaço invisível", seguindo
// CONTENT_RULES-fontesig.md: sem travessão, parágrafos curtos,
// pt-BR simples, definições neutras e instruções em segunda pessoa.
// Mapa topical coberto: conceito Unicode, 5 caracteres comparados,
// por que o espaço comum falha, quebra de linha na bio, espaço no
// nick do Free Fire, mensagem em branco no WhatsApp, erros comuns,
// compatibilidade e acessibilidade.

const content = `<p>O <strong>espaço invisível</strong> é um caractere que ocupa um lugar no texto, mas não aparece na tela. Ele parece um espaço em branco, só que os aplicativos não apagam esse caractere como apagam o espaço comum.</p>
<p>Na prática, ele serve para três coisas: quebrar linhas na bio do Instagram, colocar espaço no nick do Free Fire e mandar mensagem em branco no WhatsApp.</p>
<p>Nos cartões acima, você copia cada tipo de caractere com um toque. O mais usado é o primeiro, o U+2800. Os outros têm usos bem específicos, e alguns quase nunca funcionam.</p>
<h2>Como Copiar o Espaço Invisível</h2>
<p>No celular, toque no botão Copiar do cartão do caractere que você quer. Ele vai para a área de transferência na hora, mesmo sem aparecer nada na tela.</p>
<p>Depois, abra o aplicativo de destino, toque no campo de texto e cole. Como o caractere é invisível, confira a colagem pelo cursor: ele anda um passo para a direita.</p>
<p>No computador, o caminho é o mesmo: clique em Copiar aqui e cole com Ctrl+V no campo desejado. Para conferir, apague uma vez e veja o cursor voltar.</p>
<h2>Por Que o Espaço Comum Não Funciona</h2>
<p>Quando você digita um espaço comum e salva, a maioria dos aplicativos limpa o texto. Eles removem espaços no começo e no fim das linhas e juntam as linhas que ficaram vazias.</p>
<p>É por isso que a sua bio perde as quebras de linha ao salvar. E é por isso que o Free Fire recusa nicks com espaço comum no meio do nome.</p>
<p>O caractere invisível engana essa limpeza porque, para o sistema, ele não é um espaço. Ele é um caractere de verdade, com um código próprio no padrão Unicode.</p>
<p>Cada aplicativo trata esse código de um jeito. Alguns aceitam sem problema, outros removem o caractere na hora de salvar. Daí a importância de escolher o tipo certo para cada lugar.</p>
<h2>Os Tipos de Caractere Invisível</h2>
<h3>U+2800: espaço em braille</h3>
<p>Este é o caractere da célula braille vazia. No braille, ele marca a ausência de pontos, e no mundo digital virou o espaço invisível padrão.</p>
<p>Ele tem largura de um caractere comum e costuma ser aceito pelo Instagram, pelo Free Fire e pelo WhatsApp. Se você só quer copiar um e resolver a sua vida, copie este.</p>
<h3>U+3164: preenchedor hangul</h3>
<p>Este caractere vem do alfabeto coreano e serve para preencher espaços vazios em textos daquele idioma. Fora da Coreia, ele ficou famoso nos nicks de jogos.</p>
<p>No Free Fire, ele funciona bem como espaço. Na bio do Instagram, ele pode aparecer mais largo que o normal em alguns celulares.</p>
<h3>U+200B: espaço de largura zero</h3>
<p>Este caractere não ocupa largura nenhuma. Ele existe para indicar onde uma linha pode quebrar em textos longos, e não para criar espaços visíveis.</p>
<p>Como ele não tem largura, quase todos os aplicativos o apagam ao salvar. Na bio e nos nicks, ele costuma falhar.</p>
<h3>U+2060: juntor de palavras</h3>
<p>Este caractere serve para grudar duas palavras, impedindo que a linha quebre entre elas. Ele também tem largura zero.</p>
<p>Alguns editores de texto respeitam o juntor, mas os aplicativos sociais costumam removê-lo. Não conte com ele para criar espaços.</p>
<h3>U+FEFF: marca de ordem de bytes</h3>
<p>Este é o mais técnico da lista. Ele nasceu para marcar o formato de arquivos de texto, e não para ser digitado por pessoas.</p>
<p>A maioria dos aplicativos apaga ou ignora o U+FEFF. Ele está aqui para completar o comparativo, não como recomendação de uso.</p>
<h2>Comparativo: Qual Caractere Usar em Cada Lugar</h2>
<p>A tabela abaixo resume o comportamento de cada caractere nos usos mais procurados. Os aplicativos mudam com o tempo, então teste no seu aparelho antes de salvar a versão final.</p>
<table>
<thead>
<tr><th>Caractere</th><th>Código</th><th>Bio do Instagram</th><th>Nick do Free Fire</th><th>WhatsApp</th><th>Legenda</th></tr>
</thead>
<tbody>
<tr><td>Espaço em braille</td><td>U+2800</td><td>Sim, quebra a linha</td><td>Sim, vira espaço</td><td>Sim, mensagem em branco</td><td>Sim</td></tr>
<tr><td>Preenchedor hangul</td><td>U+3164</td><td>Às vezes, pode ficar largo</td><td>Sim, vira espaço</td><td>Às vezes</td><td>Às vezes</td></tr>
<tr><td>Largura zero</td><td>U+200B</td><td>Não, o app apaga</td><td>Não, o jogo remove</td><td>Não, o app apaga</td><td>Não</td></tr>
<tr><td>Juntor de palavras</td><td>U+2060</td><td>Não, o app remove</td><td>Não, o jogo remove</td><td>Não, o app apaga</td><td>Às vezes</td></tr>
<tr><td>Marca de bytes</td><td>U+FEFF</td><td>Não, o app ignora</td><td>Não, o jogo remove</td><td>Não, o app apaga</td><td>Não</td></tr>
</tbody>
</table>
<h2>Como Quebrar Linhas na Bio do Instagram</h2>
<ol>
<li>Copie o caractere U+2800 no cartão acima.</li>
<li>Escreva a sua bio em um bloco de notas, com uma linha em branco onde você quer a separação.</li>
<li>Cole o caractere na linha em branco, sozinho, sem nenhum outro texto nela.</li>
<li>Copie a bio inteira e cole no campo Bio, em Editar perfil.</li>
<li>Salve e confira o perfil: as linhas agora ficam separadas.</li>
</ol>
<p>Se a preguiça bater, use o montador desta página: ele preenche as linhas vazias com o U+2800 e copia a bio pronta para você.</p>
<p>Para completar a bio, escolha uma frase na página de <a href="/frases-para-bio-do-instagram">frases para bio do Instagram</a>. Frase boa em linhas separadas é a combinação que mais funciona.</p>
<h2>Como Colocar Espaço no Nick do Free Fire</h2>
<ol>
<li>Copie o caractere U+2800 ou o U+3164 nos cartões acima.</li>
<li>Abra o Free Fire e vá até a tela de troca de nick.</li>
<li>Digite a primeira parte do nick, cole o caractere e digite a segunda parte.</li>
<li>Confira a prévia: o espaço aparece entre as partes do nome.</li>
<li>Confirme a troca só quando o nick estiver do jeito que você quer.</li>
</ol>
<p>O espaço invisível conta como um caractere no limite do nick. Se o seu nome já está no limite, talvez seja preciso encurtar uma das partes.</p>
<p>Precisa de ideias de nome? Gere versões prontas na página de <a href="/nicks-para-free-fire">nicks para Free Fire</a>, já com o espaço invisível aplicado.</p>
<h2>Como Mandar Mensagem em Branco no WhatsApp</h2>
<ol>
<li>Copie o caractere U+2800 no cartão acima.</li>
<li>Abra a conversa no WhatsApp e cole o caractere no campo de mensagem.</li>
<li>Toque em enviar: a mensagem vai em branco, sem nenhum texto visível.</li>
</ol>
<p>O truque funciona porque o WhatsApp não deixa enviar uma mensagem vazia de verdade. Com o caractere colado, a mensagem tem conteúdo, só que ninguém vê.</p>
<p>Use com bom senso: mensagem em branco é brincadeira entre amigos. Em grupos de trabalho e em conversas sérias, ela só confunde.</p>
<h2>Espaço Invisível na Legenda e nos Comentários</h2>
<p>O mesmo truque da bio funciona nas legendas. O Instagram também junta os parágrafos de uma legenda longa quando ela é publicada.</p>
<p>Para separar os blocos da legenda, deixe uma linha com o U+2800 entre eles. O texto fica respirável e muito mais fácil de ler no celular.</p>
<p>Nos comentários, o uso é outro: o caractere sozinho não cria um comentário vazio, porque o Instagram exige algum texto visível para publicar. Não conte com esse truque nos comentários.</p>
<h2>Nome Invisível: o Truque do Nick Vazio</h2>
<p>Um uso famoso do caractere é o nome invisível: um nick feito só de espaço invisível, que aparece em branco nos jogos e nos aplicativos de mensagem.</p>
<p>No WhatsApp, muita gente usa o U+2800 no nome do perfil para deixar o nome vazio. O truque costuma funcionar, porque o aplicativo aceita o caractere como conteúdo.</p>
<p>No Free Fire, o jogo pode recusar um nick feito só de caracteres invisíveis, porque ele precisa mostrar um nome nas partidas. Combine uma letra pequena ou um símbolo discreto com o espaço invisível: o efeito fica parecido e o jogo aceita.</p>
<h2>Erros Comuns com o Espaço Invisível</h2>
<ul>
<li><strong>Usar o espaço comum:</strong> ele some na hora de salvar, em qualquer aplicativo.</li>
<li><strong>Escolher o caractere errado:</strong> largura zero e juntor de palavras quase sempre são apagados. Para bio e nick, use o U+2800.</li>
<li><strong>Colar o caractere com texto na mesma linha:</strong> na bio, a linha da quebra deve ter só o caractere, sem mais nada.</li>
<li><strong>Exagerar na quantidade:</strong> vários espaços seguidos deixam a bio estranha e gastam os seus 150 caracteres.</li>
<li><strong>Não testar antes de salvar:</strong> cada aplicativo muda o comportamento nas atualizações. Salve, confira e ajuste.</li>
</ul>
<h2>Quantos Espaços Invisíveis Usar?</h2>
<p>Na bio, um caractere por linha em branco basta. Colocar vários na mesma linha não aumenta a separação, porque a altura da linha é sempre a mesma.</p>
<p>No nick, um espaço entre as partes do nome é o padrão. Dois ou três seguidos criam um buraco grande e gastam o seu limite de caracteres.</p>
<p>Na mensagem em branco do WhatsApp, um único caractere já envia a mensagem. Repetir o caractere não muda o visual para quem recebe.</p>
<p>Regra geral: o espaço invisível é tempero, não ingrediente. Use o mínimo que resolve o seu caso.</p>
<h2>Compatibilidade e Acessibilidade</h2>
<p>Os caracteres desta página fazem parte do padrão Unicode, o mesmo usado por Android e iPhone. Na prática, eles funcionam nos aparelhos atuais sem instalar nada.</p>
<p>Em aparelhos muito antigos, um caractere sem desenho pode aparecer como um quadradinho. Se isso acontecer com quem visita o seu perfil, troque o caractere pelo U+2800, que é o mais suportado.</p>
<p>Sobre leitores de tela: eles costumam ignorar o espaço invisível ou tratá-lo como uma pausa. Ele não esconde nenhuma informação importante, porque o texto ao redor continua em letras normais.</p>
<p>Resumo da página: para quase tudo, copie o U+2800. Guarde os outros tipos só para testes e casos bem específicos.</p>`;

export const faqs = [
  {
    question: 'O que é o espaço invisível?',
    answer: 'É um caractere Unicode que ocupa um lugar no texto, mas não aparece na tela. O mais conhecido é o U+2800, o espaço da célula braille vazia. Como os aplicativos não o tratam como espaço comum, ele não é apagado ao salvar.',
  },
  {
    question: 'Qual espaço invisível funciona na bio do Instagram?',
    answer: 'O U+2800. Cole o caractere sozinho na linha que você quer deixar em branco, entre os blocos da bio. Os tipos de largura zero, como o U+200B, costumam ser apagados pelo Instagram na hora de salvar.',
  },
  {
    question: 'Por que o espaço invisível some depois que eu salvo?',
    answer: 'Porque alguns aplicativos removem certos caracteres invisíveis na limpeza do texto. Isso acontece muito com o U+200B, o U+2060 e o U+FEFF. Troque pelo U+2800, que é o tipo mais aceito, e teste de novo.',
  },
  {
    question: 'Usar espaço invisível é contra as regras dos aplicativos?',
    answer: 'Não. O espaço invisível é um caractere comum do padrão Unicode, o mesmo padrão das letras e dos símbolos. Você não está instalando nada nem burlando o sistema: está apenas usando um caractere que a plataforma aceita.',
  },
  {
    question: 'O espaço invisível conta como caractere na bio?',
    answer: 'Conta. Cada caractere invisível ocupa um dos 150 caracteres da bio do Instagram e um dos caracteres do nick no Free Fire. Use só onde a separação faz diferença, para não gastar o seu limite à toa.',
  },
  {
    question: 'O espaço invisível funciona no iPhone e no Android?',
    answer: 'Funciona. Os caracteres são do padrão Unicode, que os dois sistemas entendem. Em aparelhos muito antigos, algum tipo pode aparecer como quadradinho. Nesse caso, use o U+2800, que tem o suporte mais amplo.',
  },
];

export default content;
