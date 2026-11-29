# Preparar o kit para entregar componentes React

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/8-preparar-kit-componentes-react
> Criada em: 2026-11-29

## Objetivo

Hoje o kit só gera os tokens e o catálogo visual. Esta tarefa monta a base para que componentes React possam ser portados e publicados depois: o pacote passa a exigir React 19 de quem o instala, ganha um comando de build que entrega a biblioteca, os tipos e dois arquivos de estilo (tokens e componentes) para importar à parte, adota o prefixo `uk-` em todas as classes dos componentes e ganha um jeito de testar componentes React com verificação automática de acessibilidade. As decisões e o modo de uso ficam registrados na wiki.

Nenhum componente real é portado aqui. Um componente de exemplo, usado só nos testes, prova que a base funciona.

## Regras

- **RN-01** React 19 (`react` e `react-dom`) é exigido de quem instala o pacote e nunca vai dentro do que o pacote entrega. Fonte: issue #8 e usuário.
- **RN-02** Um único comando de build gera a biblioteca só em formato ESM, os tipos e os arquivos de estilo `tokens.css` e `components.css`. Fonte: issue #8 e usuário.
- **RN-03** Os estilos chegam ao consumidor como dois arquivos CSS importados à parte (tokens e componentes), sem CSS Modules e sem estilos embutidos no código. Fonte: usuário.
- **RN-04** Toda classe usada pelos componentes começa com `uk-`. Fonte: issue #8 e usuário.
- **RN-05** Nesta tarefa, o arquivo de estilos dos componentes traz só a base mínima e respeita o prefixo. A base mínima é apenas o ajuste de caixa (`box-sizing`) aplicado às classes `uk-`, sem classe raiz com fonte ou cor. Fonte: product-owner.
- **RN-13** Enquanto não há componentes, a biblioteca é um módulo válido sem nenhuma exportação: nem o componente de exemplo nem constantes. Fonte: product-owner.
- **RN-14** Os campos de entrada do pacote (principal, caminhos públicos e tipos) apontam para a biblioteca gerada pelo build. Fonte: usuário.
- **RN-06** Componentes React são testados em um DOM simulado (jsdom), com o Vitest e a verificação automática de acessibilidade do axe. A decisão entre DOM simulado e navegador real fica registrada na wiki. Fonte: issue #8 e usuário.
- **RN-07** Os testes que já existem continuam passando. A suíte fica dividida em duas: o executor nativo do Node roda os testes atuais e o Vitest roda os testes de componente, e um único comando roda as duas. Fonte: usuário.
- **RN-08** O componente de exemplo existe só para os testes e não é entregue no pacote. Fonte: product-owner.
- **RN-09** O build não pode apagar o que já foi gerado na pasta de saída por outros comandos (tokens e catálogo). Fonte: product-owner.
- **RN-10** Toda dependência nova passa pela conferência de dependência nova (mantida, sem aviso de segurança, compatível, vale o peso), com o resultado registrado nesta especificação. Pacote com problema grave só entra com a decisão do dono. Fonte: padrão de segurança do projeto.
- **RN-11** A decisão e o modo de uso ficam documentados na wiki. A wiki só é alterada depois da implementação, com aviso da orchestrator. Fonte: issue #8 e usuário.
- **RN-12** As fontes dentro do pacote são assunto da issue #4 e não mudam aqui. Fonte: usuário.
- **RN-15** Os tipos entregues apontam só para arquivos que o pacote entrega, nunca para arquivos de código-fonte. Como o TypeScript 7 não faz esse ajuste sozinho, o próprio build o faz, sem dependência nova. Fonte: decisão técnica da orchestrator a partir da prova da T1.

## Critérios de aceite

