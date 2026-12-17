# Verificação automática (CI) a cada pull request

> Status: em-andamento
> Tipo: funcionalidade
> Tamanho: media
> Branch: ci/46-integracao-continua
> Criada em: 2026-12-17

Issue: #46

## Objetivo

Hoje nada confere sozinho se uma mudança quebra o projeto: a checagem de tipos, os testes, a geração do pacote e do catálogo só rodam quando alguém lembra de rodar na própria máquina. Esta tarefa cria uma verificação automática no GitHub que roda em todo pull request e a cada envio na branch principal, mostra no pull request se passou ou falhou e, depois que o dono ligar a exigência no repositório, impede a mesclagem de uma mudança que falhou. O usuário decidiu que ela entra antes da primeira versão candidata (rc.1).

## Regras

- RN-01: A verificação roda em todo pull request aberto ou atualizado e a cada envio na branch principal. (issue #46)
- RN-02: A verificação roda sempre, qualquer que seja o arquivo alterado, para que um pull request nunca fique esperando por uma verificação que não vai acontecer. (issue #46, derivada do bloqueio da RN-07)
- RN-03: A verificação confere, nesta ordem: a checagem de tipos, a geração do pacote, os testes de lógica, os testes de componentes e a geração do catálogo. Se qualquer uma falhar, a verificação inteira falha. (issue #46)
- RN-04: As dependências são instaladas exatamente como estão no arquivo de travamento de versões, sem atualizar nada. Se o arquivo de travamento não bater com a lista de dependências, a verificação falha. (issue #46)
- RN-05: A verificação não usa segredos, só lê o repositório e não ganha permissões extras ao rodar código vindo de um pull request. (issue #46; padrão de segurança)
- RN-06: A verificação usa a mesma linha do Node do desenvolvimento (Node 22, em versão que atende ao mínimo de 22.22.2 declarado no pacote). (wiki, página Desenvolvimento; package.json)
- RN-07: Uma verificação que falhou bloqueia a mesclagem do pull request. O bloqueio só passa a valer depois que o dono do repositório marcar a verificação como obrigatória na regra de proteção da branch principal, o que só é possível depois que ela rodar ao menos uma vez. (issue #46; configuração do repositório é do dono)
- RN-08: A verificação termina em poucos minutos. Quando um pull request recebe um envio novo, a verificação anterior do mesmo pull request, já desatualizada, é cancelada. Na branch principal nenhuma verificação é cancelada, para que todo envio nela tenha resultado. (issue #46)
- RN-09: As peças de terceiros usadas pela verificação ficam presas a uma versão exata e são conferidas antes de entrar (bem mantidas, sem aviso de segurança aberto, compatíveis com o ambiente). (padrão de segurança, roteiro de dependência nova)
- RN-10: A verificação tem um nome fixo e único, porque é por esse nome que o dono a marca como obrigatória. Trocar o nome depois desliga a exigência até o dono marcá-la de novo. (issue #46)
- RN-11: Checagem de estilo de código (lint e formatador) fica de fora enquanto o projeto não tiver uma; entra quando o dono decidir. (issue #46)
- RN-12: A verificação fica documentada na wiki: o que roda, quando, como repetir na própria máquina, como ver uma falha, o que fica de fora e como o dono liga o bloqueio. (issue #46)

## Critérios de aceite

- CA-01: QUANDO um pull request é aberto ou recebe um envio novo ENTÃO o sistema DEVE rodar a verificação e mostrar o resultado no próprio pull request, com o nome fixo da verificação. (RN-01, RN-10)
- CA-02: QUANDO alguém envia uma mudança direto para a branch principal (inclusive a mesclagem de um pull request) ENTÃO o sistema DEVE rodar a verificação nesse envio. (RN-01)
- CA-03: QUANDO um pull request muda só documentação ou arquivos que não são código ENTÃO a verificação DEVE rodar do mesmo jeito. (RN-02)
- CA-04: QUANDO todas as conferências passam ENTÃO a verificação DEVE terminar como aprovada, mostrando que rodou a checagem de tipos, a geração do pacote, os testes de lógica, os testes de componentes e a geração do catálogo. (RN-03)
- CA-05: QUANDO a checagem de tipos falha (por exemplo, um pull request de teste com um erro de tipo de propósito) ENTÃO a verificação DEVE terminar como reprovada e o registro dela DEVE mostrar o erro. (RN-03)
- CA-06: QUANDO o arquivo de travamento de versões não bate com a lista de dependências do pacote ENTÃO a verificação DEVE falhar na instalação, sem atualizar nada. (RN-04)
- CA-07: QUANDO se lê o registro de uma execução ENTÃO ele DEVE mostrar uma versão do Node da linha 22 igual ou maior que 22.22.2. (RN-06)
- CA-08: QUANDO se confere a configuração da verificação ENTÃO ela NÃO DEVE usar nenhum segredo, DEVE ter só permissão de leitura do repositório e NÃO DEVE usar o modo que roda código de pull request com permissões do repositório. (RN-05)
- CA-09: QUANDO um pull request recebe dois envios seguidos e a verificação do primeiro ainda está rodando ENTÃO a do primeiro DEVE ser cancelada e só a do segundo DEVE seguir. (RN-08)
- CA-10: QUANDO dois envios seguidos chegam à branch principal ENTÃO as duas verificações DEVEM rodar até o fim. (RN-08) Conferência pendente até o primeiro envio à branch principal depois da mesclagem.
- CA-11: QUANDO a verificação roda num pull request comum ENTÃO ela DEVE terminar em até 5 minutos e nunca passar do limite de tempo configurado (15 minutos), sendo interrompida como reprovada se passar. (RN-08)
- CA-12: QUANDO se confere a configuração da verificação ENTÃO cada peça de terceiros DEVE estar presa a uma versão exata, e a especificação DEVE registrar a versão, a identificação exata e o resultado do roteiro de dependência nova de cada uma. (RN-09)
- CA-13: ANTES de o dono marcar a verificação como obrigatória, QUANDO ela falha num pull request ENTÃO o sistema DEVE mostrar o resultado reprovado no pull request, ainda sem impedir a mesclagem. (RN-07)
- CA-14: QUANDO o dono já marcou a verificação como obrigatória na regra de proteção da branch principal ENTÃO um pull request com a verificação reprovada ou ainda rodando NÃO DEVE poder ser mesclado, e um com a verificação aprovada DEVE poder. (RN-07, RN-10)
- CA-15: QUANDO alguém abre a página de desenvolvimento da wiki ENTÃO ela DEVE explicar o que a verificação roda, quando roda, como repetir as mesmas conferências na própria máquina, como ver o motivo de uma falha, que lint e formatador ficam de fora e o passo a passo para o dono marcar a verificação como obrigatória. (RN-11, RN-12)
- CA-16: QUANDO a verificação é adicionada ENTÃO nenhum comando, dependência, teste ou arquivo do projeto fora da configuração da verificação DEVE mudar. (RN-03, RN-04)

## Critérios de sucesso

- O pull request desta tarefa mostra a verificação aprovada numa execução real, em poucos minutos.
- Um pull request descartável com um erro de tipo de propósito mostra a verificação reprovada.
- Depois que o dono marca a verificação como obrigatória, o próximo pull request com a verificação reprovada aparece com a mesclagem bloqueada.
- Quem lê a wiki consegue repetir na própria máquina exatamente o que a verificação roda.

## Fora do escopo

- Lint e formatador: o projeto não tem nenhum; entram quando o dono decidir (issue #46).
- Rodar em várias versões do Node ao mesmo tempo (por exemplo, 22 e 24): a verificação usa só a linha do desenvolvimento.
- Publicação no npm: o pacote segue marcado como não publicável.
- Medição de cobertura de testes e relatórios de testes anexados à execução.
- Publicar ou hospedar o catálogo gerado: a verificação só confere que ele é gerado sem erro.
- Corrigir instabilidade de testes que só apareça na verificação automática (ver Riscos em T4): vira issue própria.
- Configurar a regra de proteção do repositório: é passo do dono (T6), não do dev.

## Plano de execução

Um único dev (dev-devops, Caio). A T1 (roteiro das peças de terceiros) e a T3 (wiki) não dependem uma da outra: a T3 usa só o nome fixo da verificação definido nesta especificação e mexe em outro repositório (a wiki). A T2 depende da T1, porque precisa das versões exatas conferidas. A T4 e a T5 dependem do fluxo no GitHub. A T6 é do dono e só é possível depois da primeira execução aprovada.

Nenhuma tarefa mexe nas fontes do conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`), então a regra de ordem fixa de commit desses arquivos não se aplica.

- Fase 1 (paralelo): T1 [P] e T3 [P]
- Fase 2 (sequencial): T2
- Fase 3 (sequencial): T4 → T5
- Fase 4 (dono): T6; o bloqueio é conferido no próximo pull request com a verificação reprovada
- Gate de fase: a própria verificação aprovada no pull request da tarefa e, localmente na worktree, `npm ci && npm run typecheck && npm run build && npm test && npm run catalog`. O projeto não tem lint nem formatador. A checagem de tipos é rápida, então "Typecheck lento" não se aplica.

Antes de começar: rode `npm ci` na worktree, se ainda não tiver as dependências.

Commits: o fluxo usa `Build :rocket: [#46] ...`, porque a tabela de tipos não tem um tipo para integração contínua e Build cobre ferramentas de build e verificação; Chore não serve porque diz "sem impacto direto", e esta mudança passa a decidir o que pode ser mesclado. A wiki usa `Docs :bulb: [#46] ...`, só com commit local no clone da wiki, sem enviar.

## Tarefas

### Contrato fixo da verificação (vale para T2, T3 e T6)

- Arquivo do fluxo: `.github/workflows/ci.yml`.
- Nome do fluxo (`name`): `CI`.
- Identificador do job: `verificacao`, com `name: verificacao`. O nome do check que aparece no pull request e é escolhido no ruleset é `verificacao`. Sem matriz, para o nome não ganhar sufixo.

### T1 [P] - Roteiro de dependência nova das ações de terceiros

- O quê: escolher a versão de `actions/checkout` e de `actions/setup-node`, obter o hash completo do commit de cada uma e passar cada uma pelo roteiro de dependência nova, relatando o resultado para ser registrado nesta especificação.
- Onde: nenhum arquivo do projeto; só consultas com `gh`. O resultado é relatado à orchestrator, e o sdd registra na seção "Resultado da T1" abaixo.
- Dev: dev-devops (Caio)
- Depende de: nada
- Reaproveita: roteiro "Dependência nova" do padrão de segurança.
- Atende: RN-09; CA-12
- Pronto quando:
  - Para cada ação, a versão é a mais recente estável da maior linha atual: `gh release list --repo actions/checkout --exclude-pre-releases --limit 5` (idem `actions/setup-node`).
  - O hash é o do commit apontado pela tag, obtido com `gh api repos/actions/checkout/commits/<tag> --jq .sha` (40 caracteres). Não use `git/ref/tags`, que em tag anotada devolve o objeto da tag e não o commit. Nenhum hash ou versão vem de memória.
  - Mantida: data da última versão e repositório não arquivado (`gh api repos/<dono>/<repo> --jq '.archived, .pushed_at'`).
  - Sem avisos de segurança abertos que afetem a versão escolhida: `gh api repos/<dono>/<repo>/security-advisories` e a busca de avisos do GitHub para a ação.
  - Compatível: o `action.yml` da tag declara um `runs.using` suportado pelos executores atuais do GitHub, e `setup-node` aceita `node-version: 22` com cache do npm.
  - Relato com, por ação: versão, hash completo, data da versão, situação de manutenção, avisos encontrados e compatibilidade. Ação com problema grave: parar e relatar antes da T2.
- Teste: nenhum (consulta).
- Gate: nenhum comando do projeto; o relato completo acima.
- Modelo: padrao
- Status: feita (checkout v7.0.1 e setup-node v7.2.0, ambas mantidas, sem avisos de segurança, runtime node24; ver tabela abaixo)

#### Resultado da T1

| Ação | Versão | Hash do commit | Data da versão | Mantida | Avisos | Compatível |
| --- | --- | --- | --- | --- | --- | --- |
| actions/checkout | v7.0.1 | 3d3c42e5aac5ba805825da76410c181273ba90b1 | 2026-07-20 | sim (não arquivada, último envio em 2026-12-04) | 0 | sim, runs.using node24 |
| actions/setup-node | v7.2.0 | 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce | 2026-12-02 | sim (último envio em 2026-12-10) | 0 | sim, runs.using node24; aceita node-version 22 e cache npm (confirmado em execução real) |

### T2 - Fluxo de verificação

- O quê: criar o fluxo de verificação no GitHub com os gatilhos, permissões, cancelamento, limite de tempo e passos definidos nesta especificação.
- Onde: `.github/workflows/ci.yml` (novo). Nenhum outro arquivo.
- Dev: dev-devops (Caio)
- Depende de: T1
- Reaproveita: os comandos já existentes do `package.json` (`typecheck`, `build`, `test:node`, `test:components`, `catalog`); as versões e hashes da T1.
- Atende: RN-01 a RN-06, RN-08 a RN-10; CA-01 a CA-04, CA-06 a CA-12, CA-16
- Pronto quando:
  - Gatilhos: `pull_request` (sem filtro de branches nem de caminhos, sem `paths` e sem `paths-ignore`) e `push` só em `main`. Sem `pull_request_target`, sem `workflow_dispatch` com entradas e sem nenhum `secrets.*`.
  - `permissions: contents: read` no nível do fluxo.
  - `concurrency` com `group` por fluxo e ref (por exemplo, `ci-${{ github.ref }}`) e `cancel-in-progress` verdadeiro só quando o evento é `pull_request`, para nunca cancelar execuções em `main`.
  - Job conforme o contrato fixo acima, em `runs-on: ubuntu-24.04`, com `timeout-minutes: 15`.
  - `actions/checkout` e `actions/setup-node` referenciados pelo hash completo da T1, sem comentário no YAML. A versão de cada uma vai na descrição do pull request.
  - `actions/setup-node` com `node-version: '22'` e `cache: npm`. Não usar `node-version-file: package.json`, porque o `engines` aceita também 24 em diante e a versão escolhida poderia sair da linha 22.
  - Passos, cada um com um nome que diz o que confere, nesta ordem: instalar com `npm ci`, `npm run typecheck`, `npm run build`, `npm run test:node`, `npm run test:components`, `npm run catalog`. Os testes de lógica e de componentes ficam em passos separados para a falha apontar qual parte quebrou.
  - Ordem: os testes do pacote (`packageContents` e `build`) já geram a pasta de saída sozinhos, então não dependem do passo de build. A ordem serve para a falha mais barata aparecer primeiro. Se na execução real algo depender da ordem, relate.
  - Sintaxe validada: com `actionlint`, se conseguir rodá-lo sem instalar nada no projeto (por exemplo, o binário oficial baixado na pasta temporária da sessão); se não, relate e a validação fica para a primeira execução da T4.
  - `git diff --stat main` mostra só `.github/workflows/ci.yml`.
  - Gate verde.
- Teste: nenhum automático na suíte (configuração sem lógica do projeto; TDD não se aplica). A prova é a execução real da T4 e a falha provocada da T5.
- Gate: `npm run typecheck`, `npm test` e o `actionlint` acima, quando possível. O projeto não tem lint nem formatador.
- Commit: `Build :rocket: [#46] Adiciona a verificação automática a cada pull request e envio na main`
- Modelo: padrao
- Status: feita (commit 039bf3f)

### T3 [P] - Documentação da verificação na wiki

- O quê: documentar a verificação na página de desenvolvimento da wiki.
- Onde: clone local da wiki em `/home/felipe/pessoal/ui-kit.wiki-clone`, página `Desenvolvimento.md`, seção nova `## Verificação automática (CI)` depois de `## Testes`. Se o texto passar de uma tela, vira página própria `Verificacao-automatica.md` ligada no `_Sidebar.md` em "Projeto" e citada em uma linha na página de desenvolvimento.
- Dev: dev-devops (Caio)
- Depende de: nada (usa só o contrato fixo acima)
- Reaproveita: as seções "Comandos", "Testes" e "Convenções do repositório" da página de desenvolvimento.
- Atende: RN-11, RN-12; CA-15
- Pronto quando:
  - A seção diz: quando roda (todo pull request e todo envio na `main`, sem filtro de arquivos); o que roda, na ordem; a versão do Node (linha 22); que as dependências vêm do arquivo de travamento sem atualizar nada; que não usa segredos.
  - Traz o comando para repetir na máquina: `npm ci && npm run typecheck && npm run build && npm test && npm run catalog`.
  - Explica como ver uma falha: aba de verificações do pull request, abrir o job `verificacao` e o passo que falhou.
  - Diz que lint e formatador ficam de fora até o dono decidir.
  - Traz o passo a passo do dono para ligar o bloqueio: Settings, Rules, Rulesets, abrir o ruleset "protect default", marcar "Require status checks to pass", adicionar o check `verificacao` (que só aparece na lista depois de rodar ao menos uma vez) e salvar. Avisa que renomear o job desliga a exigência.
  - Diz que o bloqueio só vale depois desse passo do dono.
  - Commit só local no clone da wiki, sem enviar: `Docs :bulb: [#46] Documenta a verificação automática a cada pull request`.
- Teste: nenhum (documentação).
- Gate: conferir que os links da barra lateral e da página abrem as âncoras e páginas certas (leitura do markdown).
- Modelo: economico
- Status: feita (commit c80bf34 no clone local da wiki, sem envio)

### T4 - Primeira execução real

- O quê: enviar a branch, abrir o pull request da tarefa e confirmar a verificação aprovada numa execução real.
- Onde: GitHub (branch `ci/46-integracao-continua` e o pull request dela).
- Dev: dev-devops (Caio)
- Depende de: T2
- Reaproveita: modelo de pull request do repositório.
- Atende: RN-01, RN-03, RN-06, RN-08; CA-01, CA-04, CA-07, CA-08, CA-09, CA-11
- Pronto quando:
  - A execução no pull request termina aprovada, com o check chamado `verificacao` (`gh pr checks <número>`).
  - O registro mostra a versão do Node usada (linha 22, igual ou maior que 22.22.2) e o uso do cache do npm.
  - Tempo total da execução anotado (alvo: até 5 minutos).
  - Cancelamento conferido: dois envios seguidos no pull request deixam a primeira execução cancelada (pode ser com o envio de um ajuste real, se houver; se não houver, relate como não conferido em vez de criar commit vazio).
  - Riscos a observar: os testes de lógica rodam arquivos em paralelo e dois deles geram a pasta de saída; se aparecer falha intermitente que não acontece localmente, relate com o registro. A correção fica fora do escopo.
  - Relato com: link da execução, versão do Node, tempo, resultado do cancelamento.
- Teste: a própria execução real.
- Gate: a verificação aprovada no pull request.
- Modelo: economico
- Status: feita (PR #48: check verificacao aprovado em 27 s, Node v22.23.5, cache do npm salvo; CA-09 conferido com dois envios vazios seguidos, o primeiro cancelado e o segundo aprovado)
- Desvio: o Pronto quando mandava relatar o cancelamento como não conferido em vez de criar commit vazio. A orchestrator pediu a conferência, e foram feitos dois commits vazios (f0c85ed e fc33a4e): a execução do primeiro foi cancelada e a do segundo aprovada, o que confere o CA-09. O CA-10 (envios seguidos na principal) fica pendente até o primeiro envio à principal depois da mesclagem.

### T5 - Provar que a verificação detecta falha

- O quê: abrir um pull request descartável com um erro de tipo de propósito e confirmar que a verificação reprova.
- Onde: branch descartável `ci/46-prova-de-falha`, criada a partir de `ci/46-integracao-continua`, e um pull request em rascunho dela. Nada disso é mesclado.
- Dev: dev-devops (Caio)
- Depende de: T4
- Reaproveita: nada.
- Atende: RN-03, RN-07; CA-05, CA-13
- Pronto quando:
  - O commit descartável muda só uma linha para causar um erro de tipo.
  - A verificação do pull request em rascunho termina reprovada no passo da checagem de tipos, e o registro mostra o erro.
  - Antes da T6, o pull request mostra a verificação reprovada, sem bloqueio de mesclagem (CA-13).
  - Logo depois de a verificação mostrar a falha, o pull request é fechado e a branch apagada (local e remota), por decisão do usuário. O bloqueio é conferido depois da T6, no próximo pull request reprovado.
  - Relato com o link da execução reprovada.
- Teste: a própria execução real reprovada.
- Gate: a verificação reprovada no pull request descartável.
- Modelo: economico
- Status: feita (PR descartável #49 reprovado no passo da checagem de tipos, fechado e branch apagada)

### T6 - Exigir a verificação na regra de proteção (dono do repositório)

- O quê: o dono marca o check `verificacao` como obrigatório no ruleset "protect default" da `main`.
- Onde: configuração do repositório no GitHub (ruleset "protect default"). Fora do alcance do dev: o dev não altera a configuração do repositório, só documenta o passo (T3).
- Dev: dono do repositório (não é tarefa do dev-devops)
- Depende de: T4 (o check só aparece para escolha depois de rodar uma vez)
- Reaproveita: o ruleset já existente, que hoje exige pull request mas não exige verificações.
- Atende: RN-07, RN-10; CA-14
- Pronto quando:
  - O ruleset passa a ter "Require status checks to pass" com o check `verificacao`.
  - O pull request da tarefa, aprovado, aparece liberado para mesclagem.
  - O próximo pull request com a verificação reprovada aparece com a mesclagem bloqueada (o da T5 já terá sido fechado).
- Teste: conferência manual no GitHub.
- Gate: a conferência acima.
- Modelo: padrao
- Status: pendente

## Dúvidas

Product-owner:
- Nenhuma.

Usuário:
- Nenhuma. Resolvidas pelo usuário: Node preso só na linha 22, sempre a mais nova; check chamado `verificacao`; o pull request descartável da T5 é fechado logo depois de mostrar a falha.
