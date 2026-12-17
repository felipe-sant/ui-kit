# Componentes com comportamento, lote B: entrada ao rolar, seção com título, troca entre esqueleto, erro e dados, e cartão de estado

> Status: em-andamento
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/16-componentes-com-comportamento-lote-b
> Criada em: 2026-12-17

Issue: #16 (lote B de dois; o lote A, com diálogo, ampliação de imagem e menu suspenso, já está na `main`)

## Objetivo

Levar ao kit os componentes da issue #16 que ainda faltam, para o portfólio poder apagar as cópias locais e usar o kit por inteiro:

1. **Entrada ao rolar** (Reveal): o conteúdo que está abaixo da área visível entra com uma animação curta na primeira vez que aparece na tela.
2. **Seção com título** (Section): um bloco de página com título no nível escolhido por quem usa o kit (h2 a h6) e dica opcional.
3. **Troca entre esqueleto, erro e dados** (SkeletonSwap): mostra só um de três: o esqueleto enquanto carrega, o erro quando falha ou os dados quando chegam.
4. **Seção assíncrona** (AsyncSection): junta a seção com título, a troca acima e o aviso de falha com "tentar de novo" da issue #15 (LoadError), mantendo os dados anteriores abaixo do aviso quando uma nova tentativa falha.
5. **Cartão de estado** (StateCard): um cartão para os estados vazio, erro e informação, com texto, ícone e ação vindos por propriedade.

Cada um nasce com teste escrito antes, passa na verificação automática de acessibilidade e no uso só com o teclado, carrega sem acessar a janela do navegador, aparece no catálogo com exemplo de verdade e ganha página na wiki.

## Regras

Gerais (valem para os cinco):