- **CA-01** QUANDO alguém olha as dependências declaradas do pacote ENTÃO o sistema DEVE exigir `react` e `react-dom` na faixa 19 como dependência de quem instala, e não como dependência própria do pacote. Cobre RN-01.
- **CA-02** QUANDO o build gera a biblioteca a partir de um código que usa React ENTÃO o React DEVE continuar vindo do projeto que instala o pacote, sem ser copiado para dentro do que o pacote entrega. Cobre RN-01.
- **CA-03** QUANDO o comando de build roda ENTÃO o sistema DEVE gerar, na pasta de saída, a biblioteca em formato ESM, os arquivos de tipos, o `tokens.css` e o `components.css`. Cobre RN-02 e RN-03.
- **CA-04** QUANDO o build termina ENTÃO a biblioteca gerada DEVE estar só em formato ESM, sem versão CommonJS. Cobre RN-02.
- **CA-05** QUANDO um projeto consumidor de teste importa o pacote a partir do que o build gerou ENTÃO a checagem de tipos desse consumidor DEVE passar, sem depender de nada que fica fora do pacote entregue. Cobre RN-02.
- **CA-06** QUANDO um consumidor quer os estilos ENTÃO ele DEVE conseguir importar `tokens.css` e `components.css` separadamente, pelos caminhos públicos do pacote. Cobre RN-03.
- **CA-07** QUANDO o arquivo de estilos entregue tem alguma classe sem o prefixo `uk-` ENTÃO a verificação automática DEVE falhar e dizer qual classe está errada. Cobre RN-04.
- **CA-08** QUANDO a verificação de prefixo lê um arquivo de estilo que tem valores de tamanho e endereços de fonte dentro das regras ENTÃO ela NÃO DEVE confundir esses valores com classes. Cobre RN-04.
- **CA-09** QUANDO a verificação de prefixo roda sobre os arquivos de estilo que o build entrega ENTÃO ela DEVE passar. Cobre RN-04 e RN-05.
- **CA-10** QUANDO o componente de exemplo é renderizado com um botão que tem nome ENTÃO o teste de acessibilidade DEVE passar sem violações. Cobre RN-06.
- **CA-11** QUANDO o componente de exemplo é renderizado com um botão sem nome ENTÃO o teste de acessibilidade DEVE acusar a violação (prova de que a verificação funciona). Cobre RN-06.
- **CA-12** QUANDO o comando de testes roda ENTÃO o executor nativo do Node DEVE rodar só os testes atuais e o Vitest DEVE rodar só os testes de componente, sem um pegar os arquivos do outro. Cobre RN-07.
- **CA-13** QUANDO qualquer uma das duas suítes falha ENTÃO o comando de testes DEVE terminar com falha, mesmo que a outra passe. Cobre RN-07.
- **CA-14** QUANDO a suíte completa roda ENTÃO os 59 testes atuais DEVEM continuar passando, junto com os novos. Cobre RN-07.
- **CA-15** QUANDO o build termina ENTÃO o componente de exemplo NÃO DEVE aparecer na biblioteca nem nos tipos gerados, e a biblioteca não exporta nada. Cobre RN-08 e RN-13.
- **CA-16** QUANDO a pasta de saída já tem o `tokens.css` e o catálogo gerados antes, e o build roda ENTÃO esses arquivos DEVEM continuar lá. Cobre RN-09.
- **CA-17** QUANDO a checagem de tipos do projeto roda ENTÃO ela DEVE passar, incluindo os arquivos de componente e de teste novos. Cobre RN-07.
- **CA-18** QUANDO a implementação termina e a orchestrator avisa ENTÃO a wiki DEVE registrar as decisões (ferramenta de build, formato, tipos, CSS, prefixo, React como dependência de pares, testes de componente com jsdom e as limitações dele) e explicar os comandos novos. Cobre RN-06 e RN-11.
- **CA-19** QUANDO uma dependência nova tem problema grave na conferência ENTÃO o trabalho DEVE parar e pedir a decisão do dono antes de instalar. Cobre RN-10.
- **CA-20** QUANDO o build gera os tipos de arquivos que se referenciam entre si ENTÃO os tipos entregues DEVEM apontar uns para os outros pelos nomes dos arquivos entregues, e a verificação automática DEVE falhar se sobrar alguma referência a arquivo de código-fonte. Cobre RN-15.

## Critérios de sucesso

- Um único comando gera tudo o que o pacote vai entregar, e a suíte e a checagem de tipos passam.
- O primeiro componente real pode ser portado com teste primeiro e acessibilidade verificada, sem decidir mais nada de ferramenta.
- A wiki deixa de listar build, formato, tipos, CSS, prefixo, React e acessibilidade nos componentes como decisões abertas.

## Fora do escopo

- Portar qualquer componente real: vem nas próximas issues, sobre esta base.
- Conteúdo de documentação em Markdown dentro do pacote.
- Publicar no npm e definir o processo de versão.
- Migrar o portfólio para consumir o pacote.
- Nome do pacote, `private`, `engines` e fontes no pacote: issue #4, de outro dev.
- Testes em navegador real: a decisão desta tarefa é jsdom; o que só um navegador verifica (contraste, foco visível na prática, leitor de tela) fica com QA e designer.

## Desenho

### Peças e contratos

| Peça | Papel | Contrato |
| --- | --- | --- |
| Dependências | React como dependência de pares e de desenvolvimento; Vite, Vitest, React Testing Library, tipos do React | `peerDependencies`: `react` e `react-dom` `^19`. Nada de React em `dependencies` |
| Convenção das suítes | Separa os dois executores pelo nome do arquivo | Testes de componente terminam em `.test.tsx` e só o Vitest os inclui. Testes atuais terminam em `.test.ts` e só o `node --test` os roda, com padrão explícito. `npm test` roda `test:node` e `test:components` encadeados com `&&`, e falha se qualquer um falhar |
| Componente de exemplo | Só de teste, fora da entrada pública | Pasta própria de apoio a testes (proposta: `src/testing/ExampleButton.tsx`), recebe o nome acessível do botão como propriedade opcional e usa classe com `uk-` |
| Entrada pública | O que a biblioteca exporta | `src/index.ts` com só `export {}`, sem exportar o exemplo nem constantes (RN-13) |
| Configuração do Vite | Build em modo biblioteca | Só `es`, entrada `src/index.ts`, `emptyOutDir: false`, externos `react`, `react-dom`, `react/jsx-runtime` (e `react-dom/client`, se usado). Exposta como função que aceita entrada e pasta de saída, para o teste reaproveitar |
| Tipos | `tsc` com configuração de build própria | `tsconfig.build.json` herda o principal, com `noEmit: false`, `declaration`, `emitDeclarationOnly` e só a entrada pública em `files`, sem testes nem apoio a testes. Depois do `tsc`, o script de build reescreve `.ts"`/`.tsx"` para `.js"` nos imports e exports relativos dos `.d.ts` (RN-15) |
| Estilos dos componentes | Base mínima com prefixo | `src/styles/components.css`, copiado para a saída como `components.css` |
| Verificação de prefixo | Varre só seletores, ignora valores das declarações | Função `findUnprefixedClasses(css: string): string[]`, que devolve as classes sem `uk-` |
| Comando de build | Orquestra tudo, com pasta de saída opcional (padrão `dist`) | `npm run build` chama um script em `scripts/` na ordem: tokens, biblioteca (Vite), tipos (`tsc`), cópia do `components.css`. Recebe a pasta de saída como argumento, como os comandos atuais |
| Caminhos públicos | `exports` e `types` do `package.json` | `"."` com `types` e `import` para a biblioteca; `"./tokens.css"`; `"./components.css"` |

