# Módulo opcional de Markdown

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/17-modulo-opcional-de-markdown
> Criada em: 2026-12-05

Issue: #17

## Objetivo

Criar um módulo de Markdown que quem usa o kit importa por uma entrada separada, para mostrar textos em Markdown com tabelas, títulos com âncora e blocos de código com realce. O portfólio mostra conteúdo em Markdown, mas quem usa o kit só para botões e campos não deve instalar nem carregar as bibliotecas de Markdown. O módulo aceita só endereços de uma lista permitida em links e imagens e traz um arquivo de estilos próprio (documento, bloco de código e tabela), com tema claro e escuro, também separado do resto do kit.

## Regras

- RN-01: O módulo é importado por uma entrada própria do pacote, separada da entrada principal. A entrada principal não leva nem cita nada do módulo. (issue #17)
- RN-02: Quem usa o kit sem o módulo não instala nem carrega as bibliotecas de Markdown. Elas são dependências opcionais que quem quiser o módulo instala por conta própria, e nunca dependências obrigatórias do kit. (issue #17; forma das dependências: usuário)
- RN-03: Um teste automático prova que o conjunto básico do kit não inclui código do módulo. (issue #17)
- RN-04: Links aceitam só endereços `http`, `https`, `mailto` e relativos (inclusive os que levam a um título da própria página, como `#instalacao`). (product-owner e usuário)
- RN-05: Imagens aceitam só endereços `http`, `https` e relativos. `mailto` não vale para imagem. (product-owner e usuário)
- RN-06: Qualquer outro formato de endereço, como `javascript:`, `data:` ou `vbscript:`, é descartado, sem importar letras maiúsculas ou minúsculas e espaços antes. Um endereço vazio também é descartado. (product-owner e usuário; letras, espaços e vazio: consequência da regra, a confirmar na revisão)
- RN-06a: Endereço que começa com `//` (outro site, sem formato escrito) não conta como relativo e é descartado como perigoso, em link e em imagem. O mesmo vale para endereço que começa com barra invertida (`\\host`, `/\host`) ou com barra codificada (`%5C` ou `%2F`, em maiúsculas ou minúsculas): é descartado, e o link vira texto comum. Exceção decidida pela PO (Rika): `[x](\/host)` chega do Markdown ao filtro como `/host`, é aceito como relativo e sai com `href="/host"`; só `//` e barra invertida no começo do endereço, como chega ao filtro, são descartados (`[x](//host)` e `[x](\\host)` ficam só com o texto "x"). (product-owner, por segurança; confirmado pelo usuário; barra invertida e codificada: falha da QA em CA-13a e CA-14)
- RN-06b: Quando um endereço é descartado, o link vira texto comum, sem levar a lugar nenhum, e a imagem some por inteiro, sem mostrar o texto alternativo. (product-owner e usuário)
- RN-07: HTML escrito no meio do texto em Markdown não vira HTML de verdade na tela. O HTML some do resultado, sem aparecer como texto. (padrão de segurança do projeto; forma decidida pelo product-owner e pelo usuário)
- RN-07b: Nos elementos `script` e `style`, o conteúdo some por inteiro junto com a marcação. Por decisão técnica, o mesmo vale para `iframe`, `object`, `embed`, `noscript`, `template`, `textarea`, `title`, `xmp`, `noembed` e `noframes`. Marcação desses elementos que não fecha esconde tudo dali até o fim do bloco: "antes <script>alert(1) depois" mostra só "antes". Nas demais marcações, só a marcação some e o texto de dentro fica. Exemplos: "Antes <script>window.__xss=1</script> meio depois" mostra "Antes meio depois"; "Antes <b>negrito</b> depois" mostra "Antes negrito depois". (product-owner, Rika; lista estendida: decisão técnica)
- RN-07a: Quem usa o módulo não pode passar plugins nem componentes próprios nesta entrega, para não contornar a lista permitida. (product-owner e usuário)
- RN-08: O módulo mostra tabelas no formato do GitHub (com alinhamento de colunas). (issue #17)
- RN-09: Cada título ganha uma âncora criada a partir do texto dele, para que se possa ligar direto àquele trecho. Títulos com o mesmo texto ganham âncoras diferentes. (issue #17)
- RN-10: Blocos de código com a linguagem informada aparecem com realce de cores. O módulo conhece o conjunto comum de linguagens do highlight.js (37 linguagens). Bloco sem linguagem, ou com linguagem fora desse conjunto, aparece como texto simples dentro do bloco de código, sem erro. (issue #17; conjunto comum: product-owner e usuário; sem linguagem e linguagem desconhecida: consequência da regra, a confirmar na revisão)
- RN-11: Os estilos do módulo (documento, bloco de código, tabela e cores do realce) ficam em um arquivo de estilos separado, que só quem usa o módulo importa. (usuário)
- RN-12: Os estilos funcionam no tema claro e no escuro usando só os tokens que o kit já tem, sem cores escritas à mão. (issue #17 e usuário)
- RN-13: As cores do realce de código são as da designer, todas de tokens `code-*` que já existem, com contraste mínimo de 4,5:1 sobre o fundo do código (`code-bg`). Texto, pontuação, operadores e variáveis usam `code-text`. Comentário usa `code-comment`, em itálico. Palavra-chave e literal usam `code-keyword`, em negrito. Texto entre aspas usa `code-string`. Número e símbolo usam `code-number`. Função e título usam `code-function`. Tipo, classe e atributo usam `code-type`. Classes de realce acrescentadas pela designer: `meta` (como comentário, em itálico), `built_in` (como palavra-chave), `regexp` e `meta-string` (como texto entre aspas), `bullet` (como número), `section` (como título) e `params` (como texto). O bloco de código tem fundo `code-bg` e borda `border-subtle`. O tema escuro vem dos tokens, sem regra própria do módulo. (designer, Helena; cores escolhidas por ela por decisão do usuário)
- RN-13a: Ajuste do realce pedido pela designer. Em blocos JS/TS, parâmetros e campos de método de classe (marcados como `attr` pelo realce) usam `code-text`; o `attr` de outras linguagens (HTML, JSON) continua em `code-type`. O `built_in` cujo texto é tipo primitivo (`string`, `number`, `boolean`, `void`, `any` etc.) usa `code-type`; o `built_in` que é função global (`parseInt`, `print`) continua em `code-keyword`. Parâmetro de função comum, palavra-chave e comentário não mudam. Implementado em `src/markdown/refineHighlightClasses.ts`, passo depois do prefixo (commit 11ab711). (designer, Helena)
- RN-17: A âncora é o próprio título como link, sem ícone. Ela tem a cor `text-strong` e sublinhado só ao passar o mouse e no foco. O foco usa o anel de foco do kit (`focus-ring`) com 2 px de distância. (designer, Helena)
- RN-18: No celular, a tabela fica dentro de um contêiner que rola de lado, e o código rola de lado sem quebrar linha. A página nunca rola de lado. Os blocos que rolam podem receber foco pelo teclado. Eles só têm nome para o leitor de tela quando quem usa o módulo informa um rótulo (um para tabelas e outro para blocos de código): sem rótulo informado, não há nome nem texto padrão. No celular, o código usa o tamanho de texto `caption`. (designer, Helena)
- RN-19: A tabela tem cabeçalho com fundo `bg-raised` e peso 600, linhas separadas por `border-subtle`, espaço interno `space-2` na vertical e `space-3` na horizontal, texto `body-sm` e largura mínima por coluna. (designer, Helena)
- RN-20: Em alto contraste, as células da tabela e o bloco de código ganham borda na cor de texto do sistema (`CanvasText`), com a largura do token `border-width`. O contêiner da tabela não tem essa borda: prevalece o pedido posterior da designer (commit 1c68f4b), que trocou a borda do contêiner por borda nas células. Só tokens existentes. (designer, Helena)
- RN-14: As dependências novas passam pelo roteiro "Dependência nova" do padrão de segurança, e o resultado fica registrado nesta especificação e na descrição do pull request. (issue #17)
- RN-15: O módulo fica documentado na wiki. (issue #17)
- RN-16: Nada no conjunto básico muda além do necessário para garantir que ele não leva o módulo: os componentes, os estilos e o que a entrada principal exporta continuam iguais. (usuário)

## Critérios de aceite

Entrada separada e conjunto básico:

- CA-01: QUANDO alguém instala o kit sem instalar as bibliotecas de Markdown ENTÃO a instalação DEVE terminar sem trazê-las e o uso dos componentes do conjunto básico DEVE funcionar normalmente. (RN-01, RN-02)
- CA-02: QUANDO se confere a descrição do pacote ENTÃO as bibliotecas de Markdown DEVEM aparecer só como dependências opcionais de quem usa o kit (e como ferramentas de desenvolvimento do próprio kit), nunca como dependências obrigatórias. (RN-02)
- CA-03: QUANDO o kit é gerado ENTÃO o arquivo da biblioteca principal e os tipos dela NÃO DEVEM conter nenhuma referência às bibliotecas de Markdown nem ao componente ou às classes do módulo, e um teste DEVE falhar se isso acontecer. (RN-01, RN-03)
- CA-04: QUANDO o kit é gerado ENTÃO o arquivo do módulo DEVE chamar as bibliotecas de Markdown de fora, sem copiar o código delas para dentro dele. (RN-02)
- CA-05: QUANDO quem usa o kit pede a entrada do módulo e o arquivo de estilos do módulo pelos caminhos públicos do pacote ENTÃO os dois DEVEM ser encontrados, com os tipos do módulo. (RN-01, RN-11)
- CA-06: QUANDO se confere o que seria publicado ENTÃO o pacote DEVE trazer exatamente o que já trazia, mais o arquivo do módulo, os tipos dele e o arquivo de estilos dele, nem mais nem menos. (RN-01, RN-11)
- CA-07: QUANDO se compara o conjunto básico com o de antes ENTÃO os componentes, os estilos dos componentes e a lista do que a entrada principal exporta DEVEM continuar iguais, e os testes já existentes DEVEM passar sem alteração. (RN-16)

Endereços permitidos:

- CA-08: QUANDO um link usa `http`, `https`, `mailto`, um endereço relativo (como `./guia` ou `../docs/a`) ou uma âncora da página (como `#instalacao`) ENTÃO o link DEVE manter o endereço. (RN-04)
- CA-09: QUANDO uma imagem usa `http`, `https` ou um endereço relativo ENTÃO a imagem DEVE manter o endereço. (RN-05)
- CA-10: QUANDO um link usa `javascript:`, `data:`, `vbscript:` ou qualquer outro formato fora da lista ENTÃO o endereço DEVE ser descartado. (RN-04, RN-06)
- CA-11: QUANDO uma imagem usa `data:`, `javascript:`, `mailto:` ou qualquer outro formato fora da lista ENTÃO o endereço DEVE ser descartado. (RN-05, RN-06)
- CA-12: QUANDO o formato perigoso vem com letras maiúsculas ou misturadas (como `JavaScript:`), com espaços ou caracteres invisíveis antes, ou escrito com códigos de caractere do Markdown (como `&#106;avascript:`) ENTÃO o endereço DEVE ser descartado do mesmo jeito. (RN-06)
- CA-13: QUANDO um link ou uma imagem tem endereço vazio ENTÃO o endereço DEVE ser descartado. (RN-06)
- CA-13a: QUANDO um link ou uma imagem usa endereço que começa com `//` (como `//site.com/x`, `//site.com` ou `///x`) ou com barras invertidas (como `\\site.com` ou `/\site.com`) ou com barra codificada (`%5C` ou `%2F`, em maiúsculas ou minúsculas) ENTÃO o endereço DEVE ser descartado e, no link, o texto DEVE aparecer como texto comum. (RN-06a)
- CA-14: QUANDO o endereço de um link é descartado ENTÃO o texto do link DEVE aparecer como texto comum, sem levar a lugar nenhum, e nunca DEVE sobrar um endereço que leve à própria página. (RN-06b)
- CA-14a: QUANDO o endereço de uma imagem é descartado ENTÃO a imagem DEVE sumir por inteiro, sem mostrar o texto alternativo. (RN-06b)
- CA-15: QUANDO o texto traz HTML escrito no meio (como uma marcação de script ou de imagem) ENTÃO esse HTML DEVE sumir do resultado, sem virar elemento, sem aparecer como texto e sem executar nada. Nos elementos `script`, `style` e nos demais da RN-07b, o conteúdo DEVE sumir junto: "Antes <script>window.__xss=1</script> meio depois" DEVE mostrar "Antes meio depois". Nas outras marcações o texto de dentro DEVE ficar: "Antes <b>negrito</b> depois" DEVE mostrar "Antes negrito depois". (RN-07, RN-07b)

Tabelas, títulos e código:

- CA-16: QUANDO o texto traz uma tabela no formato do GitHub ENTÃO o módulo DEVE mostrá-la como tabela, com cabeçalho, linhas e o alinhamento de colunas pedido. (RN-08)
- CA-17: QUANDO o texto traz um título ENTÃO o título DEVE ganhar uma âncora criada a partir do texto (por exemplo, "Como instalar" vira `como-instalar`, e acentos são mantidos como no GitHub) e um link para ela mesma, que pode ser seguido pelo teclado. (RN-09)
- CA-18: QUANDO dois títulos têm o mesmo texto ENTÃO cada um DEVE ganhar uma âncora diferente (por exemplo, `uso` e `uso-1`). (RN-09)
- CA-19: QUANDO um bloco de código informa uma linguagem conhecida ENTÃO as partes do código DEVEM aparecer marcadas para o realce de cores. (RN-10)
- CA-20: QUANDO um bloco de código não informa linguagem, ou informa uma que o módulo não conhece ENTÃO o código DEVE aparecer como texto simples dentro do bloco, sem erro e sem quebrar o resto do texto. (RN-10)
- CA-21: QUANDO o texto está vazio ENTÃO o módulo DEVE mostrar o documento vazio, sem erro. (RN-01)
- CA-21a: QUANDO se confere o que o componente aceita ENTÃO ele DEVE receber o texto e, opcionalmente, os rótulos de tabela e de bloco de código, sem opção de plugins nem de componentes próprios. (RN-07a, RN-18)

Estilos:

- CA-22: QUANDO o arquivo de estilos do módulo é conferido ENTÃO ele DEVE usar só tokens do kit para cores, espaços, bordas e tipografia, sem cores escritas à mão, e só classes com o prefixo do kit. (RN-11, RN-12)
- CA-23: QUANDO a página está no tema escuro (escolhido ou vindo do sistema) ENTÃO documento, tabela e bloco de código DEVEM usar as cores do tema escuro, sem nenhuma regra própria do módulo para isso. (RN-12)
- CA-24: QUANDO o arquivo de estilos do kit (componentes) é importado sem o do módulo ENTÃO nada do módulo DEVE vir junto, e o arquivo de estilos dos componentes DEVE ser idêntico ao de antes. (RN-11, RN-16)
- CA-25: QUANDO um bloco de código tem realce ENTÃO cada parte do código DEVE usar o token indicado em RN-13 (com itálico no comentário e negrito na palavra-chave), e o bloco DEVE ter fundo `code-bg` e borda `border-subtle`, nos dois temas, sem regra própria para o tema escuro. (RN-12, RN-13)
- CA-25a: QUANDO a pessoa passa o mouse ou leva o foco pelo teclado até o título ENTÃO o título DEVE aparecer sublinhado, com a cor `text-strong`. No foco, ele DEVE mostrar o anel de foco do kit a 2 px de distância. Sem mouse e sem foco, o título DEVE aparecer sem sublinhado e sem ícone. (RN-17)
- CA-25b: QUANDO a pessoa navega pelo teclado ENTÃO o contêiner de cada tabela e cada bloco de código DEVEM receber foco, para que se possa rolá-los de lado pelo teclado. (RN-18)
- CA-25c: QUANDO quem usa o módulo informa o rótulo de tabela ou de código ENTÃO o contêiner da tabela ou o bloco de código DEVE ser anunciado como uma região com esse nome. QUANDO o rótulo não é informado ENTÃO não DEVE haver nome nem papel de região, nem texto padrão. (RN-18)
- CA-25d: QUANDO a tabela aparece ENTÃO o cabeçalho DEVE ter fundo `bg-raised` e peso 600, as linhas DEVEM ser separadas por `border-subtle`, e as células DEVEM usar o espaço e o texto da RN-19. (RN-19)
- CA-26 (celular): QUANDO uma tabela larga ou uma linha longa de código aparece em tela de celular ENTÃO a página NÃO DEVE ganhar rolagem lateral, e a tabela ou o código DEVEM rolar de lado dentro do próprio bloco (como decidido para o catálogo na issue #29). O código não quebra linha e, no celular, usa o tamanho `caption`. (RN-11, RN-18; product-owner, usuário e designer)
- CA-27 (computador): QUANDO o documento aparece em tela de computador ENTÃO tabela e código DEVEM caber na largura do documento sem rolagem quando o conteúdo couber, e os componentes do conjunto básico DEVEM continuar exatamente como antes. (RN-11, RN-16)
- CA-28: QUANDO o sistema pede alto contraste ENTÃO as células da tabela e o bloco de código DEVEM ganhar borda na cor de texto do sistema (sem borda no contêiner da tabela, por pedido da designer), como já acontece nos componentes do kit. (RN-12, RN-20)

Dependências e documentação:

- CA-29: QUANDO se lê esta especificação e a descrição do pull request ENTÃO cada dependência nova DEVE ter o resultado dos quatro pontos do roteiro registrado. (RN-14)
- CA-30: QUANDO alguém lê a wiki ENTÃO DEVE encontrar como instalar as bibliotecas opcionais, como importar o módulo e o arquivo de estilos, quais endereços são aceitos e o que acontece com os descartados, e como funcionam tabelas, âncoras e realce. (RN-15)

## Critérios de sucesso

- O portfólio consegue trocar o Markdown próprio pelo módulo do kit para tabelas, títulos com âncora e código com realce, sem ganhar comportamento inseguro.
- Quem instala só o conjunto básico não recebe nenhuma biblioteca de Markdown e o arquivo principal do kit não cresce.
- Os seis critérios da issue estão cobertos por teste automático ou por registro conferível (dependências e wiki).
- Typecheck, suíte completa e build passam ao fim de cada fase, e nenhum teste existente foi alterado.

## Fora do escopo

- Componentes das issues #15 e #16.
- Qualquer mudança no conjunto básico além de garantir que ele não leva o módulo (RN-16).
- Recursos próprios do Markdown do portfólio que a issue não pede: rebaixar o nível dos títulos, numerar tabelas e blocos de código, caixa de tarefa personalizada, código em linha e partes do código com componentes próprios, e bloquear imagens. Ficam no portfólio até alguém pedir. (product-owner e usuário)
- Trocar o Markdown do portfólio pelo módulo: é trabalho do portfólio.
- Publicar o pacote no npm.

## Registro do roteiro "Dependência nova"

Conferido em 2026-12-05 com `npm view`, `gh api` (situação do repositório) e `npm audit` em um projeto de teste isolado com React 19 e as seis bibliotecas candidatas.

| Biblioteca | Versão | 1. Mantida | 2. Avisos | 3. Compatível | 4. Vale o peso |
| --- | --- | --- | --- | --- | --- |
| react-markdown | 10.1.0 | Sim. Repositório ativo (último envio em 2026-10-03), não arquivado nem obsoleto. | Nenhum aberto | Pede React 18 ou maior: serve o React 19 do kit. Traz os próprios tipos. | Sim. É o que transforma Markdown em React, base do módulo; 52 kB sem compactar. |
| remark-gfm | 4.0.1 | Sim. Versão de 2025-02, não obsoleta. | Nenhum aberto | Sem dependência de React. Traz tipos. | Sim. Dá as tabelas do GitHub (RN-08); 22 kB. |
| rehype-slug | 6.0.0 | Estável desde 2023-11, sem versão nova porque não precisou; não obsoleta, mesmo grupo de mantenedores do react-markdown. | Nenhum aberto | Traz tipos. | Sim. Cria a âncora dos títulos (RN-09); 12 kB. |
| rehype-autolink-headings | 7.1.0 | Estável desde 2023-11; não obsoleta, mesmo grupo. | Nenhum aberto | Traz tipos. | Sim. Põe o link para a âncora no título (RN-09); 30 kB. |
| rehype-highlight | 7.0.2 | Sim. Versão de 2025-02, repositório não arquivado. | Nenhum aberto | Traz tipos. Usa lowlight 3.3.0 e highlight.js 11.12.0 (atualizado em 2026-08). | Sim. Faz o realce (RN-10); 26 kB. O highlight.js tem 5,5 MB sem compactar, mas só o núcleo e o conjunto comum de linguagens entram no projeto de quem usa o módulo (peso medido abaixo). |
| rehype-sanitize | 6.0.0 | Estável desde 2023-11. | Nenhum aberto | Traz tipos. | **Não entra.** Ver decisão abaixo. |

Peso do realce, medido em 2026-12-05 no highlight.js 11.12.0 instalado no portfólio (arquivos sem minificar; a compressão é gzip): o conjunto comum tem 37 linguagens, que somam 320 kB (104 kB comprimidos), em média 8,6 kB por linguagem (cerca de 2,8 kB comprimidos). A maior é `swift`, com 23 kB (6,9 kB comprimidos), seguida de `less`, `arduino`, `typescript` e `scss`, entre 20 e 22 kB. O núcleo do highlight.js soma mais 76 kB (22 kB comprimidos). Esse peso só aparece para quem importa o módulo. O tamanho final depois da minificação no projeto de quem usa não foi medido.

Resultado do `npm audit` no projeto de teste: 0 vulnerabilidades em 115 pacotes (114 das bibliotecas e 2 de React). A compatibilidade com TypeScript 7 e Vite 8 só fica provada na instalação real: é condição de pronto da T1 e da T5, com a regra de parar e relatar se falhar.

Decisão: a lista permitida de endereços usa a opção de troca de endereço do próprio react-markdown (`urlTransform`), e não o rehype-sanitize. Motivos, conferidos no código do react-markdown 10.1.0 instalado no portfólio:

- Ela recebe o endereço, o nome do atributo e o elemento, então links e imagens podem ter listas diferentes (RN-04 e RN-05).
- Ela substitui a lista padrão do react-markdown (que aceita também `irc` e `xmpp`), em vez de somar a ela.
- Ela roda depois dos plugins de título, então as âncoras dos títulos (`#como-instalar`) passam pela mesma regra.
- Não acrescenta nenhuma dependência. O rehype-sanitize acrescentaria um pacote e, na configuração padrão, prefixa as âncoras com `user-content-`, o que quebraria os links dos títulos sem configuração extra.

O portfólio já usa a mesma técnica, o que reforça a escolha (mas com outra lista: ele bloqueia imagens e não aceita endereços relativos).

## Desenho

Peças e contratos entre elas:

0. **Convivência com as issues #15 e #16.** Elas editam os mesmos arquivos compartilhados. Por isso a entrada `src/markdown.ts` e os arquivos novos (`src/markdown/`, `src/styles/markdown.css` e os testes novos) só **acrescentam linhas** nos arquivos compartilhados, sem reorganizar, reordenar nem reformatar o que já existe. Os arquivos compartilhados são: `package.json` (`exports`, `files`, `peerDependencies`), `scripts/build.ts`, `src/build/buildPackage.ts`, o catálogo e os testes de pacote (`scripts/test/build.test.ts` e `scripts/test/packageContents.test.ts`).

1. **Contrato do pacote (T1).**
   - Entrada nova `./markdown`: tipos em `./dist/markdown.d.ts` e código em `./dist/markdown.js`. Estilos em `./markdown.css`, apontando para `./dist/markdown.css`. Os três entram em `files`.
   - O ponto de entrada do código é `src/markdown.ts`. Com o `rootDir` em `src`, os tipos saem em `dist/markdown.d.ts`, o que bate com o `exports`. Esse caminho fica fixo.
   - `peerDependencies` ganha `react-markdown ^10.1.0`, `remark-gfm ^4.0.1`, `rehype-slug ^6.0.0`, `rehype-autolink-headings ^7.1.0` e `rehype-highlight ^7.0.2`, cada um marcado como opcional em `peerDependenciesMeta`. As mesmas versões entram em `devDependencies`, para os testes e o typecheck. Nenhuma entra em `dependencies`.
2. **Filtro de endereços (T2).** Uma função pura recebe o endereço, o nome do atributo e o elemento, no formato `UrlTransform` exportado pelo react-markdown. Devolve o endereço quando ele é permitido e `undefined` quando não é. Não devolve texto vazio, porque um `href` vazio leva à própria página. É relativo o endereço que não começa com `//` nem com `\` e não tem `:` antes do primeiro `/`, `?` ou `#`. Isso é mais estrito que o critério do react-markdown, que aceita `//`. Também é descartado o endereço que começa com `\\`, `/\`, `%5C` ou `%2F` (sem diferenciar maiúsculas), e o link descartado vira texto comum (falha da QA em CA-13a e CA-14, corrigida no commit 5b8ac4c, com testes em `src/markdown/test/Markdown.test.tsx` e `src/markdown/test/transformMarkdownUrl.test.ts`). Antes de conferir o formato, a função tira espaços e caracteres de controle do começo e compara sem diferenciar maiúsculas.
3. **Componente (T3).** `Markdown`, exportado só por `src/markdown.ts`, em `src/markdown/Markdown.tsx`.
   - Recebe o texto em `content`, o mesmo nome do portfólio para facilitar a troca. Não aceita plugins nem componentes de fora (RN-07a).
   - Mostra um elemento raiz com a classe `uk-markdown`.
   - Usa `remarkGfm`, `rehypeSlug`, `rehypeAutolinkHeadings` com `behavior: "wrap"` (RN-17: não cria ícone nem classe sem prefixo) e `rehypeHighlight` com `prefix: "uk-code-"`, para as classes do realce terem o prefixo do kit. Também usa `skipHtml` (RN-07: o HTML some) e o filtro da T2 em `urlTransform`. Antes do `skipHtml`, um passo próprio (`src/markdown/dropRawHtmlContent.ts`, commit 2b70ee4) remove por inteiro o conteúdo dos elementos da RN-07b; nos demais, o `skipHtml` tira só a marcação e o texto fica. O `prefixHighlightClasses` só mexe em classes de `span` depois do realce e não altera o tratamento de HTML nem a lista de endereços.
   - Cada tabela fica dentro de um contêiner `div.uk-markdown__table` com `tabindex="0"`, e a rolagem lateral passa da `table` para esse contêiner. O `pre` também recebe `tabindex="0"` (T6a).
   - Propriedades opcionais `tableLabel` e `codeLabel` (texto). Quando vêm, viram `aria-label` com `role="region"` no contêiner da tabela e no `pre`. Sem elas, não há `aria-label`, `role` nem texto padrão (T6a).
   - Uma troca de `img` não mostra nada quando a imagem ficou sem endereço (RN-06b). O link sem endereço sai sem `href`, como texto comum.
   - `rehypeHighlight` usa o conjunto comum de linguagens, que já é o padrão dele.
   - Os plugins de HTML rodam nesta ordem: âncora (`rehypeSlug`), link do título (`rehypeAutolinkHeadings`) e realce (`rehypeHighlight`).
   - Com o prefixo `uk-code-`, o rehype-highlight 7.0.2 também põe a classe `uk` no elemento do código. Ela vem do prefixo até o primeiro hífen. É esperada e não deve ser usada como seletor. Nenhum teste deve exigir que toda classe que aparece na tela comece com `uk-`: a checagem de prefixo vale para o arquivo de estilos.
   - Não importa nada de `src/components` nem de `src/index.ts`. Assim as duas entradas não compartilham módulo e o build não cria arquivo compartilhado.
4. **Estilos (T4 e T6).** Arquivo `src/styles/markdown.css`, com seletores a partir de `.uk-markdown` (elementos dentro dele e classes `uk-code-*`). Usa só `var(--...)` dos tokens existentes, então o tema escuro vem dos próprios tokens (`data-theme` e preferência do sistema), sem regra própria. As regras da designer (T6) ficam no mesmo arquivo:
   - **Realce:** classes `uk-code-*` com os tokens `code-*` da RN-13.
   - **Âncora:** link do título com `text-strong`, sublinhado só em `:hover` e `:focus-visible`, `outline` com `focus-ring` e `outline-offset: 2px`.
   - **Tabela:** contêiner `.uk-markdown__table` com `overflow-x: auto`. Cabeçalho `bg-raised` e peso 600, linhas `border-subtle`, `padding` de `space-2` por `space-3`, texto `body-sm` e `min-width` nas colunas.
   - **Código:** `pre` com fundo `code-bg`, borda `border-subtle`, `overflow-x: auto` e `white-space: pre`. No celular, `font-size-caption`.
   - **Alto contraste:** `border: var(--border-width) solid CanvasText` nas células da tabela e no `pre`, sem borda no contêiner da tabela (pedido da designer, commit 1c68f4b).
5. **Build (T5).**
   - `scripts/build.ts` passa a gerar as duas entradas, cada uma em um build do Vite separado (`emptyOutDir: false` já permite isso). O build separado garante que nenhum arquivo compartilhado apareça, coisa que a lista exata do pacote recusaria.
   - O build do módulo marca como externas as cinco bibliotecas e os subcaminhos delas (por exemplo, por expressão), além de React.
   - `createLibraryConfig` hoje fixa o nome `index` e uma lista exata de externos. Ela passa a aceitar o nome do arquivo e os externos, mantendo os valores de hoje como padrão.
   - `emitDeclarations` apaga todos os `.d.ts` da pasta antes de gerar. Por isso os tipos das duas entradas são gerados em uma única chamada, com as duas entradas em `files`. A função passa a aceitar uma entrada ou uma lista, e com uma entrada só o comportamento é o de hoje.
   - `buildPackage` copia também `markdown.css`.
   - As assinaturas atuais continuam válidas, para que os testes existentes (`buildLibrary`, `buildPackage`, `buildPackageProbe`, `emitDeclarations` e `scripts/test/build.test.ts`) passem sem alteração. Se alguma assinatura não puder continuar igual, o dev para e explica antes de mudar teste.
6. **Provas do conjunto básico (T5).**
   - O teste do build confere que `index.js` e `index.d.ts` não citam `react-markdown`, `remark`, `rehype`, `uk-markdown` nem `Markdown`, e que `markdown.js` importa as bibliotecas de fora e não contém o código delas (por exemplo, nenhum `micromark` nem `lowlight` dentro dele).
   - O teste do consumidor monta o pacote em uma pasta limpa, sem as bibliotecas de Markdown. Ele prova que a entrada principal carrega e que `./markdown.css` e `./markdown` são encontrados. `./markdown` é conferido só com resolução ESM, sem carregar o arquivo. Que o kit não instala as bibliotecas é provado pela descrição do pacote (T1).
   - O teste do conteúdo do pacote passa a esperar `dist/markdown.js` e `dist/markdown.css`.

## Plano de execução

Um único dev (Marcos). Ele executa uma tarefa por vez, mesmo nas marcadas com `[P]`: a marca só diz que a ordem entre elas pode mudar. Nenhuma tarefa mexe em conteúdo sincronizado. Cada tarefa vira um commit atômico (`Build :rocket: [#17] ...` para pacote e build, `Feat :sparkles: [#17] ...` para módulo e estilos, `Docs :bulb: [#17] ...` para a wiki), com o teste escrito primeiro e visto falhando pelo motivo certo. Comentários em código são proibidos.

Antes de começar: rode `npm ci` na worktree, porque ela não tem as dependências instaladas. Não há linter, formatador nem CI no projeto. A checagem de tipos é rápida e fica no gate de cada tarefa.

- Fase 1 (sequencial): T1
- Gate de fase: `npx tsc`, `npm test` e `npm run build`.
- Fase 2 (paralelo): T2 [P] T4 [P]
- Gate de fase: `npx tsc`, `npm test` e `npm run build`.
- Fase 3 (sequencial): T3 → T5
- Gate de fase: `npx tsc`, `npm test` e `npm run build`. O reviewer pode começar aqui pelo que já está pronto.
- Fase 4 (sequencial, com a orientação da designer já recebida): T6a → T6 → T7 → T8
- Gate de fase: T8.

A orientação da designer chegou depois da T3 e mudou o componente (contêiner da tabela, foco e rótulos). Por isso foi criada a T6a, que mexe na T3 já feita.

## Tarefas

### T1 Contrato do pacote e dependências opcionais

- **O quê:** declarar a entrada `./markdown`, o arquivo `./markdown.css` e as bibliotecas como dependências opcionais de quem usa o kit, com teste da descrição do pacote.
- **Onde:** `package.json` (`exports`, `files`, `peerDependencies`, `peerDependenciesMeta`, `devDependencies`), `package-lock.json` e `scripts/test/packageContents.test.ts` (só checagens novas da descrição do pacote).
- **Dev:** Marcos
- **Depende de:** nada
- **Reaproveita:** as checagens do pacote em `packageContents.test.ts` ("exporta o arquivo de base") como modelo.
- **Atende:** RN-01, RN-02, RN-14; CA-02, CA-05 (parte do pacote), CA-29
- **Pronto quando:**
  - Testes novos conferem que `exports["./markdown"]` é `{ types: "./dist/markdown.d.ts", import: "./dist/markdown.js" }`, que `exports["./markdown.css"]` é `"./dist/markdown.css"` e que os três arquivos estão em `files`.
  - Outro teste confere que cada uma das cinco bibliotecas está em `peerDependencies` com `peerDependenciesMeta.<nome>.optional === true`, está em `devDependencies` e não está em `dependencies` (o campo pode nem existir).
  - Instalação com as versões do Desenho. `npm audit` continua sem vulnerabilidade. No `package-lock.json` só podem entrar os pacotes novos e as dependências deles. Qualquer mudança em pacote que já existia faz o dev parar e relatar.
  - `npx tsc` passa com TypeScript 7 e as bibliotecas instaladas. Se falhar por causa delas, o dev para e relata.
  - O teste de lista exata do pacote continua passando, porque os arquivos novos ainda não existem e o npm ignora o que falta.
  - Gate verde.
- **Teste:** integração (`node:test`). Deve falhar primeiro: "exporta a entrada do módulo de Markdown" (hoje não existe).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit 479f5a6; gate verde ao fim da entrega, com 456 testes de unidade (node) e 309 de componente no commit 92dedd2, antes 5db80b0 e reescrito; a contagem é do conjunto, não por tarefa)

### T2 [P] Filtro de endereços permitidos

- **O quê:** criar a função que mantém ou descarta o endereço de links e imagens conforme a lista permitida.
- **Onde:** `src/markdown/transformMarkdownUrl.ts` e `src/markdown/test/transformMarkdownUrl.test.ts` (`node:test`).
- **Dev:** Marcos
- **Depende de:** T1
- **Reaproveita:** o tipo `UrlTransform` do react-markdown. A ideia de `isAllowedMarkdownUrl` do portfólio serve só como referência, porque a lista do kit é outra.
- **Atende:** RN-04, RN-05, RN-06, RN-06a; CA-08 a CA-13a
- **Pronto quando:**
  - Os formatos permitidos ficam em constantes com nome, uma para links e outra para imagens.
  - Os testes cobrem:
    - Link: `https://a.com`, `http://a.com`, `mailto:a@b.com`, `./guia`, `../a`, `guia.md` e `#instalacao` são mantidos.
    - Imagem: `https://a.com/x.png`, `http://...` e `./x.png` são mantidos.
    - Link: `javascript:alert(1)`, `JavaScript:alert(1)`, `  javascript:x` (com espaço e com tabulação antes), `vbscript:x`, `data:text/html,x` e `ftp://a.com` são descartados.
    - Imagem: `data:image/png;base64,x`, `javascript:x` e `mailto:a@b.com` são descartados.
    - Endereço vazio é descartado nos dois.
  - Descartado significa devolver `undefined`, nunca `""`.
  - Descartados em link e em imagem: `//host/x`, `//host`, `///x` e `\\host` (RN-06a).
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "descarta link com javascript:" (a função ainda não existe).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit caf6b9d; gate verde ao fim da entrega, com 456 testes de unidade (node) e 309 de componente no commit 92dedd2, antes 5db80b0 e reescrito; a contagem é do conjunto, não por tarefa)

### T3 Componente Markdown com tabelas, âncoras, realce e filtro

- **O quê:** criar o componente `Markdown` e a entrada `src/markdown.ts`, ligando os plugins, o filtro da T2 e o bloqueio de HTML.
- **Onde:** `src/markdown.ts`, `src/markdown/Markdown.tsx` e `src/markdown/test/Markdown.test.tsx` (Vitest).
- **Dev:** Marcos
- **Depende de:** T2
- **Reaproveita:** o filtro da T2, `src/testing/setupTests.ts` e o estilo dos testes de `src/components/test/`.
- **Atende:** RN-01, RN-04 a RN-10; CA-12 (códigos de caractere), CA-14 a CA-21a
- **Pronto quando:**
  - O componente tem a configuração do Desenho, item 3, e não importa nada de `src/components` nem de `src/index.ts`.
  - Testes renderizam texto real com o react-markdown verdadeiro, sem dublê, e conferem:
    - Tabela com cabeçalho e alinhamento.
    - Título com âncora (`id`) e link para `#id` alcançável pelo teclado.
    - Dois títulos iguais com âncoras diferentes.
    - Bloco com linguagem conhecida (por exemplo, `ts`) com classes `uk-code-*`.
    - Bloco sem linguagem e com linguagem desconhecida como texto simples, sem erro.
    - Texto vazio sem erro.
    - Link com `&#106;avascript:` sem endereço.
    - Link descartado sem atributo `href` e com o texto visível.
    - Link descartado aparece como texto comum. Imagem descartada some por inteiro, sem texto alternativo.
    - HTML escrito no texto (por exemplo, `<script>` e `<img onerror>`) não vira elemento.
    - Raiz com a classe `uk-markdown`.
  - Gate verde.
- **Teste:** unitário de componente (Vitest + Testing Library). Deve falhar primeiro: "dá uma âncora a cada título" (o componente ainda não existe).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit 7c23f90; gate verde ao fim da entrega, com 456 testes de unidade (node) e 309 de componente no commit 92dedd2, antes 5db80b0 e reescrito; a contagem é do conjunto, não por tarefa)

### T4 [P] Estilos de documento, tabela e bloco de código

- **O quê:** criar o arquivo de estilos do módulo (documento, tabela e caixa do bloco de código), só com tokens, sem as cores do realce.
- **Onde:** `src/styles/markdown.css` e `src/styles/test/markdownStyles.test.ts` (`node:test`).
- **Dev:** Marcos
- **Depende de:** T1
- **Reaproveita:** `findUnprefixedClasses`, `findRules` e `extractMediaBlocks` de `src/styles/test/`, além do modelo de `componentTokens.test.ts` e `forcedColors.test.ts`. A solução de rolagem dentro do bloco vem da issue #29.
- **Atende:** RN-11, RN-12, RN-16; CA-22, CA-23, CA-24, CA-26, CA-27, CA-28
- **Pronto quando:**
  - Todos os seletores partem de `.uk-markdown`.
  - Testes conferem:
    - Nenhuma classe sem o prefixo `uk-`.
    - Nenhuma cor escrita à mão (hexadecimal, `rgb`, `hsl` ou nome de cor) fora de `var(--...)`.
    - Todo `var(--...)` usado existe nos tokens.
    - Tabela e bloco de código com rolagem lateral dentro do próprio bloco (`overflow-x: auto`) e largura máxima de 100%.
    - Bordas visíveis em alto contraste, como nos componentes.
  - `components.css` e `base.css` não mudam (`git diff` vazio neles).
  - Gate verde.
- **Teste:** unitário de estilo. Deve falhar primeiro: "só usa classes com o prefixo uk- no estilo do Markdown" (o arquivo ainda não existe).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit f8a53fe; gate verde ao fim da entrega, com 456 testes de unidade (node) e 309 de componente no commit 92dedd2, antes 5db80b0 e reescrito; a contagem é do conjunto, não por tarefa)

### T5 Build da entrada separada e provas do conjunto básico

- **O quê:** fazer o build gerar `dist/markdown.js`, os tipos e `dist/markdown.css`, com as bibliotecas de fora, e provar que o conjunto básico não leva nada do módulo.
- **Onde:** `scripts/build.ts`, `src/build/buildPackage.ts`, `src/build/buildLibrary.ts`, `src/build/createLibraryConfig.ts`, `src/build/emitDeclarations.ts`, `scripts/test/build.test.ts` e `scripts/test/packageContents.test.ts` (testes novos e a lista esperada).
- **Dev:** Marcos
- **Depende de:** T3 e T4
- **Reaproveita:** os testes "comando build" e "pacote visto por um consumidor" de `scripts/test/build.test.ts`, `findUnprefixedClasses` e a lista esperada de `packageContents.test.ts`.
- **Atende:** RN-01, RN-02, RN-03, RN-11, RN-16; CA-01, CA-03 a CA-07, CA-24
- **Pronto quando:**
  - O build segue o Desenho, item 5, com um build do Vite por entrada, os externos do módulo cobrindo os subcaminhos e os tipos gerados em uma única chamada.
  - Testes novos no "comando build":
    - `markdown.js`, `markdown.d.ts` e `markdown.css` existem.
    - `index.js` e `index.d.ts` não citam `react-markdown`, `remark`, `rehype`, `uk-markdown` nem `Markdown`.
    - `markdown.js` importa `react-markdown` de fora e não contém `micromark` nem `lowlight`.
    - Nenhum arquivo `.js` além de `index.js` e `markdown.js` é gerado.
    - `markdown.css` passa na checagem de prefixo.
  - Provas do CA-01: "não instala" é provado pelo teste da descrição do pacote da T1 (bibliotecas só como dependências opcionais, nunca em `dependencies`). A pasta do consumidor é montada extraindo o pacote, e não com `npm install`, então conferir que ela não tem `react-markdown` não provaria nada e não deve virar teste. "Não carrega" é provado pelo teste existente do consumidor, que importa `dist/index.js` sem as bibliotecas de Markdown presentes e recebe os mesmos 8 componentes. Esse teste continua verde e sem alteração.
  - Testes novos no "pacote visto por um consumidor":
    - `./markdown.css` é encontrado pelo caminho público, com o mesmo `createRequire(...).resolve` de hoje.
    - `./markdown` é encontrado pelo caminho público só com resolução ESM, sem carregar o arquivo. Por exemplo, `node --input-type=module -e` com `import.meta.resolve("<pacote>/markdown")` e `cwd` na pasta do consumidor, conferindo que o resultado termina em `dist/markdown.js`. O `createRequire` não serve, porque a entrada declara só `types` e `import`. Carregar o arquivo ali falharia de propósito, porque as bibliotecas não estão instaladas.
  - O teste de lista exata do pacote passa a esperar `dist/markdown.js` e `dist/markdown.css`. Os tipos já entram pela leitura da pasta.
  - Os testes existentes de build passam sem alteração. Se alguma assinatura precisar mudar, o dev para e explica antes.
  - O build funciona com Vite 8. Se a opção de externos não for respeitada, o dev para e relata.
  - Gate verde.
- **Teste:** integração. Deve falhar primeiro: "gera a entrada do módulo de Markdown" (hoje o build só gera `index.js`).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit 8f7ba0f; gate verde ao fim da entrega, com 456 testes de unidade (node) e 309 de componente no commit 92dedd2, antes 5db80b0 e reescrito; a contagem é do conjunto, não por tarefa)

### T6a Contêiner da tabela, foco e rótulos no componente

- **O quê:** envolver cada tabela em um contêiner focável, dar foco ao bloco de código e aceitar os rótulos opcionais `tableLabel` e `codeLabel`.
- **Onde:** `src/markdown/Markdown.tsx` e `src/markdown/test/Markdown.test.tsx`.
- **Dev:** Marcos
- **Depende de:** T5
- **Reaproveita:** a troca de componentes do react-markdown já usada para `img` na T3 e os testes da T3.
- **Atende:** RN-07a, RN-18; CA-21a, CA-25b, CA-25c, CA-26 (parte do componente)
- **Pronto quando:**
  - Cada `table` sai dentro de um `div` com a classe `uk-markdown__table` e `tabindex="0"`.
  - Cada `pre` sai com `tabindex="0"`.
  - Com `tableLabel`, o contêiner da tabela tem `role="region"` e `aria-label` com o texto informado. Com `codeLabel`, o `pre` tem o mesmo. Sem as propriedades, nenhum dos dois tem `role` nem `aria-label`.
  - As propriedades são opcionais e só de texto. Continua sem opção de plugins nem de componentes (RN-07a).
  - Os testes existentes da T3 passam sem alteração. Se algum quebrar por causa do contêiner novo, o dev para e explica antes de mudar o teste.
  - Os testes de build da T5 continuam passando. O nome `uk-markdown__table` não pode aparecer na entrada principal.
  - Gate verde.
- **Teste:** unitário de componente (Vitest + Testing Library). Deve falhar primeiro: "põe cada tabela em um contêiner focável" (hoje a tabela sai solta).
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commit 884d32d)

### T6 Estilos de realce, âncora, tabela e alto contraste

- **O quê:** aplicar ao estilo do módulo a orientação da designer: cores do realce, âncora, tabela e código com rolagem, celular e alto contraste.
- **Onde:** `src/styles/markdown.css` e `src/styles/test/markdownStyles.test.ts`.
- **Dev:** Marcos
- **Depende de:** T6a
- **Reaproveita:** as checagens da T4 (prefixo, sem cor escrita à mão, tokens que existem), `findRules`, `extractMediaBlocks`, o modelo de `forcedColors.test.ts`, as classes `uk-code-*` da T3 e o contêiner `uk-markdown__table` da T6a.
- **Atende:** RN-12, RN-13, RN-17, RN-18, RN-19, RN-20; CA-22, CA-23, CA-25, CA-25a, CA-25d, CA-26, CA-27, CA-28
- **Pronto quando:**
  - Realce: cada classe `uk-code-*` usa o token da RN-13, com `font-style: italic` no comentário e `font-weight` em negrito na palavra-chave e no literal. Os nomes das classes vêm do prefixo `uk-code-` mais o nome da classe do highlight.js (por exemplo, `uk-code-keyword`, `uk-code-string`, `uk-code-title`).
  - Bloco de código: fundo `code-bg`, borda `border-subtle`, `overflow-x: auto` e `white-space: pre`. No bloco de celular, `font-size-caption`.
  - Âncora: link do título com cor `text-strong`, sem sublinhado em repouso, com sublinhado em `:hover` e `:focus-visible`, e `outline` com `focus-ring` e `outline-offset: 2px`.
  - Tabela: a rolagem lateral sai da `table` e passa para `.uk-markdown__table`. Cabeçalho com `bg-raised` e peso 600, linhas com `border-subtle`, `padding` de `space-2` por `space-3`, `font-size-body-sm` e `min-width` nas colunas.
  - Alto contraste: `border: var(--border-width) solid CanvasText` nas células e no `pre`. O contêiner `.uk-markdown__table` não tem borda, por pedido posterior da designer; o teste da T4 foi trocado no commit 1c68f4b.
  - Nenhum token novo. Se faltar token, o dev para e avisa. O contraste de 4,5:1 sobre `code-bg` é garantia dos tokens: se o projeto tiver checagem de contraste (`tokenContrast.ts`), ela cobre os pares `code-*` sobre `code-bg` nos dois temas.
  - `components.css` e `base.css` continuam sem mudança.
  - Os testes da T4 continuam passando, ajustados só onde a orientação da designer muda a regra: a rolagem que sai da `table` para o contêiner. O ajuste vai explicado no commit.
  - Gate verde.
- **Teste:** unitário de estilo. Deve falhar primeiro: "a palavra-chave do código usa code-keyword em negrito".
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** padrao
- **Status:** feita (commits 50478f9 e 1c68f4b; e31c25e deu o prefixo às classes de realce que ficavam sem prefixo). Divergência registrada na RN-20.

### T7 Wiki do módulo

- **O quê:** documentar o módulo na wiki.
- **Onde:** só no clone `/home/felipe/pessoal/ui-kit.wiki-clone` (branch `master`): página nova `Modulo-Markdown.md`, `_Sidebar.md` (link para ela) e a seção "Markdown" de `Componentes-que-faltam.md` (que hoje diz que o módulo ainda falta).
- **Dev:** Marcos
- **Depende de:** T6 (a wiki descreve o que foi entregue)
- **Reaproveita:** o formato das páginas `Componente-*.md`.
- **Atende:** RN-15; CA-30
- **Pronto quando:**
  - A página diz como instalar as cinco bibliotecas opcionais e importar o módulo e `markdown.css`.
  - Ela mostra a lista de endereços aceitos em links e em imagens, o que acontece com os descartados e que HTML no texto não é mostrado como HTML.
  - Ela explica como funcionam tabelas, âncoras dos títulos e realce (inclusive linguagem desconhecida), além de tema claro e escuro e rolagem em celular.
  - Ela explica as propriedades opcionais `tableLabel` e `codeLabel`: dão nome de região à tabela e ao bloco de código para o leitor de tela e, quando faltam, não há nome nem texto padrão. Também explica que os blocos que rolam podem receber foco pelo teclado.
  - Ela avisa que o conjunto básico não leva o módulo.
  - Antes de editar, `git pull --rebase` no clone. Commit local só dos três arquivos, por caminho exato (`git commit -m "Docs :bulb: [#17] ..." -- Modulo-Markdown.md _Sidebar.md Componentes-que-faltam.md`), sem push.
  - `git show --stat HEAD` no clone mostra só esses arquivos.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura da página contra o CA-30 e `git show --stat HEAD` no clone. Sem typecheck, porque não muda código.
- **Modelo:** economico
- **Status:** feita, em commits locais no clone da wiki, sem push: e77853f, 6e1c960, d4b96e9, 7ab8917, f22126b, ec016da e 6f953fa (o mais recente, S13: título com link descartado perde a âncora e fica só com o `id`)

### T8 Gate de fase final

- **O quê:** rodar as checagens completas depois de todas as tarefas, antes do reviewer final, e preparar o registro das dependências para o pull request.
- **Onde:** worktree da tarefa.
- **Dev:** Marcos
- **Depende de:** T1 a T7, inclusive T6a
- **Reaproveita:** os comandos do `package.json` e a seção "Registro do roteiro" desta especificação.
- **Atende:** critérios de sucesso; RN-14 (registro no pull request); CA-29
- **Pronto quando:**
  - `npx tsc`, `npm test` (Node e Vitest) e `npm run build` passam, com a contagem de testes registrada.
  - `npm audit` sem vulnerabilidade.
  - O registro do roteiro está pronto para entrar na seção "Observações" do pull request.
- **Teste:** nenhum novo.
- **Gate:** `npx tsc`, `npm test` e `npm run build`.
- **Modelo:** economico
- **Status:** pendente

## Provas e resultado da revisão

Teste que falhou antes do código (vermelho):

- 5b8ac4c (barra invertida): o link `<a href="%5Cevil.example">` ainda existia; falharam 5 testes de componente e 8 unitários.
- 2b70ee4 (script e estilo): falharam 10 testes, por exemplo "Antes window.__xss=1 meio depois" no lugar de "Antes meio depois".
- e31c25e (prefixo do realce): o teste "dá o prefixo do kit também às classes de realce que o realce deixa sem prefixo" falhou, porque `class_` e `function_` saíam sem o prefixo `uk-code-`.
- 11ab711 (parâmetros, campos e tipos primitivos): 3 testes falharam antes; campos e parâmetros de classe ainda saíam em `uk-code-attr`, e `string` e `number` ainda em `uk-code-built_in`.

Caracterização: 6a7f5b4 traz testes que passaram de primeira, provados por mutação (endereço `\/host` e script sem fechar).

Largura mínima das colunas da tabela: `space-16`, e ponto de quebra do celular em `40rem`, valores aprovados pela designer.

S6 (cobertura dos testes novos de 554fe98): cobrem fechamento com espaço, nome parecido (`<scriptx>`), fechamento de outra marcação no meio, marcação autofechada e `title`, `xmp`, `noembed` e `noframes`. Quatro mutações foram pegas.

## Dúvidas

Respondidas (product-owner e usuário):

- Endereço descartado: o link vira texto comum e a imagem some, sem texto alternativo (RN-06b).
- Endereço com `//`: não é relativo e é descartado (RN-06a).
- HTML no meio do texto: some (RN-07).
- Plugins e componentes próprios: não nesta entrega (RN-07a).
- Realce: conjunto comum de linguagens do highlight.js (RN-10). O peso está no registro do roteiro.
- Recursos próprios do portfólio ficam fora (Fora do escopo).
- Celular: tabela e código rolam de lado dentro do bloco, nunca a página (CA-26).

Respondidas (designer, Helena):

- Cores do realce: tokens `code-*` existentes, com contraste mínimo de 4,5:1 sobre `code-bg` (RN-13).
- Formato da âncora: o próprio título como link, sem ícone (RN-17).

Respondida (product-owner, Rika):

- Endereço `\/host`: o Markdown o entrega como `/host`, que é relativo e fica com `href="/host"`. Só `//` e barra invertida no começo do endereço, como chega ao filtro, são descartados. Testes no commit 6a7f5b4.

Respondidas (achados do revisor Fábio), implementadas no commit b6d614f (testes em `Markdown.test.tsx`; vermelho: 15 testes falharam antes; 4 mutações pegas):

- B1 (product-owner, Rika): em `![a <script>S</script> b](./x.png)` o texto alternativo sai "a b", sem marcação, sem conteúdo de script e sem `<` ou `>` de tag. Vale também para imagem de referência.
- B2 (designer, Helena): título que já contém link não é envolvido pela âncora; o `id` fica no título e o link do texto fica como está. Título sem link continua envolvido (`behavior: wrap`).
- B3 (product-owner, Rika): `>` entre aspas simples ou duplas dentro da abertura da tag não a encerra (`Antes <script data-x=">">S3</script> depois` mostra "Antes depois"). Vale para `style`, `iframe`, `object` e parecidos.

Aceitas como limitação (product-owner), sem teste de correção e documentadas na wiki (commit local 6e1c960, sem push), com a orientação de usar Markdown em vez de HTML:

- S2: dentro de `style` e `iframe`, o que vem depois de uma linha em branco pode aparecer como parágrafo.
- S3: `<b>` ou `<div>` em bloco próprio podem esconder o texto de dentro, e `</script foo>` pode esconder o texto seguinte.

Respondidas (product-owner, Rika, depois da revisão; a wiki foi atualizada em cada ponto, commits locais da wiki e77853f, 6e1c960, d4b96e9, 7ab8917, f22126b, ec016da e 6f953fa (S13: título com link descartado perde a âncora e fica só com o `id`), o mais recente):

- N1 (product-owner, Rika): as notas de rodapé do GFM ficam desligadas. `# Título[^1]` e `[^1]: nota` saem como texto comum, sem seção de notas, sem "Footnotes", "Back to reference", `sr-only`, `footnotes` nem `data-footnote-backref`. Tabela, tachado e lista de tarefas continuam. Commit 88f1328 (`src/markdown/disableFootnotes.ts`); vermelho: o teste falhou com "Título1 Footnotes nota ↩". A wiki diz que o kit não suporta notas de rodapé.
- S10 (decisão: corrigir): `![a <!-- c --> b](./x.png)` sai com texto alternativo "a b". Commit 56284eb; vermelho: "a <!-- c --> b".
- S12 (decisão: corrigir): a limpeza do texto alternativo com mais de 2000 caracteres só tira `<` e `>` (custo linear). Teste em `src/markdown/test/dropRawHtmlContent.test.ts`, sem medir tempo: prova o comportamento (acima de 2000 caracteres o texto perde só `<` e `>` e o conteúdo de script fica; abaixo, vale a limpeza por marcação), com mutação provada nos dois sentidos. Esse teste vale só para a limpeza do texto alternativo; não há teste de tempo para o Markdown inteiro. No texto alternativo longo, o conteúdo de `script` e `style` fica como texto (S16, na wiki). O gargalo maior (cerca de 0,5 s para 8000 `<a ` no Markdown inteiro) está na extensão de autolink do GFM, na leitura do texto, fora do código do kit. Decisão da product-owner: entrada longa e malformada (milhares de `<a ` sem fechar) pode deixar a leitura do Markdown mais lenta; fica aceito como limitação, sem tirar o autolink. O conteúdo deve vir de quem edita o site, não de visitante anônimo. Se passar a vir de visitante anônimo, a regra volta para revisão.
- S11 (limitação aceita pela product-owner): texto escapado de propósito no texto alternativo (`&lt;b&gt;`, `\<b>`, `x <y and z> w`) pode perder conteúdo. Sem teste; está na wiki.
- S13 (limitação aceita): título com link descartado (endereço não permitido) perde a âncora e fica só com o `id`.

Usuário:

- Nenhuma.
