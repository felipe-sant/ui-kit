# Reservar o espaço da imagem e da legenda na ampliação de imagem

> Status: em-andamento
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/58-reserva-de-espaco-na-ampliacao
> Criada em: 2026-12-17

Issue: #58

## Objetivo

Fazer a ampliação de imagens (`Lightbox`) reservar, antes de a imagem carregar, o espaço que a imagem e a legenda vão ocupar, para que a caixa não mude de largura nem de altura quando a imagem chega ou quando a legenda troca. O portfólio já tem uma ampliação cuja caixa não pula; sem essa reserva, a migração dele para o kit teria saltos visíveis e quebraria o critério "visual igual antes e depois". A entrega entra na próxima versão de teste (rc.2).

Hoje a caixa se ajusta ao que chega: enquanto a imagem não carrega, ela não ocupa espaço; quando carrega, a caixa cresce. Como a imagem, a legenda e o contador ficam numa coluna centralizada na altura da tela, uma legenda de outro tamanho também empurra a imagem e o contador para cima ou para baixo. Os botões de fechar, anterior e próxima não se mexem hoje, porque são presos às bordas da tela e não à caixa. A imagem é uma imagem simples, sem o componente de imagem com substituta do kit (evidência: leitura do componente e dos estilos atuais).

## Regras

Fonte das regras RN-01 a RN-06: confirmado pela PO (Rika). Onde a regra também traz uma recomendação que não foi perguntada à PO item a item, a fonte diz "recomendação adotada, o usuário pediu seguir o recomendado". As demais regras trazem a fonte ao lado.