### Saída esperada do build

```
dist/
  index.js
  index.d.ts
  tokens.css
  components.css
  catalog/
```

O `catalog/` só existe se o comando de catálogo foi rodado antes, e o build não o apaga.

### Riscos técnicos

- O Vitest, por padrão, também pega arquivos `.test.ts`: sem o filtro, ele tentaria rodar os testes do executor nativo.
- Os imports internos terminam em `.ts`. A prova da T1 mostrou que o `tsc` 7.0.2 não reescreve `./x.ts` para `./x.js` nos `.d.ts`, mesmo com `rewriteRelativeImportExtensions`. Sem ajuste, o consumidor quebraria. Decisão: o script de build faz a reescrita depois do `tsc`. Os apelidos `#src/*` não podem aparecer na entrada pública, porque a pasta `src` não vai no pacote.
- O TypeScript 7 é a versão nativa. A geração de tipos foi conferida na T1 e precisa da reescrita acima. `vite-plugin-dts` está descartado: depende da API em JavaScript do TypeScript e seria dependência nova.
- O jsdom não calcula layout: o axe não confere contraste nem tamanho de alvo nele. Isso fica registrado na wiki como limitação.
- Com a entrada pública vazia, o build sozinho não prova que o React fica de fora. Por isso o teste de build também compila o componente de exemplo, com a mesma configuração, em uma pasta temporária.

### Divergências da implementação

Relatadas pelo Dev Front na entrega da T5 e da T6:

- Não foi criado `vite.config.ts`. O Vite roda com a configuração em código de `createLibraryConfig`, com `configFile: false`. O `vitest.config.ts` serve só ao Vitest.
- A reescrita das extensões ficou em `src/build/rewriteDeclarationExtensions.ts`, com teste, em vez do nome proposto na T5.
- A entrada vazia gera um `index.js` de 0 bytes, sem aviso do build.

### Conferência de dependências novas (resultado final da T1, RN-10)

Consulta ao registro do npm em 2026-11-29. Node do projeto: 22.23.5. `npm audit` atual: 0 vulnerabilidades.

| Pacote | Versão | Requisitos | Observação |
| --- | --- | --- | --- |
| `vite` | 8.4.0 | Node `^20.19 \|\| >=22.12`; par opcional `@types/node` `>=22.12` | Compatível com o Node e o `@types/node` 22 do projeto |
| `vitest` | 5.1.2 | Node `^22.12 \|\| ^24 \|\| >=26`; pares `vite` 6 a 8, `jsdom` qualquer, `@types/node` `^22` | Compatível com `jsdom` 31 |
| `@testing-library/react` | 16.3.3 | pares `react`/`react-dom` 18 ou 19, `@types/react`/`@types/react-dom` 18 ou 19, `@testing-library/dom` 10 | Exige também `@testing-library/dom`. Adoção autorizada pelo usuário, sujeita ao roteiro de dependência nova |
| `@testing-library/dom` | 10.4.2 | | Par obrigatório do anterior |
| `react` | 19.3.1 | | |
| `react-dom` | 19.3.1 | par `react` `^19.3.1` | |
| `@types/react` | 19.3.3 | | |
| `@types/react-dom` | 19.3.0 | par `@types/react` `^19.3.0` | |
| `@vitejs/plugin-react` | 6.3.0 | par `vite` `^8` | Não usado: o Vite 8 transforma JSX sem ele |
| `vite-plugin-dts` | | | Não usado: tipos via `tsc`, com reescrita das extensões no build (RN-15) |

Nenhum depende do TypeScript como par, então não há conflito de faixa com o TypeScript 7.

Resultado final da T1, para todos os pacotes instalados (vite 8.4.0, vitest 5.1.2, @testing-library/react 16.3.3, @testing-library/dom 10.4.2, react e react-dom 19.3.1, @types/react 19.3.3, @types/react-dom 19.3.0):

