# Componentes com comportamento, lote B: entrada ao rolar, seção com título, troca entre esqueleto, erro e dados, e cartão de estado

> Status: em-revisao
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/16-componentes-com-comportamento-lote-b
> Criada em: 2026-12-17

Issue: #16 (lote B de dois; o lote A, com diálogo, ampliação de imagem e menu suspenso, já está na `main`)

## Objetivo

Levar ao kit os componentes da issue #16 que ainda faltam, para o portfólio poder apagar as cópias locais e usar o kit por inteiro:

1. **Entrada ao rolar** (Reveal): o conteúdo entra com uma animação curta na primeira vez que aparece na tela.
2. **Seção com título** (Section): um bloco de página com título, no nível escolhido por quem usa o kit (h2, h3...).
3. **Troca entre esqueleto, erro e dados** (SkeletonSwap): mostra o esqueleto enquanto carrega, o erro quando falha e os dados quando chegam.
4. **Seção assíncrona** (AsyncSection): junta a seção com título, a troca acima e o aviso de falha com "tentar de novo" da issue #15.
5. **Cartão de estado**: um cartão para os estados vazio, erro e informação, com texto e ícone vindos por propriedade.

Cada um nasce com teste escrito antes, passa na verificação automática de acessibilidade e no uso só com o teclado, carrega sem acessar a janela do navegador, aparece no catálogo com exemplo de verdade e ganha página na wiki.

## Regras

Gerais (valem para os cinco):

