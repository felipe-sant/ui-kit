# Levar para o kit cinco componentes simples e genéricos do portfólio (lote B)

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/15-componentes-simples-e-genericos-lote-b
> Criada em: 2026-12-17

## Objetivo

O portfólio ainda mantém cópias locais de cinco componentes genéricos que o kit não tem. Esta tarefa leva para o kit o lote B da issue #15: grupo de botões de filtro (FilterGroup), grupo de opções exclusivas em chips (RadioChipGroup), esqueleto de lista de chips (ChipsSkeleton), aviso de falha com "tentar de novo" (LoadError) e campo de busca com botão de limpar (SearchInput). Cada um sai pelo pacote, aparece no catálogo funcionando de verdade e ganha página na wiki.

Quem ganha: o portfólio, que poderá apagar essas cópias locais, e qualquer projeto que use o kit, inclusive o lote B da #16, que usa o aviso de falha. O lote A da mesma issue já foi entregue e serve de modelo.

## Regras

Gerais

- **RN-01** Toda classe nova começa com `uk-`. Fonte: issue #8 e usuário.
- **RN-02** Nenhum componente traz texto padrão, em nenhum idioma. Todo texto visível e todo texto lido pelo leitor de tela vem por propriedade. Fonte: usuário e issue #15.
- **RN-03** Todos os componentes passam na verificação automática de acessibilidade sem violações. Fonte: issue #15 e product-owner.
- **RN-04** Todos os componentes funcionam só com o teclado. Fonte: issue #15 e product-owner.
- **RN-05** Cada componente tem testes escritos antes do código, cobrindo o caminho feliz, o vazio e o erro. Fonte: issue #15 e product-owner.
- **RN-06** Cada componente é exportado pela entrada pública do pacote, com uma linha por componente. Fonte: usuário (decisão do lote A).
- **RN-07** Carregar o pacote não acessa a janela do navegador, para funcionar com renderização no servidor. Fonte: issue #15 e usuário.
- **RN-08** Cada componente aparece no catálogo com a interação de verdade: a pessoa consegue ligar e desligar filtros, trocar e desmarcar a opção, pedir nova tentativa, digitar e limpar a busca. Fonte: usuário (decisão do lote A, U-06).
- **RN-09** Cada componente é documentado na wiki, com commit local no clone da wiki e sem envio ao GitHub. Fonte: usuário (decisão do lote A).
- **RN-10** Os estilos ficam no arquivo de estilos dos componentes, um bloco por componente, acrescentados sem reorganizar o que já existe. Fonte: usuário (decisão do lote A).
- **RN-11** Os componentes existentes não mudam. Quando fizer sentido, os novos os reaproveitam como estão. Fonte: usuário (decisão do lote A).
- **RN-12** Um texto formado só por espaços em branco (espaço, tabulação, quebra de linha ou a mistura deles) vale como vazio. Um texto com conteúdo e espaços ao redor vale como preenchido e aparece como veio. Fonte: product-owner (issues #23 e #28).
- **RN-13** A aparência segue a orientação da designer (H-01 a H-05, na seção Aparência) e a entrega passa pelo aval dela. Fonte: usuário e designer.
- **RN-14** Todo alvo de toque (botão de filtro, chip de opção, botão de nova tentativa, botão de limpar) tem pelo menos a altura mínima de toque do kit (2,75rem). Fonte: usuário.
- **RN-15** Toda transição de estado usa a duração rápida do kit e some quando a pessoa pede movimento reduzido, pelos dois jeitos que o kit oferece (preferência do sistema e escolha na página). Fonte: usuário e designer.
- **RN-16** Os componentes não se defendem de texto obrigatório vazio ou só de espaços (nome do grupo de filtros, rótulo de cada opção, legenda dos chips, título do aviso, texto do botão de nova tentativa, rótulo do campo de busca, nome do botão de limpar): o tipo exige a propriedade, e a verificação de acessibilidade acusa a falta de nome quando ela consegue ver. Fonte: product-owner (P-03 das issues #9 e #28 e do lote A) e usuário (resposta P-01 deste lote).
- **RN-17** O estado ativo de um filtro e a opção marcada dos chips nunca são indicados só por cor: têm borda mais grossa e um ícone de confirmação, inclusive no modo de cores forçadas. O espaço do ícone fica reservado o tempo todo: nos inativos ele existe, mas fica invisível, para o botão e o chip terem a mesma largura ativos ou não e o rótulo não se mexer. Fonte: designer (H-01 e H-02; reserva do espaço decidida pela designer depois da primeira entrega).
- **RN-18** Os nomes são FilterGroup, RadioChipGroup, ChipsSkeleton, LoadError e SearchInput, como no portfólio. Fonte: usuário (resposta U-01).

Grupo de filtros (FilterGroup)

- **RN-20** É um grupo de botões com nome, recebido por propriedade. Cada botão diz se está ativo ou não. Fonte: issue #15 e product-owner.
- **RN-21** Vários botões podem estar ativos ao mesmo tempo, e o grupo pode ficar sem nenhum ativo. Acionar um botão liga ou desliga só aquele filtro, sem mexer nos outros. Fonte: product-owner e usuário (P-04).
- **RN-22** Quem usa o componente guarda quais filtros estão ativos e recebe a nova lista a cada acionamento, sempre na ordem das opções. Um valor ativo que não está entre as opções é ignorado na tela e descartado da próxima lista avisada. Fonte: product-owner (P-04).
- **RN-23** Com a lista de opções vazia, o grupo não aparece. Fonte: product-owner (P-04).

Chips exclusivos (RadioChipGroup)

- **RN-25** É um grupo de opções em forma de chip, com uma legenda recebida por propriedade. No máximo uma opção fica marcada. Fonte: issue #15 e product-owner.
- **RN-26** Por padrão, sempre há uma opção marcada: acionar a opção já marcada não muda nada. Fonte: product-owner e usuário.
- **RN-27** Uma propriedade permite que o grupo fique sem nenhuma opção marcada. Com ela ligada, clicar na opção marcada ou apertar Espaço nela a desmarca, e quem usa recebe "sem valor". As setas só marcam outra opção. O kit trata o clique e o Espaço, e o Espaço desmarca uma única vez, sem depender do clique que o navegador gera depois da tecla (ajustado depois da primeira entrega). Fonte: product-owner (P-02).
- **RN-28** Quando o valor recebido não está entre as opções ou falta, nenhuma opção aparece marcada, o componente não escolhe sozinho nem avisa mudança, e o Tab entra no grupo pela primeira opção. Fonte: product-owner (P-03).
- **RN-29** O grupo funciona como opções de escolha única do navegador: Tab entra e sai do grupo, e as setas trocam a opção marcada. O grupo inteiro pode ser desligado. Fonte: portfólio (comportamento do navegador e uso no formulário de contato).

Esqueleto de lista de chips (ChipsSkeleton)

- **RN-30** Mostra uma fileira de chips de carregamento, todos com o mesmo desenho. O número vem por propriedade: o padrão é 3 e o teto é 12. Zero não mostra nenhum chip, fração é arredondada para baixo, negativo vira zero e valor que não é número vira o padrão. Fonte: product-owner e usuário (P-05).
- **RN-31** Os chips ficam escondidos do leitor de tela, como o esqueleto que o kit já tem. Um texto de anúncio opcional, por propriedade, é anunciado numa região de status; vazio ou só de espaços vale como ausente, e sem texto o esqueleto fica mudo. Fonte: componente Skeleton existente e product-owner (P-06).

Aviso de falha (LoadError)

- **RN-35** Mostra um título, uma descrição opcional e um botão de nova tentativa. O título, a descrição e o texto do botão vêm por propriedade, e acionar o botão chama a ação recebida. O texto e a ação do botão são obrigatórios pelo tipo, sem defesa (RN-16). Fonte: product-owner e usuário (P-01).
- **RN-37** A descrição vazia ou só de espaços vale como ausente. Fonte: RN-12.
- **RN-38** O aviso é anunciado ao aparecer, e quem usa pode desligar esse anúncio. Quem usa pode dar um identificador e uma referência ao aviso e levar o foco até ele. Fonte: portfólio e product-owner (P-06).
- **RN-39** O contrato do aviso é o combinado com o lote B da #16, que o usa. Este lote mescla primeiro, e a #16 atualiza a branch antes do PR. Fonte: usuário (U-02).

Campo de busca (SearchInput)

- **RN-40** É um campo de busca com rótulo recebido por propriedade e lido só pelo leitor de tela. O texto de exemplo dentro do campo também vem por propriedade. Fonte: issue #15, portfólio e designer (H-05).
- **RN-41** O botão de limpar só aparece quando o campo tem texto. Texto só com espaços conta como vazio: o botão não aparece e os espaços ficam no campo como digitados. Fonte: product-owner e usuário (regra da #23 e P-07).
- **RN-42** Ao limpar, o campo fica vazio e o foco volta para o campo. Fonte: product-owner e usuário.
- **RN-43** O nome do botão de limpar, lido pelo leitor de tela, é obrigatório e vem por propriedade. Fonte: RN-02.
- **RN-44** Quem usa o componente guarda o texto digitado e é avisado a cada mudança e ao limpar. Fonte: portfólio.
- **RN-45** O Esc segue o comportamento nativo do navegador; o kit não o captura. Fonte: product-owner (P-07).

## Critérios de aceite

Gerais

- **CA-01** QUANDO o arquivo de estilos dos componentes é verificado ENTÃO toda classe nova DEVE começar com `uk-`. Cobre RN-01.
- **CA-02** QUANDO cada componente é renderizado só com as propriedades obrigatórias ENTÃO nenhum texto DEVE aparecer na tela ou ser lido pelo leitor de tela além do que foi passado por propriedade. Cobre RN-02.
- **CA-03** QUANDO cada componente é renderizado no uso correto, em cada estado (filtro ativo e inativo, opção marcada e nenhuma marcada, grupo desligado, aviso com e sem descrição, busca vazia e preenchida) ENTÃO a verificação de acessibilidade NÃO DEVE acusar violações. Cobre RN-03.
- **CA-04** QUANDO um projeto consumidor importa o pacote gerado ENTÃO os cinco componentes DEVEM estar disponíveis pela entrada pública, com tipos, e a checagem de tipos do consumidor DEVE passar. Cobre RN-06, RN-18.
- **CA-05** QUANDO o pacote é carregado e cada componente é renderizado num ambiente sem janela de navegador ENTÃO nada DEVE quebrar e o HTML DEVE sair com o conteúdo esperado. Cobre RN-07.
- **CA-06** QUANDO a branch é comparada com a principal ENTÃO os componentes existentes e os testes deles NÃO DEVEM ter mudado, e os blocos de estilo existentes DEVEM continuar iguais e na mesma ordem. Cobre RN-10, RN-11.
- **CA-07** QUANDO uma propriedade obrigatória falta ENTÃO a checagem de tipos DEVE recusar. QUANDO um texto obrigatório chega vazio ou só de espaços ENTÃO o componente DEVE renderizar sem defesa, e a verificação de acessibilidade DEVE acusar a falta de nome nos casos em que ela consegue ver (botão de filtro, opção de chip, botão de nova tentativa, campo de busca, botão de limpar). Cobre RN-05, RN-16, RN-35.
- **CA-08** QUANDO um texto opcional é vazio ou só de espaços ENTÃO o componente DEVE se comportar como sem esse texto. QUANDO tem conteúdo com espaços ao redor ENTÃO DEVE aparecer como veio. Cobre RN-12.

Grupo de filtros

- **CA-10** QUANDO o grupo é renderizado com um nome e uma lista de opções ENTÃO DEVE existir um grupo com esse nome e um botão por opção, na ordem recebida, cada um com o rótulo recebido e marcado como ativo ou inativo para o leitor de tela. Cobre RN-20.
- **CA-11** QUANDO a pessoa aciona um botão inativo por clique, Enter ou Espaço ENTÃO o componente DEVE avisar a nova lista com aquele filtro acrescentado e os ativos anteriores mantidos, na ordem das opções. Cobre RN-04, RN-21, RN-22.
- **CA-12** QUANDO a pessoa aciona um botão ativo ENTÃO o componente DEVE avisar a nova lista sem aquele filtro e com os outros mantidos. QUANDO ele era o único ativo ENTÃO DEVE avisar a lista vazia. Cobre RN-21.
- **CA-13** QUANDO a lista de ativos recebida tem vários valores ENTÃO todos os botões correspondentes DEVEM aparecer ativos. QUANDO traz um valor que não está entre as opções ENTÃO ele NÃO DEVE aparecer na tela e NÃO DEVE estar na próxima lista avisada. Cobre RN-21, RN-22.
- **CA-14** QUANDO a lista de opções é vazia ENTÃO o grupo NÃO DEVE ser renderizado, sem erro. Cobre RN-23.
- **CA-15** QUANDO o grupo de filtros é renderizado ENTÃO todo botão DEVE ter o ícone de confirmação antes do rótulo, escondido do leitor de tela; QUANDO o botão está ativo ENTÃO o ícone DEVE ficar visível, e QUANDO está inativo ENTÃO o ícone DEVE ficar invisível, mas ocupando o mesmo espaço. Cobre RN-17.

Chips exclusivos

- **CA-20** QUANDO o grupo é renderizado com a legenda e as opções ENTÃO DEVE existir um grupo de escolha única com a legenda recebida como nome e uma opção por item, na ordem recebida, com a opção do valor recebido marcada. Toda opção DEVE ter o ícone de confirmação antes do rótulo, escondido do leitor de tela; só a marcada o DEVE mostrar, e as não marcadas o DEVEM manter invisível, ocupando o mesmo espaço. Cobre RN-17, RN-25.
- **CA-21** QUANDO a pessoa clica numa opção não marcada ou chega nela pelas setas ENTÃO o componente DEVE avisar o novo valor. Tab DEVE entrar no grupo pela opção marcada e sair dele com um único Tab. Cobre RN-04, RN-25, RN-29.
- **CA-22** QUANDO o grupo está no padrão (sempre uma marcada) e a pessoa clica ou aperta Espaço na opção já marcada ENTÃO nada DEVE mudar e nenhum aviso DEVE ser enviado. Cobre RN-26.
- **CA-23** QUANDO a propriedade que permite nenhuma marcada está ligada ENTÃO o grupo DEVE aceitar começar sem valor, sem nenhuma opção marcada. QUANDO a pessoa clica ou aperta Espaço na opção marcada ENTÃO o componente DEVE avisar "sem valor" uma única vez, e a opção NÃO DEVE voltar a ser marcada logo em seguida. QUANDO usa as setas ENTÃO DEVE apenas marcar outra opção. Cobre RN-04, RN-27.
- **CA-24** QUANDO o valor recebido não está entre as opções, ou falta no padrão de sempre uma marcada ENTÃO nenhuma opção DEVE aparecer marcada, nenhum aviso de mudança DEVE ser enviado, e o Tab DEVE entrar pela primeira opção. Cobre RN-28.
- **CA-25** QUANDO o grupo está desligado ENTÃO nenhuma opção DEVE receber foco nem mudar o valor. Cobre RN-29.
- **CA-26** QUANDO dois grupos aparecem na mesma página sem nome escolhido ENTÃO um NÃO DEVE interferir no outro. Cobre RN-25.

Esqueleto de lista de chips

- **CA-30** QUANDO é renderizado sem escolher o número ENTÃO DEVE mostrar 3 chips, e QUANDO recebe um número entre 0 e 12 ENTÃO DEVE mostrar exatamente esse número, todos com o mesmo desenho. Cobre RN-30.
- **CA-31** QUANDO recebe zero ENTÃO NÃO DEVE mostrar chip. QUANDO recebe fração ENTÃO DEVE arredondar para baixo. QUANDO recebe negativo ENTÃO DEVE mostrar zero. QUANDO recebe mais de 12 ENTÃO DEVE mostrar 12. QUANDO recebe valor que não é número ENTÃO DEVE mostrar 3. Nada disso DEVE gerar erro. Cobre RN-05, RN-30.
- **CA-32** QUANDO é renderizado ENTÃO os chips de carregamento DEVEM ficar escondidos do leitor de tela, e a animação DEVE parar com o movimento reduzido, como no esqueleto existente. Cobre RN-15, RN-31.
- **CA-33** QUANDO recebe o texto de anúncio ENTÃO esse texto DEVE ser anunciado numa região de status. QUANDO o texto falta, é vazio ou só de espaços ENTÃO NÃO DEVE existir região de status. Cobre RN-12, RN-31.

Aviso de falha

- **CA-40** QUANDO o aviso é renderizado com título, descrição, texto do botão e ação ENTÃO DEVE mostrar o título, a descrição e um botão com o texto recebido, além do ícone de alerta escondido do leitor de tela. Cobre RN-35.
- **CA-41** QUANDO a pessoa aciona o botão por clique, Enter ou Espaço ENTÃO a ação recebida DEVE ser chamada uma vez por acionamento. Cobre RN-04, RN-35.
- **CA-42** QUANDO a descrição falta, é vazia ou só de espaços ENTÃO o aviso DEVE aparecer só com o título e o botão. Cobre RN-37.
- **CA-44** QUANDO o aviso aparece ENTÃO ele DEVE ter o papel de alerta, e QUANDO o anúncio é desligado por propriedade ENTÃO NÃO DEVE ter papel. QUANDO recebe um identificador ou uma referência ENTÃO quem usa DEVE conseguir levar o foco até o contêiner, e o contêiner NÃO DEVE entrar na ordem do Tab. Cobre RN-38.
- **CA-45** QUANDO o aviso recebe uma classe extra ENTÃO ela DEVE ser acrescentada ao contêiner, mantendo a classe do kit. Cobre RN-39.

Campo de busca

- **CA-50** QUANDO o campo é renderizado ENTÃO DEVE ser um campo de busca com o rótulo recebido como nome, lido só pelo leitor de tela, o texto recebido como valor, o texto de exemplo recebido e a lupa escondida do leitor de tela. Cobre RN-40.
- **CA-51** QUANDO a pessoa digita ENTÃO o componente DEVE avisar o novo texto, exatamente como veio. Cobre RN-44.
- **CA-52** QUANDO o campo está vazio ou só tem espaços ENTÃO o botão de limpar NÃO DEVE existir, e os espaços DEVEM continuar no campo. QUANDO tem texto com conteúdo ENTÃO o botão DEVE existir, com o nome recebido. Cobre RN-41, RN-43.
- **CA-53** QUANDO a pessoa aciona o botão de limpar por clique, Enter ou Espaço ENTÃO o componente DEVE avisar o texto vazio, avisar a limpeza e devolver o foco ao campo. Cobre RN-04, RN-42.
- **CA-54** QUANDO o texto passa de vazio para preenchido e volta ENTÃO o botão DEVE aparecer e sumir sem mudar a largura do campo nem deslocar o texto digitado. Cobre RN-41.
- **CA-55** QUANDO a pessoa navega com Tab ENTÃO o foco DEVE passar pelo campo e, se existir, pelo botão de limpar, nessa ordem. Cobre RN-04.
- **CA-56** QUANDO a pessoa aperta Esc no campo ENTÃO o componente NÃO DEVE tratar a tecla, deixando o navegador agir. Cobre RN-45.

Catálogo

- **CA-60** QUANDO o catálogo é gerado ENTÃO a seção de componentes DEVE trazer as amostras dos cinco, sem aviso de diferença entre o HTML gerado e o navegador. Cobre RN-08.
- **CA-61** QUANDO a pessoa abre o catálogo no navegador ENTÃO DEVE conseguir ligar e desligar vários filtros, trocar a opção dos chips (nas duas formas: sempre uma e nenhuma permitida, desmarcando nesta), acionar "tentar de novo" e ver o efeito na amostra, digitar na busca e limpá-la, inclusive com o catálogo aberto direto do arquivo. Cobre RN-08.
- **CA-62** QUANDO o pacote é gerado ENTÃO ele NÃO DEVE conter o código das amostras do catálogo. Cobre RN-07, RN-08.

Tela

- **CA-70** QUANDO os componentes aparecem no celular, a partir de 360 pixels de largura ENTÃO cada botão de filtro, chip de opção, botão de nova tentativa e botão de limpar DEVE ter pelo menos 2,75rem de altura de toque, os grupos DEVEM quebrar a linha em vez de criar rolagem lateral, o aviso DEVE mostrar o ícone acima do texto e o botão na largura toda (abaixo de 40rem), e o campo DEVE ocupar a largura disponível. Cobre RN-04, RN-13, RN-14.
- **CA-71** QUANDO a página está em tamanho de computador ENTÃO os componentes existentes e o restante do catálogo DEVEM continuar como antes. Verificado por QA e designer. Cobre RN-11.
- **CA-72** QUANDO um botão, chip, aviso ou campo novo recebe foco pelo teclado ENTÃO DEVE aparecer o contorno de foco do kit, sem depender de estilo global de quem usa. Cobre RN-04, RN-13.
- **CA-73** QUANDO o filtro está ativo ou a opção está marcada, inclusive no modo de cores forçadas ENTÃO o estado DEVE ser reconhecível pela borda mais grossa e pelo ícone de confirmação, sem que o tamanho do botão mude entre ativo e inativo: nem a altura nem a largura mudam, e o rótulo não se desloca ao ativar ou desativar. Cobre RN-13, RN-17.
- **CA-74** QUANDO um estado muda (filtro, chip) ENTÃO a cor do texto, do fundo e da borda DEVEM mudar com a duração rápida do kit, e sem transição com o movimento reduzido do sistema ou da página. Cobre RN-15.
- **CA-75** QUANDO a designer confere os cinco componentes ENTÃO a aparência final DEVE ter o aval dela antes da entrega. Cobre RN-13.

## Critérios de sucesso

- Os cinco componentes saem da entrada pública do pacote, com tipos, e o consumidor de teste os usa com a checagem de tipos passando.
- A suíte completa, a checagem de tipos, o build e a geração do catálogo passam, e nenhum componente tem violação de acessibilidade.
- O catálogo mostra os cinco funcionando, e a wiki tem uma página para cada um, com as listas atualizadas.
- O lote B da #16 usa o aviso de falha do kit pelo contrato combinado, sem ajuste depois da mesclagem.
- O portfólio consegue trocar as cópias locais desses cinco componentes pelas do kit (a troca em si fica para outra issue).

## Fora do escopo

- Lote A da #15 (já entregue) e os componentes da #16, inclusive o lote B do Tiago (alternador entre esqueleto, erro e dados, seção e cartão de estado).
- Alterar os componentes existentes (RN-11). O esqueleto de chips, o aviso e a busca reaproveitam o esqueleto, o botão, o botão de ícone e o texto escondido como estão.
- Rolar a página até o filtro que recebe foco, como o portfólio faz: o grupo quebra a linha. Fonte: product-owner (P-08).
- Botão de filtro desligado individualmente e grupo de filtros desligado. Fonte: product-owner (P-08).
- Estado de "tentando de novo" (carregando) dentro do aviso: quem usa troca o aviso pelo carregamento. Fonte: product-owner (P-08).
- Limpar a busca com Esc por código do kit (RN-45).
- Migrar o portfólio para o pacote: outra issue.
- Testes em navegador real automatizados: o que só a tela mostra fica com QA e designer.

## Desenho

### Peças e contratos

| Peça | Papel | Contrato |
| --- | --- | --- |
| Componentes | Um arquivo por componente, `export default`, sem comentários | `src/components/FilterGroup.tsx`, `RadioChipGroup.tsx`, `ChipsSkeleton.tsx`, `LoadError.tsx`, `SearchInput.tsx`. Testes em `src/components/test/<Nome>.test.tsx` e `<Nome>.server.test.ts` |
| Tipo de opção | Compartilhado pelo grupo de filtros e pelos chips | `src/components/option/Option.ts`: `{ value: Value; label: string }` com `Value extends string`, exportado como tipo pela entrada pública |
| Entrada pública | `src/index.ts` | Uma linha `export { default as <Nome> }` por componente, em ordem alfabética, e `export type` do tipo de opção |
| Estilos | `src/styles/components.css` | Um bloco por componente acrescentado no fim, sem mexer nos existentes. Testes em `src/styles/test/<nome>.test.ts` com `findRules` e `removeMediaBlocks` |
| Amostras do catálogo | Amostras com estado próprio | Arquivo só do catálogo `src/catalog/formSamples.tsx`, no molde do `overlaySamples.tsx`, espalhado no fim da lista de `componentSamples.tsx`. Cada amostra é um pequeno componente com `useState` e valor inicial fixo, para o HTML gerado e o navegador baterem. Contrato de amostra do lote A sem mudança: `{ name, title, legend, render }` |
| Consumidor de teste | Prova do CA-04 | Lista `componentNames` em `scripts/test/build.test.ts` |

### Contrato do LoadError combinado com o lote B da #16 (fixo)

- Arquivo `src/components/LoadError.tsx`, `export default`, e `export { default as LoadError } from "./components/LoadError.tsx"` em `src/index.ts`.
- Propriedades: `title: string`; `description?: string` (vazia ou só de espaços vale como ausente); `retryLabel: string`; `onRetry: () => void`; `id?: string`; `announce?: boolean` (padrão `true`, papel `alert`; `false`, sem papel); `ref?: Ref<HTMLDivElement>` (referência do React 19, no contêiner com `tabIndex={-1}`); `className?: string`.
- Sem texto padrão. Texto do botão vazio não é defendido (RN-16).
- Este lote mescla primeiro; a #16 atualiza a branch antes do PR. Qualquer mudança neste contrato precisa ser combinada com o Tiago antes do commit.

### Decisões técnicas

- **D-01 Grupo de filtros:** `{ label, options, value: readonly Value[], onChange: (next: Value[]) => void }`. Contêiner com papel de grupo e `aria-label`, botões nativos com `type="button"` e `aria-pressed`. A nova lista é montada percorrendo as opções, o que já descarta valores fora delas (RN-22). Opções vazias devolvem nada. Sem estado interno.
- **D-02 Chips exclusivos:** `fieldset` com `legend` e um `input type="radio"` nativo por opção, escondido mas focável sobre o chip, com nome gerado por `useId` quando não recebido. Propriedades: `legend`, `options`, `value`, `onChange`, `name?`, `disabled?`, `className?` e `allowNone?`. O tipo é discriminado por `allowNone`, sem conversões: no padrão, `onChange` recebe sempre um valor; com `allowNone`, `value` pode faltar e `onChange` pode receber "sem valor". O desmarcar trata o clique e o Espaço na opção marcada (o navegador não desmarca opção de escolha única sozinho); as setas ficam com o navegador.
- **D-03 Esqueleto de chips:** `{ count?, className?, announceLabel? }` (nome do texto de anúncio igual ao do Skeleton). Contêiner com classe própria e N `Skeleton` existentes com `aria-hidden`; a medida de cada chip vem da classe do contêiner, sem mudar o Skeleton. Padrão 3 e teto 12 em constantes com nome; a normalização segue a RN-30.
- **D-04 Aviso de falha:** contrato acima. Ícone `alert` decorativo e o `Button` do kit, variação secundária, tamanho médio.
- **D-05 Campo de busca:** `{ label, clearLabel, value, onChange: (next: string) => void, onClear?, placeholder?, maxLength?, name?, id? }`. `input type="search"` com rótulo ligado por `VisuallyHidden`. Ao limpar, chama `onChange("")` e `onClear` se houver, e devolve o foco por referência. O botão de limpar é o `IconButton` do kit com o ícone `close`. Nenhum acesso à janela fora dos eventos.
- **D-06 Teclado nos testes:** o projeto não tem biblioteca de simulação de teclado e o jsdom não move a marca entre opções de escolha única pelas setas. Os testes provam que os elementos são botões e opções nativos, recebem foco, respondem a clique e às teclas tratadas pelo componente (Espaço na opção marcada); a navegação real por Tab e setas fica com o QA no catálogo.

### Nomes das classes

`uk-filter-group`, `uk-filter-group__button`; `uk-radio-chip-group`, `uk-radio-chip-group__legend`, `uk-radio-chip-group__options`, `uk-radio-chip-group__chip`, `uk-radio-chip-group__input`, `uk-radio-chip-group__text`; `uk-chips-skeleton`; `uk-load-error`, `uk-load-error__icon`, `uk-load-error__text`, `uk-load-error__title`, `uk-load-error__description`, `uk-load-error__retry`; `uk-search-input`, `uk-search-input__control`, `uk-search-input__icon`, `uk-search-input__clear`. Nenhuma começa com `uk-badge` nem `uk-text-field`, para não cair nos filtros dos testes de cores forçadas. Os testes de estilo que citam `uk-chip` usam o seletor exato, então `uk-chips-skeleton` não cai neles.

### Aparência (designer, H-01 a H-05, resolvidas)

Comum ao grupo de filtros e aos chips (H-01 e H-02):

- Altura mínima `hit-min`, cantos `radius`, fonte `font-body`, tamanho `font-size-body-sm`, peso 500.
- Repouso: borda `border-width` sólida em `border-control`, fundo transparente, texto `text-body`.
- Passagem do ponteiro, só dentro de `@media (hover: hover)` e nunca no desligado: fundo `bg-raised`, texto `text-strong`.
- Ativo ou marcado: espessura `border-width-active`, borda `brand-variant`, fundo `bg-highlight`, texto `text-strong` e ícone `check` pequeno decorativo visível antes do rótulo. Nos inativos o ícone continua no lugar com `visibility: hidden`, reservando o espaço para a largura não mudar. O espaço interno é compensado pela diferença entre `border-width-active` e `border-width`, para o tamanho não mudar.
- Foco: contorno `border-width-active` sólido em `focus-ring`, afastado `focus-offset`.
- Transição de `color`, `background-color` e `border-color` em `dur-fast` com `ease`, zerada nos dois mecanismos de movimento reduzido do kit (`@media (prefers-reduced-motion: reduce)` com `:root:not([data-motion])`, e `:root[data-motion="reduced"]`).
- Cores forçadas: ativo ou marcado com borda `Highlight` e texto `ButtonText`, mantendo espessura e ícone; repouso com borda `ButtonText`; desligado em `GrayText`.

H-01 Grupo de filtros: contêiner flexível que quebra a linha, espaço `space-2`, sem rolagem lateral; botão com espaço interno `space-2` `space-4`; ícone reservado em todos os botões, visível só no ativo e com `visibility: hidden` no inativo, para a largura não mudar.

H-02 Chips exclusivos: `fieldset` sem borda, margem, espaço interno e largura mínima; legenda em `font-mono`, `font-size-label`, `text-label`, maiúsculas, espaçamento entre letras 0.08em, margem inferior `space-2`; opções em linha que quebra com espaço `space-2`; opção nativa escondida mas focável (opacidade 0, absoluta cobrindo o chip); marcado e foco pelo chip que contém a opção marcada ou com foco (`:has(input:checked)` e `:has(input:focus-visible)`); ícone reservado em todos os chips, visível só no marcado e com `visibility: hidden` nos demais, para a largura não mudar; parentesco visual com o Chip existente, sem reaproveitá-lo; desligado com opacidade 0.5, cursor de proibido e borda tracejada, que vale também em cores forçadas.

H-03 Esqueleto de chips: reaproveita o Skeleton sem alterá-lo, com classe própria no contêiner; cada chip com altura `hit-min` e largura `space-16`, todos iguais; contêiner flexível que quebra a linha com espaço `space-2`; a animação para pelo bloco do `uk-skeleton` existente.

H-04 Aviso de falha: fundo `danger-surface`, borda `border-width` sólida em `danger-ink`, cantos `radius`, espaço interno `space-5`; ícone `alert` médio em `danger-ink` ao lado do texto; texto em coluna com espaço `space-2`: título em `font-heading` e `text-strong`, descrição em `text-body`, botão secundário médio abaixo com margem superior `space-2`; abaixo de 40rem (celular, a partir de 360 pixels), ícone acima do texto e botão na largura toda; `:focus-visible` com o contorno do kit; cores forçadas com borda `CanvasText`.

H-05 Campo de busca: rótulo só para leitor de tela; texto de exemplo por propriedade; controle com a aparência do controle do campo de texto (fundo `bg-page`, borda `border-control`, altura mínima `hit-min`); lupa `search` à esquerda em `text-weak`, decorativa e absoluta; espaço interno horizontal fixo reservado nos dois lados (o texto não desloca quando o botão aparece); `::-webkit-search-cancel-button` com `appearance: none`; botão de limpar `IconButton` com `close`, 2,75rem, absoluto à direita e centralizado; cores forçadas com a lupa em `CanvasText`. Sem valores soltos: as medidas vêm de `space-16` e `hit-min`.

H-06 Tamanho dos ícones (todos decorativos, escondidos do leitor de tela): `check` dos filtros e chips (reservado em todos, visível só nos ativos) com 14 pixels (igual ao ícone de erro do campo de texto), antes do rótulo, com espaço `space-1` entre ícone e rótulo; `alert` do aviso com 24 pixels (máximo do kit), em `danger-ink`; `search` da lupa com 16 pixels (padrão do ícone); `close` do botão de limpar com 20 pixels (padrão do botão de ícone). Os tamanhos ficam em constantes com nome.

### Riscos técnicos

- **Conflito com o lote B da #16 (Tiago):** os dois lotes acrescentam linhas em `src/index.ts`, blocos no fim de `components.css`, amostras no catálogo (`componentSamples.tsx`), nomes na lista do consumidor de teste e linhas nas listas da wiki. Este lote mescla primeiro; a #16 atualiza a branch e resolve mantendo as entradas dos dois lados.
- **Contrato do LoadError:** a #16 programa contra ele antes de este lote mesclar. A T1 sai primeiro e não muda o contrato sem combinar com o Tiago.
- **Wiki compartilhada:** o clone da wiki é uma pasta só, na branch `master`, usada pelos dois devs. Vale o padrão de git com vários agentes: `git diff HEAD -- <página>` antes de editar e commit por caminho exato.
- **Diferença entre o HTML gerado e o navegador:** amostras com estado só podem usar valores iniciais fixos.
- **Seletor `:has()`:** o jsdom não aplica estilo, então o teste do estilo confere as regras no texto do CSS; o efeito na tela fica com QA e designer.

## Plano de execução

Preparação: a worktree já tem as dependências. Checagem de tipos medida em 0,5 segundo, então não é lenta e fica em todo gate de tarefa. O projeto não tem formatador, linter nem CI: formatação e lint ficam como "não se aplica".

Arquivos compartilhados dentro desta worktree (`src/index.ts`, `components.css`, `componentSamples.tsx`, a lista do consumidor de teste): se mais de um dev trabalhar aqui, vale o protocolo do lote A. Antes de editar, `git diff HEAD -- <arquivo>`; edite o arquivo compartilhado no fim da tarefa e commite em seguida; antes do commit, o diff só mostra o seu bloco e a sua linha.

Pontos de atenção para conflito com o lote B da #16: T1 a T5 (entrada pública e lista do consumidor), T6 a T10 (estilos), T11 (catálogo) e T13 (wiki). Este lote mescla primeiro.

- **Fase 1 (paralelo, depois da aprovação):** T1 [P] (primeiro a commitar, pelo contrato com a #16), T2 [P], T3 [P], T4 [P], T5 [P].
  - Gate de fase: `npx tsc`, `npm test`, `npm run build`.
- **Fase 2 (paralelo, depois da Fase 1):** T6 [P], T7 [P], T8 [P], T9 [P], T10 [P], T11 [P].
  - Gate de fase: `npx tsc`, `npm test`, `npm run build`, `npm run catalog`, `npm pack --dry-run`.
- **Fase 3 (sequencial):** T12.
  - Gate de fase: o mesmo da Fase 2. Depois, validação da designer, conferência do QA no catálogo aberto no navegador e revisão.
- **Fase 4 (wiki, só depois do aviso da orchestrator):** T13.
  - Gate de fase: releitura das páginas e conferência dos links.

## Tarefas

### T1 [P] Adicionar o LoadError

- **O quê:** criar o aviso com título, descrição opcional e botão de nova tentativa obrigatório, anunciado ao aparecer, no contrato combinado com a #16.
- **Onde:** `src/components/LoadError.tsx`, `src/components/test/LoadError.test.tsx`, `src/components/test/LoadError.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts` (lista `componentNames`).
- **Dev:** dev da #15.
- **Depende de:** nada.
- **Reaproveita:** o `Button` e o ícone `alert` do kit sem alterá-los, e o LoadError do portfólio.
- **Atende:** RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-12, RN-16, RN-35, RN-37, RN-38, RN-39, CA-02, CA-03, CA-04, CA-05, CA-07, CA-08, CA-40, CA-41, CA-42, CA-44, CA-45.
- **Pronto quando:**
  - Os testes cobrem: título, descrição e botão com os textos recebidos; ícone `alert` de 24 pixels escondido do leitor de tela; ação chamada uma vez por clique e por Enter e Espaço no botão; descrição ausente, vazia ou só de espaços some; texto do botão vazio sem defesa, com a verificação acusando botão sem nome; falta do título, do texto ou da ação recusada pelo tipo (`expectTypeOf`); papel de alerta por padrão e sem papel com `announce={false}`; identificador e referência no contêiner, que recebe foco por código e fica fora da ordem do Tab; classe extra acrescentada; verificação de acessibilidade sem violação com e sem descrição; renderização no servidor.
  - Exportado em `src/index.ts` e na lista do consumidor de teste, exatamente no contrato combinado.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente LoadError`.
- **Teste:** unitário (Vitest) e `node:test`. Deve falhar primeiro: "acionar o botão chama a ação de nova tentativa".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 8d16236).

### T2 [P] Adicionar o ChipsSkeleton

- **O quê:** criar a fileira de chips de carregamento com número configurável, teto e anúncio opcional.
- **Onde:** `src/components/ChipsSkeleton.tsx`, `src/components/test/ChipsSkeleton.test.tsx`, `src/components/test/ChipsSkeleton.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** nada.
- **Reaproveita:** o `Skeleton` do kit sem alterá-lo, a normalização de número do TextField como modelo e o ChipsSkeleton do portfólio.
- **Atende:** RN-02, RN-03, RN-05, RN-06, RN-07, RN-12, RN-30, RN-31, CA-02, CA-03, CA-04, CA-05, CA-08, CA-30, CA-31, CA-32, CA-33.
- **Pronto quando:**
  - Os testes cobrem: 3 por padrão; número recebido exato até 12; 13 ou mais mostra 12; zero sem chip; fração para baixo; negativo vira zero; valor que não é número vira 3; todos com o mesmo desenho; chips escondidos do leitor de tela; anúncio numa região de status quando recebido e ausente quando vazio ou só de espaços; classe extra no contêiner; verificação de acessibilidade sem violação; renderização no servidor.
  - Padrão e teto em constantes com nome.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente ChipsSkeleton`.
- **Teste:** unitário (Vitest) e `node:test`. Devem falhar primeiro: "mostra o número de chips recebido" e "mostra no máximo 12 chips".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 17d64f7).
- **Desvio:** além do que a especificação dizia, só um valor que não é número vira 3; um número infinito positivo vira 12 e um infinito negativo vira 0.

### T3 [P] Adicionar o FilterGroup

- **O quê:** criar o grupo de botões de filtro que liga e desliga cada filtro, com vários ativos ao mesmo tempo.
- **Onde:** `src/components/FilterGroup.tsx`, `src/components/option/Option.ts`, `src/components/test/FilterGroup.test.tsx`, `src/components/test/FilterGroup.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** nada. Se a T4 rodar ao mesmo tempo, quem criar o tipo de opção primeiro o commita e a outra o reaproveita.
- **Reaproveita:** o FilterGroup do portfólio, trocando o valor único pela lista de ativos, e o ícone `check` do kit.
- **Atende:** RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-16, RN-17, RN-20, RN-21, RN-22, RN-23, CA-02, CA-03, CA-04, CA-05, CA-07, CA-10, CA-11, CA-12, CA-13, CA-14, CA-15.
- **Pronto quando:**
  - Os testes cobrem: grupo com o nome recebido e um botão por opção, na ordem; estado ativo e inativo lido pelo leitor de tela; ícone `check` de 14 pixels em todos os botões, escondido do leitor de tela, visível no ativo e invisível no inativo; acionar inativo acrescenta mantendo os outros, na ordem das opções; acionar ativo retira mantendo os outros; último ativo desligado avisa lista vazia; vários ativos ao mesmo tempo; valor fora das opções fora da tela e descartado da próxima lista; opções vazias não renderizam nada; rótulo vazio ou só de espaços sem defesa e acusado pela verificação; falta de propriedade recusada pelo tipo; verificação de acessibilidade sem violação; renderização no servidor.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente FilterGroup`.
- **Teste:** unitário (Vitest) e `node:test`. Deve falhar primeiro: "acionar um filtro inativo o acrescenta e mantém os outros ativos".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 0e7854c).
- **Correção depois da primeira entrega:** commit 2b69138, a pedido da designer: o ícone `check` passou a existir em todos os botões, invisível nos inativos, para reservar o espaço e a largura não mudar ao ativar.

### T4 [P] Adicionar o RadioChipGroup

- **O quê:** criar o grupo de opções de escolha única em chips, com sempre uma marcada por padrão e a opção de permitir nenhuma.
- **Onde:** `src/components/RadioChipGroup.tsx`, `src/components/option/Option.ts` (se a T3 ainda não o criou), `src/components/test/RadioChipGroup.test.tsx`, `src/components/test/RadioChipGroup.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** nada.
- **Reaproveita:** o RadioChipGroup do portfólio (opções nativas, `useId`, desligar o grupo) e o ícone `check` do kit.
- **Atende:** RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-16, RN-17, RN-25, RN-26, RN-27, RN-28, RN-29, CA-02, CA-03, CA-04, CA-05, CA-07, CA-20, CA-21, CA-22, CA-23, CA-24, CA-25, CA-26.
- **Pronto quando:**
  - Os testes cobrem: legenda como nome do grupo; uma opção por item, na ordem, com a do valor marcada; ícone `check` de 14 pixels em todas, escondido do leitor de tela, visível na marcada e invisível nas demais; clicar em outra avisa o novo valor; no padrão, clique e Espaço na marcada não avisam nada; com `allowNone`, começa sem marcada, e clique e Espaço na marcada avisam "sem valor"; valor fora da lista ou ausente deixa nenhuma marcada, sem aviso, e a primeira opção é a que entra na ordem do Tab; grupo desligado não recebe foco nem muda; dois grupos sem nome não interferem; falta de valor no padrão recusada pelo tipo; rótulo vazio sem defesa e acusado; verificação de acessibilidade sem violação com e sem marcada e desligado; renderização no servidor.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente RadioChipGroup`.
- **Teste:** unitário (Vitest) e `node:test`. Devem falhar primeiro: "clicar numa opção não marcada avisa o novo valor" e "com nenhuma permitida, Espaço na opção marcada avisa sem valor".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit ad47cd5).
- **Desvio:** o teste do grupo desligado confere só que ele fica desligado e sem foco. Na primeira entrega, o Espaço na opção marcada era tratado pelo clique que o navegador gera; isso foi corrigido no commit 2377f17.
- **Correções depois da primeira entrega:**
  - Commit 2377f17 (RN-27, CA-23): o Espaço na opção marcada passou a ser tratado pelas teclas, sem depender do clique, com `preventDefault` no `keyup` e proteção contra o clique tardio que o navegador gera, para não desmarcar duas vezes.
  - Commit 2b69138 (RN-17, CA-20, CA-73): a pedido da designer, o ícone `check` passou a existir em todas as opções, invisível nas não marcadas, para reservar o espaço e a largura não mudar ao marcar.
  - Commit 294758e (RN-27, CA-23, sugestão S1 do revisor Fábio): um clique tardio depois do Espaço não marca de novo a opção. O teste com estado de verdade falhou antes por defeito real, e a mutação nas duas guardas foi pega pelos testes.

### T5 [P] Adicionar o SearchInput

- **O quê:** criar o campo de busca com botão de limpar que só aparece com texto de verdade e devolve o foco ao campo.
- **Onde:** `src/components/SearchInput.tsx`, `src/components/test/SearchInput.test.tsx`, `src/components/test/SearchInput.server.test.ts`, `src/index.ts`, `scripts/test/build.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** nada.
- **Reaproveita:** o `IconButton`, os ícones `search` e `close` e o `VisuallyHidden` do kit sem alterá-los, e o SearchInput do portfólio.
- **Atende:** RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-12, RN-16, RN-40, RN-41, RN-42, RN-43, RN-44, RN-45, CA-02, CA-03, CA-04, CA-05, CA-07, CA-50, CA-51, CA-52, CA-53, CA-55, CA-56.
- **Pronto quando:**
  - Os testes cobrem: campo de busca com o rótulo só para leitor de tela como nome, o valor e o texto de exemplo recebidos; lupa `search` de 16 pixels escondida do leitor de tela, botão de limpar com `close` de 20 pixels; digitar avisa o texto exato; sem botão de limpar com campo vazio e com só espaços (espaço, tabulação, quebra de linha), mantendo os espaços; botão com o nome recebido com texto de verdade, inclusive com espaços ao redor; limpar por clique, Enter e Espaço avisa o vazio, avisa a limpeza e devolve o foco ao campo; Esc não é tratado pelo componente; ordem de foco campo e botão; falta do rótulo ou do nome do botão recusada pelo tipo; nome do botão vazio sem defesa e acusado; verificação de acessibilidade sem violação vazio e preenchido; renderização no servidor.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente SearchInput`.
- **Teste:** unitário (Vitest) e `node:test`. Devem falhar primeiro: "não mostra o botão de limpar quando o texto só tem espaços" e "limpar devolve o foco ao campo".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit f7194e1).

### T6 [P] Estilo do LoadError

- **O quê:** acrescentar o bloco de estilo do aviso conforme a H-04.
- **Onde:** `src/styles/components.css` (bloco `uk-load-error`), `src/styles/test/loadError.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T1.
- **Reaproveita:** os tokens de perigo do kit, o contorno de foco e o corte de 40rem já usado no estilo do Markdown.
- **Atende:** RN-01, RN-10, RN-13, RN-14, CA-01, CA-06, CA-70, CA-72.
- **Pronto quando:** o teste do estilo confere fundo `danger-surface`, borda `border-width` em `danger-ink`, cantos `radius`, espaço interno `space-5`; ícone em `danger-ink`; texto em coluna com espaço `space-2`, título em `font-heading` e `text-strong`, descrição em `text-body`, botão com margem superior `space-2`; abaixo de 40rem, ícone acima e botão na largura toda; `:focus-visible` com o contorno do kit; borda `CanvasText` em cores forçadas; e que os blocos existentes não mudaram. Commit: `Style :art: [#15] Adiciona o estilo do LoadError`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "regra .uk-load-error não encontrada".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 5ff1a78).

### T7 [P] Estilo do ChipsSkeleton

- **O quê:** acrescentar o bloco de estilo da fileira de chips de carregamento conforme a H-03.
- **Onde:** `src/styles/components.css` (bloco `uk-chips-skeleton`), `src/styles/test/chipsSkeleton.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T2.
- **Reaproveita:** o bloco `uk-skeleton` e o movimento reduzido existentes.
- **Atende:** RN-01, RN-10, RN-13, RN-15, RN-30, CA-01, CA-06, CA-32, CA-70.
- **Pronto quando:** o teste confere o contêiner flexível que quebra a linha com espaço `space-2`, cada chip com altura `hit-min` e largura `space-16`, nenhum valor solto, e que o bloco `uk-skeleton` e o movimento reduzido dele continuam iguais. Commit: `Style :art: [#15] Adiciona o estilo do ChipsSkeleton`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "regra .uk-chips-skeleton não encontrada".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit cff647b).

### T8 [P] Estilo do FilterGroup

- **O quê:** acrescentar o bloco de estilo dos botões de filtro conforme a parte comum e a H-01.
- **Onde:** `src/styles/components.css` (bloco `uk-filter-group`), `src/styles/test/filterGroup.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T3.
- **Reaproveita:** o contorno de foco, a duração rápida, os dois mecanismos de movimento reduzido e o padrão de passagem do ponteiro só em telas com ponteiro já usados no botão.
- **Atende:** RN-01, RN-10, RN-13, RN-14, RN-15, RN-17, CA-01, CA-06, CA-70, CA-72, CA-73, CA-74.
- **Pronto quando:** o teste confere: altura `hit-min`, cantos, fonte, tamanho e peso 500; contêiner que quebra a linha com espaço `space-2`; espaço interno `space-2` `space-4`; repouso com borda `border-control`, fundo transparente e texto `text-body`; passagem do ponteiro só dentro de `(hover: hover)`, com `bg-raised` e `text-strong`; ativo (`aria-pressed="true"`) com `border-width-active`, `brand-variant`, `bg-highlight`, `text-strong` e espaço interno compensado; ícone com `visibility: hidden` no inativo, ocupando o espaço, e visível no ativo; espaço `space-1` entre o ícone e o rótulo; foco com `border-width-active`, `focus-ring` e `focus-offset`; transição das três cores em `dur-fast` e `ease`, zerada nos dois mecanismos de movimento reduzido; cores forçadas com `Highlight` e `ButtonText` no ativo e `ButtonText` no repouso. Commit: `Style :art: [#15] Adiciona o estilo do FilterGroup`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "o botão de filtro tem a altura mínima de toque".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit e8aa5ac).
- **Correção depois da primeira entrega:** commit 2b69138, ícone invisível nos inativos ocupando o espaço, com teste da regra efetiva.

### T9 [P] Estilo do RadioChipGroup

- **O quê:** acrescentar o bloco de estilo dos chips de escolha única conforme a parte comum e a H-02.
- **Onde:** `src/styles/components.css` (bloco `uk-radio-chip-group`), `src/styles/test/radioChipGroup.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T4.
- **Reaproveita:** os mesmos padrões da T8 e o estilo do portfólio.
- **Atende:** RN-01, RN-10, RN-13, RN-14, RN-15, RN-17, CA-01, CA-06, CA-70, CA-72, CA-73, CA-74.
- **Pronto quando:** o teste confere: `fieldset` sem borda, margem, espaço interno e com largura mínima 0; legenda em `font-mono`, `font-size-label`, `text-label`, maiúsculas, 0.08em e margem `space-2`; opções que quebram a linha com `space-2`; opção nativa com opacidade 0, absoluta e cobrindo o chip; a parte comum da T8 aplicada ao chip, com o marcado por `:has(input:checked)` e o foco por `:has(input:focus-visible)`; ícone com `visibility: hidden` nos chips não marcados, ocupando o espaço, e visível no marcado; desligado com opacidade 0.5, cursor de proibido e borda tracejada, inclusive em cores forçadas com `GrayText`. Commit: `Style :art: [#15] Adiciona o estilo do RadioChipGroup`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "o chip mostra o contorno de foco quando a opção recebe foco".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 8436f14).
- **Correções depois da primeira entrega:**
  - Commit 213d681: a passagem do ponteiro sobre o chip marcado apagava o fundo destacado, por especificidade do seletor; a regra foi ajustada para o marcado manter o destaque, com teste da regra efetiva (que confere qual regra vence, e não só o texto do CSS).
  - Commit 2b69138: ícone invisível nos chips não marcados ocupando o espaço, com teste da regra efetiva.

### T10 [P] Estilo do SearchInput

- **O quê:** acrescentar o bloco de estilo do campo de busca e do botão de limpar conforme a H-05.
- **Onde:** `src/styles/components.css` (bloco `uk-search-input`), `src/styles/test/searchInput.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** T5.
- **Reaproveita:** a aparência do controle do campo de texto, sem mudar o bloco dele, e o estilo do portfólio.
- **Atende:** RN-01, RN-10, RN-13, RN-14, CA-01, CA-06, CA-54, CA-70, CA-72.
- **Pronto quando:** o teste confere: controle com fundo `bg-page`, borda `border-control` e altura `hit-min`; espaço interno horizontal fixo nos dois lados, reservando a lupa e o botão; lupa absoluta à esquerda em `text-weak`; `::-webkit-search-cancel-button` com `appearance: none`; botão de limpar absoluto à direita, centralizado, com 2,75rem; lupa em `CanvasText` em cores forçadas; nenhum valor solto. Commit: `Style :art: [#15] Adiciona o estilo do SearchInput`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "o campo reserva o espaço do botão de limpar".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 9542cba).

### T11 [P] Amostras interativas no catálogo

- **O quê:** acrescentar ao catálogo as amostras dos cinco componentes, com estado de verdade no navegador.
- **Onde:** `src/catalog/formSamples.tsx` (novo, só do catálogo), `src/catalog/componentSamples.tsx` (uma linha que espalha a nova lista), testes em `src/catalog/test/formSamples.test.tsx`.
- **Dev:** dev da #15.
- **Depende de:** T1, T2, T3, T4, T5.
- **Reaproveita:** o contrato de amostra e a ativação do lote A, e o molde do `overlaySamples.tsx`.
- **Atende:** RN-08, CA-60, CA-61, CA-62.
- **Pronto quando:**
  - Amostras: grupo de filtros com vários ativos; chips no padrão e com nenhuma permitida; aviso com e sem descrição, em que "tentar de novo" mostra o efeito (por exemplo, conta as tentativas); esqueleto com o número padrão e com outro número; busca vazia e preenchida.
  - Um teste coloca o HTML gerado na página, ativa e mostra que ligar um filtro, trocar e desmarcar o chip, acionar a nova tentativa e limpar a busca funcionam, sem aviso de diferença.
  - O teste do conteúdo do pacote continua mostrando que nada do catálogo entra no pacote.
  - Commit: `Feat :sparkles: [#15] Adiciona as amostras do lote B ao catálogo`.
- **Teste:** integração (Vitest). Deve falhar primeiro: "a amostra do campo de busca limpa o texto e devolve o foco".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`, `npm run catalog`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 4ab0ecc).
- **Desvio:** as amostras usam nome e identificador fixos e o aviso aparece com o anúncio desligado; como o ícone de alerta de 24 pixels entrou no catálogo, o teste `scripts/test/buildCatalog.test.ts` passou a contar só os cartões de ícone do kit (commit cc82882).

### T12 Fechar o lote com a validação da aparência

- **O quê:** conferir o consumidor de teste com os cinco componentes e registrar a validação da designer e do QA.
- **Onde:** `scripts/test/build.test.ts` (só se faltar algo das T1 a T5).
- **Dev:** dev da #15.
- **Depende de:** T6, T7, T8, T9, T10, T11.
- **Reaproveita:** o consumidor de teste da #8, da #9 e do lote A.
- **Atende:** RN-06, RN-11, RN-13, CA-04, CA-71, CA-73, CA-75.
- **Pronto quando:** o consumidor importa os cinco pela entrada pública e passa na checagem de tipos; a designer deu o aval dos cinco, inclusive no celular a partir de 360 pixels e em cores forçadas; o QA conferiu no catálogo aberto no navegador o teclado real (Tab, setas e Espaço na opção marcada), a busca, os filtros, os chips e o aviso, e que o restante continua como antes no computador. Ajustes pedidos viram correções nas tarefas de cada componente.
- **Teste:** integração (`node:test`), já coberto nas T1 a T5.
- **Gate:** `npx tsc`, `npm test`, `npm run build`, `npm run catalog`, `npm pack --dry-run`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (sem commit próprio, porque a lista do consumidor de teste foi atualizada junto de cada componente nas T1 a T5). Evidência: a designer Helena aprovou a aparência; a QA Gabi reprovou duas vezes e aprovou no reteste em Chrome real, com Firefox também conferido; o revisor Fábio aprovou no HEAD ddc6827. Correções depois da primeira entrega: 2377f17, 213d681, 2b69138 e 294758e.
- **Gate final (HEAD 294758e, antes do commit desta especificação):** `npx tsc` sem erros; `npm test` com 616 testes de node e 717 de componentes, sem falhas; `npm run build`, `npm run catalog` e `npm pack --dry-run` ok.
- **Não testado:** Safari, leitor de tela real, alto contraste real do Windows, celular físico, o anúncio ligado do LoadError no navegador e o teto de 12 chips no navegador.

### T13 Documentar os cinco componentes na wiki

- **O quê:** criar uma página por componente e atualizar as páginas de índice da wiki.
- **Onde:** fora da worktree, no clone `/home/felipe/pessoal/ui-kit.wiki-clone`, branch `master`: `Componente-FilterGroup.md`, `Componente-RadioChipGroup.md`, `Componente-ChipsSkeleton.md`, `Componente-LoadError.md`, `Componente-SearchInput.md`, `Componentes.md` (tabela e contagem), `_Sidebar.md` e `Componentes-que-faltam.md` (tirar os cinco das tabelas de formulário e de estado e carregamento).
- **Dev:** dev da #15.
- **Depende de:** T12, revisão aprovada e aviso da orchestrator.
- **Reaproveita:** o roteiro das páginas do lote A (Quando usar, Variações, Propriedades, Acessibilidade, Regras de conteúdo).
- **Atende:** RN-09.
- **Pronto quando:**
  - Cada página traz as propriedades, os padrões e as regras de acessibilidade como implementados, com as classes `uk-`, e diz que todo texto vem por propriedade. A dos chips explica o padrão de sempre uma marcada e como permitir e desmarcar; a do aviso, o botão obrigatório, o anúncio e a referência para levar o foco; a do esqueleto, o padrão 3 e o teto 12; a da busca, quando o botão de limpar aparece, a volta do foco e o Esc nativo.
  - Ponto de atenção: o Tiago edita as mesmas listas (contagem, tabela e barra lateral) no mesmo clone. Antes de editar, `git -C <clone> diff HEAD -- <página>`; commite só as suas páginas, por caminho exato, e reconte os componentes no momento do commit.
  - Commit local, sem envio: `Docs :bulb: [#15] Documenta os componentes do lote B`.
- **Teste:** nenhum.
- **Gate:** releitura das páginas e conferência dos links.
- **Modelo:** economico.
- **Status:** feita (commit local 47c0326 no clone da wiki, sem envio). Evidência: páginas dos cinco componentes criadas; `Componentes.md` com a contagem 21 (os 16 que já estão na main e os 5 deste lote); `_Sidebar.md` e `Componentes-que-faltam.md` atualizados; e dois links acrescentados em `Componente-Chip.md` e `Conteudo-e-Voz.md`.

## Dúvidas

### Para a designer (Helena)

Nenhuma em aberto. Respondidas: H-01 a H-06, registradas na seção Aparência.

### Para o product-owner

Nenhuma em aberto. Respondidas:

- **P-01:** vale a RN-16, sem defesa para o texto do botão do aviso. Ver RN-35 e CA-07.
- **P-02:** com `allowNone`, clique e Espaço na marcada desmarcam; setas só marcam outra. Ver RN-27 e CA-23.
- **P-03:** valor fora da lista ou ausente deixa nenhuma marcada, sem aviso, e o Tab entra pela primeira. Ver RN-28 e CA-24.
- **P-04:** zero ativos permitido; opções vazias não renderizam; valor fora das opções ignorado e descartado. Ver RN-21 a RN-23.
- **P-05:** padrão 3, teto 12, zero sem chip, fração para baixo, negativo vira zero, não número vira o padrão. Ver RN-30.
- **P-06:** esqueleto com anúncio opcional; aviso anuncia por padrão com opção de desligar. Ver RN-31 e RN-38.
- **P-07:** só espaços não mostra o botão e os espaços ficam; Esc nativo. Ver RN-41 e RN-45.
- **P-08:** fora do escopo confirmado. Ver Fora do escopo.

### Para o usuário

Nenhuma em aberto. Respondidas:

- **U-01:** nomes FilterGroup, RadioChipGroup, ChipsSkeleton, LoadError e SearchInput. Ver RN-18.
- **U-02:** contrato do LoadError combinado com o Tiago; este lote mescla primeiro. Ver RN-39 e o contrato no Desenho.