- Nenhum marcado como obsoleto, e todos publicados entre agosto e novembro de 2026.
- `npm audit` com 0 vulnerabilidades.
- Nenhuma dependência de par sem atender.
- `node_modules` passou de 61 MB para 149 MB.
- `@vitejs/plugin-react` e `vite-plugin-dts` não foram usados.

### Correções pós-revisão

Commits feitos depois da primeira revisão, com o vermelho de cada um.

- `f2cb18b`, Fix: a reescrita das extensões `.ts` vale para todos os `.d.ts`, inclusive em subpastas, com teste de integração em pasta temporária. Resolve os 2 achados que bloqueavam na revisão. Vermelho: falharam "não deixa extensão .ts em nenhum dos tipos gerados" e "aponta os reexports relativos para .js".
- `e2c40e1`: teste de que a reescrita não mexe em especificadores que já terminam em `.js`. Teste de guarda, sem vermelho, porque a função já se comportava assim.
- `1f42bc5`: `findUnprefixedClasses` passa a tratar seletores de atributo `class`. Vermelho: falhou "acusa classes escritas como seletor de atributo sem o prefixo".
- `800a3d6`: o build resolve os caminhos por `import.meta.dirname`. Vermelho: com o build rodado fora da raiz, 9 testes de build falharam.
- `90bbbac`: tipo de retorno do `ExampleButton`. Só tipo, coberto pelo typecheck.

Suíte depois dessas correções: 89 testes `node:test` e 4 Vitest passando, typecheck ok.

Revisão: o reviewer-2 aprovou T1 a T6 e estas correções, sem achado que bloqueie.

### Integração com a issue #4

A PR #10 (issue #4) foi mesclada na `main`, e esta branch foi rebaseada sobre `origin/main`. A T7 foi feita depois do rebase.

Depois, por decisão do usuário, o histórico foi reescrito. A sincronização do `package-lock.json` foi juntada ao primeiro commit do trecho, para que cada commit fique instalável, e o `npm ci` foi provado em dois pontos do histórico. Todos os hashes citados nesta especificação são os de depois dessa reescrita.

### Sugestões do reviewer-2 tratadas

- `d8c773c`, Fix: `resolveOutputFolder` resolve a pasta `dist` padrão a partir do projeto. Vermelho: `ERR_MODULE_NOT_FOUND`. O teste "sem caminho absoluto no index.js" já passava, como guarda: o `index.js` hoje sai vazio.
- `82bed44`, Test: `findUnprefixedClasses.test.ts` usa `import.meta.dirname`. Vermelho: `ENOENT` ao rodar de `/tmp`.

Suíte depois dessas sugestões: 98 testes `node:test` e 4 Vitest passando.

### Bloqueio do reviewer-2 depois do rebase

- Achado: o `index.js` gerado com o build rodado fora da raiz trazia um caminho absoluto da máquina.
- `0468f2b`, Fix: "Evita caminho absoluto da máquina na biblioteca gerada fora da raiz". Vermelho provado em `buildLibrary.test.ts`: falhou a expressão que exige que o `index.js` não traga o caminho do projeto, nem o da pasta de execução, nem `../`.
- O teste antigo "não deixa caminho absoluto", em `build.test.ts`, foi removido e trocado por esse teste melhor. Era um falso guarda: só passava porque o bundle saía vazio.

Suíte depois desse bloqueio: 99 testes `node:test` e 4 Vitest passando. O reviewer-2 aprovou a #8 em `0468f2b`.

### Sugestão forte do reviewer-2 depois da aprovação

- Achado: voltar o build a chamar o Vite direto, sem passar por `buildLibrary`, não fazia nenhum teste falhar.
- `863c250`, Refactor: o corpo do build passa para `src/build/buildPackage.ts`, e `scripts/build.ts` só chama essa função. O teste `buildPackage.test.ts` gera o `ExampleButton` a partir de outra pasta.
- Vermelho provado: com `buildPackage` chamando o Vite direto, sem `buildLibrary`, falhou "não deixa caminho absoluto...".
- O reviewer-2 reconferiu `863c250` e manteve a aprovação, sem achado em aberto.

### Sugestão adiada

- O parâmetro `entry` do `buildPackage` só vale para o JavaScript. Os tipos continuam vindo do `tsconfig.build.json`, que está fixo em `src/index.ts`.
- Adiada por decisão do usuário para o primeiro componente.

Suíte final: 101 testes `node:test` e 4 Vitest passando, typecheck ok.

## Plano de execução

Typecheck: medido em 0,17 s, não é lento. Fica no gate de cada tarefa.
Formatador e linter: o projeto não tem nenhum dos dois hoje. O item de formatação e lint do gate fica como "não se aplica".
Linha de base: `npm test` com 59 testes passando, 0 falhas.

- **Fase 1 (sequencial):** T1
  - Gate de fase: `npm run typecheck` e `npm test` (59 passando).
- **Fase 2 (sequencial):** T2
  - Gate de fase: `npm run typecheck` e `npm test` (as duas suítes rodando, cada uma só com os seus arquivos).
