# Levar para o kit cinco componentes simples e genéricos do portfólio (lote B)

> Status: em-revisao
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/15-componentes-simples-e-genericos-lote-b
> Criada em: 2026-12-17

## Objetivo

O portfólio ainda mantém cópias locais de cinco componentes genéricos que o kit não tem. Esta tarefa leva para o kit o lote B da issue #15: grupo de botões de filtro, grupo de opções exclusivas em chips, esqueleto de lista de chips, aviso de falha com "tentar de novo" e campo de busca com botão de limpar. Cada um sai pelo pacote, aparece no catálogo funcionando de verdade e ganha página na wiki.

Quem ganha: o portfólio, que poderá apagar essas cópias locais, e qualquer projeto que use o kit. O lote A da mesma issue já foi entregue e serve de modelo.

## Regras

Gerais

- **RN-01** Toda classe nova começa com `uk-`. Fonte: issue #8 e usuário.
- **RN-02** Nenhum componente traz texto padrão, em nenhum idioma. Todo texto visível e todo texto lido pelo leitor de tela vem por propriedade. Fonte: usuário e issue #15.
- **RN-03** Todos os componentes passam na verificação automática de acessibilidade sem violações. Fonte: issue #15 e product-owner.
- **RN-04** Todos os componentes funcionam só com o teclado. Fonte: issue #15 e product-owner.
- **RN-05** Cada componente tem testes escritos antes do código, cobrindo o caminho feliz, o vazio e o erro. Fonte: issue #15 e product-owner.
- **RN-06** Cada componente é exportado pela entrada pública do pacote, com uma linha por componente. Fonte: usuário (decisão do lote A).
- **RN-07** Carregar o pacote não acessa a janela do navegador, para funcionar com renderização no servidor. Fonte: issue #15 e usuário.
- **RN-08** Cada componente aparece no catálogo com a interação de verdade: a pessoa consegue ligar e desligar filtros, trocar a opção marcada, pedir nova tentativa, digitar e limpar a busca. Fonte: usuário (decisão do lote A, U-06).
- **RN-09** Cada componente é documentado na wiki, com commit local no clone da wiki e sem envio ao GitHub. Fonte: usuário (decisão do lote A).
- **RN-10** Os estilos ficam no arquivo de estilos dos componentes, um bloco por componente, acrescentados sem reorganizar o que já existe. Fonte: usuário (decisão do lote A).
- **RN-11** Os componentes existentes não mudam. Quando fizer sentido, os novos os reaproveitam como estão. Fonte: usuário (decisão do lote A).
- **RN-12** Um texto formado só por espaços em branco (espaço, tabulação, quebra de linha ou a mistura deles) vale como vazio. Um texto com conteúdo e espaços ao redor vale como preenchido e aparece como veio. Fonte: product-owner (issues #23 e #28).
- **RN-13** A aparência final de cada componente passa pela designer (Helena) antes da entrega. Fonte: usuário.
- **RN-14** Todo alvo de toque (botão de filtro, chip de opção, botão de nova tentativa, botão de limpar) tem pelo menos a altura mínima de toque do kit (2,75rem). Fonte: usuário.
- **RN-15** Toda transição de estado usa a duração rápida do kit e some quando a pessoa pede movimento reduzido. Fonte: usuário e decisão da #9 para o movimento reduzido.
- **RN-16** Os componentes não se defendem de texto obrigatório vazio ou só de espaços (nome do grupo, rótulo de cada opção, legenda dos chips, título do aviso, rótulo do campo de busca, nome do botão de limpar): o tipo exige a propriedade, e a verificação de acessibilidade acusa a falta de nome quando ela consegue ver. A exceção proposta para o texto do botão de nova tentativa está na RN-36 e depende da P-01. Fonte: product-owner (P-03 das issues #9 e #28 e do lote A).
- **RN-17** O estado ativo de um filtro, a opção marcada dos chips e a falha do aviso nunca são indicados só por cor. Fonte: padrão de acessibilidade do kit (RN-27 do lote A). Como fica na tela é pendência da designer.

Grupo de filtros

- **RN-20** É um grupo de botões com nome, recebido por propriedade. Cada botão diz se está ativo ou não. Fonte: issue #15 e product-owner.
- **RN-21** Vários botões podem estar ativos ao mesmo tempo. Acionar um botão liga ou desliga só aquele filtro, sem mexer nos outros. Fonte: product-owner e usuário.
- **RN-22** Quem usa o componente guarda quais filtros estão ativos e recebe a nova lista a cada acionamento. Fonte: portfólio (proposta técnica D-01, a confirmar na revisão).

Chips exclusivos

- **RN-25** É um grupo de opções em forma de chip, com uma legenda recebida por propriedade. No máximo uma opção fica marcada. Fonte: issue #15 e product-owner.
- **RN-26** Por padrão, sempre há uma opção marcada: a pessoa troca de opção, mas não deixa o grupo vazio. Fonte: product-owner e usuário.
- **RN-27** Uma propriedade permite que o grupo fique sem nenhuma opção marcada. Como a pessoa desmarca é a P-02. Fonte: product-owner e usuário.
- **RN-28** O grupo funciona como opções de escolha única do navegador: Tab entra e sai do grupo, e as setas trocam a opção marcada. O grupo inteiro pode ser desligado. Fonte: portfólio (comportamento do navegador e uso no formulário de contato).

Esqueleto de lista de chips

- **RN-30** Mostra uma fileira de chips de carregamento, com o número de chips escolhido por propriedade e o mesmo desenho sempre (padrão visual fixo, sem variação ao acaso). Fonte: product-owner e usuário.
- **RN-31** O esqueleto fica escondido do leitor de tela, como o esqueleto que o kit já tem. Fonte: componente Skeleton existente.

Aviso de falha

- **RN-35** Mostra um título, uma descrição opcional e um botão de nova tentativa. O título, a descrição e o texto do botão vêm por propriedade, e acionar o botão chama a ação recebida. O botão é obrigatório: o tipo exige o texto e a ação. Fonte: product-owner e usuário.
- **RN-36** (proposta, depende da P-01) Quando o texto do botão chega vazio ou só de espaços, o aviso aparece sem o botão, em vez de mostrar um botão sem nome. Fonte: usuário ("sem ele o aviso aparece sem botão"). Divergência com a RN-16: nos outros componentes o texto obrigatório vazio não é defendido.
- **RN-37** A descrição vazia ou só de espaços vale como ausente. Fonte: RN-12.
- **RN-38** O aviso é anunciado ao aparecer, e quem usa pode desligar esse anúncio. Quem usa pode dar um identificador ao aviso e levar o foco até ele. Fonte: portfólio (componente atual e uso nas páginas de contato e de projetos), a confirmar na P-06.

Campo de busca

- **RN-40** É um campo de busca com rótulo recebido por propriedade e lido pelo leitor de tela. Fonte: issue #15 e portfólio.
- **RN-41** O botão de limpar só aparece quando o campo tem texto. Texto só com espaços conta como vazio, e o botão não aparece. Fonte: product-owner e usuário (regra da #23).
- **RN-42** Ao limpar, o campo fica vazio e o foco volta para o campo. Fonte: product-owner e usuário.
- **RN-43** O nome do botão de limpar, lido pelo leitor de tela, é obrigatório e vem por propriedade. Fonte: RN-02 (no portfólio vinha da tradução).
- **RN-44** Quem usa o componente guarda o texto digitado e é avisado a cada mudança e ao limpar. Fonte: portfólio (proposta técnica D-05).

## Critérios de aceite

Gerais

- **CA-01** QUANDO o arquivo de estilos dos componentes é verificado ENTÃO toda classe nova DEVE começar com `uk-`. Cobre RN-01.
- **CA-02** QUANDO cada componente é renderizado só com as propriedades obrigatórias ENTÃO nenhum texto DEVE aparecer na tela ou ser lido pelo leitor de tela além do que foi passado por propriedade. Cobre RN-02.
- **CA-03** QUANDO cada componente é renderizado no uso correto, em cada estado (filtro ativo e inativo, opção marcada e nenhuma marcada, grupo desligado, aviso com e sem descrição, busca vazia e preenchida) ENTÃO a verificação de acessibilidade NÃO DEVE acusar violações. Cobre RN-03.
- **CA-04** QUANDO um projeto consumidor importa o pacote gerado ENTÃO os cinco componentes DEVEM estar disponíveis pela entrada pública, com tipos, e a checagem de tipos do consumidor DEVE passar. Cobre RN-06.
- **CA-05** QUANDO o pacote é carregado e cada componente é renderizado num ambiente sem janela de navegador ENTÃO nada DEVE quebrar e o HTML DEVE sair com o conteúdo esperado. Cobre RN-07.
- **CA-06** QUANDO a branch é comparada com a principal ENTÃO os componentes existentes e os testes deles NÃO DEVEM ter mudado, e os blocos de estilo existentes DEVEM continuar iguais e na mesma ordem. Cobre RN-10, RN-11.
- **CA-07** QUANDO uma propriedade obrigatória falta ENTÃO a checagem de tipos DEVE recusar. QUANDO um texto obrigatório chega vazio ou só de espaços ENTÃO o componente DEVE renderizar sem defesa, e a verificação de acessibilidade DEVE acusar a falta de nome nos casos em que ela consegue ver (botão de filtro, opção de chip, campo de busca, botão de limpar). Cobre RN-05, RN-16.
- **CA-08** QUANDO um texto opcional é vazio ou só de espaços ENTÃO o componente DEVE se comportar como sem esse texto. QUANDO tem conteúdo com espaços ao redor ENTÃO DEVE aparecer como veio. Cobre RN-12.

Grupo de filtros

- **CA-10** QUANDO o grupo é renderizado com um nome e uma lista de opções ENTÃO DEVE existir um grupo com esse nome e um botão por opção, na ordem recebida, cada um com o rótulo recebido e marcado como ativo ou inativo para o leitor de tela. Cobre RN-20.
- **CA-11** QUANDO a pessoa aciona um botão inativo por clique, Enter ou Espaço ENTÃO o componente DEVE avisar a nova lista com aquele filtro acrescentado e os ativos anteriores mantidos. Cobre RN-04, RN-21.
- **CA-12** QUANDO a pessoa aciona um botão ativo ENTÃO o componente DEVE avisar a nova lista sem aquele filtro e com os outros mantidos, inclusive quando ele era o único ativo (lista vazia, a confirmar na P-04). Cobre RN-21.
- **CA-13** QUANDO a lista de ativos recebida tem vários valores ENTÃO todos os botões correspondentes DEVEM aparecer ativos. QUANDO traz um valor que não está entre as opções ENTÃO o componente DEVE seguir a resposta da P-04 (proposta: ignorar na tela e descartar da próxima lista avisada). Cobre RN-21, RN-22.
- **CA-14** QUANDO a lista de opções é vazia ENTÃO o componente DEVE seguir a resposta da P-04, sem erro. Cobre RN-05.

Chips exclusivos

- **CA-20** QUANDO o grupo é renderizado com a legenda e as opções ENTÃO DEVE existir um grupo de escolha única com a legenda recebida como nome e uma opção por item, na ordem recebida, com a opção do valor recebido marcada. Cobre RN-25.
- **CA-21** QUANDO a pessoa clica numa opção não marcada ou chega nela pelas setas ENTÃO o componente DEVE avisar o novo valor. Tab DEVE entrar no grupo pela opção marcada e sair dele com um único Tab. Cobre RN-04, RN-25, RN-28.
- **CA-22** QUANDO o grupo está no padrão (sempre uma marcada) e a pessoa aciona a opção já marcada ENTÃO nada DEVE mudar. Cobre RN-26.
- **CA-23** QUANDO a propriedade que permite nenhuma marcada está ligada ENTÃO o grupo DEVE aceitar começar sem valor, sem nenhuma opção marcada, e a pessoa DEVE conseguir desmarcar a opção marcada pelo jeito definido na P-02, também só com o teclado. Cobre RN-04, RN-27.
- **CA-24** QUANDO o valor recebido não está entre as opções, ou falta no padrão de sempre uma marcada ENTÃO o componente DEVE seguir a resposta da P-03, sem erro. Cobre RN-05, RN-26.
- **CA-25** QUANDO o grupo está desligado ENTÃO nenhuma opção DEVE receber foco nem mudar o valor. Cobre RN-28.
- **CA-26** QUANDO dois grupos aparecem na mesma página sem nome escolhido ENTÃO um NÃO DEVE interferir no outro. Cobre RN-25.

Esqueleto de lista de chips

- **CA-30** QUANDO é renderizado sem escolher o número ENTÃO DEVE mostrar o número padrão de chips da P-05, e QUANDO recebe um número ENTÃO DEVE mostrar exatamente esse número, todos com o mesmo desenho. Cobre RN-30.
- **CA-31** QUANDO recebe zero, número negativo, fração ou valor que não é número ENTÃO DEVE seguir a resposta da P-05, sem erro. Cobre RN-05, RN-30.
- **CA-32** QUANDO é renderizado ENTÃO os chips de carregamento DEVEM ficar escondidos do leitor de tela, e a animação DEVE parar com o movimento reduzido, como no esqueleto existente. Cobre RN-15, RN-31.
- **CA-33** QUANDO a P-06 decidir pelo texto de anúncio opcional ENTÃO esse texto DEVE ser anunciado numa região de status, e vazio ou só de espaços DEVE valer como ausente. Cobre RN-12, RN-31.

Aviso de falha

- **CA-40** QUANDO o aviso é renderizado com título, descrição, texto do botão e ação ENTÃO DEVE mostrar o título, a descrição e um botão com o texto recebido, além do ícone de alerta escondido do leitor de tela. Cobre RN-35, RN-17.
- **CA-41** QUANDO a pessoa aciona o botão por clique, Enter ou Espaço ENTÃO a ação recebida DEVE ser chamada uma vez por acionamento. Cobre RN-04, RN-35.
- **CA-42** QUANDO a descrição falta, é vazia ou só de espaços ENTÃO o aviso DEVE aparecer só com o título e o botão. Cobre RN-37.
- **CA-43** QUANDO o texto do botão chega vazio ou só de espaços ENTÃO o aviso DEVE seguir a resposta da P-01 (proposta: aparecer sem o botão). QUANDO o texto ou a ação faltam ENTÃO a checagem de tipos DEVE recusar. Cobre RN-35, RN-36.
- **CA-44** QUANDO o aviso aparece ENTÃO ele DEVE ser anunciado ao leitor de tela, e QUANDO o anúncio é desligado por propriedade ENTÃO NÃO DEVE ser anunciado. QUANDO recebe um identificador ENTÃO quem usa DEVE conseguir levar o foco até ele, e o aviso NÃO DEVE entrar na ordem do Tab. Cobre RN-38.

Campo de busca

- **CA-50** QUANDO o campo é renderizado ENTÃO DEVE ser um campo de busca com o rótulo recebido como nome e o texto recebido como valor. Cobre RN-40.
- **CA-51** QUANDO a pessoa digita ENTÃO o componente DEVE avisar o novo texto, exatamente como veio. Cobre RN-44.
- **CA-52** QUANDO o campo está vazio ou só tem espaços ENTÃO o botão de limpar NÃO DEVE existir. QUANDO tem texto com conteúdo ENTÃO o botão DEVE existir, com o nome recebido. Cobre RN-41, RN-43.
- **CA-53** QUANDO a pessoa aciona o botão de limpar por clique, Enter ou Espaço ENTÃO o componente DEVE avisar o texto vazio e o foco DEVE voltar para o campo. Cobre RN-04, RN-42.
- **CA-54** QUANDO o texto passa de vazio para preenchido e volta ENTÃO o botão DEVE aparecer e sumir sem mudar a largura do campo nem deslocar o texto digitado. Cobre RN-41.
- **CA-55** QUANDO a pessoa navega com Tab ENTÃO o foco DEVE passar pelo campo e, se existir, pelo botão de limpar, nessa ordem. Cobre RN-04.

Catálogo

- **CA-60** QUANDO o catálogo é gerado ENTÃO a seção de componentes DEVE trazer as amostras dos cinco, sem aviso de diferença entre o HTML gerado e o navegador. Cobre RN-08.
- **CA-61** QUANDO a pessoa abre o catálogo no navegador ENTÃO DEVE conseguir ligar e desligar vários filtros, trocar a opção dos chips (nas duas formas: sempre uma e nenhuma permitida), acionar "tentar de novo" e ver o efeito na amostra, digitar na busca e limpá-la, inclusive com o catálogo aberto direto do arquivo. Cobre RN-08.
- **CA-62** QUANDO o pacote é gerado ENTÃO ele NÃO DEVE conter o código das amostras do catálogo. Cobre RN-07, RN-08.

Tela

- **CA-70** QUANDO os componentes aparecem no celular ENTÃO cada botão de filtro, chip de opção, botão de nova tentativa e botão de limpar DEVE ter pelo menos 2,75rem de altura de toque, os grupos DEVEM quebrar a linha em vez de criar rolagem lateral, e o aviso e o campo DEVEM ocupar a largura disponível sem rolagem lateral. Cobre RN-04, RN-14.
- **CA-71** QUANDO a página está em tamanho de computador ENTÃO os componentes existentes e o restante do catálogo DEVEM continuar como antes. Verificado por QA e designer. Cobre RN-11.
- **CA-72** QUANDO um botão, chip ou campo novo recebe foco pelo teclado ENTÃO DEVE aparecer o contorno de foco do kit (2 pixels na cor de foco, afastado 2 pixels), sem depender de estilo global de quem usa. Cobre RN-04.
- **CA-73** QUANDO o filtro ativo, a opção marcada ou o aviso aparecem, inclusive no modo de cores forçadas do sistema ENTÃO o estado DEVE ser reconhecível sem depender só de cor, como a designer definir. Cobre RN-17, RN-13.
- **CA-74** QUANDO um estado muda (filtro, chip, botão de limpar) ENTÃO a transição DEVE usar a duração rápida do kit, e sumir com o movimento reduzido. Cobre RN-15.
- **CA-75** QUANDO a designer confere os cinco componentes ENTÃO a aparência final DEVE ter o aval dela antes da entrega. Cobre RN-13.

## Critérios de sucesso

- Os cinco componentes saem da entrada pública do pacote, com tipos, e o consumidor de teste os usa com a checagem de tipos passando.
- A suíte completa, a checagem de tipos, o build e a geração do catálogo passam, e nenhum componente tem violação de acessibilidade.
- O catálogo mostra os cinco funcionando, e a wiki tem uma página para cada um, com as listas atualizadas.
- O portfólio consegue trocar as cópias locais desses cinco componentes pelas do kit (a troca em si fica para outra issue).

## Fora do escopo

- Lote A da #15 (já entregue) e os componentes da #16, inclusive o lote B do Tiago (alternador entre esqueleto, erro e dados, seção e cartão de estado).
- Alterar os componentes existentes (RN-11). O esqueleto de chips e o aviso reaproveitam o esqueleto e o botão como estão.
- (proposta, P-08) Rolar a página até o filtro que recebe foco, como o portfólio faz: a proposta é o grupo quebrar a linha em vez de rolar de lado.
- (proposta, P-07) Limpar a busca com Esc por código do kit: o comportamento nativo do navegador continua como está.
- (proposta, P-08) Estado de "tentando de novo" (carregando) dentro do aviso: quem usa troca o aviso pelo carregamento.
- (proposta, P-08) Botão de filtro desligado individualmente e grupo de filtros desligado: o portfólio não usa.
- Migrar o portfólio para o pacote: outra issue.
- Testes em navegador real automatizados: o que só a tela mostra fica com QA e designer.

## Desenho

### Peças e contratos

| Peça | Papel | Contrato (proposta, nomes finais dependem da U-01) |
| --- | --- | --- |
| Componentes | Um arquivo por componente, `export default`, sem comentários | `src/components/FilterGroup.tsx`, `RadioChipGroup.tsx`, `ChipsSkeleton.tsx`, `LoadError.tsx`, `SearchInput.tsx`. Testes em `src/components/test/<Nome>.test.tsx` e `<Nome>.server.test.ts` |
| Tipo de opção | Compartilhado pelo grupo de filtros e pelos chips | `src/components/option/Option.ts`: `{ value: Value; label: string }` com `Value extends string`, exportado como tipo pela entrada pública |
| Entrada pública | `src/index.ts` | Uma linha `export { default as <Nome> }` por componente, em ordem alfabética, e `export type` do tipo de opção |
| Estilos | `src/styles/components.css` | Um bloco por componente acrescentado no fim, sem mexer nos existentes. Testes em `src/styles/test/<nome>.test.ts` com `findRules` e `removeMediaBlocks` |
| Amostras do catálogo | Amostras com estado próprio | Arquivo só do catálogo `src/catalog/formSamples.tsx`, no molde do `overlaySamples.tsx`, espalhado no fim da lista de `componentSamples.tsx`. Cada amostra é um pequeno componente com `useState` e valor inicial fixo, para o HTML gerado e o navegador baterem. Contrato de amostra do lote A sem mudança: `{ name, title, legend, render }` |
| Consumidor de teste | Prova do CA-04 | Lista `componentNames` em `scripts/test/build.test.ts` |

### Decisões técnicas propostas

- **D-01 Grupo de filtros:** `{ label, options, value: readonly Value[], onChange: (next: Value[]) => void }`. Contêiner com papel de grupo e `aria-label`, botões nativos com `type="button"` e `aria-pressed`. A nova lista segue a ordem das opções; o destino de valores fora das opções sai da P-04. Sem estado interno.
- **D-02 Chips exclusivos:** `fieldset` com `legend` e um `input type="radio"` nativo por opção, escondido sobre o chip, como no portfólio, com nome gerado por `useId` quando não recebido. Propriedades: `legend`, `options`, `value`, `onChange`, `name?`, `disabled?`, `className?`, e a propriedade que permite nenhuma marcada (nome proposto `allowNone`). No padrão, o tipo exige `value`; com `allowNone`, `value` pode faltar e `onChange` pode receber "sem valor". O jeito de desmarcar sai da P-02. O tipo é discriminado pela `allowNone`, sem conversões.
- **D-03 Esqueleto de chips:** contêiner que quebra a linha com N `Skeleton` existentes, todos com o mesmo formato e largura escolhidos pela designer (H-03). Número padrão e normalização saem da P-05, numa constante com nome. Se a designer pedir uma largura que o Skeleton não tem, o esqueleto de chips ganha a própria classe, sem mudar o Skeleton.
- **D-04 Aviso de falha:** `{ title, description?, retryLabel, onRetry, id?, announce? }`. Contêiner com papel `alert` quando `announce` é verdadeiro (padrão), `tabIndex={-1}` para receber foco por código, ícone `alert` decorativo e o `Button` do kit na variação secundária. Texto vazio no botão segue a P-01.
- **D-05 Campo de busca:** `{ label, clearLabel, value, onChange: (next: string) => void, onClear?, placeholder?, maxLength?, name?, id? }`. `input type="search"` com rótulo ligado (visível ou só para leitor de tela, pela H-05). Ao limpar, chama `onChange("")` e `onClear` se houver, e devolve o foco por referência. O botão de limpar é um `IconButton` do kit com o ícone `close`, se a designer aprovar o tamanho; senão, um botão próprio do bloco. O "x" nativo do navegador fica escondido no estilo. Nenhum acesso à janela fora dos eventos.
- **D-06 Teclado nos testes:** o projeto não tem biblioteca de simulação de teclado e o jsdom não move a marca entre opções de escolha única pelas setas. Os testes provam que os elementos são botões e opções nativos, recebem foco, respondem a clique e às teclas tratadas pelo componente; a navegação real por Tab e setas fica com o QA no catálogo.

### Nomes das classes (proposta)

`uk-filter-group`, `uk-filter-group__button`; `uk-radio-chip-group`, `uk-radio-chip-group__legend`, `uk-radio-chip-group__options`, `uk-radio-chip-group__chip`, `uk-radio-chip-group__input`, `uk-radio-chip-group__text`; `uk-chips-skeleton`; `uk-load-error`, `uk-load-error__text`, `uk-load-error__title`, `uk-load-error__description`, `uk-load-error__retry`; `uk-search-input`, `uk-search-input__control`, `uk-search-input__clear`, `uk-search-input__icon`. Nenhuma começa com `uk-badge` nem `uk-text-field`, para não cair nos filtros dos testes de cores forçadas. Os testes de estilo que citam `uk-chip` usam o seletor exato, então `uk-chips-skeleton` não cai neles.

### Riscos técnicos

- **Conflito com o lote B da #16 (Tiago):** os dois lotes acrescentam linhas em `src/index.ts`, blocos no fim de `components.css`, amostras no catálogo (`componentSamples.tsx`), nomes na lista do consumidor de teste e linhas nas listas da wiki. O conflito é certo na segunda branch a mesclar. Antes do PR, atualizar a branch com a principal e resolver mantendo as entradas dos dois lados.
- **Dependência com a #16:** o alternador entre esqueleto, erro e dados do portfólio usa o aviso de falha, e as seções usam o esqueleto de chips. Se o lote B da #16 depender desses componentes do kit, o contrato da D-03 e da D-04 precisa estar fixado antes (U-02).
- **Wiki compartilhada:** o clone da wiki é uma pasta só, na branch `master`, usada pelos dois devs. Vale o padrão de git com vários agentes: `git diff HEAD -- <página>` antes de editar e commit por caminho exato.
- **Diferença entre o HTML gerado e o navegador:** amostras com estado só podem usar valores iniciais fixos.

## Plano de execução

Preparação: a worktree já tem as dependências. Checagem de tipos medida em 0,5 segundo, então não é lenta e fica em todo gate de tarefa. O projeto não tem formatador, linter nem CI: formatação e lint ficam como "não se aplica".

Arquivos compartilhados dentro desta worktree (`src/index.ts`, `components.css`, `componentSamples.tsx`, a lista do consumidor de teste): se mais de um dev trabalhar aqui, vale o protocolo do lote A. Antes de editar, `git diff HEAD -- <arquivo>`; edite o arquivo compartilhado no fim da tarefa e commite em seguida; antes do commit, o diff só mostra o seu bloco e a sua linha.

Pontos de atenção para conflito com o lote B da #16: T1 a T5 (entrada pública e lista do consumidor), T6 a T10 (estilos), T11 (catálogo) e T13 (wiki). Antes de abrir o PR, atualizar a branch com a principal.

- **Fase 1 (paralelo, depois da aprovação e das respostas P-01 a P-08 e U-01):** T1 [P], T2 [P], T3 [P], T4 [P], T5 [P]. Se a U-02 confirmar a dependência da #16, T1 e T2 vão primeiro.
  - Gate de fase: `npx tsc`, `npm test`, `npm run build`.
- **Fase 2 (paralelo, depois da Fase 1 e das respostas da designer):** T6 [P], T7 [P], T8 [P], T9 [P], T10 [P], T11 [P].
  - Gate de fase: `npx tsc`, `npm test`, `npm run build`, `npm run catalog`, `npm pack --dry-run`.
- **Fase 3 (sequencial):** T12.
  - Gate de fase: o mesmo da Fase 2. Depois, validação da designer, conferência do QA no catálogo aberto no navegador e revisão.
- **Fase 4 (wiki, só depois do aviso da orchestrator):** T13.
  - Gate de fase: releitura das páginas e conferência dos links.

## Tarefas

### T1 [P] Adicionar o aviso de falha

- **O quê:** criar o aviso com título, descrição opcional e botão de nova tentativa obrigatório, anunciado ao aparecer.
- **Onde:** `src/components/LoadError.tsx`, `src/components/test/LoadError.test.tsx`, `src/components/test/LoadError.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts` (lista `componentNames`).
- **Dev:** dev da #15.
- **Depende de:** respostas P-01, P-06 e U-01.
- **Reaproveita:** o `Button` e o ícone `alert` do kit sem alterá-los, e o LoadError do portfólio.
- **Atende:** RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-12, RN-35, RN-36, RN-37, RN-38, CA-02, CA-03, CA-04, CA-05, CA-07, CA-08, CA-40, CA-41, CA-42, CA-43, CA-44.
- **Pronto quando:**
  - Os testes cobrem: título, descrição e botão com os textos recebidos; ícone escondido do leitor de tela; ação chamada uma vez por clique e por Enter e Espaço no botão; descrição ausente, vazia ou só de espaços some; texto do botão vazio ou só de espaços conforme a P-01; falta do texto ou da ação recusada pelo tipo (`expectTypeOf`); papel de alerta por padrão e ausente com o anúncio desligado; identificador e foco por código fora da ordem do Tab; verificação de acessibilidade sem violação com e sem descrição; renderização no servidor.
  - Exportado em `src/index.ts` e na lista do consumidor de teste.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente LoadError`.
- **Teste:** unitário (Vitest) e `node:test`. Deve falhar primeiro: "acionar o botão chama a ação de nova tentativa".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** pendente.

### T2 [P] Adicionar o esqueleto de lista de chips

- **O quê:** criar a fileira de chips de carregamento com número configurável e desenho fixo.
- **Onde:** `src/components/ChipsSkeleton.tsx`, `src/components/test/ChipsSkeleton.test.tsx`, `src/components/test/ChipsSkeleton.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** respostas P-05, P-06 e U-01.
- **Reaproveita:** o `Skeleton` do kit sem alterá-lo, a normalização de número do TextField como modelo (se a P-05 confirmar) e o ChipsSkeleton do portfólio.
- **Atende:** RN-02, RN-03, RN-05, RN-06, RN-07, RN-12, RN-30, RN-31, CA-02, CA-03, CA-04, CA-05, CA-30, CA-31, CA-32, CA-33.
- **Pronto quando:**
  - Os testes cobrem: número padrão; número recebido exato; todos com o mesmo desenho; zero, negativo, fração e valor que não é número conforme a P-05; tudo escondido do leitor de tela; texto de anúncio conforme a P-06; verificação de acessibilidade sem violação; renderização no servidor.
  - Número padrão numa constante com nome.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente ChipsSkeleton`.
- **Teste:** unitário (Vitest) e `node:test`. Deve falhar primeiro: "mostra o número de chips recebido".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

### T3 [P] Adicionar o grupo de filtros

- **O quê:** criar o grupo de botões de filtro que liga e desliga cada filtro, com vários ativos ao mesmo tempo.
- **Onde:** `src/components/FilterGroup.tsx`, `src/components/option/Option.ts`, `src/components/test/FilterGroup.test.tsx`, `src/components/test/FilterGroup.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** respostas P-04 e U-01. Se a T4 rodar ao mesmo tempo, quem criar o tipo de opção primeiro o commita e a outra o reaproveita.
- **Reaproveita:** o FilterGroup do portfólio, trocando o valor único pela lista de ativos.
- **Atende:** RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-16, RN-20, RN-21, RN-22, CA-02, CA-03, CA-04, CA-05, CA-07, CA-10, CA-11, CA-12, CA-13, CA-14.
- **Pronto quando:**
  - Os testes cobrem: grupo com o nome recebido e um botão por opção, na ordem; estado ativo e inativo lido pelo leitor de tela; acionar inativo acrescenta mantendo os outros; acionar ativo retira mantendo os outros; último ativo desligado conforme a P-04; vários ativos ao mesmo tempo; valor fora das opções ignorado; lista de opções vazia conforme a P-04; rótulo vazio ou só de espaços sem defesa e acusado pela verificação; falta de propriedade recusada pelo tipo; verificação de acessibilidade sem violação; renderização no servidor.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente FilterGroup`.
- **Teste:** unitário (Vitest) e `node:test`. Deve falhar primeiro: "acionar um filtro inativo o acrescenta e mantém os outros ativos".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** pendente.

### T4 [P] Adicionar os chips exclusivos

- **O quê:** criar o grupo de opções de escolha única em chips, com sempre uma marcada por padrão e a opção de permitir nenhuma.
- **Onde:** `src/components/RadioChipGroup.tsx`, `src/components/option/Option.ts` (se a T3 ainda não o criou), `src/components/test/RadioChipGroup.test.tsx`, `src/components/test/RadioChipGroup.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** respostas P-02, P-03 e U-01.
- **Reaproveita:** o RadioChipGroup do portfólio (opções nativas, `useId`, desligar o grupo).
- **Atende:** RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-16, RN-25, RN-26, RN-27, RN-28, CA-02, CA-03, CA-04, CA-05, CA-07, CA-20, CA-21, CA-22, CA-23, CA-24, CA-25, CA-26.
- **Pronto quando:**
  - Os testes cobrem: legenda como nome do grupo; uma opção por item, na ordem, com a do valor marcada; clicar em outra avisa o novo valor; acionar a já marcada não muda nada no padrão; com nenhuma permitida, começa sem marcada e desmarca pelo jeito da P-02, também pelo teclado; valor fora da lista ou ausente conforme a P-03; grupo desligado não recebe foco nem muda; dois grupos sem nome não interferem; falta de valor no padrão recusada pelo tipo; rótulo vazio sem defesa e acusado; verificação de acessibilidade sem violação com e sem marcada e desligado; renderização no servidor.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente RadioChipGroup`.
- **Teste:** unitário (Vitest) e `node:test`. Devem falhar primeiro: "clicar numa opção não marcada avisa o novo valor" e "com nenhuma permitida, a opção marcada pode ser desmarcada".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** pendente.

### T5 [P] Adicionar o campo de busca

- **O quê:** criar o campo de busca com botão de limpar que só aparece com texto de verdade e devolve o foco ao campo.
- **Onde:** `src/components/SearchInput.tsx`, `src/components/test/SearchInput.test.tsx`, `src/components/test/SearchInput.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** respostas P-07, U-01 e H-05 (rótulo visível ou não).
- **Reaproveita:** o `IconButton`, os ícones `search` e `close` e o `VisuallyHidden` do kit sem alterá-los, e o SearchInput do portfólio.
- **Atende:** RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-12, RN-16, RN-40, RN-41, RN-42, RN-43, RN-44, CA-02, CA-03, CA-04, CA-05, CA-07, CA-50, CA-51, CA-52, CA-53, CA-55.
- **Pronto quando:**
  - Os testes cobrem: campo de busca com o rótulo como nome e o valor recebido; digitar avisa o texto exato; sem botão de limpar com campo vazio e com só espaços (espaço, tabulação, quebra de linha); botão com o nome recebido com texto de verdade, inclusive com espaços ao redor; limpar por clique, Enter e Espaço avisa o vazio, chama o aviso de limpeza e devolve o foco ao campo; ordem de foco campo e botão; falta do rótulo ou do nome do botão recusada pelo tipo; nome do botão vazio sem defesa e acusado; verificação de acessibilidade sem violação vazio e preenchido; renderização no servidor.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente SearchInput`.
- **Teste:** unitário (Vitest) e `node:test`. Devem falhar primeiro: "não mostra o botão de limpar quando o texto só tem espaços" e "limpar devolve o foco ao campo".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** pendente.

### T6 [P] Estilo do aviso de falha

- **O quê:** acrescentar o bloco de estilo do aviso conforme a designer.
- **Onde:** `src/styles/components.css` (bloco `uk-load-error`), `src/styles/test/loadError.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T1 e H-04.
- **Reaproveita:** os tokens de perigo do kit e o estilo do portfólio como ponto de partida.
- **Atende:** RN-01, RN-10, RN-13, RN-14, RN-17, CA-01, CA-06, CA-70, CA-72, CA-73.
- **Pronto quando:** o teste do estilo confere as cores, o layout que quebra no celular, a altura de toque do botão, o foco e o modo de cores forçadas definidos pela designer; os blocos existentes não mudam. Commit: `Style :art: [#15] Adiciona o estilo do LoadError`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "regra .uk-load-error não encontrada".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

### T7 [P] Estilo do esqueleto de lista de chips

- **O quê:** acrescentar o bloco de estilo da fileira de chips de carregamento conforme a designer.
- **Onde:** `src/styles/components.css` (bloco `uk-chips-skeleton`), `src/styles/test/chipsSkeleton.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T2 e H-03.
- **Reaproveita:** o bloco `uk-skeleton` e o movimento reduzido existentes.
- **Atende:** RN-01, RN-10, RN-13, RN-15, RN-30, CA-01, CA-06, CA-32, CA-70.
- **Pronto quando:** o teste confere o espaço entre chips, a quebra de linha, as medidas definidas pela designer e que a animação para com o movimento reduzido. Commit: `Style :art: [#15] Adiciona o estilo do ChipsSkeleton`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "regra .uk-chips-skeleton não encontrada".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

### T8 [P] Estilo do grupo de filtros

- **O quê:** acrescentar o bloco de estilo dos botões de filtro, com os estados ativo, inativo, passagem do ponteiro e foco.
- **Onde:** `src/styles/components.css` (bloco `uk-filter-group`), `src/styles/test/filterGroup.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T3 e H-01.
- **Reaproveita:** o contorno de foco, a duração rápida e o padrão de passagem do ponteiro só em telas com ponteiro, já usados no botão.
- **Atende:** RN-01, RN-10, RN-13, RN-14, RN-15, RN-17, CA-01, CA-06, CA-70, CA-72, CA-73, CA-74.
- **Pronto quando:** o teste confere a altura de toque, a quebra de linha, o estado ativo distinguível sem só cor, o foco, a transição rápida desligada no movimento reduzido e o modo de cores forçadas. Commit: `Style :art: [#15] Adiciona o estilo do FilterGroup`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "o botão de filtro tem a altura mínima de toque".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

### T9 [P] Estilo dos chips exclusivos

- **O quê:** acrescentar o bloco de estilo dos chips de escolha única, com marcado, desmarcado, desligado, passagem do ponteiro e foco.
- **Onde:** `src/styles/components.css` (bloco `uk-radio-chip-group`), `src/styles/test/radioChipGroup.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T4 e H-02.
- **Reaproveita:** o estilo do portfólio e o padrão de foco do kit.
- **Atende:** RN-01, RN-10, RN-13, RN-14, RN-15, RN-17, CA-01, CA-06, CA-70, CA-72, CA-73, CA-74.
- **Pronto quando:** o teste confere a altura de toque, o foco no chip quando a opção nativa recebe foco, o marcado distinguível sem só cor, o desligado, a transição rápida e o modo de cores forçadas. Commit: `Style :art: [#15] Adiciona o estilo do RadioChipGroup`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "o chip mostra o contorno de foco quando a opção recebe foco".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

### T10 [P] Estilo do campo de busca

- **O quê:** acrescentar o bloco de estilo do campo de busca e do botão de limpar.
- **Onde:** `src/styles/components.css` (bloco `uk-search-input`), `src/styles/test/searchInput.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T5 e H-05.
- **Reaproveita:** a aparência do controle do TextField (sem mudar o bloco dele) e o estilo do portfólio.
- **Atende:** RN-01, RN-10, RN-13, RN-14, RN-15, CA-01, CA-06, CA-54, CA-70, CA-72, CA-74.
- **Pronto quando:** o teste confere o espaço reservado para o botão (o texto não desloca), a altura de toque do botão, o "x" nativo escondido, o foco e o modo de cores forçadas. Commit: `Style :art: [#15] Adiciona o estilo do SearchInput`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "o campo reserva o espaço do botão de limpar".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

### T11 [P] Amostras interativas no catálogo

- **O quê:** acrescentar ao catálogo as amostras dos cinco componentes, com estado de verdade no navegador.
- **Onde:** `src/catalog/formSamples.tsx` (novo, só do catálogo), `src/catalog/componentSamples.tsx` (uma linha que espalha a nova lista), testes em `src/catalog/test/formSamples.test.tsx`.
- **Dev:** dev da #15.
- **Depende de:** T1, T2, T3, T4, T5.
- **Reaproveita:** o contrato de amostra e a ativação do lote A, e o molde do `overlaySamples.tsx`.
- **Atende:** RN-08, CA-60, CA-61, CA-62.
- **Pronto quando:**
  - Amostras: grupo de filtros com vários ativos; chips no padrão e com nenhuma permitida; aviso com e sem descrição, em que "tentar de novo" mostra o efeito (por exemplo, conta as tentativas); esqueleto com o número padrão e com outro número; busca vazia e preenchida.
  - Um teste coloca o HTML gerado na página, ativa e mostra que ligar um filtro, trocar o chip, acionar a nova tentativa e limpar a busca funcionam, sem aviso de diferença.
  - O teste do conteúdo do pacote continua mostrando que nada do catálogo entra no pacote.
  - Commit: `Feat :sparkles: [#15] Adiciona as amostras do lote B ao catálogo`.
- **Teste:** integração (Vitest). Deve falhar primeiro: "a amostra do campo de busca limpa o texto e devolve o foco".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`, `npm run catalog`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** pendente.

### T12 Fechar o lote com a validação da aparência

- **O quê:** conferir o consumidor de teste com os cinco componentes e registrar a validação da designer e do QA.
- **Onde:** `scripts/test/build.test.ts` (só se faltar algo das T1 a T5).
- **Dev:** dev da #15.
- **Depende de:** T6, T7, T8, T9, T10, T11.
- **Reaproveita:** o consumidor de teste da #8, da #9 e do lote A.
- **Atende:** RN-06, RN-11, RN-13, CA-04, CA-71, CA-73, CA-75.
- **Pronto quando:** o consumidor importa os cinco pela entrada pública e passa na checagem de tipos; a designer deu o aval dos cinco, inclusive no celular e em cores forçadas; o QA conferiu no catálogo aberto no navegador o teclado real (Tab e setas), a busca, os filtros, os chips e o aviso, e que o restante continua como antes no computador. Ajustes pedidos viram correções nas tarefas de cada componente.
- **Teste:** integração (`node:test`), já coberto nas T1 a T5.
- **Gate:** `npx tsc`, `npm test`, `npm run build`, `npm run catalog`, `npm pack --dry-run`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** pendente.

### T13 Documentar os cinco componentes na wiki

- **O quê:** criar uma página por componente e atualizar as páginas de índice da wiki.
- **Onde:** fora da worktree, no clone `/home/felipe/pessoal/ui-kit.wiki-clone`, branch `master`: `Componente-FilterGroup.md`, `Componente-RadioChipGroup.md`, `Componente-ChipsSkeleton.md`, `Componente-LoadError.md`, `Componente-SearchInput.md` (nomes conforme a U-01), `Componentes.md` (tabela e contagem), `_Sidebar.md` e `Componentes-que-faltam.md` (tirar os cinco das tabelas de formulário e de estado e carregamento).
- **Dev:** dev da #15.
- **Depende de:** T12, revisão aprovada e aviso da orchestrator.
- **Reaproveita:** o roteiro das páginas do lote A (Quando usar, Variações, Propriedades, Acessibilidade, Regras de conteúdo).
- **Atende:** RN-09.
- **Pronto quando:**
  - Cada página traz as propriedades, os padrões e as regras de acessibilidade como implementados, com as classes `uk-`, e diz que todo texto vem por propriedade. A dos chips explica o padrão de sempre uma marcada e como permitir nenhuma; a do aviso, o botão obrigatório e o anúncio; a da busca, quando o botão de limpar aparece e a volta do foco.
  - Ponto de atenção: o Tiago edita as mesmas listas (contagem, tabela e barra lateral) no mesmo clone. Antes de editar, `git -C <clone> diff HEAD -- <página>`; commite só as suas páginas, por caminho exato, e reconte os componentes no momento do commit.
  - Commit local, sem envio: `Docs :bulb: [#15] Documenta os componentes do lote B`.
- **Teste:** nenhum.
- **Gate:** releitura das páginas e conferência dos links.
- **Modelo:** economico.
- **Status:** pendente.

## Pendências da designer

O que a orchestrator precisa levar à Helena antes da Fase 2:

- **H-01 Grupo de filtros:** aparência do botão ativo e do inativo (o portfólio usa borda na cor de variação da marca, fundo de destaque e texto mais forte), passagem do ponteiro, espaço entre botões, como o ativo fica distinguível sem só cor e no modo de cores forçadas, e quais propriedades animam com a duração rápida.
- **H-02 Chips exclusivos:** aparência do chip marcado, do desmarcado e do grupo desligado (o portfólio usa borda tracejada e opacidade), estilo da legenda, contorno de foco no chip, relação visual com o Chip que já existe, marcado distinguível sem só cor e em cores forçadas.
- **H-03 Esqueleto de lista de chips:** altura e largura de cada chip de carregamento (o portfólio usa a altura de título e a largura curta do esqueleto, que é proporcional ao contêiner), espaço entre eles e se todos têm a mesma largura.
- **H-04 Aviso de falha:** cores (o portfólio usa a superfície e a tinta de perigo), tamanho do ícone, espaço interno, variação e cor do botão de nova tentativa, como o conteúdo se arranja no celular, aparência quando recebe foco por código e em cores forçadas.
- **H-05 Campo de busca:** rótulo visível ou só para leitor de tela, ícone de lupa quando vazio, tamanho e ícone do botão de limpar (área de toque de 2,75rem), passagem do ponteiro, relação com o campo de texto que já existe e aparência em cores forçadas.

## Dúvidas

### Para o product-owner

- **P-01 Aviso de falha, texto do botão vazio:** o botão é obrigatório e o tipo exige texto e ação. Quando o texto chega vazio ou só de espaços, a proposta é mostrar o aviso sem o botão (RN-36), como sugere a frase "sem ele o aviso aparece sem botão". Isso diverge da regra dos outros componentes, que mostram o elemento sem defesa e deixam a verificação de acessibilidade acusar (RN-16). Confirma a exceção ou segue a regra geral?
- **P-02 Chips com nenhuma marcada permitida:** como a pessoa desmarca a opção marcada? Opções: clicar de novo na marcada (e qual tecla faz o mesmo pelo teclado, já que as setas sempre marcam outra), uma opção "nenhuma" na lista, ou outro jeito.
- **P-03 Chips, valor inválido:** no padrão de sempre uma marcada, o que acontece se o valor recebido não está na lista ou falta? Proposta: nenhuma aparece marcada e o componente não escolhe sozinho.
- **P-04 Grupo de filtros, vazios e valores estranhos:** pode ficar sem nenhum filtro ativo (proposta: sim)? Com a lista de opções vazia, o grupo não aparece (proposta) ou aparece vazio? Um valor ativo que não está entre as opções é ignorado na tela e descartado da próxima lista avisada (proposta) ou mantido na lista?
- **P-05 Esqueleto de chips, número:** qual o número padrão (o portfólio usa 3)? Zero não mostra nada? Negativo, fração ou valor que não é número: proposta de seguir o campo de texto (fração arredondada para baixo, mínimo zero, valor que não é número vira o padrão). Há um máximo?
- **P-06 Anúncios:** o esqueleto de chips ganha um texto de anúncio opcional, como o esqueleto que já existe? O aviso de falha mantém, como no portfólio, o anúncio ligado por padrão com opção de desligar?
- **P-07 Campo de busca:** com só espaços, o botão não aparece e os espaços ficam no campo como digitados (proposta). O Esc deve limpar o campo pelo kit, ou fica o comportamento nativo do navegador (proposta)?
- **P-08 Itens deixados de fora (propostas):** o grupo de filtros não rola a página até o botão com foco (o portfólio rola; aqui o grupo quebra a linha), não tem botão nem grupo desligado, e o aviso de falha não tem estado de "tentando de novo". Confirma que ficam de fora?

### Para o usuário

- **U-01 Nomes:** FilterGroup, RadioChipGroup, ChipsSkeleton, LoadError e SearchInput, como no portfólio, para facilitar a troca? Os nomes definem os arquivos, as classes e as páginas da wiki.
- **U-02 Dependência com o lote B da #16:** no portfólio, o alternador entre esqueleto, erro e dados usa o aviso de falha, e as seções usam o esqueleto de chips. O Tiago vai usar esses componentes do kit? Se sim, qual lote mescla primeiro, ou o componente dele recebe o aviso pronto por propriedade?