- RN-01: Nenhum componente novo traz texto padrão, em nenhum idioma. Todo texto visível e todo texto lido pelo leitor de tela chega por propriedade. (usuário)
- RN-02: Cada componente tem os testes escritos antes do código, vistos falhando pelo motivo certo. (issue #16, usuário)
- RN-03: Cada componente passa na verificação automática de acessibilidade do kit no uso correto, em cada estado. (issue #16)
- RN-04: Cada componente funciona com uso só do teclado: nada que se alcança com o mouse fica fora do alcance do Tab. (usuário)
- RN-05: Importar o kit não acessa a janela do navegador; os cinco componentes podem ser renderizados no servidor. (issue #16, usuário)
- RN-06: Todo controle que se toca tem pelo menos o alvo mínimo de toque do kit (`hit-min`). (usuário)
- RN-07: Toda animação dos componentes novos usa a duração curta do kit (`dur-fast`), com a curva padrão, e não acontece quando a pessoa pede movimento reduzido. (usuário)
- RN-08: O código não usa conversões forçadas de tipo nem a afirmação de que um valor não é nulo. (usuário)
- RN-09: Cada componente aparece no catálogo do kit com exemplo que funciona de verdade. (issue #16, usuário)
- RN-10: Cada componente tem página na wiki, no mesmo roteiro das páginas existentes, e entra nas listas de componentes da wiki. A wiki é escrita em commits locais no clone e só é enviada depois do merge. (issue #16, usuário)
- RN-11: A aparência (cores, espaços, cantos, tipografia, animação, celular) é orientada pela designer, Helena, e revisada por ela no catálogo antes do merge. Usa só os tokens que já existem, por variável, classes com o prefixo `uk-`, nenhum valor solto que já tenha token e nenhuma cor nova. (usuário, como no lote A)
- RN-12: Os componentes existentes continuam iguais, na aparência e no comportamento. (usuário, como no lote A)

Entrada ao rolar (Reveal):

- RN-13: O conteúdo anima só na primeira vez que entra na tela. Sair e voltar à tela não anima de novo. (usuário e product-owner)
- RN-14: Com movimento reduzido, o conteúdo aparece direto, sem animação e sem ficar escondido antes. Movimento reduzido vale do mesmo jeito que no resto do kit: pedido pelo sistema (quando a página não escolheu outro modo) ou pela página. (usuário e product-owner; as duas fontes vêm da regra de movimento que o kit já segue, ver a página "Movimento e estados" da wiki)
- RN-15: Quando o navegador não consegue observar a rolagem, o conteúdo aparece direto, nunca escondido. (usuário e product-owner)
- RN-16: Antes de a página carregar no navegador (renderização no servidor ou sem JavaScript), o conteúdo sai visível, nunca escondido. (proposta desta especificação, a aprovar, decorrente da RN-15 e da RN-05; igual ao portfólio)

Seção com título (Section):

- RN-17: A seção tem um título visível, vindo por propriedade, que também é o nome da seção para o leitor de tela. (usuário, pela RN-01)
- RN-18: O nível do título (h2, h3...) vem por propriedade. (usuário e product-owner)

Troca entre esqueleto, erro e dados (SkeletonSwap) e seção assíncrona (AsyncSection):

- RN-19: SkeletonSwap e AsyncSection são dois componentes. O SkeletonSwap só troca entre esqueleto, erro e dados. O AsyncSection acrescenta a seção com título e o aviso de falha por cima. (usuário e product-owner)
- RN-20: O aviso de falha do AsyncSection reaproveita o aviso de falha com "tentar de novo" do lote B da issue #15, sem criar outro. (usuário)

Cartão de estado:

- RN-21: O cartão de estado começa com três estados: vazio, erro e informação. (usuário e product-owner)
- RN-22: O texto e o ícone do cartão vêm por propriedade. (usuário e product-owner)

## Critérios de aceite

Gerais:

- CA-01: QUANDO quem usa o kit tenta usar um dos componentes sem um texto obrigatório (por exemplo, a seção sem título ou o cartão sem texto) ENTÃO o projeto dele DEVE dar erro na checagem de tipos. (RN-01, RN-17, RN-22)
- CA-02: QUANDO um dos componentes é mostrado, em qualquer estado, ENTÃO o sistema NÃO DEVE mostrar nem anunciar nenhum texto escrito pelo kit; só o que quem usa passou. (RN-01)
- CA-03: QUANDO cada componente é usado do jeito certo, em cada estado (Reveal antes e depois de entrar na tela; SkeletonSwap e AsyncSection carregando, com erro e com dados; cartão nos três estados) ENTÃO a verificação automática de acessibilidade NÃO DEVE acusar violação. (RN-03)
- CA-04: QUANDO a pessoa usa só o teclado ENTÃO DEVE alcançar com Tab e acionar com Enter ou Espaço todo controle dos componentes (por exemplo, o "tentar de novo" e os controles que quem usa colocar dentro deles), na ordem em que aparecem. (RN-04)
- CA-05: QUANDO o kit é importado num ambiente sem janela de navegador (como um servidor) ENTÃO a importação DEVE funcionar sem erro, e cada um dos cinco componentes DEVE ser renderizado sem erro. (RN-05)
- CA-06: QUANDO um componente tem um controle que se toca ENTÃO esse controle DEVE ter pelo menos o alvo mínimo de toque do kit (2,75rem) de altura. (RN-06)
- CA-07: QUANDO um componente anima ENTÃO a animação DEVE usar a duração `dur-fast` com a curva padrão do kit; QUANDO a pessoa pede movimento reduzido, pelo sistema ou pela página, ENTÃO NÃO DEVE haver animação. (RN-07)
- CA-08: QUANDO alguém abre o catálogo ENTÃO DEVE encontrar os cinco componentes, cada um com o nome e um exemplo que funciona de verdade: a entrada ao rolar acontece ao rolar até o exemplo; a troca e a seção assíncrona podem ser postas em carregando, com erro e com dados; o cartão aparece nos três estados. (RN-09)
- CA-09: QUANDO alguém abre o catálogo num celular (360 pixels de largura) ENTÃO os exemplos novos DEVEM caber na tela sem rolagem lateral. (RN-11)
- CA-10: QUANDO alguém abre o catálogo num computador ENTÃO o que já existia (tokens, ícones, troca de tema, exemplos do lote A e da #15) DEVE aparecer e funcionar como antes. (RN-12)
- CA-11: QUANDO os componentes aparecem em tema claro e escuro ENTÃO DEVEM usar só as cores do kit, sem cor nova. (RN-11)
- CA-12: QUANDO alguém lê a wiki ENTÃO DEVE encontrar uma página para cada componente novo, com quando usar, propriedades, exemplo, aparência e acessibilidade, e os cinco nas listas de componentes. (RN-10)
- CA-13: QUANDO a suíte completa roda depois da entrega ENTÃO os testes dos componentes existentes DEVEM passar sem alteração. (RN-12)

Entrada ao rolar (Reveal):

- CA-14: QUANDO o conteúdo ainda não entrou na tela, com movimento normal e o navegador capaz de observar a rolagem, ENTÃO ele DEVE ficar no estado de antes da entrada; QUANDO entra na tela ENTÃO DEVE passar ao estado visível, com a animação curta. (RN-13, RN-07)
- CA-15: QUANDO o conteúdo já entrou uma vez, sai da tela e volta ENTÃO NÃO DEVE voltar ao estado de antes da entrada nem animar de novo, e o sistema DEVE parar de observar a rolagem dele depois da primeira entrada. (RN-13)
- CA-16: QUANDO a página pede movimento reduzido (`data-motion="reduced"`) ou o sistema pede movimento reduzido e a página não escolheu outro modo ENTÃO o conteúdo DEVE aparecer visível desde o início, sem animação e sem passar pelo estado escondido. (RN-14)
- CA-17: QUANDO o navegador não oferece a observação de rolagem ENTÃO o conteúdo DEVE aparecer visível desde o início, sem erro. (RN-15)
- CA-18: QUANDO a Reveal é renderizada no servidor ENTÃO o resultado DEVE trazer o conteúdo no estado visível, nunca no escondido. (RN-16)
- CA-19: QUANDO a Reveal sai da tela de quem usa o kit (o componente é desmontado) antes de o conteúdo entrar ENTÃO o sistema DEVE parar de observar a rolagem, sem erro. (RN-13)
- CA-20: QUANDO o conteúdo ainda escondido tem um elemento focável e a pessoa chega nele com Tab ENTÃO o conteúdo DEVE ficar visível. (RN-04; proposta desta especificação, a aprovar, ver Dúvidas)
- CA-21: QUANDO a Reveal está na tela ENTÃO ela NÃO DEVE mudar o que o leitor de tela lê do conteúdo: o conteúdo é lido igual antes e depois da entrada. (RN-03)

Seção com título (Section):

- CA-22: QUANDO a seção é mostrada ENTÃO DEVE ter o título no nível pedido (por exemplo, nível 3 vira um título de nível 3) e o leitor de tela DEVE anunciá-la como região com o título como nome. (RN-17, RN-18)
- CA-23: QUANDO quem usa o kit pede um nível de título fora dos níveis aceitos ENTÃO o projeto dele DEVE dar erro na checagem de tipos. (RN-18)
- CA-24: QUANDO há duas seções na mesma página ENTÃO cada uma DEVE ter o próprio título como nome, sem trocar um pelo outro. (RN-17)

Troca entre esqueleto, erro e dados (SkeletonSwap):

- CA-25: QUANDO o estado é carregando ENTÃO o sistema DEVE mostrar só o esqueleto recebido, sem os dados nem o erro. (RN-19)
- CA-26: QUANDO o estado é erro ENTÃO o sistema DEVE mostrar só o conteúdo de erro recebido, sem o esqueleto. (RN-19; o que acontece com os dados ao mesmo tempo está em Dúvidas)
- CA-27: QUANDO o estado é dados ENTÃO o sistema DEVE mostrar os dados, sem o esqueleto nem o erro. (RN-19)
- CA-28: QUANDO o estado passa de carregando para dados ou erro ENTÃO, se a troca tiver animação (forma da Helena), ela DEVE usar a duração curta, e com movimento reduzido DEVE ser imediata; o esqueleto que sai NÃO DEVE receber foco nem ser lido pelo leitor de tela durante a troca. (RN-07, RN-19)
- CA-29: QUANDO o estado volta de dados ou erro para carregando ENTÃO o sistema DEVE mostrar o esqueleto de novo. (RN-19; proposta desta especificação, igual ao portfólio, a aprovar)

Seção assíncrona (AsyncSection):

- CA-30: QUANDO a seção assíncrona é mostrada ENTÃO DEVE ter o título no nível pedido e se comportar como a seção com título (CA-22). (RN-18, RN-19)
- CA-31: QUANDO o estado é carregando ou dados ENTÃO DEVE se comportar como o SkeletonSwap (CA-25, CA-27, CA-28). (RN-19)
- CA-32: QUANDO o estado é erro ENTÃO DEVE mostrar o aviso de falha da issue #15, com o texto e o rótulo do "tentar de novo" vindos por propriedade, por cima, e QUANDO a pessoa aciona o "tentar de novo", por clique ou teclado, ENTÃO o sistema DEVE avisar quem usa o kit. (RN-19, RN-20; foco e anúncio da falha estão em Dúvidas)

Cartão de estado:

- CA-33: QUANDO o cartão é mostrado em cada um dos três estados (vazio, erro, informação) ENTÃO DEVE mostrar o texto e o ícone recebidos, e o estado NÃO DEVE ser indicado só por cor. (RN-21, RN-22)
- CA-34: QUANDO quem usa o kit pede um estado fora dos três ENTÃO o projeto dele DEVE dar erro na checagem de tipos. (RN-21)
- CA-35: QUANDO o cartão é aberto num celular ENTÃO DEVE caber na largura da tela, com o texto longo quebrando linha, sem rolagem lateral. (RN-11)

## Critérios de sucesso

- Os cinco componentes estão exportados pelo kit, com tipos, e o portfólio consegue trocar Reveal, Section, SkeletonSwap e AsyncSection pelos do kit sem perder o comportamento descrito nos critérios.
- Cada componente tem testes escritos antes, vistos falhando, cobrindo caminho feliz, limites e erros.
- A verificação automática de acessibilidade passa em todos os estados de cada componente.
- A importação e a renderização dos cinco funcionam sem janela de navegador, e a Reveal sai visível do servidor.
- Os cinco aparecem no catálogo, aprovados pela Helena, e na wiki (só no clone local, sem envio antes do merge).
- Checagem de tipos, suíte completa e build passam ao fim de cada fase, sem teste existente alterado.

## Fora do escopo

- O aviso de falha com "tentar de novo" em si: é do lote B da issue #15 (Livia). Esta entrega só o reaproveita.
- O cartão de estado do portfólio (que mostra "trabalhando" ou "estudando", com organização e data): é de domínio do site e não é o cartão de estado do kit.
- Outros estados do cartão além de vazio, erro e informação (por exemplo, sucesso ou aviso): ficam para quando houver uso.
- Os componentes do lote A da #16 (já entregues) e os da #15.
- Detalhes visuais que a issue não define: são da Helena (RN-11).
- Envio (push) da wiki: só depois do merge, com autorização do usuário.
- Mudanças nos componentes existentes.

## Desenho

### Evidência: como o portfólio faz hoje

Lido no código do portfólio, como referência de comportamento, não como regra:

- **Reveal**: esconde só o que está abaixo da dobra ao carregar (o que já está na tela não anima), entra com atraso por posição (até 5 passos do token `stagger`), desliza 1,25rem para cima e dura `dur-slow`. No servidor, sai visível. Pula a animação com movimento reduzido ou sem observação de rolagem. A duração do kit já está decidida (`dur-fast`, RN-07): o dev não copia o `dur-slow`. Atraso, direção e o que já está na tela ao carregar estão em Dúvidas.
- **Section**: pede um id do título, usa contêiner com largura máxima (`container-max`) e margem da página (`pad-page`), título em estilo de rótulo, com dois tons, dica opcional abaixo do título, título focável opcional e entrada ao rolar opcional. O título é sempre h2. Cada um desses pontos está em Dúvidas, menos o nível, já decidido (RN-18).
- **SkeletonSwap**: só tem carregando e dados, sem estado de erro. Na chegada dos dados, o esqueleto some por cima, com `dur-base`, inerte e escondido do leitor de tela.
- **AsyncSection**: não tem título; mostra o aviso de falha acima dos dados, ou seja, erro e dados juntos.
- **LoadError** (aviso de falha do portfólio, base do lote B da #15): título, descrição opcional, rótulo e ação do "tentar de novo", anunciado como alerta, focável por código, com id opcional.
- **StatusCard** do portfólio: é de domínio (trabalhando ou estudando, com data) e não serve de modelo para o cartão de estado do kit.

### Como as partes se encaixam

- **Reveal**: envolve o conteúdo de quem usa o kit. Sai visível do servidor. No navegador, depois de aparecer na tela, decide se esconde: só esconde quando há movimento normal e observação de rolagem (e, conforme D-B03, só o que está fora da tela). Observa a rolagem até a primeira entrada e então para. O estado escondido e a animação são feitos por classe `uk-` e regra no CSS do kit; a duração vem de `dur-fast`, que o kit já zera com movimento reduzido. A leitura do modo de movimento segue a mesma regra do CSS: `data-motion="reduced"` na raiz da página, ou preferência do sistema quando a raiz não tem `data-motion`. Nada disso é lido na importação nem na renderização, só depois que o componente aparece na tela.
- **Section**: um elemento de seção com o título no nível pedido, ligado ao título como nome. Sem estado, sem efeitos.
- **SkeletonSwap**: recebe o estado atual, o esqueleto, o conteúdo de erro e os dados, e mostra o que corresponde ao estado. Não sabe nada de seção nem do aviso de falha.
- **AsyncSection**: compõe Section, SkeletonSwap e o aviso de falha da #15, sem repetir a lógica de nenhum deles.
- **Cartão de estado**: componente sem estado interno; o estado, o texto e o ícone chegam por propriedade. Usa o Icon do kit.
- **Visual**: classes `uk-reveal...`, `uk-section...`, `uk-skeleton-swap...`, `uk-async-section...` e as do cartão (nomes finais com a Helena) no CSS único do kit, só com tokens existentes.
- **Catálogo**: as amostras novas ficam num arquivo próprio de amostras, ligado à lista de amostras com uma linha, como o lote A fez com as amostras de camada. O código de interação do catálogo, já existente, monta os exemplos no navegador.

### Contratos (proposta, a aprovar; nomes finais na implementação)

Reveal:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `children` | sim | Conteúdo que entra ao rolar |

Atraso, direção e índice na sequência dependem de D-B01 e D-B02.

Section:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `title` | sim | Título visível e nome da seção |
| `headingLevel` | depende de D-B07 | Nível do título, de 2 a 6 (D-B06) |
| `children` | sim | Conteúdo |

O id que liga o título à seção: gerado pelo componente ou recebido por propriedade (D-B08).

SkeletonSwap:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| estado | sim | Carregando, erro ou dados; a forma (um campo com três valores ou dois campos sim/não, como no portfólio) depende de D-B10 |
| `skeleton` | sim | Esqueleto mostrado enquanto carrega |
| `error` | depende de D-B11 | Conteúdo mostrado no erro |
| `children` | sim | Dados |

AsyncSection: as propriedades da Section e do SkeletonSwap, mais as do aviso de falha da #15 (texto, rótulo e ação do "tentar de novo"), no formato que a #15 fixar (D-B14).

Cartão de estado:

| Propriedade | Obrigatória | O que é |
| --- | --- | --- |
| `variant` | sim | `empty`, `error` ou `info` |
| `title` | sim | Texto principal |
| `description` | depende de D-B17 | Texto de apoio |
| `icon` | depende de D-B18 | Ícone do kit |
| ação | depende de D-B19 | Botão ou link opcional |

### Movimento e testes

- O jsdom dos testes não tem a observação de rolagem nem a consulta de preferência do sistema. Os testes usam dublês só dessas duas fronteiras do navegador (permitido pelo padrão de testes) e controlam quando o conteúdo "entra" na tela.
- A regra de movimento reduzido no CSS segue o formato já testado no kit (o Skeleton e o Spinner): uma regra dentro da preferência do sistema para a raiz sem `data-motion`, e outra fora dela para `data-motion="reduced"`.
- Cada componente ganha um teste de servidor no formato dos existentes (`renderOnServer` carregando a entrada do kit), conferindo antes que não há janela global.

### O que precisa da designer (Helena)

A orientação visual ainda não existe (no lote A ela já estava em mãos). As tarefas de visual dependem dela:

- **Reveal**: se desliza, em que direção e quanto; se só aparece (opacidade); se há atraso entre itens em sequência (o portfólio usa `stagger`).
- **Section**: estilo do título (o portfólio usa rótulo pequeno em maiúsculas; o kit tem os estilos de h2 a h4), espaço entre título e conteúdo, se a seção tem contêiner com largura máxima e margem da página, aparência no celular.
- **SkeletonSwap**: forma da troca (esqueleto sumindo por cima dos dados, como no portfólio, ou só troca de opacidade).
- **AsyncSection**: posição e espaço do aviso de falha em relação aos dados e ao título.
- **Cartão de estado**: cores de cada estado. O kit tem cores de sucesso, aviso e perigo, mas **não tem cor de informação**, e a regra proíbe cor nova (bloqueia o visual do estado informação). Também: fundo, borda, cantos, espaço interno, alinhamento do ícone e do texto, tamanho do ícone e aparência no celular. O kit tem os ícones `alert`, `check`, `file`, `search`, `star`, entre outros, mas nenhum ícone próprio de informação.
- **Catálogo**: como mostrar a entrada ao rolar (área com rolagem) e os controles que trocam os estados dos exemplos.

## Plano de execução

Os quatro componentes que não dependem de fora (Reveal, Section, SkeletonSwap e cartão de estado) vivem em arquivos próprios, por isso as tarefas de comportamento deles são `[P]`. Os arquivos compartilhados (exportações do kit, CSS único, lista de amostras do catálogo e wiki) ficam em tarefas sequenciais, uma por vez. O AsyncSection fica numa fase própria, no fim, para a espera pelo aviso de falha da #15 não travar o resto. Nenhuma tarefa mexe em conteúdo sincronizado (`agents/`, `rules/`, `skills/`, `templates/`, `catalog.json`, `profiles/`).

Cada tarefa de código é um commit, com o teste escrito primeiro e visto falhando: `Feat :sparkles: [#16] ...` (teste e código juntos) ou `Test :test_tube: [#16] ...` (só teste). Wiki: `Docs :bulb: [#16] ...`, commit local no clone, sem push. Quando várias tarefas `[P]` rodam ao mesmo tempo na mesma worktree, cada uma commita só os próprios arquivos, pelo caminho exato.

**Trabalho em paralelo com o lote B da #15.** A Livia mexe, em outra worktree, nos mesmos arquivos compartilhados: exportações do kit, CSS dos componentes, catálogo e wiki. Nesses arquivos, só acrescente linhas, no fim do bloco correspondente, sem reorganizar, reordenar nem reformatar o que existe. A branch que ficar pronta por último atualiza a branch com a `main` (mesclagem, resolvendo conflitos só somando as linhas das duas) antes de abrir o PR e roda o gate de fase de novo. Na wiki, o clone é o mesmo: `git pull --rebase` antes de editar, commit só com os arquivos tocados, e a contagem de componentes é corrigida por quem commitar por último.

**Dependência externa.** T13, T14 e T15 dependem do aviso de falha do lote B da #15, cuja especificação ainda não existe. Se esperar a entrega dela ou combinar a interface antes é a dúvida D-B14; até ela ser respondida, a fase 6 não começa.

**Visual.** As tarefas de visual (T7 a T10) dependem da orientação da Helena, que ainda não existe; ela é registrada no Desenho antes de a fase 3 começar.

- Fase 1 (paralelo, comportamento): T1 [P] T2 [P] T3 [P] T4 [P]
  - Gate de fase: `npx tsc`, `npm test` (testes Node e Vitest) e `npm run build`.
- Fase 2 (sequencial, exportações e servidor): T5
  - Gate de fase: o mesmo.
- Fase 3 (sequencial, visual, depois da orientação da Helena): T6 → T7 → T8 → T9
  - Gate de fase: o mesmo.
- Fase 4 (sequencial, catálogo): T10
  - Gate de fase: o mesmo, mais `npm run catalog` e abrir o catálogo gerado em tela de computador e de celular (360 pixels), usando os exemplos pelo mouse e pelo teclado.
- Fase 5 (wiki): T11
  - Gate de fase: releitura das páginas e `git show --stat HEAD` no clone.
- Fase 6 (sequencial, AsyncSection, depois do aviso de falha da #15 e de D-B14): T12 → T13 → T14 → T15
  - Gate de fase: o mesmo da fase 4, mais a releitura da página da wiki.
- Fase 7: T16 (gate final, antes do reviewer).

O projeto não tem linter, formatador nem CI em `.github/workflows`; lint e formatação não se aplicam. A checagem de tipos é rápida (cerca de 0,4 segundo, medido em 2026-12-17) e fica no gate de cada tarefa de código. O gate de cada tarefa roda só a checagem de tipos e os testes dela, para que as tarefas `[P]` da fase 1 não esbarrem no teste vermelho de outra; a suíte completa (`npm test`) e o build ficam no gate de fase.

## Tarefas

### T1 [P] Reveal: entrada ao rolar só na primeira vez, movimento reduzido e sem observação de rolagem

- **O quê:** criar a Reveal, que sai visível do servidor e, no navegador, esconde o conteúdo até a primeira entrada na tela, mostrando-o direto com movimento reduzido ou sem observação de rolagem.
- **Onde:** `src/components/Reveal.tsx` e `src/components/test/Reveal.test.tsx`. Não mexe em `src/index.ts` nem no CSS.
- **Dev:** a definir
- **Depende de:** nada (atraso, direção e tela inicial seguem as respostas de D-B01 a D-B04; sem resposta, a tarefa não começa)
- **Reaproveita:** o `useReveal` do portfólio como referência de comportamento (observação até a primeira entrada, desligar ao desmontar), sem copiar o `dur-slow`; `runAxe`; o padrão de testes de `Skeleton.test.tsx` e o bloco de `expectTypeOf` de `IconButton.test.tsx`.
- **Atende:** RN-01, RN-02, RN-03, RN-04, RN-08, RN-13, RN-14, RN-15; CA-02, CA-03 (Reveal), CA-14, CA-15, CA-16, CA-17, CA-19, CA-20 (se aprovado), CA-21
- **Pronto quando:**
  - Com movimento normal e observação de rolagem, o conteúdo fica no estado escondido até o dublê avisar a entrada, e então passa ao visível.
  - Depois da primeira entrada, a observação é desligada; sair e voltar não esconde de novo.
  - Com `data-motion="reduced"` na raiz, ou com a preferência do sistema e a raiz sem `data-motion`, o conteúdo nunca passa pelo estado escondido.
  - Sem observação de rolagem, o conteúdo nunca passa pelo estado escondido e não há erro.
  - Desmontar antes da entrada desliga a observação.
  - Nenhum acesso à janela ou ao documento fora de efeitos; sem conversão forçada de tipo nem afirmação de não nulo.
  - `runAxe` sem violação antes e depois da entrada.
  - Gate verde.
- **Teste:** unitário (Vitest + Testing Library, com dublês da observação de rolagem e da preferência do sistema). Deve falhar primeiro: "com movimento normal, o conteúdo fica escondido até entrar na tela".
- **Gate:** `npx tsc` e `npx vitest run src/components/test/Reveal.test.tsx`.
- **Modelo:** padrao
- **Status:** pendente

### T2 [P] Section: seção com título no nível pedido

- **O quê:** criar a Section, que mostra o título no nível recebido por propriedade, ligado à seção como nome, e o conteúdo.
- **Onde:** `src/components/Section.tsx` e `src/components/test/Section.test.tsx`. Não mexe em `src/index.ts` nem no CSS.
- **Dev:** a definir
- **Depende de:** nada (o contrato segue as respostas de D-B06 a D-B09)
- **Reaproveita:** a `Section` do portfólio como referência; `runAxe`; o padrão de `expectTypeOf` dos testes existentes.
- **Atende:** RN-01, RN-02, RN-03, RN-08, RN-17, RN-18; CA-01, CA-02, CA-03 (Section), CA-22, CA-23, CA-24
- **Pronto quando:**
  - Cada nível aceito vira o título desse nível; a seção é anunciada como região com o título como nome.
  - Duas seções na mesma página têm nomes próprios.
  - Checagem de tipos recusa seção sem `title` e nível fora dos aceitos.
  - `runAxe` sem violação.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "com nível 3, mostra o título como título de nível 3".
- **Gate:** `npx tsc` e `npx vitest run src/components/test/Section.test.tsx`.
- **Modelo:** economico
- **Status:** pendente

### T3 [P] SkeletonSwap: troca entre esqueleto, erro e dados

- **O quê:** criar o SkeletonSwap, que mostra o esqueleto, o conteúdo de erro ou os dados conforme o estado, com o esqueleto que sai inerte e escondido do leitor de tela durante a troca.
- **Onde:** `src/components/SkeletonSwap.tsx` e `src/components/test/SkeletonSwap.test.tsx`. Não mexe em `src/index.ts` nem no CSS.
- **Dev:** a definir
- **Depende de:** nada (o contrato segue as respostas de D-B10 a D-B13)
- **Reaproveita:** o `SkeletonSwap` do portfólio como referência da troca; `runAxe`; o Skeleton do kit nos testes.
- **Atende:** RN-01, RN-02, RN-03, RN-08, RN-19; CA-02, CA-03 (SkeletonSwap), CA-25, CA-26, CA-27, CA-28 (parte de comportamento), CA-29 (se aprovado)
- **Pronto quando:**
  - Carregando: só o esqueleto. Erro: o conteúdo de erro, conforme D-B10 e D-B11. Dados: só os dados.
  - Durante a troca, o esqueleto que sai é inerte e escondido do leitor de tela; com movimento reduzido, a troca é imediata.
  - Voltar a carregando mostra o esqueleto de novo (se CA-29 for aprovado).
  - O anúncio de carregando e de erro segue D-B12.
  - `runAxe` sem violação nos três estados.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "carregando, mostra só o esqueleto".
- **Gate:** `npx tsc` e `npx vitest run src/components/test/SkeletonSwap.test.tsx`.
- **Modelo:** padrao
- **Status:** pendente

### T4 [P] Cartão de estado: vazio, erro e informação

- **O quê:** criar o cartão de estado com os três estados e o texto e o ícone recebidos por propriedade.
- **Onde:** `src/components/<nome do cartão, D-B16>.tsx` e o teste correspondente em `src/components/test/`. Não mexe em `src/index.ts` nem no CSS.
- **Dev:** a definir
- **Depende de:** nada (o contrato segue as respostas de D-B16 a D-B20)
- **Reaproveita:** o Icon do kit e a lista de nomes de ícones; o Button ou o ButtonLink, se houver ação (D-B19); `runAxe`. O `StatusCard` do portfólio não serve de modelo (é de domínio).
- **Atende:** RN-01, RN-02, RN-03, RN-06 (se houver ação), RN-08, RN-21, RN-22; CA-01, CA-02, CA-03 (cartão), CA-04 (se houver ação), CA-33, CA-34
- **Pronto quando:**
  - Cada um dos três estados mostra o texto e o ícone recebidos, com uma marca do estado legível por classe, para o visual de T9.
  - O estado não é passado só por cor (o texto e o ícone vêm de quem usa).
  - Checagem de tipos recusa cartão sem `variant` ou sem `title`, e estado fora dos três.
  - O anúncio do estado de erro segue D-B20.
  - `runAxe` sem violação nos três estados.
  - Gate verde.
- **Teste:** unitário. Deve falhar primeiro: "no estado vazio, mostra o texto e o ícone recebidos".
- **Gate:** `npx tsc` e `npx vitest run` com o arquivo de teste do cartão.
- **Modelo:** padrao
- **Status:** pendente

### T5 Exportações e carregamento sem janela dos quatro componentes

- **O quê:** exportar Reveal, Section, SkeletonSwap e o cartão de estado pela entrada do kit e criar o teste de servidor de cada um.
- **Onde:** quatro linhas novas no fim das exportações de componentes em `src/index.ts` e um `*.server.test.ts` por componente em `src/components/test/`.
- **Dev:** a definir
- **Depende de:** T1, T2, T3 e T4
- **Reaproveita:** `renderOnServer` e o formato de `Modal.server.test.ts`.
- **Atende:** RN-05, RN-16; CA-05 (quatro componentes), CA-18
- **Pronto quando:**
  - Cada teste confere que não há janela global, importa o kit e renderiza o componente sem erro.
  - A Reveal renderizada no servidor traz o conteúdo no estado visível, sem a marca de escondido.
  - O SkeletonSwap é renderizado nos três estados e o cartão nos três estados, sem erro.
  - Gate verde.
- **Teste:** de servidor (node:test). Deve falhar primeiro: "a Reveal sai do servidor com o conteúdo visível" (hoje a exportação não existe).
- **Gate:** `npx tsc` e `node --test` com os quatro arquivos `*.server.test.ts` novos.
- **Modelo:** economico
- **Status:** pendente

### T6 Reveal: visual e movimento

- **O quê:** escrever o estado escondido, a entrada e a regra de movimento reduzido da Reveal conforme a orientação da Helena.
- **Onde:** fim de `src/styles/components.css`, `src/components/Reveal.tsx` se precisar de classe nova e teste de estilo em `src/styles/test/`.
- **Dev:** a definir
- **Depende de:** T5 e a orientação da Helena registrada no Desenho
- **Reaproveita:** o formato de `skeletonMotion.test.ts` (regra com e sem `data-motion`) e `cssOutsideMedia.ts`.
- **Atende:** RN-07, RN-11, RN-12; CA-07 (Reveal), CA-11, CA-13
- **Pronto quando:** a entrada usa `var(--dur-fast)` e `var(--ease)`; com movimento reduzido do sistema (raiz sem `data-motion`) e da página (`data-motion="reduced"`) não há animação nem deslocamento; só variáveis de tokens e classes `uk-`; as checagens de estilo existentes passam sem alteração; gate verde.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "a entrada da Reveal dura o token dur-fast com a curva padrão".
- **Gate:** `npx tsc` e `node --test` com o teste de estilo novo e os de `src/styles/test/` que conferem prefixo, tokens e movimento.
- **Modelo:** padrao
- **Status:** pendente

### T7 Section: visual

- **O quê:** escrever o visual da seção (título, espaços, contêiner se houver, celular) conforme a orientação da Helena.
- **Onde:** fim de `src/styles/components.css`, `src/components/Section.tsx` se precisar de classe e teste de estilo em `src/styles/test/`.
- **Dev:** a definir
- **Depende de:** T6
- **Reaproveita:** tokens de tipografia e espaço existentes.
- **Atende:** RN-11, RN-12; CA-09 (seção), CA-11, CA-13
- **Pronto quando:** visual pela orientação, só tokens e classes `uk-`, sem rolagem lateral em 360 pixels; checagens de estilo existentes passam; gate verde.
- **Teste:** de estilo (node:test). Deve falhar primeiro: um teste da primeira regra da orientação da Helena para a seção.
- **Gate:** `npx tsc` e `node --test "src/styles/test/*.test.ts"`.
- **Modelo:** economico
- **Status:** pendente

### T8 SkeletonSwap: visual e movimento da troca

- **O quê:** escrever a troca entre esqueleto e dados conforme a orientação da Helena, com `dur-fast` e sem animação com movimento reduzido.
- **Onde:** fim de `src/styles/components.css`, `src/components/SkeletonSwap.tsx` se precisar de classe e teste de estilo em `src/styles/test/`.
- **Dev:** a definir
- **Depende de:** T7
- **Reaproveita:** o formato de `skeletonMotion.test.ts`.
- **Atende:** RN-07, RN-11, RN-12; CA-07 (SkeletonSwap), CA-28 (parte visual), CA-11, CA-13
- **Pronto quando:** troca com `var(--dur-fast)` e `var(--ease)`; sem animação com movimento reduzido do sistema e da página; só tokens e classes `uk-`; gate verde.
- **Teste:** de estilo (node:test). Deve falhar primeiro: "a troca do SkeletonSwap dura o token dur-fast" (se a Helena pedir animação na troca).
- **Gate:** `npx tsc` e `node --test "src/styles/test/*.test.ts"`.
- **Modelo:** padrao
- **Status:** pendente

### T9 Cartão de estado: visual

- **O quê:** escrever o visual dos três estados do cartão conforme a orientação da Helena, inclusive no celular.
- **Onde:** fim de `src/styles/components.css`, o arquivo do cartão se precisar de classe e teste de estilo em `src/styles/test/`.
- **Dev:** a definir
- **Depende de:** T8 e a resposta da Helena sobre a cor do estado informação (D-B21)
- **Reaproveita:** tokens de cor `*-surface` e `*-ink` existentes, `border-subtle`, `radius`, espaços; os auxiliares de teste de estilo e de cores forçadas (`forcedColors.test.ts`) se a orientação pedir.
- **Atende:** RN-06 (se houver ação), RN-11, RN-12; CA-06 (se houver ação), CA-09 (cartão), CA-11, CA-13, CA-35
- **Pronto quando:** os três estados seguem a orientação, só com cores do kit; texto longo quebra linha sem rolagem lateral em 360 pixels; ação, se houver, com altura mínima `var(--hit-min)`; gate verde.
- **Teste:** de estilo (node:test). Deve falhar primeiro: um teste da cor do estado de erro conforme a orientação.
- **Gate:** `npx tsc` e `node --test "src/styles/test/*.test.ts"`.
- **Modelo:** padrao
- **Status:** pendente

### T10 Catálogo: exemplos dos quatro componentes

- **O quê:** acrescentar ao catálogo um exemplo de Reveal, Section, SkeletonSwap e do cartão de estado, com textos de exemplo escritos só no catálogo.
- **Onde:** um arquivo novo de amostras em `src/catalog/` (no formato de `overlaySamples.tsx`), uma linha no fim da lista em `src/catalog/componentSamples.tsx` e testes em `src/catalog/test/`.
- **Dev:** a definir
- **Depende de:** T9
- **Reaproveita:** `overlaySamples.tsx` e `overlaySamples.test.tsx` como modelo; o Skeleton e o Button do kit nos exemplos.
- **Atende:** RN-09, RN-12; CA-08 (quatro componentes), CA-09, CA-10
- **Pronto quando:**
  - A Reveal entra ao rolar até o exemplo; a seção mostra o título; o SkeletonSwap tem controles que põem o exemplo em carregando, erro e dados; o cartão aparece nos três estados.
  - A Helena revisa a aparência no catálogo; o resultado vai no relato.
  - Em computador, o restante do catálogo aparece como antes; em 360 pixels não há rolagem lateral.
  - Gate verde, mais `npm run catalog` sem erro.
- **Teste:** unitário (Vitest, montando os exemplos). Deve falhar primeiro: "o exemplo do SkeletonSwap mostra os dados ao escolher o estado de dados".
- **Gate:** `npx tsc`, `npx vitest run src/catalog/test/` e `npm run catalog`.
- **Modelo:** padrao
- **Status:** pendente

### T11 Wiki: páginas e listas dos quatro componentes

- **O quê:** criar uma página para Reveal, Section, SkeletonSwap e o cartão de estado e acrescentá-los às listas da wiki.
- **Onde:** no clone `/home/felipe/pessoal/ui-kit.wiki-clone` (branch `master`): páginas novas `Componente-Reveal.md`, `Componente-Section.md`, `Componente-SkeletonSwap.md` e a do cartão (nome por D-B16); linhas novas em `Componentes.md` (tabela), `_Sidebar.md` (bloco Componentes) e `Componentes-que-faltam.md`.
- **Dev:** a definir
- **Depende de:** T10
- **Reaproveita:** o roteiro de `Componente-Skeleton.md` e `Componente-Modal.md`.
- **Atende:** RN-10; CA-12 (quatro componentes)
- **Pronto quando:**
  - Cada página descreve o que foi entregue, inclusive a entrada só na primeira vez, o movimento reduzido pelas duas fontes, o comportamento sem observação de rolagem e no servidor, e o aviso de que nenhum texto vem do kit.
  - Nas listas, só linhas acrescentadas no fim de cada bloco. Em `Componentes-que-faltam.md`, as tabelas "Estado e carregamento" e "Utilitários" não têm coluna de observação: a marca "já no kit (issue #16)" vai no fim do texto da coluna "O que é" das linhas de Reveal, Section, SkeletonSwap e do cartão, sem apagar nem mover linhas.
  - A contagem de componentes em `Componentes.md` e `Componentes-que-faltam.md` passa de 16 para 20; se a #15 lote B já tiver mudado a contagem, soma-se a ela.
  - Antes de editar, `git pull --rebase` no clone. Commit local com caminhos explícitos, sem push.
  - `git show --stat HEAD` no clone mostra só os arquivos desta tarefa.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura das páginas e `git show --stat HEAD` no clone. Sem typecheck: não muda código.
- **Modelo:** economico
- **Status:** pendente

### T12 AsyncSection: seção, troca e aviso de falha

- **O quê:** criar o AsyncSection compondo a Section, o SkeletonSwap e o aviso de falha da #15, com o "tentar de novo" avisando quem usa o kit.
- **Onde:** `src/components/AsyncSection.tsx`, `src/components/test/AsyncSection.test.tsx`, uma linha no fim das exportações em `src/index.ts` e `src/components/test/AsyncSection.server.test.ts`.
- **Dev:** a definir
- **Depende de:** T5 (fase 2 fechada), T11 (fase 5 fechada), o aviso de falha do lote B da #15 disponível nesta branch (pela `main` ou pela interface combinada, D-B14) e as respostas de D-B10, D-B11 e D-B15
- **Reaproveita:** a Section de T2, o SkeletonSwap de T3, o aviso de falha da #15, `runAxe` e `renderOnServer`; o `AsyncSection` do portfólio como referência.
- **Atende:** RN-01 a RN-05, RN-08, RN-18, RN-19, RN-20; CA-01, CA-02, CA-03 (AsyncSection), CA-04, CA-05 (AsyncSection), CA-06 (pelo botão do aviso), CA-30, CA-31, CA-32
- **Pronto quando:**
  - Mostra o título no nível pedido e se comporta como a Section.
  - Carregando e dados como o SkeletonSwap; erro com o aviso de falha da #15 por cima, textos por propriedade.
  - "Tentar de novo" por clique, Enter ou Espaço chama a ação recebida.
  - Foco e anúncio da falha conforme D-B15.
  - Checagem de tipos recusa sem título, sem os textos do aviso e sem a ação do "tentar de novo".
  - O teste de servidor renderiza os três estados sem erro.
  - `runAxe` sem violação nos três estados.
  - Gate verde.
- **Teste:** unitário e de servidor. Deve falhar primeiro: "com erro, mostra o aviso de falha com o texto recebido".
- **Gate:** `npx tsc`, `npx vitest run src/components/test/AsyncSection.test.tsx` e `node --test src/components/test/AsyncSection.server.test.ts`.
- **Modelo:** padrao
- **Status:** pendente

### T13 AsyncSection: visual

- **O quê:** escrever a posição e o espaço do aviso de falha dentro da seção conforme a orientação da Helena, se ela pedir regra própria.
- **Onde:** fim de `src/styles/components.css` e teste de estilo em `src/styles/test/`.
- **Dev:** a definir
- **Depende de:** T12
- **Reaproveita:** o visual da Section (T7), do SkeletonSwap (T8) e do aviso de falha da #15, sem alterá-los.
- **Atende:** RN-11, RN-12; CA-09 (AsyncSection), CA-11, CA-13
- **Pronto quando:** visual pela orientação, só tokens e classes `uk-`; se a Helena não pedir regra própria, a tarefa é dispensada e isso vai no relato; gate verde.
- **Teste:** de estilo (node:test), se houver regra. Deve falhar primeiro: um teste da primeira regra da orientação para o AsyncSection.
- **Gate:** `npx tsc` e `node --test "src/styles/test/*.test.ts"`.
- **Modelo:** economico
- **Status:** pendente

### T14 AsyncSection: catálogo

- **O quê:** acrescentar o exemplo do AsyncSection ao arquivo de amostras de T10, com controles que põem o exemplo em carregando, erro e dados.
- **Onde:** o arquivo de amostras de T10 e seu teste em `src/catalog/test/`.
- **Dev:** a definir
- **Depende de:** T13
- **Reaproveita:** o exemplo do SkeletonSwap de T10.
- **Atende:** RN-09; CA-08 (AsyncSection), CA-09, CA-10
- **Pronto quando:** o exemplo troca entre os três estados e o "tentar de novo" funciona pelo mouse e pelo teclado; a Helena revisa a aparência; sem rolagem lateral em 360 pixels; gate verde, mais `npm run catalog` sem erro.
- **Teste:** unitário (Vitest). Deve falhar primeiro: "o exemplo do AsyncSection mostra o aviso de falha ao escolher o estado de erro".
- **Gate:** `npx tsc`, `npx vitest run src/catalog/test/` e `npm run catalog`.
- **Modelo:** economico
- **Status:** pendente

### T15 AsyncSection: wiki

- **O quê:** criar a página `Componente-AsyncSection.md` e acrescentá-lo às listas da wiki.
- **Onde:** no clone da wiki: a página nova, `Componentes.md`, `_Sidebar.md` e `Componentes-que-faltam.md`.
- **Dev:** a definir
- **Depende de:** T14
- **Reaproveita:** as páginas de T11 e a página do aviso de falha da #15.
- **Atende:** RN-10; CA-12 (AsyncSection)
- **Pronto quando:** página no roteiro, com link para a página do aviso de falha; linha acrescentada nas listas; contagem passa a 21 (ou soma-se à da #15); `git pull --rebase` antes; commit local com caminhos explícitos, sem push; `git show --stat HEAD` só com os arquivos desta tarefa.
- **Teste:** nenhum (só documentação).
- **Gate:** releitura da página e `git show --stat HEAD` no clone.
- **Modelo:** economico
- **Status:** pendente

### T16 Gate final

- **O quê:** rodar as checagens completas depois de todas as tarefas e, se a #15 lote B tiver entrado antes na `main`, depois de atualizar a branch com ela.
- **Onde:** worktree da tarefa.
- **Dev:** a definir
- **Depende de:** T1 a T15
- **Reaproveita:** os comandos do `package.json`.
- **Atende:** critérios de sucesso; CA-13
- **Pronto quando:** `npx tsc`, `npm test` e `npm run build` passam, com a contagem de testes registrada; `npm run catalog` sem erro; nenhum teste existente alterado.
- **Teste:** nenhum novo.
- **Gate:** `npx tsc`, `npm test`, `npm run build` e `npm run catalog`.
- **Modelo:** economico
- **Status:** pendente

## Dúvidas

### Decididas

Usuário e product-owner, antes desta especificação:

- Reveal anima só na primeira vez; com movimento reduzido aparece direto; sem observação de rolagem aparece direto, nunca escondido (RN-13 a RN-15).
- SkeletonSwap e AsyncSection são dois componentes; o AsyncSection acrescenta a seção com título e o aviso de falha por cima (RN-19).
- O nível do título da seção vem por propriedade (RN-18).
- Cartão de estado com três estados, vazio, erro e informação, com texto e ícone por propriedade (RN-21, RN-22).
- Regras gerais: nenhum texto padrão, sem acessar a janela na importação, acessibilidade automática e uso só com teclado, `hit-min`, movimento com `dur-fast`, sem conversões forçadas de tipo, TDD, catálogo interativo e wiki em commits locais (RN-01 a RN-12).
- O aviso de falha do AsyncSection reaproveita o do lote B da #15 (RN-20).

### Dúvidas em aberto

Product-owner (regra de negócio):

- **D-B01 Reveal, atraso:** há atraso entre itens que entram em sequência (o portfólio usa passos de `stagger`, até cinco)? Se sim, quem define o passo de cada item?
- **D-B02 Reveal, direção:** o conteúdo só aparece (opacidade) ou também desliza? Se desliza, a direção é fixa ou vem por propriedade? (A distância é da Helena.)
- **D-B03 Reveal, o que já está na tela:** o conteúdo que já está visível quando a página carrega anima, ou aparece direto? O portfólio só esconde o que está abaixo da dobra, para não piscar o que já se vê.
- **D-B04 Reveal, foco (proposta CA-20):** quando a pessoa chega com Tab num elemento ainda escondido, ele deve ficar visível? Proposta desta especificação: sim.
- **D-B05 Reveal, troca de preferência:** se a pessoa muda a preferência de movimento com a página aberta, a Reveal acompanha, ou vale a preferência do momento em que apareceu?
- **D-B06 Section, níveis:** quais níveis são aceitos (proposta: de 2 a 6, deixando o 1 para o título da página)?
- **D-B07 Section, nível obrigatório:** o nível é obrigatório ou tem um padrão (por exemplo, 2)?
- **D-B09 Section, extras do portfólio:** a seção do kit tem dica abaixo do título, título focável (para pular até ele), tom do título, contêiner com largura máxima e entrada ao rolar embutida, como a do portfólio? Quais entram nesta entrega?
- **D-B10 SkeletonSwap, erro e dados ao mesmo tempo:** quando há erro e há dados (por exemplo, uma nova tentativa falhou e há dados antigos), mostra só o erro, só os dados, ou os dois (o AsyncSection do portfólio mostra o aviso acima dos dados)? E carregando com erro? A resposta decide se o estado vem num campo com três valores ou em dois campos sim/não.
- **D-B11 SkeletonSwap, conteúdo do erro:** o conteúdo de erro é obrigatório? Sem ele, o que aparece no estado de erro?
- **D-B12 SkeletonSwap, anúncio:** o leitor de tela deve ser avisado de que está carregando, de que a falha aconteceu ou de que os dados chegaram? Por quem (o SkeletonSwap ou quem usa o kit, como no Skeleton com `announceLabel`)?
- **D-B13 SkeletonSwap, volta a carregar (proposta CA-29):** ao voltar a carregar, o esqueleto aparece de novo, como no portfólio? Proposta desta especificação: sim.
- **D-B15 AsyncSection, foco e anúncio da falha:** quando a falha aparece, ela é anunciada como alerta (como no portfólio), recebe o foco, ou nenhum dos dois? Depois de "tentar de novo", para onde vai o foco enquanto carrega e quando falha de novo?
- **D-B17 Cartão de estado, texto de apoio:** além do texto principal, há texto de apoio? É obrigatório?
- **D-B18 Cartão de estado, ícone:** o ícone é obrigatório, opcional, ou tem um padrão por estado (ícone não é texto, mas é uma decisão)?
- **D-B19 Cartão de estado, ação:** o cartão tem botão ou link de ação (por exemplo, "tentar de novo" no erro ou "criar o primeiro" no vazio)? Se tem, é botão, link ou qualquer conteúdo de quem usa?
- **D-B20 Cartão de estado, anúncio do erro:** o cartão de erro é anunciado ao leitor de tela quando aparece, ou é conteúdo comum da página?

Só o usuário responde:

- **D-B08 Section, id do título:** o id que liga o título à seção é gerado pelo componente ou vem por propriedade (o portfólio pede por propriedade, útil para links para a seção)?
- **D-B14 Dependência da #15:** esperar a Livia entregar o aviso de falha (e a fase 6 começa depois do merge dela), ou combinar agora a interface com ela (nome do componente e propriedades) para o AsyncSection começar antes? O aviso do portfólio tem: título, descrição opcional, rótulo e ação do "tentar de novo", id opcional e anúncio ligável.
- **D-B16 Cartão de estado, nome:** como o componente se chama? A wiki lista `StatusCard`, mas no portfólio esse nome é de um cartão de domínio (trabalhando ou estudando); outros nomes possíveis são `StateCard` ou `EmptyState`.
- **Tamanhos:** os componentes têm tamanhos (por exemplo, cartão compacto e normal) ou um só?
- **Dev:** quem implementa (um dev ou mais, para aproveitar as tarefas `[P]` da fase 1)?

Designer (Helena), antes das tarefas de visual:

- **D-B21 Cor do estado informação:** o kit não tem cor de informação, só sucesso, aviso e perigo, e a regra proíbe cor nova. Qual cor o estado informação usa (neutra, uma das existentes, ou um token novo, que pediria decisão do usuário)? Também não há ícone próprio de informação.
- Os demais pontos de aparência estão em "O que precisa da designer (Helena)" no Desenho.

Propostas desta especificação, a aprovar com ela: RN-16 e CA-18 (a Reveal sai visível do servidor), CA-20 (foco revela o conteúdo), CA-28 (o esqueleto que sai fica inerte e escondido do leitor de tela; se houver animação, usa `dur-fast`), CA-29 (volta a carregar mostra o esqueleto), os contratos do Desenho, a divisão em fases com o AsyncSection no fim, e a leitura do movimento reduzido pela mesma regra do CSS do kit.