- **Fase 3 (paralelo):** T3 [P], T4 [P], T5 [P]
  - Só a T5 mexe no `package.json` nesta fase.
  - Gate de fase: `npm run build`, `npm test` e `npm run typecheck`.
- **Fase 4 (sequencial):** T6
  - Gate de fase: `npm run build`, `npm test` e `npm run typecheck`. Depois, revisão.
- **Fase 5 (rebase sobre `origin/main`, com a PR #10 da issue #4 já mesclada):** T7
  - Gate de fase: `npm run build`, `npm test`, `npm run typecheck` e `npm pack --dry-run` conferindo a lista de arquivos.
- **Fase 6 (wiki, só depois do aviso da orchestrator):** T8 [P], T9 [P]
  - Commit local no repositório da wiki, sem push.
  - Gate de fase: releitura das duas páginas e conferência dos links internos.

## Tarefas

### T1 Conferir e instalar as dependências novas

- **O quê:** conferir cada dependência nova pelo roteiro de dependência nova, registrar o resultado e instalá-las, com React como dependência de pares.
- **Onde:** `package.json` (`peerDependencies`, `devDependencies`), `package-lock.json`.
- **Dev:** dev-frontend.
- **Depende de:** nada.
- **Reaproveita:** a conferência prévia da seção Desenho.
- **Atende:** RN-01, RN-10, CA-01, CA-19.
- **Pronto quando:**
  - `npm view` confirma, para cada pacote, versão recente e nenhum aviso de obsoleto: `vite`, `vitest`, `@testing-library/react`, `@testing-library/dom`, `react`, `react-dom`, `@types/react`, `@types/react-dom`.
  - `@vitejs/plugin-react` só entra se um arquivo `.tsx` de prova não compilar com o Vite sem ele. A evidência fica no relatório.
  - O `npm install` termina sem aviso de par não atendido, e o `npm audit` mostra 0 vulnerabilidades.
  - Uma prova descartável confirma que o `tsc` 7 gera `.d.ts` a partir de `.ts`/`.tsx` com `noEmit: false`, `emitDeclarationOnly` e `rewriteRelativeImportExtensions`. A entrada da prova reexporta um arquivo vizinho importado como `./x.ts`, e o `.d.ts` gerado precisa apontar para `./x.js`. Se o `tsc` 7 não reescrever a extensão nos tipos, parar e relatar à orchestrator. A prova não é commitada.
  - O tamanho do `node_modules` antes e depois e o resultado de cada pacote vão no relatório para a orchestrator, que pede o registro nesta especificação.
  - `peerDependencies` com `react` e `react-dom` em `^19`. Os dois também nas `devDependencies`. Nada em `dependencies`.
  - Se algum pacote tiver problema grave, parar antes de instalar e pedir a decisão do dono.
  - Commit: `Build :rocket: [#8] Adiciona React como dependência de pares e as ferramentas de build e de teste`.
- **Teste:** nenhum novo. A suíte atual continua com 59 passando.
- **Gate:** `npm run typecheck`, `npm test`, `npm audit`. Formatação e lint não se aplicam (o projeto não tem).
- **Modelo:** padrao.
- **Status:** feita (commit 8a3ea15). React `^19` em `peerDependencies` e `devDependencies`; vite 8.4.0, vitest 5.1.2, @testing-library/react 16.3.3, @testing-library/dom 10.4.2, react e react-dom 19.3.1, tipos do React 19; `npm audit` com 0 vulnerabilidades; `node_modules` de 61 para 149 MB; a prova mostrou que o `tsc` 7.0.2 não reescreve a extensão nos `.d.ts` (ver RN-15); typecheck ok e 59 testes passando.

### T2 Separar as duas suítes e criar o componente de exemplo

- **O quê:** fixar a convenção dos dois executores, configurar o Vitest com jsdom e criar o componente de exemplo, só de teste, com um primeiro teste de renderização.
- **Onde:** `package.json` (`scripts`: `test`, `test:node`, `test:components`), `vitest.config.ts` próprio (o Vitest o prefere ao `vite.config.ts`, que é só da T5), `tsconfig.json` (`jsx: "react-jsx"`, `include` com os arquivos de configuração), componente de exemplo (proposta: `src/testing/ExampleButton.tsx`) e o teste dele em `.test.tsx`.
- **Dev:** dev-frontend.
- **Depende de:** T1.
- **Reaproveita:** o padrão de nomes de teste em português e a pasta `test/` ao lado do código.
- **Atende:** RN-06, RN-07, RN-08, CA-12, CA-13, CA-14, CA-17.
- **Pronto quando:**
  - O Vitest inclui só `**/*.test.tsx` e roda no ambiente jsdom.
  - O `test:node` roda o `node --test` com padrão explícito, só para os `.test.ts` de `src` e `scripts`.
  - `npm test` roda as duas suítes com `&&` e falha se qualquer uma falhar, comprovado ao quebrar de propósito um teste de cada suíte (sem commitar a quebra).
  - O componente de exemplo usa classe com `uk-` e aceita o nome acessível do botão como propriedade opcional.
  - O teste "renderiza o botão do componente de exemplo" passa.
  - Os 59 testes atuais continuam passando, e o `npm run typecheck` aceita os arquivos `.tsx`.
  - Commit: `Test :test_tube: [#8] Separa as suítes do Node e do Vitest e adiciona o componente de exemplo`.
- **Teste:** unitário (Vitest). O teste de renderização deve falhar primeiro, com o componente ainda inexistente.
- **Gate:** `npm run typecheck`, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 9936357). `npm test` roda `test:node` e `test:components` com `&&`; `vitest.config.ts` e `ExampleButton`; vermelho inicial "Failed to resolve import ../ExampleButton.tsx"; quebra proposital em cada suíte faz o `npm test` falhar.

