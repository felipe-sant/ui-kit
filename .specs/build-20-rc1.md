# Pré-versão 1.1.0-rc.1 do pacote

> Status: em-andamento
> Tipo: funcionalidade
> Tamanho: grande
> Branch: build/20-rc1
> Criada em: 2026-12-17
> Aprovação: orchestrator, pela instrução do usuário de seguir o recomendado, informado ao usuário (2026-12-17)

Issue: #20

## Objetivo

Deixar o pacote pronto para a primeira pré-versão pública, `1.1.0-rc.1`, e provar que quem instala recebe um pacote completo e que funciona: estilos, fontes, componentes, tipos, renderização no servidor e o módulo opcional de Markdown. O pacote ganha descrição, palavras-chave, autor, um guia de uso (README) e um histórico de mudanças, todos conferidos por teste. A wiki ganha a página de instalação.

A publicação em si é feita pelo dono do projeto, com o login dele e verificação em duas etapas. Nenhum agente publica o pacote de verdade nem guarda credencial do npm. A simulação de publicação, que não grava nada no npm, é permitida para conferência local (RN-02).

Divergência registrada: a issue #20 ainda fala em `1.0.0-rc.1`, mas a decisão atual é `1.1.0-rc.1`. Esta especificação segue `1.1.0-rc.1`. Por decisão da orchestrator (pela instrução do usuário de seguir o recomendado, informada ao usuário), a issue não é editada: as correções (versão `1.1.0-rc.1` e cinco arquivos de estilo, não quatro) vão na descrição do PR.

## Regras