- RN-01: Cada imagem pode trazer, de forma opcional, a sua proporção (largura dividida pela altura, um número; por exemplo, 16/9 para uma imagem larga e 3/4 para uma em pé). A reserva liga quando ao menos uma imagem do conjunto traz a proporção. Se nenhuma traz, a ampliação se comporta exatamente como hoje, sem reserva nenhuma, nem da imagem nem da legenda. Proporção inválida (zero, negativa ou que não é um número finito) conta como não informada. (confirmado pela PO (Rika); proporção inválida: recomendação adotada, o usuário pediu seguir o recomendado)
- RN-02: Com a reserva ligada, a área da imagem tem o mesmo tamanho para todas as imagens do conjunto: a maior das proporções informadas (a imagem mais larga entre as que trouxeram proporção) define a área. Cada imagem, inclusive as que não trouxeram proporção, cabe inteira dentro dela, centralizada, sem corte, sem deformar e sem mudar o tamanho da área. Num conjunto com imagens largas e em pé, a imagem em pé fica menor, dentro da área larga. No celular, a área usa toda a largura disponível, descontado só o espaçamento da ampliação. (confirmado pela PO (Rika); imagem em pé menor e largura toda no celular: confirmado pela designer (Helena))
- RN-03: A caixa inteira (área da imagem, espaço da legenda e contador) nunca passa da área visível da tela, em largura e em altura, inclusive numa tela de 320 pixels de largura e com a barra do navegador do celular aparecendo: a área da imagem encolhe, mantendo a proporção, para caber. (confirmado pela PO (Rika); barra do navegador: revisão da designer (Helena))
- RN-03a: A área da imagem tem uma altura mínima (piso), para não ser esmagada quando a tela é baixa, como num celular deitado, e a maior legenda é longa. O piso é uma medida com nome própria da ampliação, montada de preferência como múltiplo dos tokens de espaçamento que já existem, sem valor novo no kit e sem número solto. No caso extremo em que a área da imagem no piso mais o espaço da legenda não cabem na tela, a figura (área da imagem e legenda) rola por dentro da área visível; nada é cortado (RN-05 continua valendo). O botão de fechar, as setas e o contador ficam fora da região que rola, sempre visíveis e com o alvo de toque de hoje. A região que rola é alcançável pelo teclado sem nenhum texto novo do kit. (decidido pela orchestrator, pela instrução do usuário de seguir o recomendado, e confirmado pela PO (Rika) e pela designer (Helena))
- RN-04: Com a reserva ligada e ao menos uma legenda no conjunto, o espaço da legenda é o da maior legenda do conjunto: todas as legendas ocupam a mesma área e só a da imagem atual aparece. As outras ficam invisíveis, fora do que o leitor de tela lê e fora do alcance do foco; só a legenda atual é lida e anunciada na troca de imagem. Se nenhuma imagem tem legenda, nenhum espaço de legenda é reservado. A legenda atual fica alinhada ao topo do espaço reservado, junto da imagem, e a sobra transparente fica embaixo, antes do contador. Quando a imagem atual não tem legenda, o espaço reservado fica todo transparente, sem faixa de fundo; a faixa de fundo elevado da legenda atual cobre só o texto dela, com a cor de texto de corpo de hoje. (confirmado pela PO (Rika); espaço transparente, faixa só no texto e alinhamento ao topo: confirmado pela designer (Helena))
- RN-05: Legenda longa, inclusive com palavra muito comprida sem espaços, quebra em várias linhas dentro da largura da caixa, sem ser cortada e sem criar rolagem lateral, inclusive numa tela de 320 pixels de largura. O texto da legenda continua vindo só de quem usa o kit, sem texto padrão. (confirmado pela PO (Rika))
- RN-06: Enquanto a imagem não carrega, ou se ela falhar, a área reservada já tem o tamanho final e aparece com o fundo neutro do kit usado para imagem que ainda não apareceu. Se a imagem falhar, a área continua do mesmo tamanho, com o fundo neutro, e o texto alternativo continua disponível para o leitor de tela; a ampliação continua usando a imagem simples de hoje, sem imagem substituta. Depois que a imagem carrega, a sobra da área em volta de uma imagem mais estreita continua com o fundo neutro. No modo de cores forçadas do sistema, onde o fundo neutro some, a área ganha um contorno na cor de texto do sistema, sem mudar o tamanho dela. (confirmado pela PO (Rika); fundo neutro depois da carga e contorno em cores forçadas: confirmado pela designer (Helena))
- RN-07: Todo o resto continua igual: foco preso dentro da ampliação, devolução do foco ao fechar, setas do teclado, Esc, clique no fundo, botões, contador, aviso ao leitor de tela na troca de imagem, trava da rolagem da página, e a ampliação continua saindo vazia quando a página é montada no servidor. (confirmado pela PO (Rika); issue #58)
- RN-08: A proporção é uma propriedade nova e opcional de cada imagem. Quem já usa o kit não precisa mudar nada: o código de hoje continua aceito e se comporta como antes. A descrição de tipos publicada no pacote passa a mostrar a nova propriedade opcional. (issue #58 e PO (Rika); descrição de tipos: decisão técnica, a confirmar na revisão)
- RN-09: O kit não escreve texto próprio na ampliação e não cria dependência nova. (regras já entregues na issue #16; padrão de segurança)
- RN-10: O catálogo mostra o caso da reserva de espaço, com imagens de proporções diferentes, uma imagem sem proporção (conjunto misto), legendas de tamanhos diferentes, uma imagem sem legenda e uma imagem que não carrega. A imagem lenta não é simulada no catálogo (sem atraso artificial nem rede): ela é coberta pelo teste automático e pela conferência no navegador com a rede limitada. (issue #58 e PO (Rika); imagem lenta: recomendação adotada, o usuário pediu seguir o recomendado)
- RN-11: A página da ampliação na wiki descreve a nova propriedade e o comportamento da reserva. A wiki é um repositório à parte: a alteração fica num registro local separado e só é enviada depois do merge. (usuário, como nas issues #16 e #18)

## Critérios de aceite

Reserva da imagem:

- CA-01: QUANDO a ampliação abre com imagens que trazem a proporção ENTÃO o sistema DEVE desenhar a área da imagem com o tamanho dado pela maior proporção informada, antes de qualquer imagem carregar. (RN-01, RN-02)
- CA-02: QUANDO só algumas imagens do conjunto trazem a proporção ENTÃO o sistema DEVE usar a maior das proporções informadas para a área e mostrar as imagens sem proporção dentro dessa mesma área, inteiras e centralizadas, sem mudar o tamanho dela. (RN-01, RN-02)
- CA-03: QUANDO a pessoa passa para a imagem seguinte ou anterior, com proporções diferentes no conjunto ou com imagens sem proporção ENTÃO o sistema DEVE manter a mesma área da imagem, sem mudar a largura nem a altura da caixa. (RN-02)
- CA-04: QUANDO a imagem atual é mais estreita ou mais alta que a área reservada ENTÃO o sistema DEVE mostrá-la inteira, centralizada, sem corte e sem deformar. (RN-02)
- CA-05: QUANDO a imagem ainda não carregou (imagem lenta) ENTÃO o sistema DEVE mostrar a área reservada no tamanho final, com o fundo neutro do kit. (RN-06)
- CA-06: QUANDO a imagem falha ao carregar ENTÃO o sistema DEVE manter a área reservada no mesmo tamanho, com o fundo neutro, e a imagem continuar anunciada ao leitor de tela pelo texto alternativo, sem imagem substituta. (RN-06)
- CA-07: QUANDO a caixa com a área reservada, a legenda e o contador não cabe na tela, em largura ou em altura, inclusive numa tela de 320 pixels de largura e num celular deitado ENTÃO o sistema DEVE encolher a área da imagem mantendo a proporção, até a caixa inteira caber na área visível, contando a barra do navegador do celular. (RN-03)
- CA-07a: QUANDO a tela é baixa (celular deitado) e a maior legenda do conjunto é longa ENTÃO o sistema DEVE manter a área da imagem com pelo menos a altura mínima definida e, se a imagem e a legenda não couberem, deixar só a figura rolar na vertical por dentro da área visível, sem cortar a legenda e sem rolagem lateral, com o botão de fechar, as setas e o contador fora da rolagem, sempre visíveis e com o alvo de toque de hoje. (RN-03a, RN-05)
- CA-07c: QUANDO a região da figura rola de verdade (o conteúdo é mais alto que a região) e não tem elemento focável dentro ENTÃO ela DEVE ser alcançável pelo Tab, por ser ela própria focável; QUANDO não rola, ou quando deixa de rolar porque a tela mudou de tamanho, ENTÃO ela DEVE não receber foco e a ordem do Tab DEVE ser a de hoje. Quando rola, a região DEVE mostrar o foco visível, rolar pelas setas do teclado quando o foco está nela, não trazer texto novo do kit e passar na verificação automática de acessibilidade; as setas para os lados continuam trocando de imagem. (RN-03a, RN-07, RN-09)
- CA-07b: QUANDO o navegador não entende a medida pelo tamanho do contêiner ENTÃO o sistema DEVE ainda assim manter a área reservada sem passar da largura da tela e com altura limitada à tela visível, mesmo que o encaixe fique menos preciso. (RN-03)
- CA-08: QUANDO todas as proporções do conjunto são inválidas (zero, negativa ou que não é número finito) ENTÃO o sistema DEVE se comportar como se nenhuma proporção tivesse sido informada; QUANDO só algumas são inválidas ENTÃO o sistema DEVE ignorá-las no cálculo da maior. (RN-01)

Reserva da legenda:

- CA-09: QUANDO a reserva está ligada e o conjunto tem legendas de tamanhos diferentes ENTÃO o sistema DEVE reservar para todas as imagens a altura da maior legenda, de modo que trocar de imagem não mude o tamanho da caixa nem a posição da imagem, do contador e dos botões. (RN-04)
- CA-10: QUANDO a reserva está ligada ENTÃO o sistema DEVE mostrar só a legenda da imagem atual e deixar as outras invisíveis e fora do que o leitor de tela lê. (RN-04)
- CA-11: QUANDO a pessoa percorre a ampliação com Tab e Shift+Tab ENTÃO o sistema DEVE não levar o foco a nenhuma legenda reservada; QUANDO a imagem troca ENTÃO o aviso ao leitor de tela DEVE trazer só o contador e a legenda da imagem atual. (RN-04, RN-07)
- CA-12: QUANDO a reserva está ligada e a imagem atual não tem legenda, mas outras têm ENTÃO o sistema DEVE manter o espaço da legenda reservado e transparente, sem texto e sem faixa de fundo. (RN-04)
- CA-12a: QUANDO a legenda atual é menor que o espaço reservado ENTÃO o sistema DEVE mostrá-la alinhada ao topo, junto da imagem, com a faixa de fundo elevado só no texto e a cor de texto de corpo de hoje, e a sobra transparente embaixo, antes do contador. (RN-04)
- CA-13: QUANDO a reserva está ligada e nenhuma imagem do conjunto tem legenda ENTÃO o sistema DEVE não reservar espaço de legenda. (RN-04)
- CA-14: QUANDO a legenda é longa ou tem uma palavra muito comprida sem espaços ENTÃO o sistema DEVE quebrá-la em várias linhas dentro da largura da caixa, sem cortar texto, com a faixa de fundo cobrindo só o texto. (RN-04, RN-05)
- CA-15: QUANDO quem usa o kit não passa legenda ENTÃO o sistema DEVE não escrever texto nenhum no lugar. (RN-05, RN-09)

Celular e computador:

- CA-16: QUANDO a ampliação com reserva é aberta numa tela de 320 pixels de largura, com legenda longa ENTÃO o sistema DEVE caber na tela, sem rolagem lateral, com a imagem, a legenda, o contador e os botões visíveis e utilizáveis. (RN-03, RN-05)
- CA-16a: QUANDO a ampliação com reserva é aberta num celular ENTÃO o sistema DEVE usar toda a largura disponível para a área da imagem, descontado só o espaçamento da ampliação. (RN-02)
- CA-16b: QUANDO o sistema está em modo de cores forçadas ENTÃO a área reservada DEVE aparecer com um contorno na cor de texto do sistema, sem mudar de tamanho. (RN-06)
- CA-17: QUANDO a ampliação é usada sem proporção em nenhuma imagem, em tela de computador ou de celular ENTÃO o sistema DEVE ter a mesma aparência e o mesmo comportamento de antes desta entrega. (RN-01, RN-08)

Sem regressão:

- CA-18: QUANDO a suíte completa roda ENTÃO o sistema DEVE manter todos os testes que já existem da ampliação passando sem nenhuma alteração, incluindo foco preso, devolução do foco, Esc, setas, clique no fundo, contador, aviso ao leitor de tela, trava da rolagem, os testes de estilo e o teste de servidor; em especial os testes "mostra a legenda da imagem atual" e "sem legenda, não mostra nada no lugar", que usam imagens sem proporção. (RN-01, RN-07)
- CA-19: QUANDO a página é montada no servidor ENTÃO o sistema DEVE continuar saindo vazio para a ampliação, aberta ou fechada, sem mudança na amostra de servidor. (RN-07)
- CA-20: QUANDO a ampliação com reserva está aberta na primeira, numa do meio e na última imagem ENTÃO o sistema DEVE passar na verificação automática de acessibilidade sem violação. (RN-04, RN-07)
- CA-21: QUANDO quem usa o kit passa uma proporção que não é número ENTÃO a checagem de tipos DEVE recusar; QUANDO não passa proporção nenhuma ENTÃO a checagem DEVE aceitar, como hoje. (RN-08)
- CA-22: QUANDO o pacote é gerado ENTÃO o sistema DEVE incluir a nova propriedade opcional na descrição de tipos publicada, sem mudar mais nada no que é publicado. (RN-08)

Catálogo e wiki:

- CA-23: QUANDO alguém abre o catálogo ENTÃO DEVE encontrar, além do exemplo atual, um exemplo da ampliação com reserva que tem uma imagem larga e uma em pé, uma imagem sem proporção, uma legenda curta, uma longa, uma imagem sem legenda e uma imagem que não carrega, e a caixa não pula ao navegar entre elas, no computador e no celular. (RN-10)
- CA-24: QUANDO alguém lê a página da ampliação na wiki ENTÃO DEVE encontrar a nova propriedade, que ela é opcional por imagem, como a reserva funciona com proporções diferentes, conjunto misto e legendas diferentes, e um exemplo. (RN-11)

## Critérios de sucesso

- Os cinco critérios da issue #58 estão cobertos: (a) por CA-01, CA-02, CA-05 e CA-09; (b) por CA-03 e CA-09; (c) por CA-07 e CA-16; (d) por CA-11 e CA-18 a CA-20; (e) por CA-23 e pelos testes de imagem lenta (CA-05), legenda longa (CA-14), legenda ausente (CA-12 e CA-13) e conjunto misto (CA-02).
- Na conferência no navegador de verdade (QA e Helena), trocar de imagem num conjunto com reserva não muda o tamanho da caixa nem a posição de nada, a caixa sempre cabe na tela, e quem não usa a proporção não vê diferença.
- A suíte completa, a geração do pacote e a do catálogo passam, sem teste antigo alterado.
- O portfólio consegue migrar a ampliação dele para o kit sem saltos visíveis, passando só a proporção das imagens.

## Fora do escopo

- Descobrir a proporção sozinha, lendo a imagem: só quem usa o kit sabe a proporção antes de a imagem carregar, e é isso que evita o salto.
- Indicador de carregamento animado (giro ou brilho) na área reservada: a regra pede só o fundo neutro.
- Usar o componente de imagem com substituta do kit (`FallbackImage`) ou mostrar mensagem própria quando a imagem falha: a ampliação continua com a imagem simples de hoje, e a área com fundo neutro e o texto alternativo bastam (RN-06, decisão da PO). O kit também não escreve texto (RN-09).
- Cortar ou preencher a área com a imagem (corte ao estilo "cobrir"): a regra pede a imagem inteira.
- Mudar a posição dos botões, o contador, o fundo escurecido ou a animação de abertura.
- Mudar o tamanho máximo da imagem sem reserva (até a largura da tela e 90% da altura): é o comportamento de hoje e continua igual quando nenhuma imagem traz proporção.
- Atraso artificial ou imagem vinda da internet no catálogo para simular a imagem lenta (RN-10).
- Subir o número da versão, a entrada no histórico de mudanças e a publicação da rc.2: ficam com a tarefa de publicação da versão, como na rc.1.
- Enviar a wiki antes do merge.

## Desenho

### Como as partes se encaixam

- Componente: lê as proporções das imagens, descarta as inválidas e, se sobrar ao menos uma, liga a reserva. Calcula a maior das proporções informadas e a entrega ao estilo por uma variável de estilo (por exemplo, `--uk-lightbox-ratio`); desenha uma moldura em volta da imagem e a área de legendas empilhadas. Imagens sem proporção usam a mesma moldura. Sem nenhuma proporção válida, desenha exatamente a estrutura de hoje.
- Estilo da moldura: `aspect-ratio` com a variável; a imagem preenche a moldura com `object-fit: contain`, o que a mantém inteira e centralizada. O fundo da moldura é o token de imagem que ainda não apareceu (`--bg-placeholder`, o mesmo do `FallbackImage`), sem acompanhar a carga da imagem (só estilo).
- Caber na tela (RN-03, revisão da Helena): a caixa inteira (moldura, espaço da legenda e contador) cabe na área visível. Como a altura da legenda reservada só é conhecida pelo navegador, a moldura não pode usar só uma fração fixa da altura da tela.
  - A figura com reserva precisa de altura definida (ocupa a altura livre da área da ampliação, descontado o contador); sem isso, a medida pela altura do contêiner (`cqh`) vale zero.
  - Medidas de altura da tela usam `dvh`, não `vh`, para respeitar a barra do navegador do celular.
  - A figura é uma grade com a linha da imagem `minmax(<piso>, 1fr)` e a da legenda `auto`; a linha da imagem é um contêiner de tamanho e a moldura usa `width: min(100cqw, calc(100cqh * var(--uk-lightbox-ratio)))` com `aspect-ratio`.
  - Antes dessa declaração, uma declaração de reserva para navegador sem medida por contêiner: `max-width: 100%` e altura limitada pela tela visível (`dvh`), para que nada passe da tela mesmo com encaixe menos preciso.
  - Dentro da moldura, a regra atual de `.uk-lightbox__image` (altura máxima de 90% da tela) é neutralizada: a imagem ocupa largura e altura 100% da moldura, com `object-fit: contain`. A regra atual continua igual para a ampliação sem reserva.
  - Piso (RN-03a, D-08): uma variável local da ampliação (por exemplo, `--uk-lightbox-image-min`), de preferência múltiplo de tokens de espaço (por exemplo, `calc(var(--space-16) * 2)`), sem valor novo no kit e sem número solto; usada em `minmax(var(--uk-lightbox-image-min), 1fr)`. O valor exato fica na implementação e é mostrado à Helena.
  - Rolagem no caso extremo (RN-03a, D-09): a figura com reserva é a única região que pode rolar (`overflow-y: auto`, sem rolagem lateral). O botão de fechar, as setas e o contador ficam fora dela, no posicionamento de hoje, com o alvo de toque de 44 pixels (`--hit-min`). A figura só recebe `tabindex="0"` quando rola de verdade e não tem elemento focável dentro (hoje, imagem e legendas não recebem foco). O componente detecta o transbordo no navegador comparando a altura do conteúdo com a da região (`scrollHeight` maior que `clientHeight`) e refaz a conta quando o tamanho muda (observador de tamanho, criado e desfeito em efeito, nunca no servidor) e quando a imagem atual troca. Sem transbordo, a figura não recebe foco e a ordem do Tab é a de hoje. Sem nome nem texto novo do kit; a verificação automática de acessibilidade confirma que isso não cria violação. Se a detecção não for viável na implementação, a limitação é registrada aqui e o caminho volta para decisão. O foco visível dentro da região usa o anel de foco do kit.
  - A técnica final é decisão do Marcos, a confirmar na revisão e com a Helena.
- Celular: a moldura usa toda a largura disponível, descontado só o espaçamento da ampliação (sem margem extra).
- Cores forçadas: dentro do bloco `@media (forced-colors: active)`, a moldura ganha `outline: var(--border-width) solid CanvasText` (contorno, que não muda o tamanho).
- Legendas: um único `figcaption`, último filho da `figure` (o HTML só permite um), em grade de uma célula. Todas as legendas do conjunto ficam empilhadas nessa mesma célula (`grid-area: 1 / 1`), e a maior define a altura. As que não são a atual recebem uma classe modificadora com `visibility: hidden` (que também tira do foco e da leitura) e `aria-hidden="true"`. A legenda atual fica alinhada ao topo da célula (`align-self: start`), junto da imagem, e a sobra transparente fica embaixo, antes do contador. A faixa de fundo (`--bg-raised`, com `--text-body` como hoje) fica só na legenda atual, do tamanho do texto. A legenda quebra com `overflow-wrap: anywhere` e largura mínima zero, como no ajuste da palavra longa (issue #22), e fica limitada à largura da moldura.
- Servidor: a ampliação continua devolvendo nada no servidor (só aparece depois que a página carrega). A variável de estilo é aplicada pelo navegador ao montar, não vai em HTML do servidor.

### Contratos (proposta, nomes finais na implementação)

- Imagem: `{ src: string; alt: string; caption?: string; aspectRatio?: number }`. As demais propriedades da ampliação não mudam.
- O tipo da imagem não é exportado com nome, mas a descrição de tipos gerada para o pacote inclui o campo novo como opcional. A mudança só soma: não quebra quem usa.
- Classes novas, todas com o prefixo `uk-`: uma para a figura com reserva, uma para a moldura, uma para cada legenda empilhada e um modificador para a legenda que não é a atual. As regras de hoje de `.uk-lightbox__image` (largura máxima 100%, altura máxima 90vh, `object-fit: contain`) e de `.uk-lightbox__caption` (cor de texto de corpo e fundo elevado) ficam como estão; a reserva entra em regras novas, para que os testes de estilo atuais não mudem.

### O que o teste automático cobre e o que fica para o navegador

O ambiente de teste dos componentes não calcula tamanhos nem carrega o `components.css`. Por isso a reserva é provada em duas metades:

- Testes do componente: presença da moldura antes de qualquer evento de carga (imagem lenta); o valor da variável igual à maior proporção informada e igual em todas as posições; conjunto misto (variável igual à maior das informadas, imagem sem proporção dentro da mesma moldura); proporções inválidas ignoradas; estrutura das legendas (todas presentes, só a atual sem `aria-hidden` e sem a classe de escondida, um único `figcaption`); nenhum elemento alcançável pelo Tab dentro das legendas escondidas; aviso ao leitor de tela só com a atual; figura focável (`tabindex="0"`) só quando as medidas simuladas indicam transbordo (altura do conteúdo maior que a da região, simulada nas propriedades de medida do elemento, com o observador de tamanho substituído por um dublê, por ser fronteira do navegador), sem foco quando não há transbordo, voltando a não ter foco quando o tamanho muda e o transbordo some, alcançada pelo Tab entre os controles quando focável, com o botão de fechar, as setas e o contador fora dela; imagem com o texto alternativo depois de um evento de falha; estrutura de hoje sem proporção; verificação de acessibilidade; checagem de tipos.
- Testes de estilo (Node, lendo o `components.css`, como `lightboxStyle.test.ts` e `longWord.test.ts`): `aspect-ratio` com a variável; altura definida na figura com reserva; medidas de altura da tela em `dvh` e nenhum `vh` nas regras novas; declaração de reserva com `max-width: 100%` antes da medida por contêiner; imagem com largura e altura 100% e `object-fit: contain` dentro da moldura; piso da linha da imagem pela variável local, feita de tokens de espaço e sem número solto; figura com `overflow-y: auto` e sem rolagem lateral; anel de foco na figura focável; fundo `--bg-placeholder`; legendas na mesma célula, legenda atual alinhada ao topo, `visibility: hidden` na que não é a atual; quebra de palavra longa; contorno `var(--border-width) solid CanvasText` na moldura dentro do bloco de cores forçadas; regra atual de `.uk-lightbox__image` sem mudança; nenhuma cor solta.
- Conferência no navegador de verdade (QA e Helena), lista mínima: 320 pixels em pé e deitado; legenda longa (também com o celular deitado, conferindo o piso da imagem, a rolagem só da figura, o botão de fechar, as setas e o contador sempre visíveis, rolar pelo teclado e pelo leitor de tela, e o foco visível dentro da região que rola); imagem em pé dentro da área larga; imagem sem proporção; sem proporção nenhuma, igual a antes no computador e no celular; sem pulo ao trocar de imagem nem quando a imagem chega com a rede limitada; cores forçadas com o contorno; leitor de tela lendo e anunciando só a legenda atual.

## Plano de execução

- Fase 1 (sequencial): T1.
  - Gate de fase: `npm run typecheck`, `npm run build`, `npm run test:node`, `npm run test:components` e `npm run catalog`.
- Fase 2 (paralelo): T2, depois T3 (mesmos arquivos, em sequência) | T4 [P] | T5 [P].
  - T4 e T5 só dependem do contrato fixado em T1 e não tocam nos arquivos de T2 e T3. T5 é em outro repositório (o clone da wiki).
  - Gate de fase: o mesmo da fase 1, mais abrir o catálogo gerado em tela de computador e em 320 pixels de largura e navegar pelos dois exemplos da ampliação com mouse e teclado.
- Fase 3: T6.
  - Gate de fase: o mesmo, mais a conferência da QA e da Helena descrita no Desenho.

O projeto não tem lint nem formatador configurados (nem no `package.json` nem no CI), então os gates não incluem essas checagens. O typecheck leva menos de um segundo (medido em 2026-12-17), então fica em todo gate de tarefa.

## Tarefas

### T1 Contrato da proporção opcional

- **O quê:** aceitar a proporção opcional em cada imagem e provar que, sem ela, a ampliação desenha exatamente a estrutura de hoje.
- **Onde:** `src/components/Lightbox.tsx` (tipo da imagem) e `src/components/test/Lightbox.test.tsx` (bloco novo; testes antigos intocados).
- **Dev:** Marcos
- **Depende de:** nada
- **Reaproveita:** o bloco de `expectTypeOf` que já existe no teste da ampliação.
- **Atende:** RN-01, RN-08; CA-17, CA-18, CA-21, CA-22
- **Pronto quando:**
  - A checagem de tipos aceita imagem com `aspectRatio` numérico e sem `aspectRatio`, e recusa `aspectRatio` de texto.
  - Um teste confirma que, sem proporção, não há moldura, nem variável de proporção, nem legendas empilhadas.
  - A descrição de tipos gerada pelo build mostra o campo opcional.
  - Nenhum teste antigo alterado.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "aceita a proporção opcional como número e recusa texto pela checagem de tipos".
- **Gate:** `npm run typecheck`, `npm run test:components` e `npm run build`.
- **Modelo:** economico
- **Status:** feita (commit b2a9330). Vermelho antes: o typecheck aceitava `aspectRatio` de texto. Gate verde. Desvio: o import do vitest no teste antigo ganhou `beforeEach` e `afterEach`, sem nenhum teste antigo alterado.

### T2 Moldura reservada da imagem

- **O quê:** com a reserva ligada, desenhar a moldura da imagem no tamanho da maior proporção informada, com o fundo neutro, cabendo na tela, com cada imagem (inclusive as sem proporção) inteira e centralizada dentro dela e o mesmo tamanho em todas as posições.
- **Onde:** `src/components/Lightbox.tsx`, `src/styles/components.css` (regras novas logo depois das da ampliação), `src/components/test/Lightbox.test.tsx` e `src/styles/test/lightboxStyle.test.ts` (testes novos; antigos intocados).
- **Dev:** Marcos
- **Depende de:** T1
- **Reaproveita:** o token `--bg-placeholder` e o modelo do `FallbackImage` (só o fundo; o componente não entra); `findRules` e `removeMediaBlocks` dos testes de estilo; `runAxe`.
- **Atende:** RN-01, RN-02, RN-03, RN-03a, RN-06, RN-07; CA-01 a CA-08 (com CA-07a, CA-07b e CA-07c), CA-16a, CA-16b, CA-18, CA-20
- **Pronto quando:**
  - A moldura existe antes de qualquer evento de carga da imagem e a variável de proporção vale a maior do conjunto.
  - Conjunto misto: a variável vale a maior das informadas e a imagem sem proporção aparece dentro da mesma moldura, com a mesma variável.
  - Proporções inválidas são ignoradas; todas inválidas dão a estrutura de hoje.
  - A variável é a mesma na primeira, numa do meio e na última imagem.
  - Depois de um evento de falha, a moldura continua e a imagem continua encontrada pelo texto alternativo, sem imagem substituta.
  - O estilo segue o Desenho: figura com altura definida; medidas em `dvh`, sem `vh` nas regras novas; declaração de reserva com `max-width: 100%` e altura limitada antes da medida por contêiner; moldura com `aspect-ratio` e `width: min(100cqw, calc(100cqh * var(...)))`; piso da linha da imagem pela variável local feita de tokens de espaço; figura como única região que rola, na vertical; largura toda no celular; fundo `var(--bg-placeholder)`; imagem com largura e altura 100% e `object-fit: contain` dentro da moldura; contorno `var(--border-width) solid CanvasText` em cores forçadas.
  - A figura recebe `tabindex="0"` só quando rola de verdade (altura do conteúdo maior que a da região) e não tem elemento focável dentro, e perde o foco quando o transbordo some; a conta é refeita quando o tamanho muda e quando a imagem troca. Teste com as medidas simuladas e o observador de tamanho como dublê. Sem transbordo ou sem reserva, a figura não recebe foco e a ordem do Tab é a de hoje. Sem nome nem texto novo do kit. Se a detecção não for viável, registrar a limitação na especificação (pelo relato à sdd) antes de seguir.
  - O botão de fechar, as setas e o contador ficam fora da figura.
  - `runAxe` sem violação com a figura focável.
  - As regras de hoje de `.uk-lightbox__image` não mudam; nenhuma cor solta fora do `CanvasText` de cores forçadas.
  - `runAxe` sem violação na primeira, numa do meio e na última imagem.
  - Gate verde.
- **Teste:** unitário e de estilo. Deve falhar primeiro: "com proporção, a moldura da imagem já existe antes de a imagem carregar, com a maior proporção do conjunto".
- **Gate:** `npm run typecheck`, `npm run test:node`, `npm run test:components` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit e3a6dee, com a correção 3ecb0b4). Vermelho antes: 9 testes de componente (moldura, variável e observador de tamanho inexistentes) e 13 testes de estilo com "regra não encontrada". Gate verde. Desvios: os testes de estilo novos ficaram num arquivo novo, `src/styles/test/lightboxReserve.test.ts`, para não tocar em `lightboxStyle.test.ts`; a conferência no Chrome sem janela (320x568, 568x320 e 1200x800) achou a linha da imagem com altura zero, porque a figura em grade herdava `align-items: center`, corrigido com `align-self: stretch` na linha da imagem (3ecb0b4, com teste de estilo vermelho antes). Apontar à Helena e à QA: em 568x320 com legenda longa, a figura rola na vertical (piso de 128 pixels), a barra de rolagem fica sob o botão de fechar e as setas sobrepõem a legenda, como já sobrepõem hoje.

### T3 Legendas empilhadas com o espaço da maior

- **O quê:** com a reserva ligada e alguma legenda no conjunto, desenhar todas as legendas empilhadas na mesma célula dentro de um único `figcaption`, com só a atual visível, lida e anunciada, as outras fora do foco, e a quebra de linha da legenda longa.
- **Onde:** `src/components/Lightbox.tsx`, `src/styles/components.css`, `src/components/test/Lightbox.test.tsx` e `src/styles/test/lightboxStyle.test.ts`.
- **Dev:** Marcos
- **Depende de:** T2
- **Reaproveita:** o padrão de quebra de palavra longa do `longWord.test.ts` (issue #22); os testes de Tab e Shift+Tab que já existem como modelo; `runAxe`.
- **Atende:** RN-04, RN-05, RN-07, RN-09; CA-09 a CA-16 (com CA-12a), CA-18, CA-20
- **Pronto quando:**
  - Há um único `figcaption`, último filho da `figure`, com todas as legendas do conjunto.
  - Só a legenda atual fica sem `aria-hidden` e sem a classe de escondida; as outras têm as duas.
  - Nenhum elemento alcançável pelo Tab dentro das legendas escondidas; Tab e Shift+Tab percorrem só os controles, como hoje.
  - O aviso ao leitor de tela traz só o contador e a legenda atual, como hoje.
  - Imagem atual sem legenda num conjunto com legendas: espaço presente, nenhuma legenda visível, nenhum texto escrito pelo kit.
  - Conjunto sem nenhuma legenda: nenhum `figcaption`.
  - Estilo: legendas na mesma célula da grade, legenda atual alinhada ao topo com a sobra transparente embaixo, `visibility: hidden` na escondida, faixa de fundo `--bg-raised` com `--text-body` só na atual e do tamanho do texto, `overflow-wrap: anywhere`, largura mínima zero e limite na largura da moldura.
  - `runAxe` sem violação; testes de foco, setas, Esc, clique no fundo e servidor passam sem alteração.
  - Gate verde.
- **Teste:** unitário e de estilo. Deve falhar primeiro: "com proporção, todas as legendas ocupam a mesma área e só a da imagem atual é lida".
- **Gate:** `npm run typecheck`, `npm run test:node`, `npm run test:components` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit da4da23). Vermelho antes: 5 testes de componente e 5 de estilo falhando antes da mudança no componente. Gate verde.

### T4 [P] Catálogo: exemplo com reserva de espaço

- **O quê:** acrescentar ao catálogo um segundo exemplo da ampliação, com reserva, mantendo o exemplo atual como está.
- **Onde:** `src/catalog/overlaySamples.tsx`.
- **Dev:** Marcos
- **Depende de:** T1
- **Reaproveita:** o `LightboxExample` e o gerador de retângulos de exemplo do próprio arquivo (com largura e altura variáveis).
- **Atende:** RN-09, RN-10; CA-23
- **Pronto quando:**
  - O exemplo novo tem uma imagem larga e uma em pé com proporção, uma imagem sem proporção, uma legenda curta, uma longa com palavra comprida, uma imagem sem legenda e uma imagem cujo endereço não carrega.
  - Nenhum atraso artificial nem imagem vinda da rede.
  - Os textos do exemplo vêm do catálogo, não do kit.
  - A amostra de servidor do kit não muda.
  - `npm run catalog` gera o catálogo sem erro.
  - Gate verde.
- **Teste:** nenhum automático novo (é exemplo de catálogo); conferência no gate de fase.
- **Gate:** `npm run typecheck` e `npm run catalog`.
- **Modelo:** economico
- **Status:** feita (commit 287b686). Gate verde. Desvio: o exemplo do catálogo ganhou um teste novo, `src/catalog/test/lightboxReserveSample.test.tsx`, além da conferência prevista. A amostra de servidor não mudou.

### T5 [P] Wiki: página da ampliação

- **O quê:** documentar a nova propriedade e a reserva de espaço na página da ampliação da wiki, num registro local separado no clone da wiki.
- **Onde:** `Componente-Lightbox.md` no clone da wiki (`/home/felipe/pessoal/ui-kit.wiki-clone`).
- **Dev:** Marcos (o envio, depois do merge, é do Bruno)
- **Depende de:** T1
- **Reaproveita:** a tabela de propriedades e o exemplo que já estão na página.
- **Atende:** RN-11; CA-24
- **Pronto quando:**
  - A tabela mostra que cada imagem aceita a proporção opcional, com o que acontece com e sem ela.
  - Há um parágrafo sobre a maior proporção, o conjunto misto, a caixa que sempre cabe na tela, a maior legenda, a imagem sem legenda e a imagem que falha, e um exemplo com a proporção.
  - O registro local foi feito no clone, sem envio.
- **Teste:** nenhum; releitura da página.
- **Gate:** releitura e `git show --stat HEAD` no clone.
- **Modelo:** economico
- **Status:** feita (commit local 4035b45 no clone da wiki, sem envio; o envio é do Bruno depois do merge).

### T6 Gate final e conferência no navegador

- **O quê:** rodar o gate completo e entregar à QA e à Helena a lista de conferência no navegador.
- **Onde:** todo o projeto.
- **Dev:** Marcos
- **Depende de:** T3, T4, T5
- **Reaproveita:** o comando de geração do catálogo.
- **Atende:** CA-07, CA-16, CA-17, CA-18, CA-19, CA-22, CA-23
- **Pronto quando:**
  - Typecheck, build, testes de lógica, testes de componentes e catálogo passam.
  - `git diff main --stat` não mostra teste antigo alterado nem mudança na amostra de servidor.
  - A lista de conferência do Desenho foi entregue à QA e à Helena.
- **Teste:** suíte completa.
- **Gate:** `npm run typecheck`, `npm run build`, `npm run test:node`, `npm run test:components` e `npm run catalog`.
- **Modelo:** economico
- **Status:** feita. Gate verde: typecheck, `npm test` (935 testes, 0 falhas), build e catálogo. A amostra de servidor não mudou. Falta a conferência no navegador da QA e da Helena, incluindo o ponto de 568x320 registrado na T2.

## Achados da revisão e da QA

Revisão da designer (Helena):

- A-01 (ajuste obrigatório, corrigido): em cores forçadas, o contorno da moldura era desenhado por fora; com a moldura na largura toda da figura, o corte da rolagem lateral da figura escondia as laterais do contorno. Corrigido desenhando o contorno por dentro (`outline-offset: calc(var(--border-width) * -1)` na regra de cores forçadas, sem valor novo no kit), no commit 44710fa, com teste de estilo vermelho antes e verde depois. Gate verde: typecheck, `npm test`, build e catálogo. (RN-06; CA-16b)
- A-02 (aceito pela designer): no celular deitado com legenda longa, caso extremo, as setas ficam sobre a legenda, como já ficam hoje, e a barra de rolagem fica sob o botão de fechar. Aceito como está nesta entrega. Sugestão de issue à parte para afastar as setas do texto; a orchestrator avisa a PO. (RN-03a; CA-07a)
- A-03 (observação para a QA): num celular em pé com imagem larga, pode sobrar um vão entre a imagem e a legenda. Conferir na verificação no navegador. (RN-02, RN-04; CA-12a, CA-16a)

Revisão de código (reviewer), PR #63 em rascunho:

- S1 (sugestão, atendida): a medida do transbordo quando um filho da figura muda de tamanho não tinha teste. Novo teste no commit 8eb2490: dispara o observador de tamanho de um filho com transbordo simulado e espera que a figura fique focável. O vermelho foi provado por mutação, tirando a linha que observa os filhos. Gate verde: typecheck, `npm test` (936 testes), build e catálogo. (RN-03a; CA-07c)
- S2 (sugestão, não feita de propósito): a primeira declaração de largura da moldura fica, porque é a alternativa para navegador sem medida por contêiner. (RN-03; CA-07b)

## Dúvidas

### Decididas

- D-01: A reserva da legenda só liga quando ao menos uma imagem traz proporção. (PO (Rika), como recomendado; RN-01 e RN-04)
- D-02: Conjunto misto: a área segue a maior das proporções informadas e as imagens sem proporção cabem dentro dela sem mudar o tamanho; sem nenhuma proporção, comportamento de hoje. A caixa nunca passa da área visível da tela, também em 320 pixels. (PO (Rika); RN-01, RN-02 e RN-03)
- D-03: Proporção inválida conta como não informada. (recomendação adotada, o usuário pediu seguir o recomendado; RN-01)
- D-04: Num conjunto com imagens largas e em pé, a área segue a mais larga e a imagem em pé fica menor; no celular, a área usa toda a largura disponível. (confirmado pela PO (Rika) e pela designer (Helena); RN-02)
- D-05: O espaço da legenda de uma imagem sem legenda fica transparente; a legenda atual alinha ao topo, junto da imagem, com a sobra embaixo; a faixa de fundo cobre só o texto. (confirmado pela PO (Rika) e pela designer (Helena); RN-04)
- D-06: Depois que a imagem carrega, a sobra em volta de uma imagem mais estreita continua com `--bg-placeholder`; em cores forçadas, a área ganha contorno. (confirmado pela PO (Rika) e pela designer (Helena); RN-06)
- D-07: No catálogo, a imagem lenta não é simulada; aparece uma imagem que não carrega, e a lentidão fica para o teste automático e a conferência com a rede limitada. (recomendação adotada, o usuário pediu seguir o recomendado; confirmado pela PO (Rika) e pela designer (Helena); RN-10)
- Imagem que falha: a ampliação continua com a imagem simples de hoje, sem o `FallbackImage`. (PO (Rika); RN-06)
- Legendas reservadas fora de vista ficam fora da leitura e do foco; só a atual é lida e anunciada. (PO (Rika); RN-04)

- D-08: O piso da área da imagem é uma variável local da ampliação, de preferência múltiplo de tokens de espaço, sem valor novo no kit nem número solto; o valor exato sai na implementação. (decidido pela orchestrator, pela instrução do usuário de seguir o recomendado, e confirmado pela PO (Rika) e pela designer (Helena); RN-03a)
- D-09: No caso extremo, a figura rola por dentro da área visível, sem cortar a legenda; o botão de fechar, as setas e o contador ficam fora da rolagem, sempre visíveis; a região que rola é alcançável pelo teclado (focável quando não contém elemento focável), sem texto novo do kit. (decidido pela orchestrator, pela instrução do usuário de seguir o recomendado, e confirmado pela PO (Rika) e pela designer (Helena); RN-03a)

### Em aberto

Nenhuma.

Aprovação: marcada como aprovada pela orchestrator em 2026-12-17, pela instrução permanente do usuário de seguir o recomendado, sem aprovação explícita do usuário a esta especificação.