### T3 [P] Verificar a acessibilidade de componentes com o axe

- **O quê:** criar o apoio de teste que roda o axe sobre um componente renderizado e provar que ele passa para botão com nome e acusa botão sem nome.
- **Onde:** apoio a testes (proposta: `src/testing/`, um arquivo para a função que roda o axe) e um teste `.test.tsx` do componente de exemplo.
- **Dev:** dev-frontend.
- **Depende de:** T2.
- **Reaproveita:** o `axe-core` já instalado e a forma como o teste do catálogo usa o axe.
- **Atende:** RN-06, CA-10, CA-11.
- **Pronto quando:**
  - O teste "não tem violações de acessibilidade quando o botão tem nome" passa.
  - O teste "acusa violação de acessibilidade quando o botão não tem nome" confere que a violação `button-name` aparece.
  - A limitação do jsdom (sem contraste, sem layout) vai no relatório, para a wiki.
  - Não mexe em `package.json`.
  - Commit: `Test :test_tube: [#8] Adiciona a verificação de acessibilidade com axe nos testes de componente`.
- **Teste:** unitário (Vitest). O teste do botão sem nome deve falhar primeiro, antes de existir a função que roda o axe.
- **Gate:** `npm run typecheck`, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit be430e4). `runAxe` e dois testes: botão com nome passa, botão sem nome acusa `button-name`; vermelho inicial "Failed to resolve import ../runAxe.ts".

### T4 [P] Criar o CSS base dos componentes e a verificação de prefixo

- **O quê:** criar o `components.css` com a base mínima e a função que acusa classes sem `uk-`, com teste.
- **Onde:** `src/styles/components.css`, `src/styles/findUnprefixedClasses.ts`, `src/styles/test/findUnprefixedClasses.test.ts`.
- **Dev:** dev-frontend.
- **Depende de:** T2.
- **Reaproveita:** o padrão de testes `node:test` atual.
- **Atende:** RN-04, RN-05, CA-07, CA-08.
- **Pronto quando:**
  - A função devolve as classes sem prefixo de um CSS com seletores mistos.
  - A função devolve lista vazia para CSS vazio e para CSS só com `uk-`.
  - Valores como `.5rem`, `0.875rem` e `url(fonts/x.woff2)` dentro de declarações não são acusados.
  - Seletores compostos, pseudo-classes, `@media` e vários seletores separados por vírgula são lidos.
  - O teste "o components.css só usa classes com o prefixo uk-" passa sobre o arquivo de origem.
  - A prova de mutação é feita: tirar o prefixo de uma classe faz o teste falhar (sem commitar a quebra).
  - O `components.css` traz só a regra de `box-sizing` aplicada às classes `uk-`, sem classe raiz com fonte ou cor (RN-05).
  - Não mexe em `package.json`.
  - Commit: `Feat :sparkles: [#8] Adiciona o CSS base dos componentes e a verificação do prefixo uk-`.
- **Teste:** unitário (`node:test`). O teste que acusa uma classe sem prefixo deve falhar primeiro.
- **Gate:** `npm run typecheck`, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit c5f5810). `components.css` só com `box-sizing` nas classes `uk-`; `findUnprefixedClasses` com 10 testes; mutação com `.bad` no CSS faz o teste falhar.

### T5 [P] Gerar a biblioteca e os tipos com o comando de build