- RN-01: Nenhum componente novo traz texto padrão, em nenhum idioma. Todo texto visível e todo texto lido pelo leitor de tela chega por propriedade. (usuário)
- RN-02: Cada componente tem os testes escritos antes do código, vistos falhando pelo motivo certo. (issue #16, usuário)
- RN-03: Cada componente passa na verificação automática de acessibilidade do kit no uso correto, em cada estado. (issue #16)
- RN-04: Cada componente funciona com uso só do teclado: nada que se alcança com o mouse fica fora do alcance do Tab. (usuário)
- RN-05: Importar o kit não acessa a janela do navegador; os cinco componentes podem ser renderizados no servidor. (issue #16, usuário)
- RN-06: Todo controle que se toca tem pelo menos o alvo mínimo de toque do kit (`hit-min`). (usuário)
- RN-07: Toda animação dos componentes novos usa a duração curta do kit (`dur-fast`), com a curva padrão, e não acontece quando a pessoa pede movimento reduzido. Exceção: a entrada da Reveal (RN-13b). (usuário)
- RN-08: O código não usa conversões forçadas de tipo nem a afirmação de que um valor não é nulo. (usuário)
- RN-09: Cada componente aparece no catálogo do kit com exemplo que funciona de verdade. (issue #16, usuário)
- RN-10: Cada componente tem página na wiki, no mesmo roteiro das páginas existentes, e entra nas listas de componentes da wiki. A wiki é escrita em commits locais no clone e só é enviada depois do merge. (issue #16, usuário)
- RN-11: A aparência segue a orientação da designer, Helena, registrada em "Orientação visual" no Desenho, e é revisada por ela no catálogo antes do merge. Usa só os tokens que já existem, por variável, classes com o prefixo `uk-`, nenhum valor solto que já tenha token e nenhuma cor nova. (usuário; orientação: Helena)
- RN-12: Os componentes existentes continuam iguais, na aparência e no comportamento. (usuário)
- RN-12b: Cada componente tem um tamanho só. (usuário)
- RN-12c: Movimento reduzido vale do mesmo jeito que no resto do kit: pedido pelo sistema (quando a página não escolheu outro modo, sem `data-motion` na raiz) ou pela página (`data-motion="reduced"`). Se a preferência muda com a página aberta, os componentes acompanham. (usuário; Helena; product-owner, Rika, D-B05)

Entrada ao rolar (Reveal):

- RN-13: O conteúdo anima só na primeira vez que entra na tela. Sair e voltar à tela não anima de novo. (usuário e product-owner)
- RN-13a: Só anima o que está abaixo da área visível quando a página carrega. O que já está visível ao carregar aparece direto e nunca fica escondido. (product-owner, Rika, D-B03)
- RN-13d: Quando o conteúdo está dentro de uma caixa com rolagem vertical, a Reveal considera também a parte visível dessa caixa: o que está abaixo da parte visível da caixa anima ao aparecer, mesmo estando dentro da janela. Na página inteira, sem caixa com rolagem, nada muda. (product-owner, Rika, D-B24)
- RN-13b: A entrada aparece (opacidade de 0 a 1) e sobe um pouco, só na vertical, sempre na mesma direção, sem direção por propriedade. Dura `dur-base` (180 ms), com a curva padrão. É exceção justificada à RN-07: o `dur-fast` vale para movimento de controle (botões, chips, menu), e a entrada de conteúdo é decisão da designer; o `dur-base` também zera com movimento reduzido pelos tokens. O reviewer (Fábio) e a QA (Gabi) devem ser avisados da exceção. (product-owner, Rika, D-B02; Helena; exceção registrada a pedido do dev, Tiago, C-01)
- RN-13c: Quem usa pode atrasar a entrada por um passo opcional, um número de 0 a 5, padrão 0. O atraso é o passo vezes o token `stagger`. Passo fora da faixa vira o limite mais próximo. Com movimento reduzido não há atraso. (product-owner, Rika, D-B01; Helena; C-02)
- RN-14: Com movimento reduzido, o conteúdo aparece direto, sem animação e sem ficar escondido antes; se a preferência passa a reduzido com a página aberta, o que estava escondido aparece direto. (usuário e product-owner, D-B05)
- RN-15: Quando o navegador não consegue observar a rolagem, o conteúdo aparece direto, nunca escondido. (usuário e product-owner)
- RN-16: Antes de a página carregar no navegador (renderização no servidor ou sem JavaScript), o conteúdo sai visível, nunca escondido. (proposta aprovada, D-B22)
- RN-16b: Quando a pessoa chega com Tab num elemento ainda escondido, o conteúdo fica visível. (product-owner, Rika, D-B04)

Seção com título (Section):

- RN-17: A seção tem um título visível, vindo por propriedade, que também é o nome da seção para o leitor de tela. O id do título vem por propriedade. (usuário, D-B08)
- RN-18: O nível do título vem por propriedade, é obrigatório, sem padrão, e aceita de 2 a 6. (usuário; product-owner, Rika, D-B06 e D-B07)
- RN-18b: A seção pode ter uma dica opcional abaixo do título. O título pode receber foco por código, sem entrar na ordem do Tab. Tom do título, largura máxima por propriedade e entrada ao rolar embutida ficam fora. (product-owner, Rika, D-B09)

Troca entre esqueleto, erro e dados (SkeletonSwap):

- RN-19: SkeletonSwap e AsyncSection são dois componentes. O SkeletonSwap só troca entre esqueleto, erro e dados. O AsyncSection acrescenta a seção com título e o aviso de falha. (usuário e product-owner)
- RN-19a: O estado do SkeletonSwap é um campo com três valores exclusivos (carregando, erro, dados), e ele mostra só um de cada vez. (product-owner, Rika, D-B10; C-03)
- RN-19b: O conteúdo de erro é obrigatório; não há erro padrão. (product-owner, Rika, D-B11)
- RN-19c: O carregamento é anunciado ao leitor de tela por um texto opcional por propriedade, como no Skeleton; texto vazio ou só de espaços conta como ausente. A falha é anunciada pelo conteúdo de erro de quem usa. A chegada dos dados não é anunciada. (product-owner, Rika, D-B12)
- RN-19d: Voltar a carregar mostra o esqueleto de novo. (product-owner, Rika, D-B13)
- RN-19e: Durante a troca, o esqueleto que sai fica inerte e escondido do leitor de tela e nunca fica sobre os dados. (product-owner, Rika, CA-28 aprovada; Helena)

Seção assíncrona (AsyncSection):

- RN-20: O aviso de falha do AsyncSection é o LoadError do lote B da issue #15, sem criar outro. (usuário, D-B14)
- RN-20a: O AsyncSection recebe o estado (carregando, erro, dados) e um conteúdo de dados opcional. Com erro e conteúdo de dados anterior, mostra o aviso de falha acima dos dados; com erro sem dados, só o aviso; carregando, só o esqueleto (o aviso sai); com dados, só os dados. (usuário, D-B10; C-03)
- RN-20b: A falha é anunciada como alerta e não tira o foco de onde está quando aparece. (product-owner, Rika, D-B15)
- RN-20c: Ao acionar "tentar de novo" (o botão some, porque o estado volta a carregando), o foco vai para o título da seção. Se a nova tentativa falha, o foco vai para o aviso de falha. O foco nunca se perde no corpo da página. (product-owner, Rika, D-B15)

Cartão de estado (StateCard):

- RN-21: O cartão se chama StateCard e tem três estados: vazio, erro e informação. (usuário, D-B16; usuário e product-owner)
- RN-22: O texto principal é obrigatório e o texto de apoio é opcional. (product-owner, Rika, D-B17)
- RN-22a: O ícone é opcional, sem padrão por estado, escolhido por quem usa entre os ícones do kit. (product-owner, Rika, D-B18)
- RN-22b: A ação é opcional, com conteúdo livre (por exemplo, um Button ou ButtonLink de quem usa). (product-owner, Rika, D-B19)
- RN-22c: O estado erro é anunciado como alerta por padrão, e quem usa pode desligar o anúncio. Vazio e informação são conteúdo comum. (product-owner, Rika, D-B20)

## Critérios de aceite

Gerais:

- CA-01: QUANDO quem usa o kit tenta usar um dos componentes sem uma propriedade obrigatória (por exemplo, a seção sem título, sem id do título ou sem nível; o SkeletonSwap sem conteúdo de erro; o cartão sem texto principal) ENTÃO o projeto dele DEVE dar erro na checagem de tipos. (RN-01, RN-17, RN-18, RN-19b, RN-22)
- CA-02: QUANDO um dos componentes é mostrado, em qualquer estado, ENTÃO o sistema NÃO DEVE mostrar nem anunciar nenhum texto escrito pelo kit; só o que quem usa passou. (RN-01)
- CA-03: QUANDO cada componente é usado do jeito certo, em cada estado (Reveal antes e depois de entrar na tela; SkeletonSwap e AsyncSection carregando, com erro e com dados; AsyncSection com erro e dados anteriores; cartão nos três estados) ENTÃO a verificação automática de acessibilidade NÃO DEVE acusar violação. (RN-03)
- CA-04: QUANDO a pessoa usa só o teclado ENTÃO DEVE alcançar com Tab e acionar com Enter ou Espaço todo controle dos componentes (o "tentar de novo" e a ação do cartão), na ordem em que aparecem. (RN-04)
- CA-05: QUANDO o kit é importado num ambiente sem janela de navegador (como um servidor) ENTÃO a importação DEVE funcionar sem erro, e cada um dos cinco componentes DEVE ser renderizado sem erro. (RN-05)
- CA-06: QUANDO um componente tem um controle que se toca ENTÃO esse controle DEVE ter pelo menos o alvo mínimo de toque do kit (2,75rem) de altura. (RN-06)
- CA-07: QUANDO um componente anima ENTÃO a animação DEVE usar a duração `dur-fast` com a curva padrão do kit, exceto a entrada da Reveal, que usa `dur-base`; QUANDO a pessoa pede movimento reduzido, pelo sistema ou pela página, ENTÃO NÃO DEVE haver animação nem atraso. (RN-07, RN-12c, RN-13b)
- CA-08: QUANDO alguém abre o catálogo ENTÃO DEVE encontrar os cinco componentes, cada um com o nome e um exemplo que funciona de verdade, como descrito em "Orientação visual" no Desenho. (RN-09)
- CA-09: QUANDO alguém abre o catálogo num celular (360 pixels de largura) ENTÃO os exemplos novos DEVEM caber na tela sem rolagem lateral, e títulos e textos longos DEVEM quebrar linha. (RN-11)
- CA-10: QUANDO alguém abre o catálogo num computador ENTÃO o que já existia (tokens, ícones, troca de tema, exemplos do lote A e da #15) DEVE aparecer e funcionar como antes. (RN-12)
- CA-11: QUANDO os componentes aparecem em tema claro, escuro e com cores forçadas ENTÃO DEVEM usar só as cores do kit, sem cor nova. (RN-11)
- CA-12: QUANDO alguém lê a wiki ENTÃO DEVE encontrar uma página para cada componente novo, com quando usar, propriedades, exemplo, aparência e acessibilidade, e os cinco nas listas de componentes. (RN-10)
- CA-13: QUANDO a suíte completa roda depois da entrega ENTÃO os testes dos componentes existentes DEVEM passar sem alteração. (RN-12)

Entrada ao rolar (Reveal):

- CA-14: QUANDO o conteúdo está abaixo da área visível ao carregar, com movimento normal e o navegador capaz de observar a rolagem, ENTÃO ele DEVE ficar no estado escondido; QUANDO entra na tela ENTÃO DEVE passar ao estado visível, aparecendo e subindo um pouco. (RN-13, RN-13b)
- CA-14a: QUANDO o conteúdo já está na área visível ao carregar ENTÃO ele DEVE aparecer direto, sem passar pelo estado escondido. (RN-13a)
- CA-14b: QUANDO o conteúdo está dentro de uma caixa com rolagem vertical, abaixo da parte visível da caixa, mesmo estando dentro da janela, ENTÃO ele DEVE ficar escondido e animar ao aparecer na caixa; QUANDO já está na parte visível da caixa ao carregar ENTÃO DEVE aparecer direto; QUANDO não há caixa com rolagem (página inteira) ENTÃO o comportamento DEVE ser o mesmo de CA-14 e CA-14a. (RN-13a, RN-13d)
- CA-15: QUANDO o conteúdo já entrou uma vez, sai da tela e volta ENTÃO NÃO DEVE voltar ao estado escondido nem animar de novo, e o sistema DEVE parar de observar a rolagem dele depois da primeira entrada. (RN-13)
- CA-15a: QUANDO quem usa passa o passo 0, 3 ou 5 ENTÃO a entrada DEVE atrasar 0, 3 ou 5 vezes o token `stagger`; QUANDO passa um número abaixo de 0 ou acima de 5 ENTÃO DEVE valer 0 ou 5; QUANDO não passa ENTÃO DEVE valer 0. (RN-13c)
- CA-16: QUANDO a página pede movimento reduzido, ou o sistema pede e a página não escolheu outro modo, ENTÃO o conteúdo DEVE aparecer visível desde o início, sem animação, sem atraso e sem passar pelo estado escondido. (RN-12c, RN-14)
- CA-16a: QUANDO o conteúdo está escondido e a preferência passa a movimento reduzido com a página aberta ENTÃO ele DEVE aparecer direto. (RN-14)
- CA-17: QUANDO o navegador não oferece a observação de rolagem ENTÃO o conteúdo DEVE aparecer visível desde o início, sem erro. (RN-15)
- CA-18: QUANDO a Reveal é renderizada no servidor ENTÃO o resultado DEVE trazer o conteúdo no estado visível, nunca no escondido. (RN-16)
- CA-19: QUANDO a Reveal sai da tela de quem usa o kit (o componente é desmontado) antes de o conteúdo entrar ENTÃO o sistema DEVE parar de observar a rolagem, sem erro. (RN-13)
- CA-20: QUANDO o conteúdo ainda escondido tem um elemento focável e a pessoa chega nele com Tab ENTÃO o conteúdo DEVE ficar visível. (RN-16b)
- CA-21: QUANDO a Reveal está na tela ENTÃO ela NÃO DEVE mudar o que o leitor de tela lê do conteúdo: o conteúdo é lido igual antes e depois da entrada. (RN-03)

Seção com título (Section):

- CA-22: QUANDO a seção é mostrada ENTÃO DEVE ter o título no nível pedido, com o id recebido, e o leitor de tela DEVE anunciá-la como região com o título como nome. (RN-17, RN-18)
- CA-23: QUANDO quem usa o kit pede um nível fora de 2 a 6 ou não passa o nível ENTÃO o projeto dele DEVE dar erro na checagem de tipos. (RN-18)
- CA-24: QUANDO há duas seções na mesma página ENTÃO cada uma DEVE ter o próprio título como nome, sem trocar um pelo outro. (RN-17)
- CA-24a: QUANDO a seção recebe uma dica ENTÃO DEVE mostrá-la abaixo do título; QUANDO a dica é vazia ou só de espaços ENTÃO NÃO DEVE mostrar nada no lugar. (RN-18b; vazio como ausente: mesma regra do Skeleton e do LoadError)
- CA-24b: QUANDO o título é focado por código ENTÃO ele DEVE receber o foco; QUANDO a pessoa navega com Tab ENTÃO o título NÃO DEVE entrar na ordem. (RN-18b)

Troca entre esqueleto, erro e dados (SkeletonSwap):

- CA-25: QUANDO o estado é carregando ENTÃO o sistema DEVE mostrar só o esqueleto recebido, sem os dados nem o erro. (RN-19a)
- CA-26: QUANDO o estado é erro ENTÃO o sistema DEVE mostrar só o conteúdo de erro recebido, sem o esqueleto nem os dados. (RN-19a)
- CA-27: QUANDO o estado é dados ENTÃO o sistema DEVE mostrar só os dados. (RN-19a)
- CA-27a: QUANDO o estado é carregando e há texto de carregamento ENTÃO o leitor de tela DEVE ser avisado com esse texto; QUANDO o texto é vazio, só de espaços ou ausente ENTÃO NÃO DEVE haver aviso; QUANDO os dados chegam ENTÃO NÃO DEVE haver aviso. (RN-19c)
- CA-28: QUANDO o estado passa de carregando para dados ou erro ENTÃO o esqueleto que sai DEVE ficar inerte, escondido do leitor de tela e nunca sobre o conteúdo novo, e a troca DEVE ser um esmaecimento só de opacidade em `dur-fast`, imediata com movimento reduzido. (RN-07, RN-19e)
- CA-29: QUANDO o estado volta de dados ou erro para carregando ENTÃO o sistema DEVE mostrar o esqueleto de novo. (RN-19d)

Seção assíncrona (AsyncSection):

- CA-30: QUANDO a seção assíncrona é mostrada ENTÃO DEVE ter o título no nível pedido, com o id recebido, e se comportar como a seção com título (CA-22, CA-24a). (RN-18, RN-19)
- CA-31: QUANDO o estado é carregando ENTÃO DEVE mostrar só o esqueleto, sem o aviso nem os dados, mesmo que haja dados anteriores; QUANDO o estado é dados ENTÃO DEVE mostrar só os dados; as trocas seguem o SkeletonSwap (CA-27a, CA-28). (RN-19, RN-20a)
- CA-32: QUANDO o estado é erro e não há conteúdo de dados ENTÃO DEVE mostrar só o aviso de falha, entre o título e o lugar do conteúdo, com os textos vindos por propriedade. (RN-20, RN-20a)
- CA-32a: QUANDO o estado é erro e há conteúdo de dados anterior ENTÃO DEVE mostrar o aviso de falha acima dos dados, e os dados DEVEM continuar visíveis e utilizáveis. (RN-20a)
- CA-32b: QUANDO o aviso de falha aparece pela primeira vez ENTÃO ele DEVE ser anunciado como alerta e o foco NÃO DEVE sair de onde está. (RN-20b)
- CA-32c: QUANDO a pessoa aciona "tentar de novo", por clique ou teclado, ENTÃO o sistema DEVE avisar quem usa o kit e, quando o estado volta a carregando, o foco DEVE ir para o título da seção. (RN-20c)
- CA-32d: QUANDO a nova tentativa falha ENTÃO o foco DEVE ir para o aviso de falha. (RN-20c)
- CA-32e: QUANDO o "tentar de novo" some da tela ENTÃO o foco NÃO DEVE ficar no corpo da página. (RN-20c)

Cartão de estado (StateCard):

- CA-33: QUANDO o cartão é mostrado em cada um dos três estados ENTÃO DEVE mostrar o texto principal, o texto de apoio e o ícone quando recebidos, e o estado NÃO DEVE ser indicado só por cor. (RN-21, RN-22, RN-22a)
- CA-33a: QUANDO o texto de apoio, o ícone ou a ação não são passados ENTÃO NÃO DEVE aparecer nada no lugar deles; QUANDO o texto de apoio é vazio ou só de espaços ENTÃO conta como ausente. (RN-22, RN-22a, RN-22b)
- CA-33b: QUANDO o cartão recebe uma ação ENTÃO ela DEVE aparecer abaixo dos textos e funcionar com o teclado. (RN-22b, RN-04)
- CA-33c: QUANDO o estado é erro ENTÃO o cartão DEVE ser anunciado como alerta; QUANDO quem usa desliga o anúncio ENTÃO NÃO DEVE ser; QUANDO o estado é vazio ou informação ENTÃO NÃO DEVE ser anunciado como alerta. (RN-22c)
- CA-34: QUANDO quem usa o kit pede um estado fora dos três ou um ícone que não é do kit ENTÃO o projeto dele DEVE dar erro na checagem de tipos. (RN-21, RN-22a)
- CA-35: QUANDO o cartão é aberto num celular ENTÃO DEVE caber na largura da tela, com o texto longo quebrando linha, sem rolagem lateral. (RN-11)

## Critérios de sucesso

- Os cinco componentes estão exportados pelo kit, com tipos, e o portfólio consegue trocar Reveal, Section, SkeletonSwap e AsyncSection pelos do kit sem perder o comportamento descrito nos critérios.
- Cada componente tem testes escritos antes, vistos falhando, cobrindo caminho feliz, limites e erros.
- A verificação automática de acessibilidade passa em todos os estados de cada componente.
- A importação e a renderização dos cinco funcionam sem janela de navegador, e a Reveal sai visível do servidor.
- Os cinco aparecem no catálogo, aprovados pela Helena e verificados pela QA no navegador, e na wiki (só no clone local, sem envio antes do merge).
- Checagem de tipos, suíte completa e build passam ao fim de cada fase, sem teste existente alterado.

## Fora do escopo

- O aviso de falha (LoadError) e o ChipsSkeleton em si: são do lote B da issue #15 (Livia). Esta entrega só reaproveita o LoadError.
- O cartão de estado do portfólio (StatusCard, que mostra "trabalhando" ou "estudando"): é de domínio do site.
- Um ícone de informação (`info`) no kit: fica para depois da v1.0 (D-B23).
- Outros estados do cartão além de vazio, erro e informação.
- Tamanhos alternativos dos componentes (RN-12b).
- Na Section: tom do título, largura máxima por propriedade e entrada ao rolar embutida (RN-18b).
- Os componentes do lote A da #16 e os da #15.
- Envio (push) da wiki: só depois do merge, com autorização do usuário.
- Mudanças nos componentes existentes.

## Desenho

### Evidência: como o portfólio faz hoje

Lido no código do portfólio, como referência de comportamento:

- **Reveal**: esconde só o que está abaixo da dobra ao carregar (topo do elemento a partir de 88% da altura da janela), observa com margem inferior de 64 pixels, entra com atraso por passo (até 5 × `stagger`), desliza 1,25rem e dura `dur-slow`. No servidor, sai visível. Pula a animação com movimento reduzido ou sem observação de rolagem. O kit usa a distância e a duração da Helena (`space-6` e `dur-base`), não as do portfólio.
- **Section**: pede o id do título, tem dica opcional, título focável opcional, tom, contêiner e entrada ao rolar.
- **SkeletonSwap**: só tem carregando e dados; o esqueleto some por cima dos dados. O kit não sobrepõe (Helena).
- **AsyncSection**: mostra o aviso acima dos dados, sem título.
- **LoadError**: base do contrato combinado com a #15 (abaixo).

### Como as partes se encaixam

- **Reveal**: envolve o conteúdo de quem usa o kit. Sai visível do servidor. No navegador, depois de aparecer na tela, só esconde quando há movimento normal, observação de rolagem e o conteúdo está abaixo da área visível. "Abaixo da área visível" considera a janela e também a parte visível da caixa com rolagem vertical mais próxima que o envolve (ancestral com `overflow-y` `auto` ou `scroll`), para que o conteúdo dentro de uma caixa assim também anime (decidido na implementação, D-B24). Observa a rolagem até a primeira entrada e então para. Também revela quando algo dentro dele recebe foco. Acompanha a troca da preferência de movimento (a do sistema e o atributo `data-motion` da raiz) e, se ela passa a reduzido, revela na hora. O estado escondido, a entrada e o atraso são feitos por classes, com regra no CSS do kit: o passo chega ao CSS pelas classes `uk-reveal--step-0` a `uk-reveal--step-5`, e não por variável CSS (D-B25), e as regras de atraso usam o seletor `.uk-reveal.uk-reveal--step-N`, para o atraso valer também no estado visível (D-B26). Nada disso é lido na importação nem na renderização.
- **Section**: um elemento de seção ligado ao título (pelo id recebido) como nome; título no nível pedido, focável por código (sem entrar no Tab); dica opcional abaixo dele. Sem estado, sem efeitos.
- **SkeletonSwap**: recebe um dos três estados e mostra só o conteúdo correspondente. Na troca, o esqueleto que sai não fica por cima: ele é removido na hora (a troca remonta o conteúdo a cada mudança de estado, com `key={status}`), e o conteúdo novo (erro ou dados) entra no mesmo lugar com esmaecimento de opacidade em `dur-fast`, reaproveitando a animação `uk-appear` que já existe no kit (D-B27). Por remontar, os filhos de um estado são desmontados ao trocar de estado (ver a observação em T12). Não sabe nada de seção nem do aviso de falha.
- **AsyncSection**: compõe Section, SkeletonSwap e LoadError. No estado erro, mostra o LoadError entre o título (e a dica) e o SkeletonSwap e, se recebeu conteúdo de dados, mantém os dados abaixo dele, sem remontá-los (D-B31). Guarda uma marca interna de que "tentar de novo" foi acionado, para mover o foco ao título quando o estado volta a carregando ou chega a dados, e ao aviso (pela `ref` do LoadError) quando o estado seguinte é erro; a marca é zerada ao chegar a erro ou dados. O título é focado pelo id recebido.
- **StateCard**: sem estado interno; estado, textos, ícone, ação e anúncio chegam por propriedade. Usa o Icon do kit, decorativo.

### Contrato do LoadError (combinado com a Livia, lote B da #15, D-04 da especificação dela)

Arquivo `src/components/LoadError.tsx`, exportação padrão `LoadError`, reexportado na entrada do kit como `LoadError`. Chega a esta branch pela `main`, depois do merge da #15; a branch da #16 é atualizada com a `main` antes do PR.

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `title` | sim | Texto principal do aviso |
| `description` | não | Texto de apoio; vazio ou só espaços conta como ausente |
| `retryLabel` | sim | Rótulo do botão "tentar de novo" |
| `onRetry` | sim | Chamada ao acionar o botão |
| `id` | não | Id do contêiner |
| `announce` | não | Padrão ligado: papel de alerta; desligado: sem papel |
| `ref` | não | Referência ao contêiner (propriedade comum no React 19), usada para focar por código |
| `className` | não | Classe extra |

O contêiner tem `tabIndex -1`; o botão é o Button secundário do kit com o ícone `alert` decorativo; classes `uk-load-error`, `__text`, `__title`, `__description` e `__retry`. Sem texto padrão. A #15 também entrega o ChipsSkeleton, que este lote não usa.

### Contratos deste lote (nomes finais na implementação, seguindo estas decisões)

Reveal:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `children` | sim | Conteúdo que entra ao rolar |
| `step` | não | Passo do atraso, de 0 a 5, padrão 0; fora da faixa vira o limite mais próximo; chega ao CSS pela classe `uk-reveal--step-N` |

Section:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `headingId` | sim | Id do título, que liga o título à seção |
| `title` | sim | Título visível e nome da seção |
| `headingLevel` | sim | Nível do título: 2, 3, 4, 5 ou 6 |
| `hint` | não | Dica abaixo do título; vazia ou só espaços conta como ausente |
| `children` | sim | Conteúdo |

SkeletonSwap:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `status` | sim | `loading`, `error` ou `ready` |
| `skeleton` | sim | Esqueleto mostrado enquanto carrega |
| `error` | sim | Conteúdo mostrado no erro |
| `children` | sim | Dados |
| `loadingLabel` | não | Texto anunciado enquanto carrega; vazio ou só espaços conta como ausente |

AsyncSection:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `headingId`, `title`, `headingLevel`, `hint` | como na Section | Título e dica da seção |
| `status` | sim | `loading`, `error` ou `ready` |
| `skeleton` | sim | Esqueleto |
| `loadingLabel` | não | Como no SkeletonSwap |
| `errorTitle` | sim | Vai para `title` do LoadError |
| `errorDescription` | não | Vai para `description` do LoadError |
| `retryLabel` | sim | Vai para `retryLabel` do LoadError |
| `onRetry` | sim | Vai para `onRetry` do LoadError |
| `children` | não | Conteúdo de dados. Quem usa continua passando os dados anteriores quando a nova tentativa falha |

Composição com o SkeletonSwap (como implementado, D-B31, por causa da observação S3): o AsyncSection usa o SkeletonSwap só com `loading` ou `ready`. `loading` vira `loading`; `ready` e `error` viram os dois `ready`, com os dados como conteúdo, e por isso erro e dados compartilham o mesmo painel: ao passar de dados para erro, os dados anteriores não são remontados e o foco neles não se perde. Os dados nunca passam pelo espaço de erro do SkeletonSwap, que o AsyncSection preenche com `null`. O LoadError (com `ref` e a classe `uk-async-section__error`) fica fora do SkeletonSwap, entre o título (e a dica) e ele, e só aparece no estado erro. O SkeletonSwap continua com três valores exclusivos para quem o usa diretamente; o "aviso acima dos dados" é só do AsyncSection.

StateCard:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `variant` | sim | `empty`, `error` ou `info` |
| `title` | sim | Texto principal |
| `description` | não | Texto de apoio; vazio ou só espaços conta como ausente |
| `icon` | não | Nome de um ícone do kit, sem padrão por estado |
| `action` | não | Conteúdo livre abaixo dos textos (por exemplo, Button ou ButtonLink) |
| `announce` | não | Só no estado erro: padrão ligado (papel de alerta); desligado, sem papel |

### Orientação visual (Helena, 2026-12-17)

Só tokens existentes, nenhuma cor nova.

Movimento reduzido: os dois mecanismos do kit, uma regra dentro de `@media (prefers-reduced-motion: reduce)` para `:root:not([data-motion])` e outra para `:root[data-motion="reduced"]`. Os tokens `dur-*` e `stagger` já zeram sozinhos.

Reveal:

- Sobe `space-6` (1,5rem), com opacidade de 0 a 1, só na vertical.
- Duração `dur-base` (180 ms) e curva `ease` (RN-13b).
- Atraso `calc(var(--stagger) * passo)`, com o passo de 0 a 5.
- Anima só opacidade e deslocamento.
- Movimento reduzido: sem deslocamento nem esmaecimento, sempre visível.
- O estado escondido só existe depois que o código monta e observa; no servidor, sem JavaScript e sem observação, é visível.

Section:

- Contêiner com `max-width: var(--container-max)`, `margin-inline: auto` e `padding-inline: var(--pad-page)`.
- Espaço entre seções `space-12`.
- Título em `font-heading`, cor `text-strong`, `margin: 0`; tamanho e altura de linha do token do nível (h2 por padrão de estilo, h3 e h4 com os seus).
- Espaço entre título e conteúdo `space-6`.
- Em 360 pixels, o título quebra linha, sem rolagem lateral.

SkeletonSwap:

- Sem sobreposição: o esqueleto sai e os dados entram no mesmo lugar.
- Esmaecimento só de opacidade em `dur-fast` e `ease`; imediato com movimento reduzido.
- O esqueleto que sai nunca fica sobre os dados.

AsyncSection:

- Aviso entre o título e o conteúdo, na largura do contêiner, com `margin-bottom: var(--space-6)`.
- Visual do aviso é o do LoadError (H-04 da #15: `danger-surface`, borda `danger-ink`), sem alterar.
- Falha seguida de carregando: o aviso sai e o esqueleto volta.

StateCard:

- Fundo `bg-raised`, `border: var(--border-width) solid var(--border-subtle)`, cantos `radius`, espaço interno `pad-card`.
- Conteúdo centralizado, com espaço `space-4` entre as partes, largura `min(100%, var(--measure))`.
- Ícone de 2rem em `text-weak`, escondido do leitor de tela.
- Texto principal no tamanho `body-lg` em `text-strong`; apoio no tamanho `body-sm` em `text-body`; os dois com `overflow-wrap: anywhere`.
- Ação abaixo dos textos.
- Erro: fundo `danger-surface`, borda e ícone em `danger-ink`; ícone sugerido `alert`.
- Vazio: borda tracejada em `border-control`, fundo transparente, ícone neutro.
- Informação: o neutro padrão (borda sólida `border-subtle`, fundo `bg-raised`, ícone neutro). O kit não tem ícone de informação; quem usa escolhe por propriedade (D-B21 resolvida sem cor nova).
- Cores forçadas: borda `CanvasText` nos três, texto em `CanvasText`; o erro mantém o ícone e o vazio mantém o tracejado.

Catálogo:

- Reveal numa caixa com `max-height: 16rem` e rolagem vertical, com três itens em sequência abaixo da dobra (passos 0, 1 e 2) e um botão "Repetir" que remonta o exemplo.
- SkeletonSwap e AsyncSection com três botões secundários (carregando, erro, dados), que quebram linha, acima da amostra; textos escritos só no catálogo. O AsyncSection tem um jeito de mostrar o erro com dados anteriores.
- StateCard com os três estados lado a lado, numa grade que vira uma coluna em 360 pixels.
- Na implementação (D-B28): os exemplos ficam num arquivo de amostras próprio (`src/catalog/behaviorSamples.tsx`); a caixa com rolagem da Reveal é uma região com nome e recebe foco pelo teclado; no exemplo do SkeletonSwap o erro é anunciado como alerta; nos StateCard da grade o anúncio de alerta fica desligado.

QA no navegador (Gabi): entrada da Reveal com e sem movimento reduzido; StateCard nos três estados em claro, escuro e cores forçadas; nenhuma rolagem lateral a 360 pixels; foco ao trocar os estados do AsyncSection, inclusive depois de "tentar de novo".

### Movimento e testes

- O jsdom dos testes não tem a observação de rolagem, a consulta de preferência do sistema nem medidas de posição. Os testes usam dublês só dessas fronteiras do navegador e controlam quando o conteúdo "entra" na tela, se está abaixo da área visível e quando a preferência muda.
- As regras de movimento reduzido no CSS seguem o formato já testado no kit (Skeleton e Spinner).
- Cada componente ganha um teste de servidor no formato dos existentes (`renderOnServer` carregando a entrada do kit), conferindo antes que não há janela global.

## Plano de execução

Dev: Tiago (dev-frontend), com executores. Os quatro componentes que não dependem de fora (Reveal, Section, SkeletonSwap e StateCard) vivem em arquivos próprios, por isso as tarefas de comportamento deles são `[P]`. Os arquivos compartilhados (exportações do kit, CSS único, lista de amostras do catálogo e wiki) ficam em tarefas sequenciais, uma por vez. O AsyncSection fica numa fase própria, depois de o LoadError chegar pela `main`. Nenhuma tarefa mexe em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`).

Cada tarefa de código é um commit, com o teste escrito primeiro e visto falhando: `Feat :sparkles: [#16] ...` (teste e código juntos) ou `Test :test_tube: [#16] ...` (só teste). Wiki: `Docs :bulb: [#16] ...`, commit local no clone, sem push. Quando várias tarefas `[P]` rodam ao mesmo tempo na mesma worktree, cada uma commita só os próprios arquivos, pelo caminho exato.

**Trabalho em paralelo com o lote B da #15.** A Livia mexe nos mesmos arquivos compartilhados (exportações do kit, CSS dos componentes, catálogo e wiki). Nesses arquivos, só acrescente linhas, no fim do bloco correspondente, sem reorganizar nem reformatar o que existe. A #15 é mesclada antes; esta branch é atualizada com a `main` (mesclagem, resolvendo conflitos só somando as linhas das duas) antes da fase 6 e de novo antes do PR, rodando o gate de fase. Na wiki, o clone é o mesmo: `git pull --rebase` antes de editar, commit só com os arquivos tocados, e a contagem de componentes soma-se à da #15.

**Dependência externa.** T12 a T15 dependem do LoadError, no contrato combinado acima, disponível pela `main` depois do merge da #15. Se o contrato entregue divergir do combinado, a fase 6 para e a divergência volta para a orchestrator.

**Exceção de movimento.** A entrada da Reveal usa `dur-base` (RN-13b). Avise o reviewer (Fábio) e a QA (Gabi) para não apontarem isso como desvio da regra de `dur-fast`.

- Fase 1 (paralelo, comportamento): T1 [P] T2 [P] T3 [P] T4 [P]
  - Gate de fase: `npx tsc`, `npm test` (testes Node e Vitest) e `npm run build`.
- Fase 2 (sequencial, exportações e servidor): T5
  - Gate de fase: o mesmo.
- Fase 3 (sequencial, visual): T6 → T7 → T8 → T9
  - Gate de fase: o mesmo.
- Fase 4 (sequencial, catálogo): T10
  - Gate de fase: o mesmo, mais `npm run catalog` e abrir o catálogo gerado em tela de computador e de celular (360 pixels), usando os exemplos pelo mouse e pelo teclado.
- Fase 5 (wiki): T11
  - Gate de fase: releitura das páginas e `git show --stat HEAD` no clone.
- Fase 6 (sequencial, AsyncSection, depois do merge da #15 e da atualização com a `main`): T12 → T13 → T14 → T15
  - Gate de fase: o mesmo da fase 4, mais a releitura da página da wiki.
- Fase 7: T16 (gate final, antes do reviewer).

O projeto não tem linter, formatador nem CI em `.github/workflows`; lint e formatação não se aplicam. A checagem de tipos é rápida (cerca de 0,4 segundo, medido em 2026-12-17) e fica no gate de cada tarefa de código. O gate de cada tarefa roda só a checagem de tipos e os testes dela, para que as tarefas `[P]` da fase 1 não esbarrem no teste vermelho de outra; a suíte completa (`npm test`) e o build ficam no gate de fase.

## Tarefas

### T1 [P] Reveal: entrada ao rolar

- **O quê:** criar a Reveal, que sai visível do servidor e, no navegador, esconde só o que está abaixo da área visível até a primeira entrada na tela, com passo de atraso, revelação por foco e acompanhamento da preferência de movimento.
- **Onde:** `src/components/Reveal.tsx` e `src/components/test/Reveal.test.tsx`. Não mexe em `src/index.ts` nem no CSS.
- **Dev:** Tiago (executor)
- **Depende de:** nada
- **Reaproveita:** o `useReveal` do portfólio como referência (critério de abaixo da dobra, observação até a primeira entrada, desligar ao desmontar), sem copiar duração nem distância; `runAxe`; o padrão de testes de `Skeleton.test.tsx` e o bloco de `expectTypeOf` de `IconButton.test.tsx`.
- **Atende:** RN-01 a RN-04, RN-08, RN-12c, RN-13, RN-13a, RN-13c, RN-13d, RN-14, RN-15, RN-16b; CA-02, CA-03 (Reveal), CA-14, CA-14a, CA-14b, CA-15, CA-15a, CA-16, CA-16a, CA-17, CA-19, CA-20, CA-21
- **Pronto quando:**
  - Abaixo da área visível, com movimento normal e observação: escondido até o dublê avisar a entrada; então visível. Já na área visível: nunca escondido.
  - Depois da primeira entrada, a observação é desligada; sair e voltar não esconde de novo.
  - O passo chega ao CSS como 0 a 5, com padrão 0 e valores fora da faixa levados ao limite mais próximo.
  - Com `data-motion="reduced"` na raiz, ou com a preferência do sistema e a raiz sem `data-motion`, nunca passa pelo escondido; se a preferência passa a reduzido com o conteúdo escondido, ele aparece.
  - Sem observação de rolagem, nunca passa pelo escondido e não há erro.
  - Foco num elemento dentro do conteúdo escondido o revela.
  - Desmontar antes da entrada desliga a observação e os ouvintes.
  - Nenhum acesso à janela ou ao documento fora de efeitos; sem conversão forçada de tipo nem afirmação de não nulo.
  - `runAxe` sem violação antes e depois da entrada.
- **Teste:** unitário (Vitest + Testing Library, com dublês da observação de rolagem, da preferência do sistema e da posição). Deve falhar primeiro: "abaixo da área visível, com movimento normal, o conteúdo fica escondido até entrar na tela".
- **Gate:** `npx tsc` e `npx vitest run src/components/test/Reveal.test.tsx`.
- **Modelo:** padrao
- **Status:** feita. Commits 29230f2 (componente), 9751666 (caixa com rolagem, D-B24) e 4d22dc5 (testes de limpeza). Vermelho visto: o teste rodou sem o arquivo do componente e falhou com "Failed to resolve import" (módulo inexistente). Os testes de limpeza (desligar o observador do atributo, o ouvinte de foco e o da preferência do sistema) foram escritos depois do código; a prova foi por mutação: tirar cada um desses desligamentos faz 2 testes falharem. Gate de fase ok (ver T11). CA-14b coberto em `src/components/test/Reveal.test.tsx` por "dentro de uma caixa com rolagem, o que está abaixo da parte visível da caixa fica escondido mesmo estando dentro da janela" e "dentro de uma caixa com rolagem, o que já está na parte visível da caixa nunca fica escondido"; a página inteira sem caixa, por "abaixo da área visível, com movimento normal, o conteúdo fica escondido até entrar na tela" e "já na área visível ao carregar, nunca fica escondido nem observa a rolagem".

### T2 [P] Section: seção com título, dica e título focável

- **O quê:** criar a Section, com o título no nível e com o id recebidos, ligado à seção como nome, focável por código, e a dica opcional.
- **Onde:** `src/components/Section.tsx` e `src/components/test/Section.test.tsx`. Não mexe em `src/index.ts` nem no CSS.
- **Dev:** Tiago (executor)
- **Depende de:** nada
- **Reaproveita:** a `Section` do portfólio como referência; `runAxe`; o padrão de `expectTypeOf`.
- **Atende:** RN-01, RN-02, RN-03, RN-08, RN-17, RN-18, RN-18b; CA-01, CA-02, CA-03 (Section), CA-22, CA-23, CA-24, CA-24a, CA-24b
- **Pronto quando:**
  - Cada nível de 2 a 6 vira o título desse nível, com o id recebido; a seção é anunciada como região com o título como nome.
  - Duas seções na mesma página têm nomes próprios.
  - Dica aparece abaixo do título; vazia ou só de espaços não aparece.
  - O título recebe foco por código e não entra no Tab.
  - Checagem de tipos recusa seção sem `headingId`, sem `title`, sem `headingLevel` e com nível fora de 2 a 6.
  - `runAxe` sem violação, com e sem dica.
- **Teste:** unitário. Deve falhar primeiro: "com nível 3, mostra o título como título de nível 3".
- **Gate:** `npx tsc` e `npx vitest run src/components/test/Section.test.tsx`.
- **Modelo:** economico
- **Status:** feita. Commit 54943fa. Vermelho visto: o teste rodou sem o arquivo do componente e falhou com "Failed to resolve import" (módulo inexistente).

### T3 [P] SkeletonSwap: troca entre esqueleto, erro e dados

- **O quê:** criar o SkeletonSwap com o campo de três estados exclusivos, o aviso opcional de carregamento e a troca sem sobreposição, com o esqueleto que sai inerte e escondido do leitor de tela.
- **Onde:** `src/components/SkeletonSwap.tsx` e `src/components/test/SkeletonSwap.test.tsx`. Não mexe em `src/index.ts` nem no CSS.
- **Dev:** Tiago (executor)
- **Depende de:** nada
- **Reaproveita:** o `SkeletonSwap` do portfólio como referência; o aviso por texto do Skeleton (`announceLabel`, com a classe `uk-visually-hidden` e papel de status); `runAxe`; o Skeleton do kit nos testes.
- **Atende:** RN-01, RN-02, RN-03, RN-08, RN-19, RN-19a a RN-19e; CA-01, CA-02, CA-03 (SkeletonSwap), CA-25, CA-26, CA-27, CA-27a, CA-28 (comportamento), CA-29
- **Pronto quando:**
  - Carregando: só o esqueleto. Erro: só o conteúdo de erro. Dados: só os dados.
  - Texto de carregamento anunciado só enquanto carrega; vazio ou só de espaços não cria aviso; dados que chegam não anunciam.
  - Na troca, o esqueleto que sai é inerte, escondido do leitor de tela e não fica sobre o conteúdo novo; com movimento reduzido, a troca é imediata.
  - Voltar a carregando mostra o esqueleto de novo.
  - Checagem de tipos recusa sem `status`, `skeleton`, `error` ou `children`, e estado fora dos três.
  - `runAxe` sem violação nos três estados.
- **Teste:** unitário. Deve falhar primeiro: "carregando, mostra só o esqueleto".
- **Gate:** `npx tsc` e `npx vitest run src/components/test/SkeletonSwap.test.tsx`.
- **Modelo:** padrao
- **Status:** feita. Commit 83299ba. Vermelho visto: o teste rodou sem o arquivo do componente e falhou com "Failed to resolve import" (módulo inexistente). A troca remonta o conteúdo por estado (D-B27).

### T4 [P] StateCard: vazio, erro e informação

- **O quê:** criar o StateCard com os três estados, texto principal, apoio, ícone e ação opcionais, e o anúncio de alerta desligável no erro.
- **Onde:** `src/components/StateCard.tsx` e `src/components/test/StateCard.test.tsx`. Não mexe em `src/index.ts` nem no CSS.
- **Dev:** Tiago (executor)
- **Depende de:** nada
- **Reaproveita:** o Icon do kit e o tipo de nome de ícone; o Button e o ButtonLink nos testes da ação; `runAxe`. O StatusCard do portfólio não serve de modelo.
- **Atende:** RN-01 a RN-04, RN-08, RN-21, RN-22, RN-22a, RN-22b, RN-22c; CA-01, CA-02, CA-03 (cartão), CA-04 (ação), CA-33, CA-33a, CA-33b, CA-33c, CA-34
- **Pronto quando:**
  - Cada estado mostra o texto principal e, quando recebidos, o apoio, o ícone (decorativo) e a ação abaixo dos textos, com uma marca do estado legível por classe, para o visual de T9.
  - Apoio vazio ou só de espaços, ícone ausente e ação ausente não deixam nada no lugar.
  - Erro com papel de alerta por padrão; com o anúncio desligado, sem papel; vazio e informação nunca com papel de alerta.
  - Checagem de tipos recusa sem `variant` ou sem `title`, estado fora dos três e ícone que não é do kit.
  - `runAxe` sem violação nos três estados, com e sem ação.
- **Teste:** unitário. Deve falhar primeiro: "no estado vazio, mostra o texto principal e o ícone recebidos".
- **Gate:** `npx tsc` e `npx vitest run src/components/test/StateCard.test.tsx`.
- **Modelo:** padrao
- **Status:** feita. Commit 3425ac0. Desvio de TDD (RN-02): o teste e o código foram rodados juntos, sem ver o vermelho antes. A prova foi por mutação: 4 mutações no componente fizeram testes falharem. Aceito pelo usuário em 2026-12-17 (D-B30).

### T5 Exportações e carregamento sem janela dos quatro componentes

- **O quê:** exportar Reveal, Section, SkeletonSwap e StateCard pela entrada do kit e criar o teste de servidor de cada um.
- **Onde:** quatro linhas novas no fim das exportações de componentes em `src/index.ts` e um `*.server.test.ts` por componente em `src/components/test/`.
- **Dev:** Tiago
- **Depende de:** T1, T2, T3 e T4
- **Reaproveita:** `renderOnServer` e o formato de `Modal.server.test.ts`.
- **Atende:** RN-05, RN-16; CA-05 (quatro componentes), CA-18
- **Pronto quando:**
  - Cada teste confere que não há janela global, importa o kit e renderiza o componente sem erro.
  - A Reveal renderizada no servidor traz o conteúdo no estado visível, sem a marca de escondido, com e sem passo.
  - O SkeletonSwap e o StateCard são renderizados nos três estados, sem erro.
- **Teste:** de servidor (node:test). Deve falhar primeiro: "a Reveal sai do servidor com o conteúdo visível" (hoje a exportação não existe).
- **Gate:** `npx tsc` e `node --test` com os quatro arquivos `*.server.test.ts` novos.
- **Modelo:** economico
- **Status:** feita. Commit 67503c5, que também acrescenta os quatro nomes à lista de componentes exportados do teste do build (D-B29). Vermelho visto: os testes falharam com "O módulo não tem a exportação Reveal/Section/SkeletonSwap".

### T6 Reveal: visual e movimento

- **O quê:** escrever o estado escondido, a entrada, o atraso por passo e as regras de movimento reduzido da Reveal pela orientação da Helena.
- **Onde:** fim de `src/styles/components.css`, `src/components/Reveal.tsx` se precisar de classe nova e teste de estilo em `src/styles/test/`.
- **Dev:** Tiago
- **Depende de:** T5
- **Reaproveita:** o formato de `skeletonMotion.test.ts` e `cssOutsideMedia.ts`.
- **Atende:** RN-11, RN-12, RN-12c, RN-13b, RN-13c, RN-14; CA-07 (Reveal), CA-11, CA-13, CA-15a, CA-16
- **Pronto quando:** escondido com opacidade 0 e deslocamento vertical `var(--space-6)`; entrada só de opacidade e deslocamento em `var(--dur-base)` e `var(--ease)`; atraso `calc(var(--stagger) * passo)`; com movimento reduzido do sistema (raiz sem `data-motion`) e da página (`data-motion="reduced"`) sem deslocamento, sem esmaecimento e sempre visível; só tokens e classes `uk-`; checagens de estilo existentes passam sem alteração.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "a entrada da Reveal dura o token dur-base com a curva padrão".
- **Gate:** `npx tsc` e `node --test "src/styles/test/*.test.ts"`.
- **Modelo:** padrao
- **Status:** feita. Commits 899db1c e 6229879 (correção do atraso do passo, D-B26). Vermelho visto: "a entrada da Reveal dura o token dur-base com a curva padrão" falhou por regra CSS inexistente; na correção, "com o conteúdo já visível, o atraso que vale para o passo N é o do passo, não o zero da transição" falhou com `actual: '0s'` antes do código.

### T7 Section: visual

- **O quê:** escrever o contêiner, o título, a dica e os espaços da seção pela orientação da Helena.
- **Onde:** fim de `src/styles/components.css`, `src/components/Section.tsx` se precisar de classe e teste de estilo em `src/styles/test/`.
- **Dev:** Tiago
- **Depende de:** T6
- **Reaproveita:** os tokens de tipografia de h2 a h6 já usados em `src/styles/base.css`.
- **Atende:** RN-11, RN-12; CA-09 (seção), CA-11, CA-13
- **Pronto quando:** contêiner com `var(--container-max)`, `margin-inline: auto` e `var(--pad-page)`; espaço entre seções `var(--space-12)`; título em `var(--font-heading)`, `var(--text-strong)`, `margin: 0`, com tamanho e altura de linha do nível; espaço título-conteúdo `var(--space-6)`; título quebra em 360 pixels; só tokens e classes `uk-`.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "o contêiner da seção tem a largura máxima do token container-max".
- **Gate:** `npx tsc` e `node --test "src/styles/test/*.test.ts"`.
- **Modelo:** economico
- **Status:** feita. Commit 40db546. Vermelho visto: o teste de estilo falhou por regra CSS inexistente. Depois, o anel de foco do título pedido pela Helena (D-B33), commit c1e835a.

### T8 SkeletonSwap: visual e movimento da troca

- **O quê:** escrever a troca sem sobreposição, com esmaecimento de opacidade, pela orientação da Helena.
- **Onde:** fim de `src/styles/components.css`, `src/components/SkeletonSwap.tsx` se precisar de classe e teste de estilo em `src/styles/test/`.
- **Dev:** Tiago
- **Depende de:** T7
- **Reaproveita:** o formato de `skeletonMotion.test.ts`.
- **Atende:** RN-07, RN-11, RN-12, RN-19e; CA-07 (SkeletonSwap), CA-28 (visual), CA-11, CA-13
- **Pronto quando:** troca só de opacidade em `var(--dur-fast)` e `var(--ease)`; nenhuma regra põe o esqueleto por cima dos dados; sem animação com movimento reduzido do sistema e da página; só tokens e classes `uk-`.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "a troca do SkeletonSwap dura o token dur-fast".
- **Gate:** `npx tsc` e `node --test "src/styles/test/*.test.ts"`.
- **Modelo:** padrao
- **Status:** feita. Commit dbd2dc2. Vermelho visto: o teste de estilo falhou por regra CSS inexistente. O esmaecimento é na entrada do conteúdo novo, com a animação `uk-appear` existente (D-B27).

### T9 StateCard: visual

- **O quê:** escrever o visual dos três estados do StateCard, do celular e das cores forçadas pela orientação da Helena.
- **Onde:** fim de `src/styles/components.css`, `src/components/StateCard.tsx` se precisar de classe e teste de estilo em `src/styles/test/`.
- **Dev:** Tiago
- **Depende de:** T8
- **Reaproveita:** os auxiliares de teste de estilo e de cores forçadas (`forcedColors.test.ts`).
- **Atende:** RN-06 (ação), RN-11, RN-12; CA-06 (ação, pelo Button ou ButtonLink de quem usa), CA-09 (cartão), CA-11, CA-13, CA-35
- **Pronto quando:** base com `var(--bg-raised)`, borda `var(--border-width) solid var(--border-subtle)`, `var(--radius)`, `var(--pad-card)`, centralizado, `var(--space-4)` entre as partes, largura `min(100%, var(--measure))`; ícone de 2rem em `var(--text-weak)`; textos `body-lg`/`text-strong` e `body-sm`/`text-body`, com `overflow-wrap: anywhere`; erro com `var(--danger-surface)` e borda e ícone `var(--danger-ink)`; vazio com borda tracejada `var(--border-control)` e fundo transparente; informação no neutro; cores forçadas com borda e texto `CanvasText` e tracejado mantido; sem rolagem lateral em 360 pixels.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "o StateCard de erro usa o fundo danger-surface e a borda danger-ink".
- **Gate:** `npx tsc` e `node --test "src/styles/test/*.test.ts"`.
- **Modelo:** padrao
- **Status:** feita. Commit a06f91c. Vermelho visto: "o StateCard de erro usa o fundo danger-surface e a borda danger-ink" falhou por regra CSS inexistente.

### T10 Catálogo: exemplos dos quatro componentes

- **O quê:** acrescentar ao catálogo os exemplos de Reveal, Section, SkeletonSwap e StateCard, pela orientação da Helena, com textos escritos só no catálogo.
- **Onde:** um arquivo novo de amostras em `src/catalog/` (no formato de `overlaySamples.tsx`), uma linha no fim da lista em `src/catalog/componentSamples.tsx`, estilos do exemplo em `src/catalog/catalog.css` se precisar, e testes em `src/catalog/test/`.
- **Dev:** Tiago
- **Depende de:** T9
- **Reaproveita:** `overlaySamples.tsx` e `overlaySamples.test.tsx` como modelo; o Skeleton e o Button do kit.
- **Atende:** RN-09, RN-12; CA-08 (quatro componentes), CA-09, CA-10
- **Pronto quando:**
  - Reveal numa caixa de até 16rem com rolagem, três itens abaixo da dobra com passos 0, 1 e 2, e botão "Repetir" que remonta o exemplo.
  - SkeletonSwap com três botões secundários (carregando, erro, dados) acima da amostra, quebrando linha.
  - StateCard nos três estados lado a lado, em uma coluna em 360 pixels.
  - A Helena revisa a aparência e a Gabi faz a verificação no navegador descrita no Desenho; os resultados vão no relato.
  - Em computador, o restante do catálogo aparece como antes.
- **Teste:** unitário (Vitest, montando os exemplos). Deve falhar primeiro: "o exemplo do SkeletonSwap mostra os dados ao escolher o estado de dados".
- **Gate:** `npx tsc`, `npx vitest run src/catalog/test/` e `npm run catalog`.
- **Modelo:** padrao
- **Status:** feita. Commits 2f36d80 (exemplos em `src/catalog/behaviorSamples.tsx`, D-B28), 2712a16 (caixa de rolagem do exemplo da Reveal focável e com nome) e fd05ce8 (erro do exemplo do SkeletonSwap anunciado como alerta, sugestão S4 do reviewer). Desvio de TDD (RN-02): no commit dos exemplos, teste e código foram rodados juntos; parte dos testes falhou antes por não existir o arquivo de amostras (8 falhas), mas o vermelho do teste do SkeletonSwap não foi visto pelo motivo certo, só um erro de digitação no texto corrigido depois. Aceito pelo usuário em 2026-12-17 (D-B30). Nas correções, o vermelho foi visto: "a caixa com rolagem é uma região com nome e recebe foco pelo teclado" e "ao escolher o erro, o cartão de erro é anunciado como alerta" falharam antes do código.

### T11 Wiki: páginas e listas dos quatro componentes

- **O quê:** criar as páginas de Reveal, Section, SkeletonSwap e StateCard e acrescentá-los às listas da wiki.
- **Onde:** no clone `/home/felipe/pessoal/ui-kit.wiki-clone` (branch `master`): páginas novas `Componente-Reveal.md`, `Componente-Section.md`, `Componente-SkeletonSwap.md` e `Componente-StateCard.md`; linhas novas em `Componentes.md` (tabela), `_Sidebar.md` (bloco Componentes) e `Componentes-que-faltam.md`.
- **Dev:** Tiago
- **Depende de:** T10
- **Reaproveita:** o roteiro de `Componente-Skeleton.md` e `Componente-Modal.md`.
- **Atende:** RN-10; CA-12 (quatro componentes)
- **Pronto quando:**
  - Cada página descreve o que foi entregue: entrada só na primeira vez e só abaixo da área visível, passo de 0 a 5, duração `dur-base` (exceção explicada), movimento reduzido pelas duas fontes, sem observação e no servidor; níveis de 2 a 6, dica e título focável; três estados exclusivos e aviso de carregamento; estados, anúncio do erro e ação do cartão; e o aviso de que nenhum texto vem do kit.
  - Nas listas, só linhas acrescentadas no fim de cada bloco. Em `Componentes-que-faltam.md`, as tabelas "Estado e carregamento" e "Utilitários" não têm coluna de observação: a marca "já no kit (issue #16)" vai no fim do texto da coluna "O que é" das linhas de Reveal, Section, SkeletonSwap e StatusCard (nesta, citando que no kit se chama StateCard), sem apagar nem mover linhas.
  - A contagem de componentes em `Componentes.md` e `Componentes-que-faltam.md` soma 4 à que estiver na wiki (a #15 já terá somado os dela).
  - Antes de editar, `git pull --rebase` no clone. Commit local com caminhos explícitos, sem push; `git show --stat HEAD` só com os arquivos desta tarefa.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura das páginas e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** feita. Commits locais 9552950 e 5018045 no clone da wiki, sem push. Gate de fase (fases 1 a 5, último rodado): `npx tsc` ok; `npm test` ok, com 604 testes Node e 666 Vitest, 0 falhas; `npm run build` ok; `npm run catalog` ok.

### T12 AsyncSection: seção, troca, aviso de falha, dados anteriores e foco

- **O quê:** criar o AsyncSection compondo Section, SkeletonSwap e LoadError, com o aviso acima dos dados anteriores no erro e o foco no título depois de "tentar de novo" e no aviso se falhar de novo.
- **Onde:** `src/components/AsyncSection.tsx`, `src/components/test/AsyncSection.test.tsx`, uma linha no fim das exportações em `src/index.ts` e `src/components/test/AsyncSection.server.test.ts`.
- **Dev:** Tiago
- **Depende de:** T11 (fase 5 fechada) e o LoadError da #15 nesta branch, pela `main`, depois do merge da #15 e da atualização da branch
- **Reaproveita:** a Section de T2, o SkeletonSwap de T3, o LoadError da #15 (inclusive a `ref` e o `announce`), `runAxe` e `renderOnServer`.
- **Atende:** RN-01 a RN-05, RN-08, RN-18, RN-19, RN-20, RN-20a, RN-20b, RN-20c; CA-01, CA-02, CA-03 (AsyncSection), CA-04, CA-05 (AsyncSection), CA-06 (pelo botão do LoadError), CA-30, CA-31, CA-32, CA-32a, CA-32b, CA-32c, CA-32d, CA-32e
- **Pronto quando:**
  - Título no nível e com o id pedidos, dica opcional, como a Section.
  - Carregando: só o esqueleto, mesmo com dados anteriores. Dados: só os dados.
  - Erro sem dados: só o LoadError, com os textos recebidos. Erro com dados anteriores: LoadError acima dos dados, que continuam visíveis e utilizáveis.
  - A primeira falha tem papel de alerta e não move o foco.
  - "Tentar de novo" por clique, Enter ou Espaço chama `onRetry`; quando o estado volta a carregando, o foco vai ao título; se o estado seguinte é erro, o foco vai ao LoadError; o foco nunca fica no corpo da página.
  - Checagem de tipos recusa sem `headingId`, `title`, `headingLevel`, `status`, `skeleton`, `errorTitle`, `retryLabel` ou `onRetry`; aceita sem `children`.
  - O teste de servidor renderiza os três estados, e o erro com dados, sem erro.
  - `runAxe` sem violação nos três estados e no erro com dados.
  - Observação S3 do reviewer: o SkeletonSwap remonta os filhos a cada troca de estado (D-B27). No AsyncSection, ao passar de dados para erro, os dados anteriores dentro do espaço de erro seriam desmontados e o foco que estivesse neles cairia no corpo da página (contra CA-32a, CA-32b e RN-20c). A T12 precisa de um teste que prove que, ao passar de dados para erro, os dados anteriores continuam montados (o mesmo elemento) e o foco que estava neles não se perde. Resolvido pela composição de D-B31 e provado pelo teste "os dados anteriores continuam montados, com o foco neles, quando o estado passa de dados para erro".
  - Achados do reviewer (Fábio) no b99ba70, corrigidos no dc4e5ce, aguardando a reconferência dele:
    - B1 (bloqueia): faltava teste da RN-20b depois de uma nova tentativa que dá certo. Agora coberto por "uma falha que ninguém pediu, depois de uma tentativa que deu certo, não tira o foco de onde está", provado por mutação (tirar o zeramento da marca de "tentar de novo" derruba o teste).
    - B2 (bloqueia): se, depois de "tentar de novo", o estado ia direto de erro para dados, o foco caía no corpo da página, contra a RN-20c. Agora, ao chegar a dados com a marca ligada, o foco vai ao título; o teste "depois de tentar de novo, se o estado vai direto de erro para dados, o foco vai ao título e não ao corpo da página" falhou antes da correção.
    - S1 (sugestão): teste "o aviso de falha recebe a classe do AsyncSection", provado por mutação (tirar a classe derruba o teste).
  - Pendência resolvida: as amostras dos cinco componentes em `src/testing/serverSamples/kitServerSamples.ts` entraram na mesclagem com a `main` depois da #18 (commit a6cff82).
- **Teste:** unitário e de servidor. Deve falhar primeiro: "com erro e dados anteriores, mostra o aviso de falha acima dos dados".
- **Gate:** `npx tsc`, `npx vitest run src/components/test/AsyncSection.test.tsx` e `node --test src/components/test/AsyncSection.server.test.ts`.
- **Modelo:** padrao
- **Status:** feita. Commit 6d49850. Vermelho visto: o teste rodou sem o arquivo e falhou com "Failed to resolve import ../AsyncSection.tsx"; o teste de servidor falhou antes da exportação. Mutações que os testes mataram: mandar o `status` direto ao SkeletonSwap, em vez de `loading` ou `ready`, derruba "os dados anteriores continuam montados, com o foco neles, quando o estado passa de dados para erro"; tirar o foco do título derruba o teste de foco no título depois de "tentar de novo"; tirar o foco do aviso derruba "se a nova tentativa falha, o foco vai ao aviso de falha"; deixar a marca de "tentar de novo" sempre falsa derruba os dois de foco.

### T13 AsyncSection: visual

- **O quê:** escrever a posição e o espaço do aviso de falha dentro da seção pela orientação da Helena.
- **Onde:** fim de `src/styles/components.css` e teste de estilo em `src/styles/test/`.
- **Dev:** Tiago
- **Depende de:** T12
- **Reaproveita:** o visual da Section (T7), do SkeletonSwap (T8) e do LoadError, sem alterá-los.
- **Atende:** RN-11, RN-12; CA-09 (AsyncSection), CA-11, CA-13
- **Pronto quando:** aviso entre o título e o conteúdo, na largura do contêiner, com `margin-bottom: var(--space-6)`; o visual do LoadError não muda; só tokens e classes `uk-`.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "o aviso de falha do AsyncSection tem o espaço space-6 abaixo".
- **Gate:** `npx tsc` e `node --test "src/styles/test/*.test.ts"`.
- **Modelo:** economico
- **Status:** feita. Commit 8dda075. Vermelho visto: "o aviso de falha do AsyncSection tem o espaço space-6 abaixo" falhou antes por regra inexistente (3 falhas).

### T14 AsyncSection: catálogo

- **O quê:** acrescentar o exemplo do AsyncSection ao arquivo de amostras de T10, com os três botões de estado e um jeito de mostrar o erro com dados anteriores.
- **Onde:** o arquivo de amostras de T10 e seu teste em `src/catalog/test/`.
- **Dev:** Tiago
- **Depende de:** T13
- **Reaproveita:** o exemplo do SkeletonSwap de T10.
- **Atende:** RN-09; CA-08 (AsyncSection), CA-09, CA-10
- **Pronto quando:** o exemplo troca entre os três estados, mostra o erro com e sem dados anteriores, e o "tentar de novo" funciona pelo mouse e pelo teclado, levando o foco ao título; a Helena revisa a aparência e a Gabi verifica o foco no navegador; sem rolagem lateral em 360 pixels.
- **Teste:** unitário (Vitest). Deve falhar primeiro: "o exemplo do AsyncSection mostra o aviso de falha ao escolher o estado de erro".
- **Gate:** `npx tsc`, `npx vitest run src/catalog/test/` e `npm run catalog`.
- **Modelo:** economico
- **Status:** feita. Commit b8dd441. Desvio de TDD (RN-02): o teste do catálogo foi escrito junto com o código, sem ver o vermelho antes. A prova foi por duas mutações: trocar o `onRetry` por uma função vazia e tratar o erro com dados como `ready`; cada uma derrubou 1 teste. Desvio decidido pela orchestrator (D-B32), não aceito pelo usuário: o aceite da D-B30 vale só para T1, T4 e T10. A descrição do pull request deve listar este desvio junto com os de T4 e T10, marcando que o da T14 foi decidido pela orchestrator.

### T15 AsyncSection: wiki

- **O quê:** criar a página `Componente-AsyncSection.md` e acrescentá-lo às listas da wiki.
- **Onde:** no clone da wiki: a página nova, `Componentes.md`, `_Sidebar.md` e `Componentes-que-faltam.md`.
- **Dev:** Tiago
- **Depende de:** T14
- **Reaproveita:** as páginas de T11 e a página do LoadError da #15.
- **Atende:** RN-10; CA-12 (AsyncSection)
- **Pronto quando:** página no roteiro, com os estados, o erro com dados anteriores, o foco depois de "tentar de novo" e o link para a página do LoadError; linha acrescentada nas listas (em `Componentes-que-faltam.md`, a linha de SkeletonSwap e AsyncSection marcada como já no kit); contagem soma mais 1; `git pull --rebase` antes; commit local com caminhos explícitos, sem push; `git show --stat HEAD` só com os arquivos desta tarefa.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura da página e `git show --stat HEAD` no clone.
- **Modelo:** economico
- **Status:** feita. Commit local ae90ed5 no clone da wiki, sem push; a contagem chegou a 28 componentes.

### T16 Gate final

- **O quê:** rodar as checagens completas depois de todas as tarefas e depois de atualizar a branch com a `main`.
- **Onde:** worktree da tarefa.
- **Dev:** Tiago
- **Depende de:** T1 a T15
- **Reaproveita:** os comandos do `package.json`.
- **Atende:** critérios de sucesso; CA-13
- **Pronto quando:** `npx tsc`, `npm test` e `npm run build` passam, com a contagem de testes registrada; `npm run catalog` sem erro; nenhum teste existente alterado.
- **Teste:** nenhum novo.
- **Gate:** `npx tsc`, `npm test`, `npm run build` e `npm run catalog`.
- **Modelo:** economico
- **Status:** feita. Depois da mesclagem com a `main` (commit 5f9b709): `npx tsc` ok; `npm test` ok, com 683 testes Node e 829 Vitest, 0 falhas; `npm run build` ok; `npm run catalog` ok. Nenhum teste existente foi alterado; a lista de nomes exportados do teste do build só ganhou os nomes novos. No HEAD de código a6cff82 (mesclagem com a `main` depois da #18, com as cinco amostras de servidor): `npx tsc` ok; `npm test` ok, com 705 testes Node e 829 Vitest, 0 falhas; `npm run build` ok; `npm run catalog` ok. No HEAD de código dc4e5ce (correções de B1, B2 e S1, ver T12): `npx tsc` ok; `npm test` ok, com 705 testes Node e 832 Vitest, 0 falhas; `npm run build` ok; `npm run catalog` ok. Revisões: a QA (Gabi) e a designer (Helena) aprovaram o b8dd441/b99ba70; a Gabi verificou no Chrome real a Reveal, o AsyncSection e o anel de foco. O reviewer (Fábio) revisou o b99ba70 e apontou B1, B2 e S1; o dc4e5ce aguarda a reconferência dele, e a especificação só passa a `implementada` depois da aprovação dele. Não testado: Firefox, Safari, leitor de tela real, alto contraste real, celular físico, anúncio de alerta em leitor de tela real e falha repetida do AsyncSection acionada só por clique. Limite conhecido: no Firefox real, o título focado por código pode aparecer sem contorno depois do Enter (visto pelo Fábio no Firefox sem interface); não foi possível provar em Firefox real, e a regra de foco só por teclado foi mantida.

## Dúvidas

### Decididas

Usuário e product-owner, antes desta especificação:

- Reveal anima só na primeira vez; com movimento reduzido aparece direto; sem observação de rolagem aparece direto, nunca escondido (RN-13 a RN-15).
- SkeletonSwap e AsyncSection são dois componentes (RN-19).
- O nível do título da seção vem por propriedade (RN-18).
- Cartão de estado com três estados, vazio, erro e informação, com texto e ícone por propriedade (RN-21, RN-22).
- Regras gerais (RN-01 a RN-12).

Usuário, em 2026-12-17:

- **D-B16:** o cartão se chama StateCard (RN-21).
- **Tamanhos:** um tamanho só em todos os componentes (RN-12b).
- **D-B08:** o id do título da seção vem por propriedade (RN-17).
- **D-B10:** nova tentativa que falha com dados antigos mostra o aviso acima dos dados; carregando mostra o esqueleto (RN-20a).
- **D-B14:** contrato do LoadError combinado com a Livia; a #15 é mesclada antes e esta branch é atualizada com a `main` (Desenho, T12).
- **Dev:** Tiago (dev-frontend), com executores, fase 1 em paralelo.

Product-owner (Rika), em 2026-12-17:

- **D-B01:** atraso por passo opcional de 0 a 5, padrão 0, fora da faixa vira o limite, sem atraso com movimento reduzido (RN-13c).
- **D-B02:** aparece e sobe um pouco, direção fixa (RN-13b).
- **D-B03:** o que já está visível ao carregar aparece direto; só anima o que está abaixo da dobra (RN-13a).
- **D-B04:** chegar por Tab revela o conteúdo (RN-16b, CA-20).
- **D-B05:** acompanha a troca de preferência de movimento pela regra do CSS do kit (RN-12c, RN-14).
- **D-B06 e D-B07:** níveis de 2 a 6, obrigatório, sem padrão (RN-18).
- **D-B09:** entram dica e título focável por código; ficam fora tom, largura máxima e Reveal embutida (RN-18b).
- **D-B10:** o SkeletonSwap tem um campo com três valores exclusivos (RN-19a).
- **D-B11:** conteúdo de erro obrigatório, sem erro padrão (RN-19b).
- **D-B12:** carregamento anunciado por texto opcional; falha pelo conteúdo de quem usa; dados não anunciam (RN-19c).
- **D-B13:** voltar a carregar mostra o esqueleto (RN-19d, CA-29).
- **D-B15:** falha anunciada como alerta sem roubar o foco; depois de "tentar de novo", foco no título; se falhar de novo, foco no aviso; nunca no corpo (RN-20b, RN-20c).
- **D-B17 a D-B20:** texto principal obrigatório e apoio opcional; ícone opcional sem padrão; ação opcional livre; erro com alerta ligado por padrão e desligável (RN-22 a RN-22c).
- **D-B22:** aprovadas as propostas RN-16/CA-18, CA-20, CA-28 e CA-29, a leitura do movimento reduzido pela regra do CSS e os contratos que seguem estas respostas.

Designer (Helena), em 2026-12-17:

- **D-B21:** o estado informação usa o neutro padrão, sem cor nova; o ícone vem por propriedade. Orientação completa em "Orientação visual" no Desenho.

Conflitos entre as respostas, fechados em 2026-12-17 (relatados pelo dev, Tiago):

- **C-01:** a entrada da Reveal usa `dur-base` (180 ms), da Helena, como exceção justificada à regra de `dur-fast`, que vale para movimento de controle; o reviewer (Fábio) e a QA (Gabi) devem ser avisados (RN-13b).
- **C-02:** a propriedade é o passo, de 0 a 5, padrão 0, com atraso `calc(var(--stagger) * passo)`; fora da faixa vira o limite; o "limite de 6 itens" da Helena é o mesmo 0 a 5 (RN-13c).
- **C-03:** o campo de três valores é do SkeletonSwap; o AsyncSection recebe o estado e um conteúdo de dados opcional: erro com dados anteriores mostra o aviso acima dos dados, erro sem dados só o aviso, carregando o esqueleto (RN-20a, contrato no Desenho). Vale a decisão do usuário (aviso acima dos dados), não a hipótese de o aviso substituir os dados.

Divergências do Desenho na implementação, em 2026-12-17 (relatadas pelo dev, Tiago):

- **D-B24:** a Reveal decide o que está "abaixo da área visível" também pela parte visível da caixa com rolagem vertical que a envolve, e não só pela janela, para o exemplo do catálogo (caixa de 16rem) animar (commit 9751666). A product-owner (Rika) deu ciência e aceitou em 2026-12-17, com a regra RN-13d e o critério CA-14b.
- **D-B25:** o passo da Reveal chega ao CSS pelas classes `uk-reveal--step-0` a `uk-reveal--step-5`, em vez de uma variável CSS.
- **D-B26:** as regras de passo usam o seletor `.uk-reveal.uk-reveal--step-N`, porque a regra do estado visível, com o atalho `transition`, zerava o atraso (commit 6229879).
- **D-B27:** o SkeletonSwap remove o esqueleto na hora (a troca remonta o conteúdo por estado, com `key={status}`), e o esmaecimento em `dur-fast` é na entrada do conteúdo novo (erro ou dados), reaproveitando a animação `uk-appear` que já existe no kit. Consequência para o AsyncSection registrada na T12 (S3).
- **D-B28:** o catálogo ganhou um arquivo de amostras próprio (`src/catalog/behaviorSamples.tsx`); no exemplo do SkeletonSwap o erro é anunciado como alerta, e nos StateCard da grade o anúncio fica desligado.
- **D-B29:** a lista de componentes exportados do teste do build ganhou os quatro nomes novos (T5).
- **D-B31:** por causa da observação S3, o AsyncSection usa o SkeletonSwap só com `loading` ou `ready`: erro e dados compartilham o mesmo painel `ready`, então os dados anteriores nunca são remontados e o foco neles não se perde. Os dados não passam pelo espaço de erro do SkeletonSwap, que recebe `null`. O LoadError, com `ref` e a classe `uk-async-section__error`, fica entre o título (e a dica) e o SkeletonSwap. Uma marca interna de "tentar de novo foi acionado" leva o foco ao título quando o estado volta a `loading` e ao aviso quando o estado seguinte é `error`; ao chegar a `ready` com a marca ligada, o foco também vai ao título; a marca é zerada ao chegar a `error` ou `ready` (commits 6d49850 e dc4e5ce, este pelo achado B2 do reviewer).

Usuário, em 2026-12-17 (relatado pelo dev, Tiago):

- **D-B30 Desvio de TDD (RN-02), aceito pelo usuário, em 2026-12-17:** no StateCard (T4) e no commit dos exemplos do catálogo (T10), o teste e o código foram rodados juntos, sem ver o vermelho antes. No T4, a prova foi por mutação (4 mutações fizeram testes falharem); no T10, 8 testes falharam antes por falta do arquivo de amostras, mas o do SkeletonSwap não teve o vermelho visto pelo motivo certo. Os testes de limpeza da Reveal (T1) também vieram depois do código, provados por mutação. O usuário aceitou assim, sem pedir nada a mais.
- **D-B23 Ícone de informação no kit, decidida pelo usuário em 2026-12-17 ("seguir o recomendado"):** o StateCard não tem ícone padrão no kit; o ícone continua opcional, por propriedade; um ícone `info` no kit fica para depois da v1.0.

Product-owner (Rika), em 2026-12-17 (relatado pelo dev, Tiago):

- **D-B24 Ciência dada:** a Rika deu ciência e aceitou que a Reveal considere a caixa com rolagem, pedindo o registro da regra e do critério (RN-13d, CA-14b).

Orchestrator, em 2026-12-17 (relatado pelo dev, Tiago):

- **D-B32 Desvio de TDD na T14 (RN-02), decidido pela orchestrator:** o teste do exemplo do AsyncSection no catálogo foi escrito junto com o código, sem ver o vermelho antes, e provado por duas mutações. A orchestrator decidiu seguir, pela instrução do usuário de seguir sempre a recomendação, porque o caso é do mesmo tipo dos de T4 e T10. O aceite do usuário na D-B30 vale só para T1, T4 e T10, não para a T14. A descrição do pull request deve listar o desvio da T14 junto com os de T4 e T10, marcando que o da T14 foi decidido pela orchestrator.

Designer (Helena), em 2026-12-17 (relatado pelo dev, Tiago):

- **D-B33 Anel de foco no título da Section:** o título da Section ganha o anel de foco do kit só quando o foco vem do teclado (`.uk-section__title:focus-visible`, com `outline: var(--border-width-active) solid var(--focus-ring)` e `outline-offset: var(--focus-offset)`), sem mudar o contrato (commit c1e835a).

### Dúvidas em aberto

Nenhuma.
