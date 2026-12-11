# Componentes com comportamento, lote A: diálogo, ampliação de imagem e menu suspenso

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/16-componentes-com-comportamento-lote-a
> Criada em: 2026-12-05

Issue: #16 (lote A de dois; o lote B sai em outro PR)

## Objetivo

Levar ao kit três componentes com comportamento que o portfólio ainda mantém por conta própria:

1. **Diálogo** (Modal): janela sobre a página, que prende o foco, fecha com Esc ou clique fora, devolve o foco a quem a abriu e trava a rolagem da página enquanto está aberta.
2. **Ampliação de imagem** (Lightbox): mostra várias imagens grandes sobre a página, uma por vez, com anterior, próxima e contador, e funciona só com o teclado.
3. **Menu suspenso** (DropdownMenu): um botão que abre uma lista de ações, anunciada como menu, e funciona só com o teclado.

Cada um nasce com teste escrito antes, passa na verificação automática de acessibilidade, carrega sem acessar a janela do navegador (para funcionar em sites renderizados no servidor), aparece no catálogo com interação de verdade e ganha página na wiki.

Sem eles, o portfólio não consegue usar o kit por inteiro.

## Regras

Gerais (valem para os três):

- RN-01: Nenhum componente novo traz texto padrão, em nenhum idioma. Todo texto visível e todo texto lido pelo leitor de tela (título do diálogo, rótulo do botão de fechar, texto alternativo e legenda de cada imagem, rótulos de anterior e próxima, formato do contador, nome do menu, nome de cada opção) chega por propriedade. (usuário)
- RN-02: Cada componente tem os testes escritos antes do código, vistos falhando pelo motivo certo. (issue #16)
- RN-03: Cada componente passa na verificação automática de acessibilidade do kit no uso correto. (issue #16)
- RN-04: Importar o kit não acessa a janela do navegador; o componente fechado pode ser renderizado no servidor. (issue #16)
- RN-05: Cada componente aparece no catálogo do kit com interação de verdade (abrir, usar e fechar). O código de interação do catálogo é leve, sem pesar além do necessário. (issue #16; forma decidida pelo usuário, D-01)
- RN-06: Cada componente tem página na wiki, no mesmo roteiro das páginas existentes, e entra nas listas de componentes da wiki. (issue #16)
- RN-07: O visual (cores, espaços, cantos, sombras, animação, aparência no celular) é orientado pela designer, Helena, e escrito pelo dev seguindo essa orientação, descrita em "Orientação visual" no Desenho. Usa só os tokens que já existem, por variável, classes com o prefixo `uk-`, nenhum valor solto que já tenha token e nenhuma cor nova. A Helena revisa a aparência no catálogo antes do merge. (usuário; orientação e divisão do trabalho: Helena, D-17 e D-20)
- RN-07b: O diálogo nesta entrega é só o básico: sem tamanho largo nem subtítulo, que ficam para uma issue futura. (Helena, D-17)
- RN-07c: Abrir e fechar os três componentes usa a transição curta dos botões (120 ms, com a curva padrão do kit) e não tem animação quando a pessoa pede movimento reduzido. (Helena)
- RN-08: Os componentes existentes continuam iguais, na aparência e no comportamento. (usuário)
- RN-09: Todo controle que se toca (botão de fechar, anterior, próxima, botão do menu e cada opção) tem pelo menos o alvo mínimo de toque do kit, o mesmo já usado no Button e no IconButton. (usuário, pela regra de celular da especificação; o valor vem do token de alvo mínimo de toque existente)

Diálogo (e camada em geral, que a ampliação também segue):

- RN-10: O diálogo prende o foco: enquanto aberto, o Tab e o Shift+Tab só circulam pelo que está dentro dele. (issue #16)
- RN-11: O diálogo fecha com a tecla Esc. Com o diálogo fechado, o Esc não faz nada. (issue #16)
- RN-12: Clicar fora do diálogo (no fundo) fecha o diálogo. (product-owner, Rika, D-02)
- RN-13: Enquanto o diálogo está aberto, o resto da página fica fora do alcance do teclado, do leitor de tela e do mouse. (product-owner, Rika, D-03)
- RN-14: Ao abrir, o foco vai para o título; se não houver título, vai para o primeiro elemento focável. (product-owner, Rika, D-04)
- RN-15: Ao fechar, o foco volta para o elemento que estava com o foco quando o diálogo abriu, se ele ainda estiver na página. (issue #16)
- RN-16: Enquanto o diálogo está aberto, a página atrás dele não rola. Ao fechar, a rolagem volta a ser como era antes. (issue #16)
- RN-17: Pode haver um diálogo aberto sobre outro (inclusive a ampliação sobre um diálogo). O Esc fecha só o de cima, e a rolagem só volta quando o último fechar. (product-owner, Rika, D-05)
- RN-18: Um diálogo marcado como aberto, quando renderizado no servidor, sai fechado e só aparece aberto depois que a página carrega no navegador. (product-owner, Rika, D-18)
- RN-19: O diálogo tem nome para o leitor de tela, vindo do título passado por propriedade, e um botão de fechar com rótulo passado por propriedade. (usuário, pela RN-01)

Ampliação de imagem:

- RN-20: A ampliação tem o mesmo comportamento de camada do diálogo: foco preso, Esc, clique fora, trava de rolagem, devolução do foco, empilhamento e renderização no servidor (RN-10 a RN-18). (product-owner, Rika, D-06 e D-07)
- RN-21: A ampliação mostra uma lista de imagens, uma por vez, com botões de anterior e próxima e um contador "n de m". Os rótulos dos botões e o formato do contador vêm por propriedade. (usuário, D-13)
- RN-22: Com a ampliação aberta, as setas esquerda e direita do teclado trocam para a imagem anterior e a próxima. (usuário, D-13)
- RN-22a: A navegação é circular: a próxima, a partir da última imagem, vai para a primeira, e a anterior, a partir da primeira, vai para a última. Com mais de uma imagem, os botões de anterior e próxima nunca ficam indisponíveis. (usuário)
- RN-23: Cada imagem tem texto alternativo, que é propriedade obrigatória e sem valor padrão; o texto vazio é aceito, para quem decide que a imagem é decorativa. (product-owner, Rika, D-15)
- RN-24: Ao trocar de imagem, o leitor de tela é avisado da nova imagem. (usuário)
- RN-25: A ampliação tem nome para o leitor de tela e botão de fechar com rótulo, ambos por propriedade. (usuário, pela RN-01)
- RN-26: A ampliação é só a camada ampliada, aberta por quem usa o kit; não inclui a miniatura que a abre. (recomendação do product-owner, Rika, confirmada pelo usuário, D-19)
- RN-27: Quando uma imagem não carrega, a ampliação não mostra reserva; isso é assunto da issue #15. (recomendação do product-owner, Rika, confirmada pelo usuário, D-14)

Menu suspenso:

- RN-28: O menu suspenso se chama DropdownMenu, é uma lista de ações e é anunciado como menu ao leitor de tela, com cada opção anunciada como item de menu. (usuário, D-09 e D-16)
- RN-29: O botão que abre o menu mostra texto ou ícone, conforme propriedade, sem texto padrão; tem nome para o leitor de tela passado por propriedade e informa se o menu está aberto ou fechado. (usuário, D-16, e RN-01)
- RN-30: Com o menu aberto, as setas para cima e para baixo andam entre as opções. O Tab sai do menu. As teclas Home e End, que vão para a primeira e a última opção, são opcionais. (product-owner, Rika, D-10)
- RN-31: O menu fecha quando perde o foco: Tab para fora ou clique fora. (product-owner, Rika, D-08)
- RN-32: Ao escolher uma opção, o menu fecha e o foco volta ao botão. (product-owner, Rika, D-11)
- RN-33: O Esc fecha o menu e devolve o foco ao botão. (product-owner, Rika, D-12)
- RN-34: O menu não trava a rolagem da página. (proposta desta especificação, pelo comportamento de menus comuns; aprovada pelo usuário com a especificação)

## Critérios de aceite

Gerais:

- CA-01: QUANDO quem usa o kit tenta usar um dos três componentes sem um texto obrigatório (por exemplo, sem o título do diálogo, sem o rótulo do botão de fechar, sem o texto alternativo de uma imagem ou sem o nome do menu) ENTÃO o projeto dele DEVE dar erro na checagem de tipos. (RN-01, RN-23)
- CA-02: QUANDO um dos três componentes é mostrado ENTÃO o sistema NÃO DEVE mostrar nem anunciar nenhum texto escrito pelo kit; só o que quem usa passou. (RN-01)
- CA-03: QUANDO cada componente é usado do jeito certo, aberto e fechado ENTÃO a verificação automática de acessibilidade NÃO DEVE acusar violação. (RN-03)
- CA-04: QUANDO o kit é importado num ambiente sem janela de navegador (como um servidor) ENTÃO a importação DEVE funcionar sem erro, e cada um dos três componentes, fechado, DEVE ser renderizado sem erro. (RN-04)
- CA-05: QUANDO alguém abre o catálogo ENTÃO DEVE encontrar os três componentes, cada um com o nome e um exemplo que de fato abre, funciona pelo mouse e pelo teclado e fecha. (RN-05)
- CA-06: QUANDO alguém abre o catálogo num computador ENTÃO o que já existia (tokens, ícones, troca de tema e o que mais houver) DEVE aparecer e funcionar como antes. (RN-08)
- CA-07: QUANDO alguém lê a wiki ENTÃO DEVE encontrar uma página para cada componente novo, com quando usar, propriedades, exemplo, aparência e acessibilidade, e os três nas listas de componentes. (RN-06)
- CA-08: QUANDO cada componente é aberto num celular (tela estreita, toque) ENTÃO ele DEVE caber na tela sem rolagem lateral, e o botão de fechar, os botões de anterior e próxima, o botão do menu e cada opção DEVEM ter pelo menos o alvo mínimo de toque do kit (2,75rem) de altura, e também de largura nos botões só de ícone. Os botões de ícone reaproveitam o IconButton, sem regra nova de tamanho. (RN-07, RN-09; Helena)
- CA-08b: QUANDO o diálogo é aberto num celular ENTÃO ele DEVE ocupar a largura da tela menos o espaço `space-4` de cada lado, e QUANDO o conteúdo passa da altura da tela ENTÃO o diálogo DEVE rolar por dentro, sem a página atrás rolar. (RN-07, RN-16; Helena)
- CA-08c: QUANDO o diálogo, a ampliação ou o menu abre ou fecha ENTÃO a transição DEVE durar 120 ms com a curva padrão do kit; QUANDO a pessoa pede movimento reduzido ENTÃO NÃO DEVE haver animação. (RN-07c)
- CA-08d: QUANDO os componentes aparecem em tema claro e escuro ENTÃO DEVEM usar só as cores do kit (fundo do overlay, fundo elevado, borda sutil, anel de foco), sem cor nova. (RN-07)
- CA-09: QUANDO a suíte completa roda depois da entrega ENTÃO os testes dos componentes existentes DEVEM passar sem alteração. (RN-08)

Diálogo:

- CA-10: QUANDO o diálogo está fechado ENTÃO o sistema NÃO DEVE mostrar nada dele na tela nem para o leitor de tela. (RN-19)
- CA-11: QUANDO o diálogo abre ENTÃO o leitor de tela DEVE anunciá-lo como diálogo, com o título passado como nome, e o resto da página NÃO DEVE receber foco, clique nem ser alcançado pelo leitor de tela enquanto ele está aberto; ao fechar, o resto da página DEVE voltar ao normal. (RN-13, RN-19)
- CA-12: QUANDO o foco está no último elemento focável do diálogo e a pessoa aperta Tab ENTÃO o foco DEVE ir para o primeiro elemento focável do diálogo; QUANDO está no primeiro e aperta Shift+Tab ENTÃO DEVE ir para o último. (RN-10)
- CA-13: QUANDO o diálogo não tem nenhum elemento focável além do botão de fechar e a pessoa aperta Tab ou Shift+Tab ENTÃO o foco DEVE continuar dentro do diálogo. (RN-10)
- CA-14: QUANDO o diálogo está aberto e a pessoa aperta Esc ENTÃO o sistema DEVE pedir o fechamento a quem usa o kit (avisando pela ação de fechar), uma vez; QUANDO o diálogo está fechado e a pessoa aperta Esc ENTÃO o sistema NÃO DEVE pedir o fechamento. (RN-11)
- CA-15: QUANDO a pessoa clica ou aciona pelo teclado o botão de fechar ENTÃO o sistema DEVE pedir o fechamento a quem usa o kit. (RN-19)
- CA-16: QUANDO a pessoa clica no fundo, fora da caixa do diálogo, ENTÃO o sistema DEVE pedir o fechamento; QUANDO clica dentro da caixa ENTÃO NÃO DEVE. (RN-12)
- CA-17: QUANDO a pessoa aperta o botão do mouse dentro da caixa e solta fora (por exemplo, ao selecionar texto) ENTÃO o sistema NÃO DEVE pedir o fechamento. (RN-12; proposta desta especificação, igual ao portfólio, aprovada pelo usuário com a especificação)
- CA-18: QUANDO o diálogo fecha ENTÃO o foco DEVE voltar ao elemento que o tinha antes de ele abrir; QUANDO esse elemento já saiu da página ENTÃO o sistema NÃO DEVE dar erro. (RN-15)
- CA-19: QUANDO o diálogo abre ENTÃO a página atrás NÃO DEVE rolar; QUANDO ele fecha ENTÃO a rolagem DEVE voltar ao estado de antes. (RN-16)
- CA-20: QUANDO o diálogo sai da tela sem passar pelo fechamento (por exemplo, a tela de quem usa o kit some) ENTÃO a rolagem e o resto da página DEVEM voltar ao normal e nenhum atalho de teclado do diálogo DEVE continuar ativo. (RN-11, RN-13, RN-16)
- CA-21: QUANDO o diálogo abre ENTÃO o foco DEVE ir para o título. (RN-14)
- CA-22: QUANDO há um diálogo aberto sobre outro e a pessoa aperta Esc ENTÃO só o de cima DEVE pedir o fechamento; QUANDO o de cima fecha ENTÃO a página DEVE continuar sem rolar e o foco DEVE voltar para dentro do de baixo; só QUANDO o último fecha a rolagem DEVE voltar. (RN-17)
- CA-23: QUANDO o diálogo marcado como aberto é renderizado no servidor ENTÃO o resultado NÃO DEVE conter o diálogo; QUANDO a página carrega no navegador ENTÃO o diálogo DEVE aparecer aberto, com o foco e a trava de rolagem. (RN-18)

Ampliação de imagem:

- CA-24: QUANDO a ampliação está fechada ENTÃO o sistema NÃO DEVE mostrar nada dela. (RN-25)
- CA-25: QUANDO a ampliação abre ENTÃO o leitor de tela DEVE anunciá-la com o nome passado por propriedade, e a imagem atual DEVE ter o texto alternativo dela. (RN-23, RN-25)
- CA-26: QUANDO uma imagem tem texto alternativo vazio ENTÃO a imagem DEVE ser tratada como decorativa, sem erro. (RN-23)
- CA-27: QUANDO a imagem atual tem legenda ENTÃO ela DEVE aparecer junto da imagem; sem legenda, nada é mostrado no lugar. (RN-21)
- CA-28: QUANDO a ampliação tem várias imagens ENTÃO DEVE mostrar o botão de anterior, o de próxima e o contador, com os rótulos e o formato vindos por propriedade (por exemplo, "2 de 5"). (RN-21)
- CA-29: QUANDO a pessoa aciona o botão de próxima, por clique ou teclado, ou aperta a seta para a direita ENTÃO a ampliação DEVE pedir a troca para a imagem seguinte; QUANDO aciona o de anterior ou aperta a seta para a esquerda ENTÃO DEVE pedir a troca para a imagem anterior. (RN-21, RN-22)
- CA-30: QUANDO a imagem atual é a última e a pessoa aciona a próxima ou aperta a seta para a direita ENTÃO a ampliação DEVE pedir a troca para a primeira; QUANDO é a primeira e a pessoa aciona a anterior ou aperta a seta para a esquerda ENTÃO DEVE pedir a troca para a última. (RN-21, RN-22a; usuário)
- CA-31: QUANDO a ampliação tem mais de uma imagem ENTÃO os botões de anterior e próxima NUNCA DEVEM aparecer indisponíveis, em nenhuma posição. (RN-22a; usuário)
- CA-32: QUANDO a ampliação tem uma imagem só ENTÃO NÃO DEVE mostrar os botões de anterior e próxima nem o contador, e as setas não fazem nada. (RN-21; Helena)
- CA-33: QUANDO a ampliação é aberta com a lista de imagens vazia ENTÃO o sistema DEVE se comportar como fechado: não mostra nada, não trava a rolagem e não mexe no foco. (RN-21; proposta desta especificação, aprovada pelo usuário com a especificação)
- CA-34: QUANDO a imagem atual pedida não existe na lista (número fora dela) ENTÃO a ampliação DEVE mostrar a imagem válida mais próxima (a primeira ou a última). (RN-21; proposta desta especificação, aprovada pelo usuário com a especificação)
- CA-35: QUANDO a imagem atual muda ENTÃO o leitor de tela DEVE ser avisado, de forma educada (sem interromper), com o contador e a legenda da nova imagem, quando existirem. (RN-24; forma do aviso: proposta desta especificação, aprovada pelo usuário com a especificação)
- CA-36: QUANDO a ampliação está aberta e a pessoa usa só o teclado ENTÃO DEVE conseguir chegar com Tab ao botão de fechar e aos de anterior e próxima e acioná-los com Enter ou Espaço, e o foco DEVE ficar dentro da ampliação enquanto ela estiver aberta. (RN-10, RN-20)
- CA-37: QUANDO a ampliação abre ENTÃO o foco DEVE ir para o primeiro elemento focável dela, já que ela não tem título visível. (RN-14, RN-20)
- CA-38: QUANDO a ampliação está aberta e a pessoa aperta Esc ou clica no fundo, fora da imagem e dos controles, ENTÃO o sistema DEVE pedir o fechamento; QUANDO fecha ENTÃO o foco DEVE voltar ao elemento que o tinha antes, a rolagem DEVE voltar e o resto da página DEVE voltar ao normal. (RN-11, RN-12, RN-13, RN-15, RN-16, RN-20)
- CA-39: QUANDO a ampliação está aberta ENTÃO a página atrás NÃO DEVE rolar e o resto da página NÃO DEVE receber foco, clique nem ser alcançado pelo leitor de tela. (RN-13, RN-16, RN-20)
- CA-40: QUANDO a ampliação está aberta sobre um diálogo e a pessoa aperta Esc ENTÃO só a ampliação DEVE pedir o fechamento, e o diálogo continua aberto. (RN-17, RN-20)
- CA-41: QUANDO a ampliação marcada como aberta é renderizada no servidor ENTÃO o resultado NÃO DEVE conter a ampliação; ela aparece aberta depois que a página carrega no navegador. (RN-18, RN-20)

Menu suspenso:

- CA-42: QUANDO o menu está fechado ENTÃO o botão DEVE informar ao leitor de tela que está fechado, e as opções NÃO DEVEM estar visíveis nem ao alcance do Tab. (RN-29)
- CA-43: QUANDO o botão recebe um ícone ENTÃO DEVE mostrar só o ícone, com o nome passado por propriedade como nome para o leitor de tela; QUANDO não recebe ícone ENTÃO DEVE mostrar o nome como texto. (RN-29; forma da propriedade: proposta desta especificação, aprovada pelo usuário com a especificação)
- CA-44: QUANDO a pessoa aciona o botão com clique, Enter ou Espaço ENTÃO o menu DEVE abrir, o botão DEVE informar que está aberto, o leitor de tela DEVE anunciar um menu com os itens, e o foco DEVE ir para a primeira opção; acionando o botão de novo com o menu aberto, ele DEVE fechar. (RN-28, RN-29, RN-30; foco na primeira opção ao abrir: proposta desta especificação, pelo padrão de menus, aprovada pelo usuário com a especificação)
- CA-45: QUANDO o menu está aberto e a pessoa aperta seta para baixo ou para cima ENTÃO o foco DEVE ir para a opção seguinte ou anterior; da última, a seta para baixo DEVE ir para a primeira, e da primeira, a seta para cima DEVE ir para a última. (RN-30; volta nas pontas: proposta desta especificação, pelo padrão de menus, aprovada pelo usuário com a especificação)
- CA-46: QUANDO o menu está aberto e a pessoa aperta Home ou End ENTÃO o foco DEVE ir para a primeira ou a última opção. Opcional: só vale se for implementado, e então com teste. (RN-30)
- CA-47: QUANDO a pessoa escolhe uma opção, por clique, Enter ou Espaço, ENTÃO o sistema DEVE avisar quem usa o kit qual opção foi escolhida, o menu DEVE fechar e o foco DEVE voltar ao botão. (RN-32)
- CA-48: QUANDO o menu está aberto e a pessoa aperta Esc ENTÃO o menu DEVE fechar e o foco DEVE voltar ao botão. (RN-33)
- CA-49: QUANDO o menu está aberto e a pessoa aperta Tab ou clica fora dele ENTÃO o menu DEVE fechar, sem escolher nenhuma opção, e o foco DEVE seguir para onde a pessoa mandou. (RN-30, RN-31)
- CA-50: QUANDO o menu está aberto dentro de um diálogo e a pessoa aperta Esc ENTÃO só o menu DEVE fechar, e o diálogo continua aberto. (RN-17, RN-33; proposta desta especificação, pela mesma lógica do Esc que fecha só o de cima, aprovada pelo usuário com a especificação)
- CA-51: QUANDO o menu está aberto ENTÃO a página atrás DEVE continuar rolando normalmente. (RN-34)

## Critérios de sucesso

- Os três componentes estão exportados pelo kit, com tipos, e o portfólio consegue trocar os seus por eles sem perder comportamento descrito nos critérios.
- Cada componente tem testes escritos antes, vistos falhando, cobrindo caminho feliz, limites e erros.
- A verificação automática de acessibilidade passa nos três.
- A importação e a renderização do componente fechado funcionam sem janela de navegador.
- Os três aparecem no catálogo com interação de verdade e na wiki (só no clone local, sem envio antes do merge).
- Typecheck, suíte completa e build passam ao fim de cada fase, sem teste existente alterado.

## Fora do escopo

- Lote B da issue #16: entrada ao rolar, seção com título, alternador entre esqueleto, erro e dados, e cartão de estado. Saem em outro PR.
- Componentes da issue #15 e o módulo de Markdown da issue #17.
- Detalhes visuais que a issue não define: a orientação é da Helena (RN-07).
- Reserva quando a imagem da ampliação não carrega: fica com a #15 (RN-27, confirmado pelo usuário).
- Miniatura que abre a ampliação: quem usa o kit faz (RN-26, confirmado pelo usuário).
- Tamanho largo e subtítulo do diálogo: ficam para uma issue futura (Helena, D-17).
- Envio (push) da wiki: só depois do merge, com autorização do usuário.
- Mudanças nos componentes existentes.

## Desenho

### Como as partes se encaixam

- **Comportamento de camada**: uma peça interna, usada pelo diálogo e pela ampliação. Ela cuida de prender o foco, ouvir o Esc, tirar o resto da página do alcance, devolver o foco ao fechar, travar a rolagem e manter a pilha de camadas abertas (só a de cima responde ao Esc; a trava e o resto da página só voltam quando a última fecha). Só age no navegador, depois que o componente aparece na tela, nunca na importação.
- **Diálogo** e **ampliação de imagem**: só existem na tela quando abertos e depois que a página carregou no navegador (RN-18). São colocados no fim da página, fora da árvore de quem usa o kit, para ficarem por cima de tudo. Fechados, ou no servidor, não desenham nada.
- **Resto da página fora do alcance** (RN-13): os outros filhos diretos do corpo da página ficam inertes enquanto a camada está aberta, e voltam exatamente ao estado de antes ao fechar (inclusive os que já estavam inertes). Com camadas empilhadas, a de baixo também fica inerte. Forma técnica: proposta, aprovada pelo usuário com a especificação.
- **Menu suspenso**: fica no lugar onde é usado, não sobe para o fim da página, não trava a rolagem e não usa a peça de camada; usa o mesmo cuidado de só ouvir eventos enquanto aberto. O Esc dentro do menu não chega à camada de baixo.
- **Abrir e fechar é controlado por quem usa o kit** (proposta desta especificação, igual ao portfólio): o diálogo e a ampliação recebem se estão abertos e uma ação de fechar; Esc, clique fora e botão de fechar só chamam essa ação. O menu guarda o próprio estado de aberto.
- **Imagem atual da ampliação controlada por quem usa o kit** (proposta desta especificação, igual ao portfólio): a ampliação recebe o número da imagem atual e uma ação de troca; botões e setas só pedem a troca. Assim quem usa o kit pode abrir já na imagem clicada.
- **Trava de rolagem**: feita com uma classe com prefixo `uk-` no corpo da página e uma regra no CSS do kit, para poder ser conferida no teste. É regra funcional e não espera a orientação visual da Helena.
- **Visual**: classes `uk-modal...`, `uk-lightbox...` e `uk-dropdown-menu...` (nomes finais com a Helena) no CSS único do kit, usando só tokens existentes.
- **Catálogo interativo** (D-01): o catálogo continua uma página estática; ganha só um pequeno código de interação, gerado com o Vite (que já está no projeto), que monta os três exemplos no navegador. O restante do catálogo não muda, e o código do catálogo não entra no pacote publicado.

### Alvo mínimo de toque

O kit já tem o token `hit-min` (2,75rem, "Alvo mínimo de toque"), usado pelo Button (altura mínima) e pelo IconButton (largura e altura). Os testes de estilo `buttonMotion` e `iconButtonMotion` conferem isso lendo o CSS. O botão de fechar e os de anterior e próxima reaproveitam o IconButton, então já herdam o alvo, sem regra nova de tamanho. O botão do menu reaproveita o Button ou o IconButton. As opções do menu precisam de regra nova com altura mínima `var(--hit-min)`, conferida por um teste de estilo no mesmo formato. A ausência de rolagem lateral no celular é conferida no catálogo, em largura de celular (por exemplo, 360 pixels), pelo QA, e a aparência é revisada pela Helena antes do merge.

### Orientação visual (Helena, 2026-12-05)

Todos os tokens e ícones abaixo foram conferidos e existem no kit: `space-4`, `space-6`, `radius`, `shadow-modal`, `bg-raised`, `border-subtle`, `overlay` (nos dois temas), `font-heading`, `font-size-h3` e `line-height-h3` (estilo `h3`), `text-body`, `bg-placeholder`, `focus-ring`, `hit-min`, `ease` e `dur-fast` (120 ms, que já vira 0 com movimento reduzido); ícones `close`, `chevronLeft`, `chevronRight` e `chevronDown`. Nenhum falta.

Diálogo:

- Aberto, o fundo `overlay` cobre a tela e a caixa fica centralizada.
- Caixa: largura `min(32rem, 100% - 2 * var(--space-4))`, cantos `radius`, sombra `shadow-modal`, fundo `bg-raised`, borda `border-subtle`, espaço interno `space-6`.
- Título em `font-heading`, no tamanho e na altura de linha do `h3`.
- Fechar: IconButton com o ícone `close` no canto superior direito.
- Celular: largura da tela menos `space-4` de cada lado; se passar da altura, rola por dentro.

Ampliação de imagem:

- Fundo `overlay` com a imagem centralizada, no máximo 90% da altura da tela, inteira e sem corte (`object-fit: contain`).
- Anterior e próxima: IconButton com `chevronLeft` e `chevronRight`, nas laterais.
- Contador "n de m" embaixo, em `text-body`, sobre uma faixa `bg-raised`.
- Com uma imagem só, sem botões e sem contador.

Menu (DropdownMenu):

- Botão com o ícone `chevronDown`. Conciliação com D-16 (proposta aprovada pelo usuário com a especificação): sem ícone próprio, o botão mostra o texto com o `chevronDown` no fim; com ícone próprio, mostra só esse ícone.
- Aberto: painel abaixo do botão, com fundo `bg-raised`, borda `border-subtle`, cantos `radius` e sombra `shadow-modal`.
- Opção com altura mínima `hit-min`, hover com fundo `bg-placeholder` (só onde há ponteiro, no formato que os testes de hover do kit exigem) e anel de foco `focus-ring`.

Movimento: abrir e fechar com `dur-fast` e `ease`, sem animação com movimento reduzido.

Valores que não são token: `32rem` e `90%` vêm da própria orientação da Helena e não têm token equivalente; os testes de estilo do kit só recusam valor fixo que já tem token.

Catálogo: cada componente tem um botão que o abre de verdade, com Esc e foco funcionando.

### Contratos (proposta, nomes finais na implementação)

Diálogo:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `open` | sim | Se está aberto |
| `onClose` | sim | Chamada no Esc, no clique fora e no botão de fechar |
| `title` | sim | Título visível, nome do diálogo para o leitor de tela e alvo do foco ao abrir |
| `closeLabel` | sim | Rótulo do botão de fechar (vai para o IconButton existente) |
| `children` | sim | Conteúdo |
| `footer` | não | Área de ações no rodapé |

Ampliação de imagem:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `open` | sim | Se está aberta |
| `onClose` | sim | Chamada no Esc, no clique fora e no botão de fechar |
| `images` | sim | Lista de imagens, cada uma com `src` (obrigatório), `alt` (obrigatório, pode ser vazio) e `caption` (opcional) |
| `index` | sim | Número da imagem atual, a partir de zero |
| `onIndexChange` | sim | Chamada com o novo número quando a pessoa pede anterior ou próxima |
| `label` | sim | Nome da ampliação para o leitor de tela |
| `closeLabel` | sim | Rótulo do botão de fechar |
| `previousLabel` | sim | Rótulo do botão de anterior |
| `nextLabel` | sim | Rótulo do botão de próxima |
| `counterLabel` | sim | Função que recebe a posição atual (a partir de 1) e o total e devolve o texto do contador, por exemplo "2 de 5" |

Menu suspenso (DropdownMenu):

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `label` | sim | Nome do botão para o leitor de tela; sem ícone, também é o texto visível |
| `icon` | não | Ícone do kit; com ele, o botão mostra só o ícone |
| `items` | sim | Lista de opções, cada uma com `id` e `label` (texto da opção) |
| `onSelect` | sim | Chamada com o `id` da opção escolhida |

### Verificação sem janela de navegador

O `node --test` do projeto só lê arquivos `.ts` e o Node não carrega `.tsx` sozinho; o cabeçalho de ambiente do Vitest é um comentário, que as regras proíbem. O teste de servidor usa uma destas duas saídas, à escolha do dev, registrada no relato da tarefa:

- um teste `node:test` que carrega o kit pelo `runnerImport` do Vite, como o gerador do catálogo já faz, e renderiza os componentes com a renderização de servidor do React; ou
- um projeto separado do Vitest, com ambiente `node`, declarado na configuração do Vitest.

Em qualquer saída, o teste confere que não existe janela global antes de importar, e que o diálogo e a ampliação marcados como abertos saem vazios no servidor (RN-18).

## Plano de execução

Um único dev (Tiago) e arquivos compartilhados entre os componentes (exportações do kit e CSS único), por isso as tarefas de código são sequenciais e nenhuma é `[P]` entre si. A wiki, que é outro repositório, descreve o que foi entregue e por isso fica no fim. Nenhuma tarefa mexe em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`).

Cada tarefa de código é um commit, com o teste escrito primeiro e visto falhando: `Feat :sparkles: [#16] ...` (teste e código juntos) ou `Test :test_tube: [#16] ...` (só teste). Wiki: `Docs :bulb: [#16] ...`, commit local no clone, sem push.

**Trabalho em paralelo com a issue #15.** Outra dev mexe, em outra worktree, nos mesmos arquivos compartilhados: exportações do kit, CSS dos componentes, catálogo e wiki. Nesses arquivos, só acrescente linhas, no fim do bloco correspondente, sem reorganizar, reordenar nem reformatar o que já existe. A branch que ficar pronta por último atualiza a branch com a `main` (mesclagem, resolvendo conflitos só somando as linhas das duas) antes de abrir o PR, e roda o gate de fase de novo. Na wiki, o clone é o mesmo: `git pull --rebase` antes de editar, commit só com os arquivos tocados, e a contagem de componentes nas páginas de visão geral é corrigida por quem commitar por último.

**Visual.** A Helena orienta e revisa a aparência no catálogo antes do merge; o Tiago escreve o CSS seguindo a orientação registrada no Desenho (D-20, aprovada). As tarefas de visual (T4, T7 e T11) ficam juntas numa fase própria, depois dos três componentes funcionando e antes do catálogo; a orientação já está em mãos. A trava de rolagem (T3) e o alvo de toque das opções do menu (T8) são regras funcionais.

- Fase 1 (sequencial, diálogo funcionando): T1 → T2 → T3
  - Gate de fase: `npx tsc`, `npm test` (testes Node e Vitest) e `npm run build`.
- Fase 2 (sequencial, ampliação funcionando): T5 → T5b → T6
  - Gate de fase: o mesmo.
- Fase 3 (sequencial, menu funcionando): T8 → T9 → T10
  - Gate de fase: o mesmo.
- Fase 4 (sequencial, visual, pela orientação da Helena no Desenho): T4 → T7 → T11
  - Gate de fase: o mesmo.
- Fase 5 (sequencial, catálogo): T12 → T13 → T13b
  - Gate de fase: o mesmo, mais `npm run catalog` e abrir o catálogo gerado em tela de computador e de celular, usando os três exemplos pelo mouse e pelo teclado.
- Fase 6 (wiki): T14
  - Gate de fase: releitura das páginas e `git show --stat HEAD` no clone.
- Fase 7: T15 (gate final, antes do reviewer).

O projeto não tem linter, formatador nem CI em `.github/workflows`; lint e formatação não se aplicam. A checagem de tipos é rápida e fica no gate de cada tarefa de código.

## Tarefas

### T1 Diálogo: estrutura, nome, botão de fechar e clique fora

- **O quê:** criar o diálogo que, aberto, aparece no fim da página como diálogo modal, com o título como nome, o botão de fechar com rótulo vindo por propriedade, o conteúdo e o fechamento pelo clique no fundo; fechado, não desenha nada.
- **Onde:** `src/components/Modal.tsx`, `src/components/test/Modal.test.tsx` e uma linha nova no fim das exportações de componentes em `src/index.ts`.
- **Dev:** Tiago
- **Depende de:** nada
- **Reaproveita:** `IconButton` com o ícone `close` para o botão de fechar, `runAxe` e o padrão de testes de `IconButton.test.tsx` (inclusive o bloco de `expectTypeOf`).
- **Atende:** RN-01, RN-03, RN-12, RN-19; CA-01, CA-02, CA-03 (diálogo), CA-10, CA-15, CA-16, CA-17
- **Pronto quando:**
  - Fechado: nada na página. Aberto: `role="dialog"`, `aria-modal="true"`, nome vindo do título, botão de fechar com o rótulo passado, conteúdo e rodapé opcional.
  - O botão de fechar chama `onClose` por clique e por teclado.
  - Clique no fundo chama `onClose`; clique dentro da caixa não; apertar dentro e soltar fora não.
  - Checagem de tipos recusa diálogo sem `title`, sem `closeLabel`, sem `open` ou sem `onClose`.
  - Nenhum texto escrito pelo kit aparece no diálogo.
  - `runAxe` sem violação no diálogo aberto.
  - Nenhum acesso à janela ou ao documento fora de efeitos.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library). Deve falhar primeiro: "aberto, aparece como diálogo com o título como nome".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit 951aa86. Gate verde no fecho da fase 1 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T2 Diálogo: foco preso, Esc, foco inicial, devolução do foco e resto da página fora do alcance

- **O quê:** criar a peça de comportamento de camada e usá-la no diálogo: prender o Tab e o Shift+Tab, chamar `onClose` no Esc só da camada de cima, focar o título ao abrir, devolver o foco ao fechar e deixar o resto da página inerte enquanto aberto.
- **Onde:** `src/components/Modal.tsx`, a peça de comportamento de camada em `src/components/layer/` (nome a critério do dev) e `src/components/test/Modal.test.tsx`.
- **Dev:** Tiago
- **Depende de:** T1
- **Reaproveita:** como referência de comportamento atual, o comportamento de camada do portfólio (foco preso, Esc, devolução do foco), sem copiar o que é só do portfólio, como travar a raiz da aplicação pelo identificador.
- **Atende:** RN-10, RN-11, RN-13, RN-14, RN-15, RN-17; CA-11, CA-12, CA-13, CA-14, CA-18, CA-20 (atalhos e resto da página), CA-21, CA-22 (Esc e foco)
- **Pronto quando:**
  - Tab no último focável vai ao primeiro; Shift+Tab no primeiro vai ao último; sem outros focáveis, o foco fica dentro.
  - Esc com o diálogo aberto chama `onClose` uma vez; Esc com o diálogo fechado não chama `onClose` (teste próprio).
  - Ao abrir, o foco vai para o título; sem título (caso da ampliação), para o primeiro focável.
  - Ao fechar, o foco volta ao elemento de antes; se ele saiu da página, nada quebra.
  - Aberto: os outros filhos diretos do corpo da página ficam inertes; ao fechar ou sair da tela, voltam ao estado de antes, inclusive os que já eram inertes (cobre CA-11).
  - Com dois diálogos abertos, o Esc chama só o `onClose` do de cima; ao fechar o de cima, o foco volta para dentro do de baixo.
  - Ao sair da tela sem fechar, o Esc deixa de ser ouvido.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "Tab no último elemento do diálogo leva ao primeiro".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit 3aa43a4. Gate verde no fecho da fase 1 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T3 Diálogo: trava de rolagem, abertura depois do carregamento e carregamento sem janela

- **O quê:** travar a rolagem da página enquanto há camada aberta (com a contagem das empilhadas), fazer o diálogo aberto só aparecer depois que a página carrega no navegador, e criar o teste que importa o kit e renderiza o diálogo no servidor sem janela de navegador.
- **Onde:** a peça de comportamento de camada de T2, uma regra nova no fim de `src/styles/components.css` só para a classe de trava (com prefixo `uk-`), `src/components/Modal.tsx`, `src/components/test/Modal.test.tsx` e o teste de servidor (em `scripts/test/` ou `src/**/test/`, conforme a saída escolhida no Desenho).
- **Dev:** Tiago
- **Depende de:** T2
- **Reaproveita:** o `runnerImport` usado em `scripts/buildCatalog.ts` e `renderToString` ou `renderToStaticMarkup` de `react-dom/server`, já usado em `src/catalog/buildIconSamples.tsx`.
- **Atende:** RN-04, RN-16, RN-17, RN-18; CA-04 (diálogo), CA-19, CA-20 (rolagem), CA-22 (rolagem), CA-23
- **Pronto quando:**
  - Aberto: o corpo da página recebe a classe de trava; fechado ou fora da tela: a classe sai e o estado anterior volta.
  - Com dois diálogos abertos, fechar o de cima mantém a trava; fechar o último a tira.
  - O teste de servidor confirma que não há janela global, importa o kit e renderiza o diálogo fechado e o marcado como aberto, os dois sem erro e sem o diálogo no resultado.
  - No navegador, o diálogo marcado como aberto desde o início aparece aberto, com foco e trava.
  - A trava é regra funcional, separada do visual de T4; as checagens de estilo existentes passam (prefixo `uk-`, uso de tokens).
  - Gate verde.
- **Teste:** unitário e de servidor. Deve falhar primeiro: "aberto, a página não rola" (hoje a classe não existe).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit 563abad. Gate verde no fecho da fase 1 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T5 Ampliação de imagem: estrutura, imagem atual e fechar

- **O quê:** criar a ampliação que, aberta, aparece no fim da página com nome, a imagem atual da lista com seu texto alternativo, a legenda opcional e o botão de fechar, todos os textos por propriedade; fechada, ou com a lista vazia, não desenha nada.
- **Onde:** `src/components/Lightbox.tsx`, `src/components/test/Lightbox.test.tsx` e uma linha nova no fim das exportações em `src/index.ts`.
- **Dev:** Tiago
- **Depende de:** T3
- **Reaproveita:** `IconButton` com `close`, `runAxe` e o padrão de testes do diálogo.
- **Atende:** RN-01, RN-03, RN-23, RN-25, RN-26; CA-01, CA-02, CA-03 (ampliação), CA-24, CA-25, CA-26, CA-27, CA-33, CA-34
- **Pronto quando:**
  - Fechada: nada. Aberta: nome por propriedade, imagem atual com o `alt` dela (inclusive vazio), legenda só quando a imagem tem, botão de fechar que chama `onClose`.
  - Lista vazia: nada na página, como fechada.
  - Número de imagem fora da lista: mostra a primeira ou a última, a mais próxima.
  - Checagem de tipos recusa sem `label`, `closeLabel`, `previousLabel`, `nextLabel`, `counterLabel`, `images`, `index`, `onIndexChange`, e imagem sem `src` ou sem `alt`.
  - `runAxe` sem violação aberta.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "aberta, mostra a imagem atual com o texto alternativo dela".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit 28d40ce. Gate verde no fecho da fase 2 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T5b Ampliação de imagem: anterior, próxima, setas, contador e aviso da troca

- **O quê:** acrescentar os botões de anterior e próxima, as setas esquerda e direita, o contador por propriedade, os limites na primeira e na última imagem e o aviso educado ao leitor de tela quando a imagem muda.
- **Onde:** `src/components/Lightbox.tsx` e `src/components/test/Lightbox.test.tsx`.
- **Dev:** Tiago
- **Depende de:** T5
- **Reaproveita:** `IconButton` com os ícones `chevronLeft` e `chevronRight`, que já existem no kit e a navegação circular do portfólio como referência.
- **Atende:** RN-21, RN-22, RN-22a, RN-24; CA-28, CA-29, CA-30, CA-31, CA-32, CA-35
- **Pronto quando:**
  - Com várias imagens: botões de anterior e próxima com os rótulos passados e o contador com o texto devolvido por `counterLabel` (posição a partir de 1 e total).
  - Próxima e seta para a direita chamam `onIndexChange` com o número seguinte; anterior e seta para a esquerda, com o anterior.
  - Navegação circular: na última imagem, próxima e seta para a direita chamam `onIndexChange` com 0; na primeira, anterior e seta para a esquerda chamam com o número da última. Testes de limite cobrem as duas pontas e conferem que os botões nunca ficam indisponíveis com mais de uma imagem.
  - Com uma imagem só: sem anterior, próxima e contador; setas sem efeito.
  - A troca de imagem atualiza uma região de aviso educado com o contador e a legenda da nova imagem.
  - As setas só agem com a ampliação aberta.
  - `runAxe` sem violação na primeira, numa do meio e na última imagem.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "seta para a direita pede a próxima imagem".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit 726ae09. Gate verde no fecho da fase 2 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T6 Ampliação de imagem: comportamento de camada e carregamento sem janela

- **O quê:** ligar a ampliação à peça de comportamento de camada (foco preso, foco inicial no primeiro focável, Esc, clique fora, resto da página inerte, trava de rolagem, devolução do foco, empilhamento sobre o diálogo, abertura depois do carregamento) e incluí-la no teste de servidor.
- **Onde:** `src/components/Lightbox.tsx`, `src/components/test/Lightbox.test.tsx` e o teste de servidor de T3.
- **Dev:** Tiago
- **Depende de:** T5b
- **Reaproveita:** a peça de comportamento de camada de T2 e T3 e o tratamento do clique no fundo de T1.
- **Atende:** RN-04, RN-20; CA-04 (ampliação), CA-36, CA-37, CA-38, CA-39, CA-40, CA-41
- **Pronto quando:**
  - Ao abrir, o foco vai para o primeiro focável; Tab alcança fechar, anterior e próxima, e Enter ou Espaço os aciona; o foco não sai enquanto aberta.
  - Esc e clique no fundo chamam `onClose`; clique na imagem ou nos controles não.
  - Aberta: rolagem travada e resto da página inerte; ao fechar, tudo volta e o foco retorna ao elemento de antes.
  - Aberta sobre um diálogo: Esc fecha só a ampliação.
  - O teste de servidor renderiza a ampliação fechada e a marcada como aberta sem erro e sem a ampliação no resultado.
  - Gate verde.
- **Teste:** unitário e de servidor. Deve falhar primeiro: "Esc com a ampliação aberta pede o fechamento".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit acf58a7. Gate verde no fecho da fase 2 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T8 Menu suspenso: botão, abrir e fechar e opções anunciadas como menu

- **O quê:** criar o DropdownMenu com o botão de texto ou ícone, nome por propriedade, que informa aberto ou fechado e abre e fecha a lista de opções anunciada como menu, com o foco indo para a primeira opção ao abrir.
- **Onde:** `src/components/DropdownMenu.tsx`, `src/components/test/DropdownMenu.test.tsx`, uma linha nova no fim das exportações em `src/index.ts` e, para a altura mínima das opções, uma regra no fim de `src/styles/components.css` com teste de estilo em `src/styles/test/`.
- **Dev:** Tiago
- **Depende de:** T6 (fase 2 fechada)
- **Reaproveita:** `IconButton` (com ícone) e `Button` (sem ícone) para o botão, `runAxe` e o formato dos testes de `hit-min` em `buttonMotion.test.ts` e `iconButtonMotion.test.ts`.
- **Atende:** RN-01, RN-03, RN-09, RN-28, RN-29, RN-34; CA-01, CA-02, CA-03 (menu), CA-08 (alvo das opções), CA-42, CA-43, CA-44, CA-51
- **Pronto quando:**
  - Fechado: botão com `aria-expanded="false"` e ligado à lista; opções fora da tela e fora do Tab.
  - Com `icon`, só o ícone, com `label` como nome; sem `icon`, `label` como texto.
  - Clique, Enter ou Espaço abre (lista com `role="menu"`, opções com `role="menuitem"`, foco na primeira opção) e, de novo, fecha.
  - As opções têm altura mínima `var(--hit-min)`, conferida por teste de estilo.
  - Checagem de tipos recusa menu sem `label`, `items` ou `onSelect`, e opção sem `id` ou `label`.
  - Não trava a rolagem.
  - `runAxe` sem violação aberto e fechado.
  - Gate verde.
- **Teste:** unitário e de estilo. Deve falhar primeiro: "acionar o botão abre o menu e informa que está aberto".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit 6cef869. Gate verde no fecho da fase 3 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T9 Menu suspenso: setas e escolha de uma opção

- **O quê:** fazer as setas para cima e para baixo andarem entre as opções (com volta nas pontas) e a escolha por clique, Enter ou Espaço avisar quem usa o kit, fechar o menu e devolver o foco ao botão; Home e End são opcionais.
- **Onde:** `src/components/DropdownMenu.tsx` e `src/components/test/DropdownMenu.test.tsx`.
- **Dev:** Tiago
- **Depende de:** T8
- **Reaproveita:** o que T8 criou.
- **Atende:** RN-30, RN-32; CA-45, CA-46 (se implementado), CA-47
- **Pronto quando:**
  - Seta para baixo e para cima movem o foco entre as opções; da última para a primeira e da primeira para a última.
  - Se Home e End forem implementados, vão à primeira e à última, com teste; se não, o relato diz que ficaram de fora.
  - Escolher chama `onSelect` com o `id`, fecha o menu e devolve o foco ao botão.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "seta para baixo leva o foco à opção seguinte".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit fcc5917. Gate verde no fecho da fase 3 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T10 Menu suspenso: Esc, perda de foco e carregamento sem janela

- **O quê:** fechar o menu pelo Esc (devolvendo o foco ao botão, sem chegar à camada de baixo) e pela perda de foco (Tab para fora ou clique fora), e incluir o menu no teste de servidor.
- **Onde:** `src/components/DropdownMenu.tsx`, seu teste e o teste de servidor de T3.
- **Dev:** Tiago
- **Depende de:** T9
- **Reaproveita:** como referência, o menu do portfólio, que já fecha com Esc e com foco ou toque fora.
- **Atende:** RN-04, RN-31, RN-33; CA-04 (menu), CA-48, CA-49, CA-50
- **Pronto quando:**
  - Esc fecha e devolve o foco ao botão; dentro de um diálogo, o diálogo continua aberto e o `onClose` dele não é chamado.
  - Tab para fora e clique fora fecham sem chamar `onSelect`, e o foco segue para onde a pessoa mandou.
  - Nenhum ouvinte de evento fica ativo depois de fechar ou sair da tela.
  - O teste de servidor renderiza o menu fechado sem erro.
  - Gate verde.
- **Teste:** unitário e de servidor. Deve falhar primeiro: "Esc fecha o menu e devolve o foco ao botão".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit ce16081. Gate verde no fecho da fase 3 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor. Ajustes da revisão e da QA em 3cd9486 e b41d8cb (ver "Achados da revisão e da QA").

### T4 Diálogo: visual

- **O quê:** escrever o visual do diálogo (fundo `overlay`, caixa centralizada, título, fechar no canto, aparência no celular e transição) conforme a orientação da Helena no Desenho.
- **Onde:** fim de `src/styles/components.css` e, se precisar de classes novas, `src/components/Modal.tsx`; testes de estilo em `src/styles/test/`.
- **Dev:** Tiago
- **Depende de:** T10 (fase 3 fechada)
- **Reaproveita:** tokens existentes, o IconButton sem regra nova de tamanho e as regras de movimento já testadas em `src/styles/test/`.
- **Atende:** RN-07, RN-07b, RN-07c, RN-08; CA-08, CA-08b, CA-08c, CA-08d (diálogo), CA-09
- **Pronto quando:**
  - Caixa com largura `min(32rem, 100% - 2 * var(--space-4))`, `var(--radius)`, `var(--shadow-modal)`, fundo `var(--bg-raised)`, borda `var(--border-subtle)`, espaço interno `var(--space-6)`; título em `var(--font-heading)` com `var(--font-size-h3)` e `var(--line-height-h3)`; fundo `var(--overlay)` cobrindo a tela e caixa centralizada; fechar no canto superior direito.
  - Altura limitada à tela, com rolagem por dentro.
  - Transição com `var(--dur-fast)` e `var(--ease)`; sem animação com movimento reduzido.
  - Só variáveis de tokens, classes `uk-`, nenhuma cor nova; as checagens de estilo existentes passam sem alteração.
  - Gate verde.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "a caixa do diálogo usa a sombra do modal e o fundo elevado".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit e73d3ff. Gate verde no fecho da fase 4 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T7 Ampliação de imagem: visual

- **O quê:** escrever o visual da ampliação (fundo `overlay`, imagem centralizada, botões nas laterais, contador embaixo) conforme a orientação da Helena no Desenho.
- **Onde:** fim de `src/styles/components.css`, `src/components/Lightbox.tsx` se precisar de classes, e testes em `src/styles/test/`.
- **Dev:** Tiago
- **Depende de:** T4
- **Reaproveita:** o fundo `overlay` de T4 e o IconButton com `chevronLeft`, `chevronRight` e `close`, sem regra nova de tamanho.
- **Atende:** RN-07, RN-07c, RN-08; CA-08, CA-08c, CA-08d (ampliação), CA-09
- **Pronto quando:** imagem centralizada, no máximo 90% da altura da tela, `object-fit: contain` e sem passar da largura no celular; anterior e próxima nas laterais; contador embaixo em `var(--text-body)` sobre faixa `var(--bg-raised)`; transição e movimento reduzido como em T4; gate verde.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "a imagem ampliada fica inteira, sem corte, até 90% da altura".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit 2f17446. Gate verde no fecho da fase 4 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T11 Menu suspenso: visual

- **O quê:** escrever o visual do menu (botão com `chevronDown`, painel abaixo do botão, opções com hover e anel de foco) conforme a orientação da Helena no Desenho.
- **Onde:** fim de `src/styles/components.css`, os arquivos do menu se precisar de classes e testes em `src/styles/test/`.
- **Dev:** Tiago
- **Depende de:** T7
- **Reaproveita:** tokens, o Button ou IconButton do botão e os auxiliares de teste de hover e movimento em `src/styles/test/`.
- **Atende:** RN-07, RN-07c, RN-08; CA-08, CA-08c, CA-08d (menu), CA-09
- **Pronto quando:** painel abaixo do botão com `var(--bg-raised)`, `var(--border-subtle)`, `var(--radius)` e `var(--shadow-modal)`; no celular cabe na tela; opção com altura mínima `var(--hit-min)` (de T8), hover com `var(--bg-placeholder)` só onde há ponteiro e anel `var(--focus-ring)`; transição e movimento reduzido como em T4; gate verde.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "o hover da opção do menu usa o fundo de espaço reservado só onde há ponteiro".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita, commit 43b7329. Gate verde no fecho da fase 4 (contagem por commit não registrada). Vermelho: sem registro no commit; provado por mutação pelo revisor.

### T12 Catálogo: seção de componentes

- **O quê:** criar no catálogo uma seção de componentes que recebe amostras prontas (nome e marcação), do mesmo jeito que a seção de ícones recebe as amostras de ícones.
- **Onde:** `src/catalog/buildCatalogHtml.ts`, um tipo de amostra em `src/catalog/`, `scripts/buildCatalog.ts`, `src/catalog/catalog.css` e os testes em `src/catalog/test/`.
- **Dev:** Tiago
- **Depende de:** T11
- **Reaproveita:** `renderIcons`, `IconSample`, `buildIconSamples.tsx` e o `runnerImport` do gerador.
- **Atende:** RN-05, RN-08; CA-06
- **Pronto quando:**
  - Antes de começar, conferir na `main` e na worktree da #15 se a seção já existe. Se existir, esta tarefa vira só usar o que existe (e é marcada como dispensada no relato).
  - Sem amostras, a seção não aparece e o catálogo fica igual ao de hoje; os testes do catálogo existentes passam sem alteração.
  - A seção só acrescenta código, sem reorganizar o que existe.
  - Gate verde.
- **Teste:** unitário (node:test). Deve falhar primeiro: "com amostras de componentes, o catálogo mostra a seção de componentes com o nome de cada um".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** dispensada. A #15 (PR #39, mesclado na `main` e trazido para esta branch em a9179d6) já entregou a seção de componentes do catálogo e o contrato da amostra (`name`, `title`, `legend`, `render`, `forceClipboardFailure`); esta branch só usa o que existe.

### T13 Catálogo: código de interação leve

- **O quê:** gerar com o Vite um pequeno código de interação do catálogo, que monta exemplos de componentes no navegador, e ligá-lo à página do catálogo sem mudar o resto dela.
- **Onde:** uma entrada de interação em `src/catalog/`, `scripts/buildCatalog.ts`, `src/catalog/buildCatalogHtml.ts` e testes em `src/catalog/test/` e `scripts/test/`.
- **Dev:** Tiago
- **Depende de:** T12
- **Reaproveita:** o Vite já instalado (nenhuma dependência nova), o script de tema existente como exemplo de código no catálogo e o teste de conteúdo do pacote, que garante que o catálogo não é publicado.
- **Atende:** RN-05, RN-08; CA-06
- **Pronto quando:**
  - `npm run catalog` gera o código de interação ao lado da página, e a página o carrega sem bloquear o resto (tokens, ícones e tema aparecem antes e funcionam como hoje).
  - O código leva só o React e os componentes usados nos exemplos, sem mapa de fonte nem dependência nova; o tamanho do arquivo gerado é registrado no relato da tarefa.
  - O pacote publicado continua sem nada do catálogo (teste de conteúdo do pacote passa sem alteração).
  - Gate verde, mais `npm run catalog` sem erro.
- **Teste:** unitário (node:test). Deve falhar primeiro: "a página do catálogo carrega o código de interação".
- **Gate:** `npx tsc`, `npm test`, `npm run build` e `npm run catalog`.
- **Modelo:** padrao
- **Status:** dispensada. A #15 (PR #39, mesclado na `main`) já entregou o código de interação do catálogo gerado com o Vite (`components.js`), ligado à página; esta branch só acrescenta as amostras em T13b.

### T13b Catálogo: exemplos interativos dos três componentes

- **O quê:** acrescentar ao catálogo um exemplo de cada componente novo que abre, funciona e fecha de verdade, com textos de exemplo escritos só no catálogo.
- **Onde:** a entrada de interação de T13, as amostras da seção de componentes e testes em `src/catalog/test/`.
- **Dev:** Tiago
- **Depende de:** T13
- **Reaproveita:** `buildIconSamples.tsx` como modelo e as imagens que o catálogo já tiver; se não houver imagem, usar uma gerada no próprio catálogo, sem arquivo externo.
- **Atende:** RN-05; CA-05, CA-06, CA-08 (conferência no celular)
- **Pronto quando:**
  - Cada componente tem um botão no catálogo que o abre de verdade, com Esc e foco funcionando (Helena).
  - O diálogo abre por um botão e fecha por Esc, clique fora e botão de fechar; a ampliação abre com pelo menos três imagens e navega; o menu abre, navega pelas setas e avisa a escolha na própria página.
  - A Helena revisa a aparência no catálogo antes do merge; o resultado vai no relato.
  - Em tela de computador o restante do catálogo aparece como antes; em celular (360 pixels) não há rolagem lateral.
  - Gate verde, mais `npm run catalog` sem erro.
- **Teste:** unitário (Vitest, montando os exemplos). Deve falhar primeiro: "o exemplo do diálogo no catálogo abre ao acionar o botão".
- **Gate:** `npx tsc`, `npm test`, `npm run build` e `npm run catalog`.
- **Modelo:** padrao
- **Status:** feita, commit 782ea7a, sobre o contrato de amostra da #15. Gate: 422 testes node e 483 vitest no 782ea7a. Vermelho: sem registro no commit; provado por mutação pelo revisor. Aparência aprovada pela Helena no 782ea7a; uso no Chrome real aprovado pela Gabi (menu revalidado no 3cd9486).

### T14 Wiki: páginas e listas dos três componentes

- **O quê:** criar uma página para cada componente novo e acrescentá-los às listas da wiki.
- **Onde:** no clone `/home/felipe/pessoal/ui-kit.wiki-clone` (branch `master`): páginas novas `Componente-Modal.md`, `Componente-Lightbox.md` e `Componente-DropdownMenu.md`; linhas novas em `Componentes.md` (tabela), `_Sidebar.md` (bloco Componentes) e `Componentes-que-faltam.md`.
- **Dev:** Tiago
- **Depende de:** T13b
- **Reaproveita:** o roteiro de `Componente-IconButton.md` (quando usar, quando não usar, propriedades, exemplo, aparência, acessibilidade).
- **Atende:** RN-06; CA-07
- **Pronto quando:**
  - Cada página descreve o que foi entregue: teclado (Esc, setas, Tab, Home e End se houver), clique fora, empilhamento, abertura depois do carregamento, limites da ampliação, e o aviso de que nenhum texto vem do kit.
  - Nas listas, só linhas acrescentadas no fim de cada bloco, sem reorganizar. Em `Componentes-que-faltam.md`, as linhas de diálogo, ampliação e menus são marcadas como já no kit, sem apagar nem mover.
  - A contagem de componentes em `Componentes.md` e `Componentes-que-faltam.md` é atualizada; se a #15 já tiver mudado a contagem, soma-se a ela.
  - Antes de editar, `git pull --rebase` no clone. Commit local com caminhos explícitos, `git commit -m "Docs :bulb: [#16] ..." -- <arquivos>`, sem push.
  - `git show --stat HEAD` no clone mostra só os arquivos desta tarefa.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura das páginas e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** feita, em commits locais no clone da wiki: b463339 (páginas e listas), e047220, 88ef4ae e 721a8fb (ajustes depois da revisão e da QA, incluindo o S3 e o aviso de que Safari e Firefox do Mac não foram verificados). Sem push: o envio fica para depois do merge, com autorização do usuário.

### T15 Gate final

- **O quê:** rodar as checagens completas depois de todas as tarefas e, se a #15 tiver entrado antes na `main`, depois de atualizar a branch com ela.
- **Onde:** worktree da tarefa.
- **Dev:** Tiago
- **Depende de:** T1 a T14
- **Reaproveita:** os comandos do `package.json`.
- **Atende:** critérios de sucesso; CA-09
- **Pronto quando:** `npx tsc`, `npm test` e `npm run build` passam, com a contagem de testes registrada; `npm run catalog` sem erro; nenhum teste existente alterado.
- **Teste:** nenhum novo.
- **Gate:** `npx tsc`, `npm test`, `npm run build` e `npm run catalog`.
- **Modelo:** economico
- **Status:** feita no b41d8cb, depois da mesclagem com a `main` (a9179d6): 422 testes node e 490 vitest, aprovado pelo revisor (Fábio) nesse commit.

## Achados da revisão e da QA

Revisor (Fábio), aprovado no b41d8cb. Fez 19 mutações no código, todas pegas pelos testes.

- **Falha da QA (Gabi): menu continuava aberto quando o foco saía da página.** Corrigido em 3cd9486; 3 testes falharam antes da correção.
- **B1 (bloqueia): conversões de tipo** no menu e nos testes. Corrigido em 637f6bb (menu) e d63cc50 (testes, trocadas por verificação e listas tipadas).
- **S1 e S4 (sugestões): ordem das exportações e quebra dos atributos da lista do menu.** Feitas em 17418ba.
- **S2 (sugestão): as setas da ampliação agiam mesmo com outra camada por cima.** Agora só agem quando a ampliação é a camada de cima. Feito em 567b215, em TDD.
- **Foco do mouse no menu para Safari e Firefox do Mac:** apertar o mouse numa opção ou no botão não tira mais o foco do menu antes da escolha. Feito em b41d8cb; 2 testes falharam antes. Safari e Firefox do Mac NÃO foram verificados em navegador, só por teste automatizado.
- **S3 (aceito): Shift+Tab na primeira opção deixa o menu aberto.** Aceito como está, coerente com o CA-49; registrado na wiki.
- **S5 e S6 (sugestões):** registradas pelo revisor, sem bloquear a entrega.

QA (Gabi), aprovada em Chrome real, com o menu revalidado no 3cd9486. Limites do que foi testado:

- Diálogos aninhados, menu dentro de diálogo e ampliação sobre diálogo não têm amostra no catálogo: verificados só por teste automatizado.
- Não testados: leitor de tela real, modo de alto contraste real, Firefox, Safari e celular físico.

Designer (Helena), aparência aprovada no 782ea7a. Sugestões opcionais, sem issue por ora:

- Destaque da opção do menu sob o mouse no modo de alto contraste.
- Menu ancorado à esquerda pode passar da largura da tela em 360 pixels.
- Botões da ampliação sobre a imagem em 360 pixels: aceito como está.

## Dúvidas

### Decididas

Product-owner (Rika), em 2026-12-05:

- **D-02:** clicar fora do diálogo fecha e chama a ação de fechar (RN-12).
- **D-03:** o resto da página fica fora do alcance do leitor de tela e do mouse enquanto o diálogo está aberto (RN-13).
- **D-04:** o foco inicial vai para o título; sem título, para o primeiro focável (RN-14).
- **D-05:** diálogos empilhados: o Esc fecha só o de cima e a rolagem só volta quando o último fecha (RN-17).
- **D-06 e D-07:** a ampliação tem o mesmo comportamento do diálogo: foco preso, devolução do foco, Esc, clique fora e trava de rolagem (RN-20).
- **D-08:** o menu fecha ao perder o foco, por Tab para fora ou clique fora (RN-31).
- **D-10:** as setas andam entre as opções do menu; o Tab sai do menu; Home e End são opcionais (RN-30).
- **D-11:** o menu fecha depois da escolha e o foco volta ao botão (RN-32).
- **D-12:** o Esc fecha o menu e devolve o foco ao botão (RN-33).
- **D-15:** o texto alternativo vazio é aceito, mas o texto alternativo continua obrigatório e sem valor padrão (RN-23).
- **D-18:** o diálogo marcado como aberto sai fechado do servidor e abre depois que a página carrega (RN-18).

Usuário:

- **D-01:** o catálogo mostra os componentes com interação de verdade; o código de interação é leve (RN-05, T13 e T13b).
- **D-09:** o menu é uma lista de ações, anunciada como menu (RN-28).
- **D-13:** a ampliação tem várias imagens, com anterior, próxima e contador, todos os textos por propriedade; setas esquerda e direita trocam de imagem (RN-21, RN-22).
- **D-16:** o componente se chama DropdownMenu; o botão mostra texto ou ícone, por propriedade, sem texto padrão (RN-29).

Recomendação do product-owner (Rika), confirmada pelo usuário:

- **D-14:** sem reserva quando a imagem não carrega; isso é da #15 (RN-27).
- **D-19:** a ampliação é só a camada, aberta por quem usa o kit, sem a miniatura (RN-26).

Designer (Helena), em 2026-12-05:

- **D-17:** só o básico: sem tamanho largo nem subtítulo, que ficam para uma issue futura (RN-07b).
- **D-20:** aprovada: a Helena orienta e revisa a aparência no catálogo antes do merge; o Tiago escreve o CSS com variáveis de tokens, classes `uk-`, nenhum valor solto e nenhuma cor nova (RN-07). A orientação completa está em "Orientação visual" no Desenho.

Product-owner (Rika) e usuário, durante a implementação:

- A ampliação reabre sempre na primeira imagem.
- Menu vazio abre um painel sem opções, sem tratamento especial.

### Dúvidas em aberto

Nenhuma.


Propostas desta especificação, aprovadas pelo usuário com a especificação (2026-12-05):

- Usuário: navegação circular na ampliação, com botões nunca indisponíveis com mais de uma imagem (RN-22a, CA-30, CA-31). Substitui a proposta anterior de parar nas pontas.
- Abrir, fechar e a imagem atual da ampliação controlados por quem usa o kit (Desenho).
- Ampliação com lista vazia se comporta como fechada (CA-33); número fora da lista usa a imagem mais próxima (CA-34).
- Aviso da troca de imagem com o contador e a legenda (CA-35).
- Apertar dentro do diálogo e soltar fora não fecha (CA-17).
- Menu: foco na primeira opção ao abrir (CA-44), volta nas pontas com as setas (CA-45), Esc dentro de um diálogo fecha só o menu (CA-50), não trava a rolagem (RN-34) e botão com texto e `chevronDown` no fim, ou só o ícone próprio (CA-43).
- Resto da página fora do alcance pelos outros filhos diretos do corpo da página ficarem inertes (Desenho).