- **O quê:** configurar o Vite em modo biblioteca, a geração de tipos pelo `tsc` com a reescrita das extensões nos `.d.ts`, e o comando `npm run build`, que gera tokens, biblioteca e tipos sem apagar a pasta de saída.
- **Onde:** `vite.config.ts`, `tsconfig.build.json` (com `noEmit: false`, porque o principal tem `noEmit: true`), `src/index.ts`, script de build em `scripts/` e o teste dele em `scripts/test/`, função de reescrita das extensões (proposta: `src/build/rewriteDeclarationImportExtensions.ts`, com teste em `src/build/test/`), e `package.json` (só o script `build`).
- **Dev:** dev-frontend.
- **Depende de:** T2.
- **Reaproveita:** o `buildTokensCss` e o padrão dos comandos atuais (pasta de saída opcional por argumento, teste em pasta temporária).
- **Atende:** RN-01, RN-02, RN-08, RN-09, RN-13, RN-15, CA-02, CA-03 (parte de biblioteca, tipos e tokens), CA-04, CA-15, CA-16, CA-20.
- **Pronto quando:**
  - Com uma pasta temporária, o build gera `index.js` em ESM, `index.d.ts` e `tokens.css`.
  - Não há saída CommonJS.
  - Um `tokens.css` e um `catalog/index.html` colocados antes na pasta continuam lá depois do build.
  - Compilado com a mesma configuração em outra pasta temporária, o componente de exemplo gera saída que importa `react/jsx-runtime` de fora e não traz código do React.
  - Nem a biblioteca nem os tipos gerados citam o componente de exemplo.
  - Os externos incluem `react`, `react-dom` e `react/jsx-runtime`.
  - Depois do `tsc`, o build reescreve `.ts"` e `.tsx"` para `.js"` só nos especificadores relativos (`./` e `../`) de `import`, `export ... from` e `import("...")` dos `.d.ts`. Pacotes externos e especificadores que já terminam em `.js` ficam como estão. Sem dependência nova.
  - Teste unitário da reescrita, com textos de `.d.ts`: reescreve `./x.ts` e `../y.tsx` para `.js`; não mexe em `react` nem em `./z.js`; devolve igual um texto sem imports.
  - O teste do build falha se sobrar `.ts"` ou `.tsx"` em qualquer `.d.ts` gerado.
  - Como a entrada pública está vazia, o teste do build também gera os tipos de um conjunto de prova com reexportação relativa (`./x.ts`), em pasta temporária, e confere que o resultado aponta para `./x.js`.
  - Commit: `Build :rocket: [#8] Adiciona o build da biblioteca ESM com os tipos gerados pelo tsc`.
- **Teste:** integração (`node:test`, rodando o comando de verdade). O teste que confere os arquivos gerados deve falhar primeiro. Mais um unitário (`node:test`) da reescrita, que deve falhar primeiro com `./x.ts` ainda sem reescrita.
- **Gate:** `npm run typecheck`, o teste do build, o teste da reescrita, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 43622dc). `scripts/build.ts` gera tokens, biblioteca ESM pelo Vite com `emptyOutDir: false`, tipos pelo `tsc` e reescreve `.ts` para `.js` nos `.d.ts`; `src/index.ts` com `export {}`; `tsconfig.build.json`; mutação com a lista de externos vazia faz falhar o teste de React fora do pacote. Divergências registradas no Desenho.

### T6 Entregar o components.css e expor os caminhos públicos

- **O quê:** o build passa a copiar o `components.css`, a verificação de prefixo roda sobre os estilos entregues, e o `package.json` expõe a biblioteca, os tipos e os dois CSS por caminhos públicos, provado por um consumidor de teste.
- **Onde:** script de build e o teste dele, `package.json` (`main`, `exports`, `types`) e um consumidor de teste em pasta temporária criado pelo próprio teste.
- **Dev:** dev-frontend.
- **Depende de:** T4, T5.
- **Reaproveita:** `findUnprefixedClasses` (T4) e o script de build (T5).
- **Atende:** RN-02, RN-03, RN-04, RN-14, CA-03, CA-05, CA-06, CA-09.
- **Pronto quando:**
  - O build gera também `components.css`.
  - A verificação de prefixo passa sobre o `tokens.css` e o `components.css` gerados.
  - `exports` tem `"."` (`types` e `import`), `"./tokens.css"` e `"./components.css"`, e `types` aponta para os tipos gerados.
  - Um consumidor de teste importa o pacote e os dois CSS pelos caminhos públicos, a partir da saída do build, e passa na checagem de tipos.
  - Os `.d.ts` gerados não têm `.ts` nos imports nem `#src`.
  - `main` aponta para a biblioteca gerada, como `exports` e `types` (RN-14).
  - Commit: `Feat :sparkles: [#8] Entrega o components.css e expõe a biblioteca, os tipos e os estilos no pacote`.
- **Teste:** integração (`node:test`). O teste "o build entrega o components.css" deve falhar primeiro.
- **Gate:** `npm run typecheck`, o teste do build, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 416b2ee). O build copia o `components.css`; `main`, `types` e `exports` apontam para `./dist/...`; o consumidor de teste confere os CSS e os tipos; vermelho inicial com 5 testes. Gate de fase: build, `npm test` (83 `node:test` e 4 Vitest) e typecheck passando.

### T7 Incluir as saídas novas na lista de arquivos do pacote

- **O quê:** depois do rebase sobre a `main` com a issue #4, acrescentar a biblioteca, os tipos e o `components.css` ao `files` do pacote e mudar a regra da lista do pacote da #4.
- **Onde:** `package.json` (`files`), `package-lock.json` e o teste de conteúdo do pacote da #4 (`scripts/test/packageContents.test.ts`).
- **Dev:** dev-frontend.
- **Depende de:** T6 e o rebase desta branch sobre a `main`, com a PR #10 (issue #4) mesclada.
- **Reaproveita:** o `files` e o teste de conteúdo do pacote criados na issue #4.
- **Atende:** RN-02, RN-03, CA-03, CA-06.
- **Pronto quando:**
  - `npm pack --dry-run`, depois do build, lista `index.js`, `index.d.ts`, `tokens.css` e `components.css`.
  - O pacote não traz componente de exemplo, testes nem catálogo.
  - Os campos da issue #4 (`name`, `private`, `engines`) ficam como estão.
  - Mudança de regra da lista do pacote da #4: o pacote passa a publicar também a biblioteca, os tipos e o `components.css`, por decisão da #8. O teste de conteúdo do pacote passa a gerar a saída com o build completo, e não só com o comando de tokens.
  - Commit: `Build :rocket: [#8] Inclui a biblioteca, os tipos e o components.css na lista de arquivos do pacote`.