- RN-01: A versão é `1.1.0-rc.1` e sai com a etiqueta `next` do npm, nunca `latest`. (product-owner)
- RN-02: A publicação só acontece com a aprovação do usuário. Nenhum agente roda a publicação de verdade (sem `--dry-run`) nem guarda credencial do npm; ela fica só com o usuário, na T6. `npm publish --dry-run` é permitido ao dev, ao revisor e ao QA como conferência local (sem login, sem credencial e sem gravar nada no registro). (product-owner; o alcance da simulação foi esclarecido pela orchestrator)
- RN-03: A publicação usa o login do dono com verificação em duas etapas. (product-owner; issue #20)
- RN-04: O escopo `@felipe-sant` precisa existir no npm antes da publicação. Hoje a consulta ao pacote responde que ele não existe. Criar o escopo é ação do dono. (product-owner)
- RN-05: A marca de pacote não publicável só sai no passo de publicação, e a proteção contra publicação acidental (issue #4) é revista nesse passo. Até lá, o pacote continua não publicável. (product-owner)
- RN-06: O pacote declara descrição, palavras-chave e autor. (product-owner)
- RN-07: O pacote leva um guia de uso (README) e um histórico de mudanças com a primeira entrada, ambos conferidos por teste. O guia cobre: instalar, tokens, fontes, estilos, componentes, Markdown opcional, versões exigidas de React e Node, e a ordem de importação dos estilos. A wiki ganha a página de instalação, com commit só local. (product-owner)
- RN-08: O pacote leva a licença MIT do projeto e as licenças OFL das três famílias de fonte. (product-owner; issue #20)
- RN-09: O pacote leva só os arquivos que já leva hoje, mais o guia de uso e o histórico de mudanças. Um teste confere a lista exata e o tamanho total. O catálogo visual continua fora. (product-owner; issue #20)
- RN-10: React e React DOM na versão 19 são exigidos de quem instala. Os pacotes do Markdown são opcionais. (product-owner)
- RN-11: Nenhum segredo (credencial, chave ou arquivo de ambiente) entra no repositório nem no pacote. (issue #20; padrão de segurança)
- RN-12: A versão final só sai quando o portfólio usar 100% do kit e o dono aprovar. Esta tarefa não publica a versão final. (issue #20)
- RN-13: O dev prepara o commit de publicação sem publicar: ele tira a marca de não publicável e troca a proteção da issue #4 pela exigência, no próprio manifesto, de que a publicação use a etiqueta `next`. O commit passa pelo PR com CI verde; depois do merge, o dono publica e cria a etiqueta git a partir desse commit da branch principal. (decidido pela orchestrator pela instrução do usuário de seguir o recomendado, informado ao usuário)
- RN-14: A etiqueta `latest` nunca aponta para a pré-versão. Se o npm apontar `latest` para a rc na primeira publicação, o dono remove essa etiqueta. O guia avisa que a versão estável ainda não saiu. (decidido pela orchestrator pela instrução do usuário de seguir o recomendado, informado ao usuário)
- RN-15: O pacote só funciona em projetos de módulos modernos (`import`); projetos que usam `require` não têm suporte nesta pré-versão, e o guia registra essa limitação. (decidido pela orchestrator pela instrução do usuário de seguir o recomendado, informado ao usuário)
- RN-16: O autor do pacote é só o nome do dono, sem e-mail. A descrição e as palavras-chave são propostas pelo dev e aprovadas pela product-owner no PR. (decidido pela orchestrator pela instrução do usuário de seguir o recomendado, informado ao usuário)
- RN-17: Os estilos essenciais são o de tokens, o de fontes e o de componentes. O de base é opcional: são estilos globais, e sem ele a página não herda a fonte e as cores do kit fora dos componentes. O de Markdown só vale com o módulo de Markdown. A ordem de importação continua a mesma. (decidido pela orchestrator seguindo a regra da product-owner)

## Critérios de aceite

- CA-01: QUANDO o pacote é gerado a partir do repositório e instalado num projeto novo, numa pasta fora do repositório, ENTÃO a instalação DEVE terminar sem erro e sem pedir os pacotes opcionais do Markdown. (RN-09, RN-10)
- CA-02: QUANDO o projeto novo importa os cinco arquivos de estilo na ordem do guia (tokens, fontes, base, componentes e Markdown) ENTÃO todos DEVEM ser encontrados, as fontes DEVEM carregar a partir dos arquivos do pacote e o tema claro e o escuro DEVEM funcionar. A issue fala em "quatro arquivos de estilo", mas o pacote exporta cinco: valem os cinco. (RN-07, RN-09)
- CA-03: QUANDO o projeto novo importa cada ponto de entrada do pacote (a biblioteca, os cinco estilos e o módulo de Markdown) ENTÃO todos DEVEM ser encontrados, e a checagem de tipos do projeto novo DEVE passar nas duas configurações mais usadas: módulos modernos do Node e a configuração de empacotador. (RN-09, RN-10)
- CA-04: QUANDO o projeto novo renderiza os componentes no servidor, sem navegador ENTÃO a renderização DEVE terminar sem erro, e só importar o pacote não DEVE tocar em recursos do navegador. (issue #18)
- CA-05: QUANDO o projeto novo não instala os pacotes do Markdown ENTÃO a biblioteca e os estilos DEVEM funcionar normalmente. QUANDO os instala ENTÃO o módulo de Markdown DEVE renderizar um texto de exemplo. (RN-10)
- CA-06: QUANDO o dono publica a pré-versão ENTÃO a etiqueta `next` DEVE apontar para `1.1.0-rc.1`, a instalação pelo npm com `@next` DEVE repetir com sucesso CA-02 a CA-05, e a etiqueta `latest` NÃO DEVE apontar para a pré-versão. Se o npm apontar `latest` para a rc na primeira publicação, o dono DEVE remover essa etiqueta e a conferência DEVE ser repetida. (RN-01, RN-03, RN-14)
- CA-07: QUANDO o teste do conteúdo roda ENTÃO ele DEVE confirmar a lista exata de arquivos (os de hoje mais o guia e o histórico), o tamanho dentro do limite, a licença MIT, as três licenças de fonte, o guia com todas as seções e a ordem dos estilos, e o histórico com a entrada da `1.1.0-rc.1`. Um arquivo a mais, um a menos, uma seção faltando, a ordem trocada ou o tamanho acima do limite DEVEM fazer o teste falhar. (RN-07, RN-08, RN-09)
- CA-08: QUANDO o pacote é publicado ENTÃO a verificação do CI (`verificacao`) DEVE estar verde no commit publicado, e esse commit DEVE receber a etiqueta git `v1.1.0-rc.1`. (RN-01, RN-05)
- CA-09: QUANDO se confere o pacote ENTÃO a versão DEVE ser `1.1.0-rc.1`, e a descrição, as palavras-chave e o autor NÃO DEVEM estar vazios. (RN-01, RN-06)
- CA-10: QUANDO se confere o que o pacote exige de quem instala ENTÃO React e React DOM na versão 19 DEVEM ser obrigatórios, e os cinco pacotes do Markdown DEVEM ser opcionais. (RN-10)
- CA-11: QUANDO se confere o pacote e o repositório ENTÃO nenhum arquivo de credencial do npm ou de ambiente DEVE estar no pacote nem no controle de versão. (RN-11)
- CA-12: QUANDO alguém tenta publicar antes do commit de publicação ENTÃO o npm DEVE recusar, porque o pacote continua não publicável. (RN-02, RN-05)
- CA-14: QUANDO se confere o commit de publicação ENTÃO o pacote NÃO DEVE estar marcado como não publicável, DEVE exigir a etiqueta `next` na publicação, um teste DEVE falhar se essa exigência sumir ou mudar, e o CI DEVE estar verde. (RN-05, RN-13)
- CA-15: QUANDO se lê o guia de uso ENTÃO ele DEVE avisar que a versão estável ainda não saiu e que projetos com `require` não têm suporte. (RN-14, RN-15)
- CA-16: QUANDO se confere o autor do pacote ENTÃO ele DEVE ser só o nome do dono, sem e-mail. (RN-16)
- CA-13: QUANDO a wiki é aberta ENTÃO ela DEVE ter a página de instalação, com o mesmo conteúdo essencial do guia (instalar, versões exigidas, ordem dos estilos, Markdown opcional), e um link para ela no menu lateral. (RN-07)

## Critérios de sucesso

- Um projeto novo instala o pacote gerado, importa tudo, passa na checagem de tipos, renderiza no servidor e mostra as fontes e os dois temas.
- Qualquer mudança futura no conteúdo, no tamanho ou no guia faz um teste falhar até alguém atualizar o teste de propósito.
- Depois da publicação pelo dono, a instalação com `@next` repete a prova, e o commit publicado tem CI verde e a etiqueta `v1.1.0-rc.1`.

## Fora do escopo

- Publicar como `latest` e a versão final (RN-12).
- Linter (o projeto não tem linter nem formatador).
- Issues #40, #41 e #42 e o ícone `info`.
- Publicação automática pelo CI.
- Migração do portfólio para o kit.
- Suporte a projetos no formato antigo de módulos do Node (`require`): limitação registrada no guia (RN-15).
- Editar a issue #20: as correções vão na descrição do PR (decidido pela orchestrator pela instrução do usuário de seguir o recomendado, informado ao usuário).

## Desenho

### Estado atual (apurado no commit be20420)

- Pacote marcado como não publicável, versão `1.0.0`, descrição, palavras-chave e autor vazios, licença MIT, Node `^22.22.2 || >=24.15.0`.
- Pontos de entrada: a biblioteca, `./tokens.css`, `./fonts.css`, `./base.css`, `./components.css`, `./markdown` e `./markdown.css`. A biblioteca e o Markdown só têm a condição `import` (módulos modernos), sem `default` nem `require`. O `package.json` não é exportado. Não há `sideEffects`.
- Lista de arquivos publicados: `dist/index.js`, `dist/**/*.d.ts`, `dist/components.css`, `dist/tokens.css`, `dist/fonts.css`, `dist/base.css`, `dist/markdown.js`, `dist/markdown.css` e `fonts/`. Os estilos ficam dentro de `dist/`, não na raiz.
- Medição de `npm pack --dry-run --json` depois de `npm run build`: 72 arquivos, 228.987 bytes compactados e 324.299 bytes descompactados. Sem gerar antes, o relatório mostra só 12 arquivos e não serve como medida.
- A biblioteca é um único arquivo que importa `react`, `react-dom` e `react/jsx-runtime` de fora. O Markdown importa de fora os cinco pacotes opcionais. O estado de módulo das camadas (Modal, Lightbox e menus) é só uma lista vazia e um mapa, sem efeito ao importar.
- O teste de conteúdo do pacote afirma que ele é não publicável e que a versão é `1.0.0`. Mudar a versão é exigido pela RN-01 e é feito de forma explícita na T1. A afirmação de não publicável continua até o commit de publicação (T8), quando vira a exigência da etiqueta `next` (RN-05, RN-13).
- Não há README nem CHANGELOG na raiz. O npm inclui o README sozinho, mas não o CHANGELOG: ele precisa entrar na lista de arquivos.
- Já existe um utilitário de teste que renderiza componentes no servidor.

### Contratos

1. Contrato do guia de uso (fixado aqui e conferido pelo teste da T2; a página da wiki da T5 segue o mesmo roteiro). Seções de nível 2, nesta ordem: `Instalação`, `Requisitos`, `Estilos e ordem de importação`, `Tokens`, `Fontes`, `Componentes`, `Markdown opcional`, `Licenças`. A seção de estilos traz um bloco com as cinco importações nesta ordem exata: `@felipe-sant/ui-kit/tokens.css`, `@felipe-sant/ui-kit/fonts.css`, `@felipe-sant/ui-kit/base.css`, `@felipe-sant/ui-kit/components.css`, `@felipe-sant/ui-kit/markdown.css`. A seção diz que os essenciais são o de tokens, o de fontes e o de componentes; que o de base é opcional (estilos globais: sem ele, a página não herda a fonte e as cores do kit fora dos componentes); e que o de Markdown só vale com o módulo de Markdown. A ordem de importação não muda (RN-17). A seção de requisitos cita React 19, a versão mínima do Node do pacote e a falta de suporte a `require`. A seção de instalação avisa que esta é uma pré-versão e que a versão estável ainda não saiu. A seção de Markdown lista os cinco pacotes opcionais. A instalação mostra `npm install @felipe-sant/ui-kit@next`.
2. Contrato do histórico de mudanças: arquivo `CHANGELOG.md` com uma entrada de nível 2 que começa por `1.1.0-rc.1` e a data, listando o que a pré-versão traz.
3. Contrato do pacote: lista exata = a de hoje mais `README.md` e `CHANGELOG.md`; limite de tamanho descompactado de 400.000 bytes (medido 324.299 sem o guia e o histórico, cerca de 23% de folga para o guia, o histórico e pequenos ajustes). O dev mede de novo na T2 e registra o valor; se passar de 360.000 bytes com o guia e o histórico, para e relata antes de mexer no limite.
4. Contrato do projeto limpo (T3): pasta temporária fora do repositório, com `package.json` de módulos modernos (`"type": "module"`), instalando o arquivo gerado por `npm pack` mais `react`, `react-dom`, `@types/react`, `@types/react-dom`, `typescript` e `vite` nas versões do arquivo de travamento do repositório. Duas configurações de tipos: `module`/`moduleResolution` `nodenext` e `module` `esnext` com `moduleResolution` `bundler`. Um segundo cenário acrescenta os pacotes do Markdown.

### Como as partes se encaixam

- T1 e T2 mexem no manifesto e no teste de conteúdo; formam o pacote que a T3 instala.
- A T3 é a prova de quem instala e decide, com evidência, se a T4 precisa mudar `exports` ou `sideEffects`.
- A T5 vive em outro repositório (o clone da wiki) e só depende do contrato 1.
- A T8 prepara o commit de publicação, sem publicar. A T6 é do dono e a T7 confere a publicação feita por ele.

## Plano de execução

Um único dev (dev-devops, Caio), mais o dono na fase 4. Cada tarefa é um commit atômico no padrão `Build :rocket: [#20] ...` (ou `Docs :bulb: [#20] ...` para o guia, o histórico e a wiki). Não há linter nem formatador no projeto.

O pedido previa uma fase só de testes vermelhos e outra de implementação. Como o padrão de testes proíbe commit com teste quebrado, cada tarefa escreve o teste primeiro, vê ele falhar pelo motivo certo, implementa e só então commita. O "vermelho primeiro" fica registrado na evidência de cada tarefa.

- Fase 1: T1, depois T2 [P] e T5 [P]. T1 e T2 mexem no manifesto e no teste de conteúdo, por isso não rodam juntas; a T5 só depende da T1 e do contrato 1 e mexe em outro repositório.
  - Gate de fase: `npm run typecheck && npm run build && npm test && npm run catalog`.
- Fase 2 (sequencial): T3.
  - Gate de fase: `npm run typecheck && npm run build && npm test && npm run catalog`.
- Fase 3 (sequencial): T4, depois da evidência da T3, e então T8 (commit de publicação, sem publicar). Ao fim, o PR é aberto com as correções da issue na descrição e o CI (`verificacao`) precisa ficar verde.
  - Gate de fase: `npm run typecheck && npm run build && npm test && npm run catalog` e CI verde no PR.
- Fase 4 (dono, fora do dev, depois do merge): T6, publicação pelo dono a partir do commit da branch principal. Depois, T7 (dev-devops) confere a publicação.
  - Gate de fase: CI verde no commit publicado e evidência de CA-06 e CA-08.

O dev nunca roda a publicação de verdade (`npm publish` sem `--dry-run`), nunca faz login no npm e nunca guarda credencial; a publicação de verdade fica só com o usuário, na T6. `npm publish --dry-run` é permitido ao dev, ao revisor e ao QA como conferência local (sem login, sem credencial e sem gravar nada no registro). A checagem de tipos é rápida e fica no gate de cada tarefa. A worktree já tem `npm ci` feito.

## Tarefas

### T1 - Versão, descrição, palavras-chave, autor e dependências exigidas

- O quê: o manifesto passa a ter a versão `1.1.0-rc.1`, descrição, palavras-chave e autor, com teste que confere esses campos e que React e React DOM 19 são obrigatórios.
- Onde: `package.json` (campos `version`, `description`, `keywords`, `author`), `package-lock.json` (só a versão do pacote raiz) e `scripts/test/packageContents.test.ts`.
- Dev: dev-devops
- Depende de: nada
- Reaproveita: o teste de conteúdo atual e o laço que já confere os pacotes opcionais do Markdown.
- Atende: RN-01, RN-06, RN-10, RN-16; CA-09, CA-10, CA-12, CA-16
- Pronto quando:
  - O teste "mantém a versão atual" passa a conferir `1.1.0-rc.1`, com o nome ajustado. A mudança é exigida pela RN-01 e é explicada na mensagem do commit; não é ajuste para o teste passar.
  - O autor é só o nome do dono, sem e-mail nem site; a descrição e as palavras-chave são uma proposta do dev, a aprovar pela product-owner no PR.
  - Novos testes: descrição, palavras-chave (lista não vazia) e autor não vazios; autor sem e-mail (sem `@` nem `<`); `react` e `react-dom` em `peerDependencies` com `^19` e sem `optional` em `peerDependenciesMeta`.
  - O teste "fica marcado como privado" continua igual (RN-05).
  - Depois de `npm install --package-lock-only`, o arquivo de travamento muda só a versão do pacote raiz. Qualquer outra mudança: parar e relatar antes de commitar.
  - Gate verde.
- Teste: integração. Falha primeiro na versão e nos campos vazios; o teste de React obrigatório deve passar desde o início, porque a regra já é cumprida hoje (registrar isso).
- Gate: `npm run typecheck` e `node --test scripts/test/packageContents.test.ts`.
- Modelo: economico
- Status: feita (commit 6d8694e; vermelho antes em "está na pré-versão 1.1.0-rc.1" e "tem descrição, palavras-chave e autor")

### T2 - Guia de uso, histórico de mudanças, lista exata e tamanho [P]

- O quê: criar o guia de uso e o histórico de mudanças seguindo os contratos 1 e 2, incluí-los no pacote e conferir por teste a lista exata, o tamanho, as licenças e a ausência de credenciais.
- Onde: `README.md` e `CHANGELOG.md` (novos, na raiz), campo `files` de `package.json` (acrescenta `CHANGELOG.md`), `scripts/test/packageContents.test.ts` e um arquivo de teste novo para o guia e o histórico (por exemplo `scripts/test/packageDocs.test.ts`).
- Dev: dev-devops
- Depende de: T1
- Reaproveita: `buildAndListPackedFiles` e `listPackedFiles` do teste de conteúdo (o relatório JSON do `npm pack --dry-run` traz `unpackedSize`).
- Atende: RN-07, RN-08, RN-09, RN-11, RN-14, RN-15; CA-07, CA-11, CA-15
- Pronto quando:
  - A lista esperada no teste de conteúdo ganha `README.md` e `CHANGELOG.md`, e a falha mostra o que sobrou e o que faltou.
  - Teste novo: `unpackedSize` do relatório, depois de gerar o pacote, fica em até 400.000 bytes. O valor medido com o guia e o histórico é registrado na evidência.
  - Teste novo: o pacote leva `LICENSE` com o texto da licença MIT e as três licenças OFL em `fonts/licenses/`.
  - Teste novo: nenhum `.npmrc`, `.env` ou similar no pacote e nenhum `.npmrc` ou `.env` no controle de versão (`git ls-files`).
  - Teste do guia: o arquivo existe, tem as oito seções do contrato 1 nesta ordem, as cinco importações de estilo na ordem exata, quais estilos são essenciais e quais são opcionais (RN-17), a menção a React 19 e à versão mínima do Node igual à do manifesto, os cinco pacotes opcionais do Markdown, o comando de instalação com `@next`, o aviso de que a versão estável ainda não saiu e o aviso de que projetos com `require` não têm suporte.
  - Teste do histórico: o arquivo existe e tem a entrada `1.1.0-rc.1` igual à versão do manifesto.
  - O guia não traz credencial nem instrução de guardar credencial.
  - Gate verde.
- Teste: integração. Deve falhar primeiro porque o guia e o histórico não existem e a lista exata não os tem; depois de criados, o teste de ordem dos estilos deve falhar ao trocar duas importações de lugar (conferir uma vez à mão e não commitar a troca).
- Gate: `npm run typecheck` e `node --test scripts/test/packageContents.test.ts scripts/test/packageDocs.test.ts`.
- Modelo: padrao
- Status: feita (commit f6ffc58; vermelho antes na lista exata sem README.md e CHANGELOG.md e no teste do guia sem README; pacote com 74 arquivos e 328.044 bytes descompactados; medido de novo em 268f89f, depois dos ajustes do guia: 74 arquivos e 330.261 bytes descompactados)
- Ajustes do guia depois da revisão, todos em TDD com testes de conteúdo no teste do guia:
  - 8f87e92 (pedido da product-owner): estilos essenciais são tokens, fontes e componentes; o de base é opcional e o de Markdown só vale com o módulo; os botões de tema e de movimento não guardam a escolha, e o tema sem piscar pede um script próprio; aviso do TS2882 com a declaração de módulo para `*.css`.
  - 3d2d9e5 (pedido do QA): exemplo de uso com o botão de tema, conferido pela checagem de tipos no projeto limpo; onde ver as propriedades e link da wiki; aviso do Markdown sem os pacotes opcionais; `data-motion` com `reduced` e `full`; os tipos pedem `moduleResolution` `bundler` ou `nodenext`.
  - c2143b9 (pedido do QA): o TS2882 aparece em `nodenext` ou em `bundler` sem os tipos do Vite; sem o estilo de base, a página fora dos componentes não usa a fonte e as cores do kit.
  - 268f89f: autor sem e-mail e frase sobre a falta de suporte a `require`.
  - Gate atual: `npx tsc`, `npm test` (804 testes de Node e 900 de componentes) e `npm run catalog`, verdes; PR #54 em rascunho com a verificação `verificacao` verde.

### T3 - Prova do projeto limpo

- O quê: provar que um projeto novo, fora do repositório, instala o pacote gerado e usa estilos, fontes, tipos, renderização no servidor e Markdown opcional, de forma automática quando der.
- Onde: arquivo de teste novo em `scripts/test/` (por exemplo `consumerProject.test.ts`) e, se preciso, arquivos de apoio do projeto limpo em `scripts/test/fixtures/consumer/`. A pasta de trabalho é criada no diretório temporário do sistema e apagada ao fim.
- Dev: dev-devops
- Depende de: T2
- Reaproveita: `npm pack`; `react`, `react-dom`, `typescript` (7) e `vite` das devDependencies, já no cache do npm depois do `npm ci`; a ideia de `src/testing/renderOnServer.ts`.
- Atende: RN-09, RN-10; CA-01, CA-02, CA-03, CA-04, CA-05
- Pronto quando:
  - O projeto limpo segue o contrato 4 e instala o arquivo gerado com `npm install --offline` (ou `--prefer-offline`) a partir do cache, sem buscar nada fora do que o arquivo de travamento já fixou.
  - Cenário sem Markdown: a instalação não pede os pacotes opcionais; a checagem de tipos passa nas duas configurações com um arquivo que importa a biblioteca e usa alguns componentes; um script do Node importa a biblioteca sem navegador e renderiza componentes com `renderToString` sem erro; uma geração com `vite build` importa os cinco estilos na ordem do guia e a saída traz os arquivos de fonte e as regras do tema claro e do escuro.
  - Cenário com Markdown: depois de instalar os cinco pacotes opcionais, o módulo de Markdown renderiza um texto de exemplo no servidor e passa na checagem de tipos.
  - Se algum ponto de entrada não resolver (por exemplo, a configuração de empacotador ou o caminho dos tipos), o teste fica vermelho e a correção vai para a T4, não aqui.
  - Se não der para rodar sem rede ou se o tempo passar de 3 minutos, a prova vira manual: o dev registra na evidência os comandos, as saídas e o motivo, e o teste automático fica só com o que for determinístico. O CI tem limite de 15 minutos.
  - Nenhum pacote novo entra nas dependências do repositório. Se precisar, parar e seguir o roteiro de dependência nova do padrão de segurança.
  - Gate verde.
- Teste: integração. Deve falhar primeiro com um ponto de entrada de propósito inexistente (por exemplo, importar `@felipe-sant/ui-kit/nao-existe.css`) para provar que a prova detecta falha; a versão commitada importa só os pontos reais.
- Gate: `npm run typecheck` e `node --test scripts/test/consumerProject.test.ts`.
- Modelo: padrao
- Status: feita (commit caca02c; vermelho provado com um estilo inexistente; 8 testes em cerca de 15 s; achado: a checagem de tipos pura acusa TS2882 ao importar CSS, por isso os estilos são conferidos pelo `vite build`)

### T4 - Revisão dos pontos de entrada e de efeitos colaterais

- O quê: decidir, com a evidência da T3, se o manifesto precisa de `sideEffects` e de ajustes em `exports`, e aplicar só o que a evidência pedir.
- Onde: `package.json` (`sideEffects`, `exports`) e `scripts/test/packageContents.test.ts`.
- Dev: dev-devops
- Depende de: T3
- Reaproveita: a prova da T3.
- Atende: RN-09, RN-10; CA-02, CA-03, CA-04
- Pronto quando:
  - Efeitos colaterais: a evidência mostra que importar a biblioteca e o Markdown no Node, sem navegador, não executa nada além de declarar funções e constantes (inclusive o estado das camadas). Se `sideEffects` for declarado, os estilos ficam protegidos (`["*.css"]` ou equivalente), e a prova da T3 confirma que o `vite build` ainda leva os cinco estilos e as fontes. Se não for declarado, a evidência diz por quê.
  - Pontos de entrada: decidir, com a T3, se `exports` ganha `default` ao lado de `import` e se exporta `./package.json`. Só muda o que a prova mostrar necessário; suporte a `require` não entra (RN-15). Os testes que conferem `exports` são atualizados de forma explícita, com o motivo no commit.
  - A prova da T3 continua verde.
  - Gate verde.
- Teste: integração. Se houver mudança, o teste do manifesto falha primeiro com o valor novo esperado; se não houver, registrar "sem mudança" com a evidência.
- Gate: `npm run typecheck` e `node --test scripts/test/packageContents.test.ts scripts/test/consumerProject.test.ts`.
- Modelo: padrao
- Status: feita (commit 93c7d6c; `sideEffects` igual a `["*.css"]`, `exports` sem mudança; vermelho antes em "declara que só os estilos têm efeito colateral...")

### T5 - Página de instalação na wiki [P]

- O quê: criar a página de instalação na wiki e o link no menu lateral, seguindo o roteiro do contrato 1.
- Onde: clone da wiki em `/home/felipe/pessoal/ui-kit.wiki-clone`, página nova `Instalacao.md` e `_Sidebar.md`. Só commit local, sem enviar.
- Dev: dev-devops
- Depende de: T1 (para a versão e a linha do Node); só lê o contrato 1, não precisa esperar a T2.
- Reaproveita: o estilo das páginas atuais da wiki (por exemplo `Modulo-Markdown.md`).
- Atende: RN-07; CA-13
- Pronto quando:
  - A página traz instalar com `@next`, o aviso de que a versão estável ainda não saiu, requisitos (React 19, a versão mínima do Node e a falta de suporte a `require`), a ordem das cinco importações de estilo com os essenciais (tokens, fontes e componentes), o de base como opcional e o de Markdown só com o módulo (RN-17), o Markdown opcional e as licenças, sem credenciais.
  - O menu lateral tem o link para a página.
  - Commit local na wiki, no padrão `Docs :bulb: [#20] ...`, com só esses dois arquivos (`git show --stat HEAD`).
- Teste: nenhum (documentação em outro repositório).
- Gate: leitura da página e `git -C /home/felipe/pessoal/ui-kit.wiki-clone show --stat HEAD`.
- Modelo: economico
- Status: feita (commit local na wiki com `Instalacao.md` e `_Sidebar.md`, sem envio)

### T6 - Publicação pelo dono

- O quê: o dono publica a pré-versão com a etiqueta `next`, seguindo este passo a passo.
- Onde: conta do dono no npm, branch principal e etiqueta git.
- Dev: dono (nenhum agente executa esta tarefa)
- Depende de: T5, T8, merge do PR na branch principal e aprovação do usuário
- Reaproveita: o pacote e o commit de publicação preparados nas fases 1 a 3.
- Atende: RN-01 a RN-05, RN-11, RN-13, RN-14; CA-06, CA-08
- Pronto quando (passo a passo do dono):
  1. Conferir que a conta do npm tem a verificação em duas etapas ligada para publicação e entrar com ela (`npm login`).
  2. Conferir se o escopo `@felipe-sant` existe no npm e criá-lo se faltar.
  3. Na branch principal atualizada, no commit que veio da T8, conferir que o CI (`verificacao`) está verde.
  4. Gerar o pacote (`npm run build`) e rodar `npm publish --tag next`, sempre com `--tag next` explícito (o npm pede o código da verificação em duas etapas). O ensaio sem `--tag` mostra "latest" na mensagem, mas a publicação real aplica a etiqueta do `publishConfig`; o `--tag next` explícito evita depender disso.
  5. Rodar `npm view @felipe-sant/ui-kit dist-tags`. Se `latest` apontar para `1.1.0-rc.1`, rodar `npm dist-tag rm @felipe-sant/ui-kit latest` e conferir de novo.
  6. Criar a etiqueta git `v1.1.0-rc.1` nesse commit e enviá-la ao repositório remoto.
- Teste: nenhum (passo manual do dono).
- Gate: CI `verificacao` verde no commit publicado.
- Modelo: padrao
- Status: pendente

### T7 - Conferência da publicação

- O quê: conferir as etiquetas no npm e repetir a prova do projeto limpo instalando do npm com `@next`.
- Onde: pasta temporária fora do repositório; consultas ao npm só de leitura.
- Dev: dev-devops
- Depende de: T6
- Reaproveita: o roteiro da T3, trocando o arquivo gerado por `@felipe-sant/ui-kit@next`.
- Atende: RN-01, RN-14; CA-06, CA-08
- Pronto quando:
  - `npm view @felipe-sant/ui-kit dist-tags` e `npm dist-tag ls @felipe-sant/ui-kit` mostram `next` em `1.1.0-rc.1` e `latest` não aponta para a rc. Se apontar, o dev não corrige: avisa o dono para rodar o passo 5 da T6 e confere de novo depois.
  - A prova de CA-02 a CA-05 passa com o pacote do npm.
  - A etiqueta `v1.1.0-rc.1` existe no repositório remoto e aponta para um commit com CI verde.
  - Nenhum login nem credencial é usado.
- Teste: nenhum novo (prova manual com evidência).
- Gate: evidência registrada no relatório.
- Modelo: economico
- Status: pendente

### T8 - Commit de publicação, sem publicar

- O quê: preparar o commit que deixa o pacote publicável só com a etiqueta `next`, para o dono publicar depois do merge.
- Onde: `package.json` (tira `private`, acrescenta `publishConfig.tag`) e `scripts/test/packageContents.test.ts`.
- Dev: dev-devops
- Depende de: T4
- Reaproveita: o teste "fica marcado como privado" do teste de conteúdo, que é substituído.
- Atende: RN-02, RN-05, RN-13; CA-08, CA-14
- Pronto quando:
  - O teste "fica marcado como privado" é trocado por um que exige `publishConfig.tag` igual a `next` e a ausência de `private`. A troca é exigida pela RN-13 (decidido pela orchestrator pela instrução do usuário de seguir o recomendado, informado ao usuário) e é explicada na mensagem do commit; não é ajuste para o teste passar.
  - O manifesto não tem mais `private` e tem `publishConfig.tag` igual a `next`.
  - O arquivo de travamento não muda; se mudar, parar e relatar.
  - O dev não roda a publicação de verdade (`npm publish` sem `--dry-run`) e não faz login no npm; `npm publish --dry-run` é permitido ao dev, ao revisor e ao QA como conferência local (sem login, sem credencial e sem gravar nada no registro).
  - É o último commit do PR antes do merge, e o CI fica verde nele.
  - Gate verde.
- Teste: integração. Falha primeiro na exigência da etiqueta `next` e na ausência de `private`.
- Gate: `npm run typecheck` e `node --test scripts/test/packageContents.test.ts`.
- Modelo: economico
- Status: feita (commit 897dec0; vermelho antes em "não está marcado como privado", "publica só com a etiqueta next, nunca como latest" e "publica o pacote com escopo como público"; o `publishConfig` ficou com `tag` igual a `next` e `access` igual a `public`, e o teste foi reforçado em 113421a para exigir exatamente esses dois campos, com mutação de um `registry` a mais provada; gate verde com 805 testes de Node e 900 de componentes; pacote com 74 arquivos, mesma lista, e 330.310 bytes descompactados)

## Notas e riscos

- Gate em 113421a: `npx tsc`, `npm test` (805 testes de Node e 900 de componentes) e `npm run catalog`, todos verdes. Pacote com 74 arquivos e 330.310 bytes descompactados, dentro do limite de 400.000. Em 268f89f eram 804 testes de Node e 330.261 bytes.
- B1 (resolvido em 268f89f): o teste confere que o autor não tem `@`, `<` nem `>`; o vermelho foi provado por mutação.
- S1: a prova do projeto limpo com o Vite não cobre o caso de `sideEffects` igual a `false` (que afeta o webpack); quem protege os estilos contra descarte é o teste do manifesto, que exige `["*.css"]`.
- S2: o teste do guia passou a conferir, na seção Requisitos, a frase de que não há suporte a `require` (268f89f).
- S3: o teste do projeto limpo depende da rede do registro do npm quando o cache está frio no CI; o cache do npm do CI, guardado a partir do arquivo de travamento, reduz esse risco.

- Esclarecimento (decisão da orchestrator, 2026-12-17): as versões anteriores desta especificação proibiam o dev de rodar `npm publish` "nem com `--dry-run`". Foi um desvio de redação, não de intenção: a simulação é permitida ao dev, ao revisor e ao QA como conferência local, e a publicação de verdade continua só com o usuário, na T6 (RN-02).
- B5 (achado do revisor, resolvido em b0fe83f): a prova do projeto limpo gerava e empacotava a pasta `dist` da raiz enquanto o teste de conteúdo a gerava de novo ao mesmo tempo (o `node --test` roda os arquivos em paralelo), e podia empacotar arquivos de tipos vazios. A falha natural, um TS2306, foi vista uma única vez pelo revisor, em dc143c2, e nunca se repetiu sozinha. Correção: a prova copia `package.json`, `LICENSE`, `README.md`, `CHANGELOG.md` e `fonts/` para uma pasta temporária, gera o build nela (o script de build aceita a pasta de saída) e roda o `npm pack` ali, sem tocar na `dist` da raiz. Evidência sem provocar a falha: a prova antiga (b0fe83f~1) não falhou em 9 tentativas (6 rodadas dos dois arquivos juntos e 3 com o build refeito em laço); com a raiz sem `dist`, o teste antigo recriava a pasta e o novo não; em b0fe83f, a suíte inteira (`npm test`, com a concorrência padrão) rodou 10 vezes seguidas e passou as 10, com 805 testes de Node e 900 de componentes, sem falha, além da checagem de tipos e do catálogo verdes. Falha reproduzida de forma provocada: com o laço `while :; do : > dist/components/option/Option.d.ts; sleep 0.01; done` em segundo plano (esvazia esse arquivo de tipos da raiz a cada 10 ms) rodando junto com `node --test scripts/test/consumerProject.test.ts`, a prova antiga (b0fe83f~1) deu `# fail 3` com TS2306 ("Option.d.ts is not a module") e a nova (b0fe83f) deu `# pass 9`. A reprodução provocada foi feita depois de a correção estar escrita, por isso não houve vermelho antes dela. Ela não virou teste porque o laço escreveria na `dist` da raiz e atrapalharia os outros arquivos de teste que rodam em paralelo.

## Dúvidas

Nenhuma. As antigas PO-01 a PO-05 e U-01, incluída a nota da PO-02 sobre o CA-06, foram respondidas em 2026-12-17: decidido pela orchestrator pela instrução do usuário de seguir o recomendado, informado ao usuário (repassado pelo dev-devops). Decisões: commit de publicação preparado pelo dev, com a exigência da etiqueta `next` (RN-13); `latest` nunca na rc, e o dono remove a etiqueta se o npm a puser (RN-14); publicação a partir da branch principal depois do merge (RN-13); sem suporte a `require`, registrado no guia (RN-15); descrição e palavras-chave propostas pelo dev e aprovadas pela product-owner, autor só com o nome (RN-16); correções da issue na descrição do PR. A U-02 (escopo no npm e verificação em duas etapas) continua com o usuário, no passo a passo do dono (T6), assim como a própria publicação.