- **Teste:** integração (`node:test`), alterando o teste de conteúdo do pacote da #4 pela mudança de regra acima. A nova lista esperada deve falhar primeiro.
- **Gate:** `npm run typecheck`, `npm run build`, `npm test`, `npm pack --dry-run`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit e441c77; a sincronização do `package-lock.json` com a base atualizada foi juntada ao primeiro commit do trecho na reescrita do histórico). `files` = `dist/index.js`, `dist/index.d.ts`, `dist/components.css`, `dist/tokens.css` e `fonts/`, sem `dist/` inteiro, com o catálogo fora. O teste de conteúdo do pacote roda `scripts/build.ts` em vez de só os tokens. Vermelho: "publica a licença, a biblioteca, ..." falhou, faltando `dist/components.css`, `dist/index.d.ts` e `dist/index.js`. Depois: 95 testes `node:test` e 4 Vitest passando, typecheck limpo.

### T8 [P] Registrar as decisões no roadmap da wiki

- **O quê:** mover para "Decisões tomadas" as decisões desta issue e atualizar o "Estado atual".
- **Onde:** repositório da wiki, `Roadmap-do-pacote-npm.md`.
- **Dev:** dev-doc.
- **Depende de:** T6 e o aviso da orchestrator.
- **Reaproveita:** a tabela de decisões existente.
- **Atende:** RN-06, RN-11, CA-18.
- **Pronto quando:**
  - Novas linhas em "Decisões tomadas", com `#8`, para: React `^19` como dependência de pares; CSS em dois arquivos importados à parte; prefixo `uk-`; Vite em modo biblioteca; só ESM; tipos pelo `tsc`; testes de componente com Vitest, jsdom e axe, e o motivo de não usar navegador real.
  - As linhas "Linguagem" e "Testes" passam a citar o build da biblioteca e as duas suítes.
  - Os itens correspondentes saem de "Decisões abertas", e "Fontes no pacote" fica como está (issue #4).
  - Commit local, sem push: `Docs :bulb: [#8] Registra as decisões de build, CSS, prefixo e testes de componente`.
- **Teste:** nenhum.
- **Gate:** releitura da página e conferência dos links.
- **Modelo:** economico.
- **Status:** feita (commit local 76ca26e no repositório da wiki, mais o commit local de ajustes eed54d5, os dois sem push). Registra as decisões da #8 no roadmap.

### T9 [P] Documentar o modo de uso na página de desenvolvimento da wiki

- **O quê:** atualizar comandos, estrutura, testes, a regra de TypeScript sem compilar e a tabela de dependências.
- **Onde:** repositório da wiki, `Desenvolvimento.md`.
- **Dev:** dev-doc.
- **Depende de:** T6 e o aviso da orchestrator.
- **Reaproveita:** as seções existentes.
- **Atende:** RN-06, RN-07, RN-11, CA-18.
- **Pronto quando:**
  - A tabela de comandos traz `npm run build`, `test:node` e `test:components`.
  - A estrutura traz `src/styles/`, a pasta de apoio a testes e a entrada pública.
  - "TypeScript sem compilar" explica que scripts e testes atuais seguem rodando direto no Node, e que a biblioteca é empacotada pelo Vite com tipos pelo `tsc`.
  - "Testes" explica as duas suítes, a convenção `.test.tsx`, o axe nos componentes e a limitação do jsdom.
  - Há um trecho de uso para o consumidor: importar o pacote e os dois CSS.
  - A tabela de dependências traz cada pacote novo e o motivo, e diz que React é dependência de pares.
  - Commit local, sem push: `Docs :bulb: [#8] Documenta o build da biblioteca e os testes de componente`.
- **Teste:** nenhum.
- **Gate:** releitura da página e conferência dos links.
- **Modelo:** economico.
- **Status:** feita (commit local 76ca26e no repositório da wiki, mais o commit local de ajustes eed54d5, os dois sem push). Documenta o build da biblioteca e os testes de componente.

## Dúvidas

Nenhuma em aberto. Respostas registradas:

- **Entrada pública (product-owner):** `src/index.ts` exporta só `export {}`, como módulo válido, sem o componente de exemplo nem constantes. Ver RN-13.
- **Base mínima do `components.css` (product-owner):** só `box-sizing` nas classes `uk-`, sem classe raiz com fonte e cor. Ver RN-05.
- **Campo `main` (usuário):** autorizado. `main`, `exports` e `types` apontam para a biblioteca gerada. Ver RN-14 e T6.
- **React Testing Library (usuário):** `@testing-library/react` com `@testing-library/dom` autorizados, passando pelo roteiro de dependência nova na T1.
