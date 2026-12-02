# Levar para o kit os 8 componentes do design system

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/9-componentes-do-design-system
> Criada em: 2026-11-29

## Objetivo

O kit já tem a base para entregar componentes React (issue #8), mas ainda não entrega nenhum. Esta tarefa leva para o kit os 8 componentes do design system que o portfólio usa hoje: Button, IconButton, Icon, Chip, Badge (o antigo selo de disponibilidade), Spinner, Skeleton e TextField. O comportamento e as propriedades seguem o que o portfólio realmente usa, com os ajustes decididos pelo usuário. Antes dos componentes, entram dois ajustes de cor nos tokens, e o build passa a entregar os tipos de vários componentes.

Quem ganha: o portfólio, que poderá consumir o pacote no lugar das cópias locais, e qualquer projeto que use o kit.

## Regras

Gerais

- **RN-01** Toda classe dos componentes começa com `uk-`. Fonte: issue #8 e usuário.
- **RN-02** O kit não traz nenhum texto fixo de interface: todo texto lido ou mostrado vem de quem usa o componente. Fonte: usuário.
- **RN-03** Todos os componentes passam na verificação automática de acessibilidade sem violações. Fonte: usuário.
- **RN-04** Cada componente é exportado pela entrada pública do pacote, com uma linha de exportação por componente. Fonte: usuário (decisão d).
- **RN-05** Os estilos ficam em um único arquivo de estilos dos componentes, com um bloco de regras por componente. Fonte: usuário (decisão d).
- **RN-06** A lista de propriedades vem do que o portfólio usa hoje, e não só da wiki. A wiki só é atualizada depois da implementação. Fonte: usuário (decisão f).
- **RN-07** Cada componente tem testes de comportamento, incluindo os casos de vazio, de limite e de erro de uso. Fonte: usuário.
- **RN-08** Spinner e Skeleton param de se mover quando a pessoa pede menos movimento, sem depender de estilo global de quem usa o kit. Fonte: usuário (achado da orchestrator).
- **RN-30** O atributo de movimento na raiz da página é contrato do kit, no mesmo modelo do atributo de tema: "reduced" para tudo; sem atributo, vale a preferência do sistema; com o atributo, ele manda. Fonte: usuário (resposta U-01).
- **RN-31** Com movimento reduzido, Button e IconButton também perdem o encolher ao clicar e as transições. Fonte: usuário (resposta U-02).
- **RN-32** As cores do Skeleton (base e brilho) e o hover do botão principal viram tokens novos, nos dois temas, com papel e valor próprios: `skeleton-base`, `skeleton-sheen`, `brand-hover-start` e `brand-hover-end`. O hover do botão principal é um degradê vertical (180 graus), igual ao normal, montado no estilo a partir dos dois tokens de hover, no lugar do filtro de brilho. Ícone, indicador e texto seguem em `brand-ink`, sem escurecer além disso. Os demais valores sem token ficam fixos no estilo dos componentes. Fonte: usuário (resposta U-03 e aprovação dos valores).
- **RN-33** Além dos componentes, a entrada pública exporta os tipos de nome e de tamanho de ícone. Fonte: usuário (resposta U-05).

Tokens

- **RN-09** No tema claro, o texto fraco ganha um tom próprio, com contraste de pelo menos 4,5:1 sobre o fundo da página e sobre a superfície elevada, e visivelmente mais fraco que o texto corrido. Hoje os dois são iguais. Fonte: usuário (decisão e).
- **RN-10** No tema escuro, a borda forte ganha um tom mais claro, com contraste de pelo menos 3:1 sobre o fundo da página. Hoje ela é igual à borda suave. Fonte: usuário (decisão e).
- **RN-11** O Designer propõe os dois valores e o usuário aprova. Eles entram em um commit só de tokens, antes dos componentes. Valores aprovados: texto fraco no claro `#565250` e borda forte no escuro `#69655f`. Fonte: usuário (decisão e e aprovação dos valores).

Ícones

- **RN-12** O kit traz 23 ícones: busca, fechar, seta para baixo, baixar, menu, lua, sol, carregando, alerta, e-mail, copiar, seta para a esquerda, seta para a direita e filtro (os 14 da wiki), mais seta lateral esquerda, seta lateral direita, alfinete, confirmação, arquivo, ampliar, estrela, movimento e configurações. Os ícones de marca (GitHub e LinkedIn) não entram. Fonte: usuário (decisão b).
- **RN-13** O ícone é sempre decorativo e escondido do leitor de tela. Herda a cor do texto e tem traço de 2. A estrela é o único ícone preenchido. Fonte: portfólio e usuário.
- **RN-14** O tamanho do ícone vai de 12 a 20 pixels, com 16 como padrão. Um nome de ícone que não existe é recusado pela checagem de tipos. Fonte: usuário.

Button

- **RN-15** Variações principal (padrão), secundária e discreta. Tamanhos pequeno, médio (padrão) e grande. Pode ocupar a largura toda e ter um ícone no início (padrão) ou no fim. O tipo padrão é "botão", que não envia formulário. Fonte: portfólio e usuário.
- **RN-16** O texto do botão é obrigatório. Fonte: usuário.
- **RN-17** Carregando: o ícone dá lugar ao indicador giratório, o botão é marcado como ocupado e como indisponível para tecnologias assistivas, e o clique não faz nada. Desabilitado: o clique não faz nada. Ícone e indicador são decorativos. Fonte: portfólio e usuário.
- **RN-18** O botão aceita os atributos de um botão comum (classe extra, referência, atributos de acessibilidade e os demais) e os repassa. Fonte: portfólio e usuário.

IconButton

- **RN-19** Ícone e rótulo são obrigatórios. O rótulo é o nome acessível do botão e não há texto visível. Fonte: usuário.
- **RN-20** Repassa referência, classe extra, os estados de pressionado, expandido e controla, o clique e o desabilitado. O tipo é "botão". O ícone interno tem 20 pixels e é decorativo. Fonte: portfólio e usuário.

Chip

- **RN-21** Etiqueta estática, não interativa, com fonte mono (padrão) ou do corpo. Fonte: portfólio e usuário.

Badge

- **RN-22** O selo tem rótulo obrigatório e um ponto decorativo antes dele. Tons: sucesso (padrão), aviso e perigo. Só esses três, sem faixa de aviso (Banner). Fonte: usuário (decisão a).

Spinner

- **RN-23** Tamanho de 12 a 20 pixels, com 14 como padrão. Sem rótulo, é decorativo. Com rótulo, vira uma região de status e o rótulo é lido pelo leitor de tela. Uma volta a cada 700 milissegundos, em ritmo constante. Fonte: portfólio e usuário.

Skeleton

- **RN-24** Formas linha (padrão), título, mídia, foto, cartão e preencher. Larguras total (padrão), média e curta. É escondido do leitor de tela, e o brilho para com movimento reduzido. Fonte: portfólio e usuário.
- **RN-25** O aviso de carregamento vira um texto passado por propriedade. Quando ele existe, o Skeleton mostra uma região de status lida só pelo leitor de tela. Fonte: usuário (decisão c).

TextField

- **RN-26** Rótulo obrigatório, com dica, erro, campo de várias linhas (4 linhas por padrão), obrigatório, reserva de espaço para a mensagem e os atributos comuns de campo, como listados nos critérios. Fonte: portfólio e usuário.
- **RN-27** Com erro, o campo é marcado como inválido, a mensagem é ligada ao campo e anunciada (salvo quando o anúncio é desligado), e a dica some. Fonte: portfólio e usuário.
- **RN-28** O asterisco de obrigatório fica fora do nome acessível. A borda do campo usa a cor de borda de controle. Fonte: portfólio e usuário.
- **RN-29** Levar o foco ao campo quando aparece um erro é opcional e vem desligado. Ligado, o foco vai ao campo só quando o erro passa de vazio para preenchido. Erro vazio não conta. O foco não se move quando o mesmo erro aparece em nova renderização, quando o campo já nasce com erro, quando o texto do erro muda nem quando a opção é ligada com um erro já presente. Nenhum uso do portfólio liga a opção hoje (o formulário de contato foca pela referência do campo), então o kit só precisa da opção e da referência do campo. Fonte: usuário e product-owner (resposta P-01).
- **RN-34** Texto vazio conta como ausente no rótulo do Spinner, no aviso do Skeleton e na dica do TextField, como no erro. Fonte: product-owner (resposta P-02).
- **RN-35** Button, IconButton, Badge e Chip não se defendem, ao rodar, de texto obrigatório vazio. O tipo exige a propriedade, e a verificação de acessibilidade acusa botão sem nome. Fonte: product-owner (resposta P-03).

## Critérios de aceite

Gerais

- **CA-01** QUANDO o arquivo de estilos dos componentes é verificado ENTÃO toda classe DEVE começar com `uk-`, e os nomes das animações também. Cobre RN-01.
- **CA-02** QUANDO qualquer componente é renderizado só com as propriedades obrigatórias ENTÃO nenhum texto DEVE aparecer na tela ou no nome acessível além do que foi passado por propriedade. Cobre RN-02.
- **CA-03** QUANDO cada componente é renderizado no uso correto, em cada variação ENTÃO a verificação de acessibilidade NÃO DEVE acusar violações. Cobre RN-03.
- **CA-04** QUANDO um projeto consumidor importa o pacote gerado ENTÃO os 8 componentes DEVEM estar disponíveis pela entrada pública, com tipos, e a checagem de tipos do consumidor DEVE passar. Cobre RN-04.
- **CA-58** QUANDO um projeto consumidor importa os tipos de nome e de tamanho de ícone pela entrada pública ENTÃO a checagem de tipos DEVE aceitá-los e recusar um nome ou tamanho inválido. Cobre RN-33.
- **CA-05** QUANDO o pacote é gerado ENTÃO ele DEVE trazer os tipos de todos os componentes, sem nenhuma referência a arquivo que o pacote não entrega. Cobre RN-04.

Movimento reduzido

- **CA-06** QUANDO o sistema da pessoa pede menos movimento e a página não escolheu outro modo ENTÃO o giro do Spinner e o brilho do Skeleton DEVEM parar, só com o arquivo de estilos do kit. Cobre RN-08, RN-23, RN-24.
- **CA-07** QUANDO a página marca o modo de movimento reduzido (o controle da própria pessoa) ENTÃO o giro do Spinner e o brilho do Skeleton DEVEM parar, mesmo que o sistema não peça. Cobre RN-08, RN-30.
- **CA-55** QUANDO a página marca outro modo de movimento (por exemplo "full") e o sistema pede menos movimento ENTÃO a escolha da página DEVE valer e as animações DEVEM continuar. Cobre RN-30.
- **CA-56** QUANDO qualquer uma das duas vias de movimento reduzido está ativa ENTÃO Button e IconButton NÃO DEVEM encolher ao clicar nem ter transições. Cobre RN-31.
- **CA-08** QUANDO nenhuma das duas vias está ativa ENTÃO o Spinner DEVE girar uma volta a cada 700 milissegundos em ritmo constante, e o brilho do Skeleton DEVE correr em ciclos de 1,4 segundo. Cobre RN-23, RN-24.

Tokens

- **CA-09** QUANDO o tema claro está ativo ENTÃO o texto fraco DEVE ter contraste de pelo menos 4,5:1 sobre o fundo da página e sobre a superfície elevada, e contraste menor que o do texto corrido. Cobre RN-09.
- **CA-10** QUANDO o tema escuro está ativo ENTÃO a borda forte DEVE ter contraste de pelo menos 3:1 sobre o fundo da página e ser diferente da borda suave. Cobre RN-10.
- **CA-11** QUANDO o histórico da branch é lido ENTÃO a mudança dos dois tons e os quatro tokens novos DEVEM estar em um commit só de tokens, anterior aos commits de componente. Cobre RN-11, RN-32.
- **CA-57** QUANDO o tokens.css é gerado ENTÃO DEVEM existir, nos dois temas, `skeleton-base`, `skeleton-sheen`, `brand-hover-start` e `brand-hover-end` com os valores aprovados. O Skeleton DEVE usar os dois primeiros, e o hover do botão principal DEVE ser o degradê vertical dos dois últimos, sem filtro de brilho e com o texto em `brand-ink`. Cobre RN-32.

Icon

- **CA-12** QUANDO um ícone é renderizado ENTÃO ele DEVE ser escondido do leitor de tela, não receber foco, usar a cor do texto, ter traço de 2 e medir 16 pixels se nenhum tamanho for passado. Cobre RN-13, RN-14.
- **CA-13** QUANDO cada um dos 23 nomes é renderizado ENTÃO DEVE aparecer um desenho, e só a estrela DEVE ser preenchida. Cobre RN-12, RN-13.
- **CA-14** QUANDO alguém pede um ícone de marca (GitHub ou LinkedIn), um nome inexistente ou um tamanho fora de 12 a 20 ENTÃO a checagem de tipos DEVE recusar. Cobre RN-12, RN-14.
- **CA-15** QUANDO o tamanho é 12 ou 20 (os limites) ENTÃO o ícone DEVE ter exatamente esse tamanho. Cobre RN-14.

Spinner

- **CA-16** QUANDO o Spinner é renderizado sem rótulo ENTÃO ele DEVE ser escondido do leitor de tela e medir 14 pixels. Cobre RN-23.
- **CA-17** QUANDO o Spinner recebe um rótulo ENTÃO ele DEVE virar uma região de status e o rótulo DEVE ser lido pelo leitor de tela, sem aparecer na tela. Cobre RN-23.
- **CA-18** QUANDO o Spinner recebe rótulo vazio ENTÃO ele DEVE se comportar como sem rótulo. Cobre RN-23, RN-34. É uma divergência intencional do portfólio, onde o rótulo vazio vira uma região de status vazia.

Button

- **CA-19** QUANDO o Button é renderizado sem propriedades opcionais ENTÃO ele DEVE ser principal, médio, do tipo "botão" e sem ícone. Cobre RN-15.
- **CA-20** QUANDO cada variação e cada tamanho são escolhidos, com e sem largura total ENTÃO a classe correspondente DEVE ser aplicada, mantendo a classe extra recebida. Cobre RN-15, RN-18.
- **CA-21** QUANDO o Button recebe um ícone ENTÃO o ícone DEVE aparecer antes do texto, ou depois quando a posição for "fim", e ficar fora do nome acessível. Cobre RN-15, RN-17.
- **CA-22** QUANDO o Button está carregando ENTÃO o indicador giratório DEVE ocupar o lugar do ícone (ou a posição do ícone, se não houver ícone), o botão DEVE ser marcado como ocupado e indisponível, continuar recebendo foco, e o clique NÃO DEVE chamar a ação. Cobre RN-17.
- **CA-23** QUANDO o Button está desabilitado e é clicado ENTÃO a ação NÃO DEVE ser chamada. Cobre RN-17.
- **CA-24** QUANDO o Button recebe tipo "enviar", referência, atributos de acessibilidade ou outros atributos de botão ENTÃO eles DEVEM chegar ao botão, e a referência DEVE apontar para ele. Cobre RN-18.
- **CA-25** QUANDO alguém escreve um Button sem texto ENTÃO a checagem de tipos DEVE recusar. QUANDO o texto é vazio ENTÃO a verificação de acessibilidade DEVE acusar botão sem nome. Cobre RN-16, RN-35.

IconButton

- **CA-26** QUANDO o IconButton é renderizado ENTÃO o nome acessível DEVE ser o rótulo, o tipo DEVE ser "botão" e o ícone interno DEVE ter 20 pixels e ficar escondido do leitor de tela. Cobre RN-19, RN-20.
- **CA-27** QUANDO alguém escreve um IconButton sem rótulo ou com conteúdo interno ENTÃO a checagem de tipos DEVE recusar. Cobre RN-19.
- **CA-28** QUANDO o IconButton recebe referência, classe extra, pressionado, expandido, controla, ação de clique ou desabilitado ENTÃO eles DEVEM chegar ao botão, e desabilitado NÃO DEVE chamar a ação. Cobre RN-20.

Chip

- **CA-29** QUANDO o Chip é renderizado ENTÃO ele DEVE mostrar o conteúdo em fonte mono, ou do corpo quando pedido, sem receber foco e sem papel de controle. Cobre RN-21.

Badge

- **CA-30** QUANDO o Badge é renderizado só com o rótulo ENTÃO ele DEVE usar o tom de sucesso, mostrar o rótulo e um ponto escondido do leitor de tela. Cobre RN-22.
- **CA-31** QUANDO os tons aviso e perigo são escolhidos ENTÃO a classe do tom DEVE ser aplicada, e um tom fora dos três DEVE ser recusado pela checagem de tipos, assim como o Badge sem rótulo. Cobre RN-22.

Skeleton

- **CA-32** QUANDO o Skeleton é renderizado sem propriedades ENTÃO ele DEVE ser uma linha de largura total, escondida do leitor de tela, sem região de status. Cobre RN-24, RN-25.
- **CA-33** QUANDO cada forma e cada largura são escolhidas ENTÃO a classe correspondente DEVE ser aplicada. Cobre RN-24.
- **CA-34** QUANDO o Skeleton recebe o texto de aviso ENTÃO DEVE existir uma região de status com esse texto, lida só pelo leitor de tela. QUANDO o texto é vazio ENTÃO não DEVE haver região. Cobre RN-02, RN-25, RN-34.

TextField

- **CA-35** QUANDO o TextField é renderizado só com o rótulo ENTÃO o campo DEVE ser de uma linha, do tipo texto, com o rótulo como nome acessível, sem mensagem e sem marca de inválido. Cobre RN-26.
- **CA-36** QUANDO o campo de várias linhas é pedido ENTÃO DEVE aparecer uma área de texto com 4 linhas, ou com o número de linhas pedido. Cobre RN-26.
- **CA-37** QUANDO nome, valor, valor inicial, texto de exemplo, tamanho máximo, desabilitado, autopreenchimento, tipo de teclado, ação de mudança e ação de saída do campo são passados ENTÃO eles DEVEM chegar ao campo e as ações DEVEM ser chamadas. Cobre RN-26.
- **CA-38** QUANDO há dica e não há erro ENTÃO a dica DEVE aparecer e descrever o campo. Cobre RN-26.
- **CA-59** QUANDO a dica é texto vazio e não há erro ENTÃO o campo DEVE se comportar como sem dica: sem mensagem e sem descrição pela mensagem. Cobre RN-34.
- **CA-39** QUANDO há erro ENTÃO o campo DEVE ser marcado como inválido, a mensagem DEVE descrever o campo e ser anunciada como alerta, e a dica NÃO DEVE aparecer. Cobre RN-27.
- **CA-40** QUANDO há erro e o anúncio está desligado ENTÃO a mensagem DEVE descrever o campo sem ser alerta. Cobre RN-27.
- **CA-41** QUANDO o erro é vazio ENTÃO o campo DEVE se comportar como sem erro (dica visível, sem marca de inválido). Cobre RN-27, RN-29.
- **CA-42** QUANDO uma descrição extra é informada ENTÃO o campo DEVE ser descrito por ela e pela mensagem, quando houver mensagem. Cobre RN-26.
- **CA-43** QUANDO o campo é obrigatório ENTÃO ele DEVE ser marcado como obrigatório, e o nome acessível DEVE ser só o rótulo, sem asterisco. Cobre RN-28.
- **CA-44** QUANDO a reserva de espaço está ligada e não há mensagem ENTÃO a linha da mensagem DEVE existir vazia. Cobre RN-26.
- **CA-45** QUANDO um complemento do rótulo é passado ENTÃO ele DEVE aparecer na linha do rótulo, fora do nome acessível do campo. Cobre RN-26.
- **CA-46** QUANDO uma referência de campo é passada ENTÃO ela DEVE apontar para o campo, de uma ou de várias linhas. Cobre RN-26.
- **CA-47** QUANDO a opção de focar no erro está ligada e o erro passa de vazio para preenchido ENTÃO o foco DEVE ir ao campo. Cobre RN-29.
- **CA-48** QUANDO a opção está desligada (o padrão) e o erro aparece, por exemplo numa validação ao sair do campo ENTÃO o foco NÃO DEVE mudar. Cobre RN-29.
- **CA-49** QUANDO o campo é renderizado de novo com o mesmo erro ENTÃO o foco NÃO DEVE voltar a ele. Cobre RN-29.
- **CA-50** QUANDO o erro passa a ser texto vazio ENTÃO o foco NÃO DEVE mudar. Cobre RN-29.
- **CA-51** QUANDO o erro troca de um texto para outro, quando o campo já nasce com erro, ou quando a opção é ligada com um erro já presente ENTÃO o foco NÃO DEVE mudar. Cobre RN-29.

Tela

- **CA-52** QUANDO os controles (Button, IconButton e TextField) aparecem no celular ENTÃO a área de toque DEVE ter pelo menos a altura mínima de toque do kit (2,75rem), e o texto do campo DEVE ter pelo menos 16 pixels, para o celular não aproximar a tela ao tocar.
- **CA-53** QUANDO os componentes aparecem em tela de computador ENTÃO a aparência DEVE ser a mesma do portfólio hoje, salvo os dois tons novos, os tokens novos e os ajustes de tipografia que vêm dos tokens do kit. Verificado por QA e Designer.
- **CA-54** QUANDO um controle recebe foco pelo teclado ENTÃO DEVE aparecer o contorno de foco de 2 pixels na cor de foco, afastado 2 pixels, sem depender de estilo global de quem usa o kit.

## Critérios de sucesso

- Os 8 componentes saem da entrada pública do pacote, com tipos, e um consumidor de teste os usa com a checagem de tipos passando.
- A suíte completa, a checagem de tipos e o build passam, e nenhum componente tem violação de acessibilidade.
- O portfólio consegue trocar as cópias locais pelos componentes do kit sem mudar o comportamento (a troca em si fica para outra issue).
- A wiki descreve os componentes como estão no kit, depois da implementação.

## Fora do escopo

- Migrar o portfólio para o pacote: outra issue.
- Faixa de aviso (Banner) e qualquer tom de Badge além dos três: decisão a.
- Ícones de marca: decisão b.
- Tokens de movimento (durações e curva): a decisão "Movimento nos tokens" segue aberta no roadmap. As durações ficam fixas no arquivo de estilos dos componentes.
- Coordenar o foco entre vários campos (por exemplo, "só o primeiro campo inválido"): o componente não sabe dos outros campos. Quem usa liga a opção só no campo certo.
- Outros componentes do portfólio (link em forma de botão, grupo de filtros, alternador de tema): ficam para depois.
- Repassar atributos extras em Chip, Badge, Icon, Spinner e Skeleton: o portfólio não faz, e o pedido não pede.
- Testes em navegador real: o que só a tela mostra (contraste aplicado, animação parada na prática, foco visível) fica com QA e Designer.

## Desenho

### Peças e contratos

| Peça | Papel | Contrato |
| --- | --- | --- |
| Pasta dos componentes | Um arquivo por componente, um símbolo com `export default` | Proposta: `src/components/<Nome>.tsx`, testes em `src/components/test/<Nome>.test.tsx`, apoio dos ícones em `src/components/icon/` |
| Contrato dos ícones (T2) | Fixa os nomes e os tamanhos antes do Icon | `iconNames.ts` (lista dos 23 nomes, `as const`), `IconName.ts` (tipo derivado da lista), `IconSize.ts` (`12 \| 13 \| ... \| 20`). Cada um com `export default` |
| Texto só para leitor de tela (T2) | Usado por Spinner e Skeleton | Classe `uk-visually-hidden` no `components.css`, com as mesmas regras do apoio do portfólio. Não é exportada como componente |
| Entrada pública | `src/index.ts` | Uma linha `export { default as <Nome> } from "./components/<Nome>.tsx"` por componente, em ordem alfabética, mais as linhas `export type { default as IconName }` e `export type { default as IconSize }` (RN-33) |
| Arquivo de estilos | `src/styles/components.css` | A regra de `box-sizing` atual e, depois, um bloco de regras por componente, sem comentários, na ordem: utilitário de texto escondido, Icon, Spinner, Chip, Badge, Skeleton, Button, IconButton, TextField |
| Movimento reduzido | Para Spinner e Skeleton (animação) e Button e IconButton (transições e encolher ao clicar) | Dentro de `@media (prefers-reduced-motion: reduce)`, com o seletor `:root:not([data-motion])` antes da classe, e fora dela com `:root[data-motion="reduced"]` antes da classe. Spinner e Skeleton com `animation: none`; Button e IconButton com `transition: none` e sem `transform` ao clicar. Mesmo modelo do `data-theme` do kit: o atributo manda; sem ele, vale o sistema (RN-30, RN-31) |
| Tipos entregues (T1) | Vários `.d.ts` no pacote | Nenhum `#src/` nem `.ts` nos `.d.ts`. Todos os `.d.ts` gerados entram no pacote |

### Nomes das classes

Bloco e modificador, sempre com `uk-`. Exemplos: `uk-button`, `uk-button--primary`, `uk-button--sm`, `uk-button--full-width`, `uk-icon-button`, `uk-icon`, `uk-spinner`, `uk-spinner__arc`, `uk-chip`, `uk-chip--body`, `uk-badge`, `uk-badge--warning`, `uk-badge__dot`, `uk-skeleton`, `uk-skeleton--title`, `uk-skeleton--medium`, `uk-text-field`, `uk-text-field__label`, `uk-text-field__label--required`, `uk-text-field__control`, `uk-text-field__control--invalid`, `uk-text-field__message`, `uk-text-field__hint`, `uk-text-field__error`. Animações: `uk-spin` e `uk-shimmer`.

### De onde vêm os valores do estilo

O portfólio usa variáveis que o `tokens.css` do kit não tem. Mapa proposto:

| Portfólio | No kit | Observação |
| --- | --- | --- |
| `--text-body-md`, `--text-body-sm`, `--text-caption`, `--text-label-sm`, `--text-chip` | `--font-size-body`, `--font-size-body-sm`, `--font-size-caption`, `--font-size-label`, `--font-size-chip` | O Chip passa de 12 para 11 pixels, o valor dos tokens do kit, que são a fonte de verdade |
| `--font-body`, `--font-mono`, cores, espaço, raio, `--hit-min` | Mesmo nome | |
| `--brand-gradient` | Composto no estilo: degradê de 180 graus de `--brand-primary` para `--brand-variant` | Não muda por tema |
| `--border-width`, `--weight-medium`, `--weight-semibold`, `--ratio-media`, `--press-scale`, `--ease`, `--dur-fast`, `--dur-spin`, `--dur-shimmer` | Valor fixo no estilo: 1px, 500, 600, 16/9, 0.97, `cubic-bezier(0.2, 0, 0.2, 1)`, 120ms, 700ms, 1.4s | Não mudam por tema. Ficam fixos (RN-32) |
| `--brand-hover-brightness` (0.94 claro, 0.82 escuro) | `--brand-hover-start` e `--brand-hover-end` (T3), num degradê de 180 graus | Substituem o filtro de brilho (RN-32) |
| `--skeleton-base` e `--skeleton-sheen` | `--skeleton-base` e `--skeleton-sheen` (T3) | Valor próprio, sem apontar para `bg-placeholder` (RN-32) |
| Foco global `:focus-visible` | Regra própria em Button, IconButton e TextField | 2px em `--focus-ring`, afastamento 2px |

### Testes de tipo sem comentários

A regra do projeto proíbe qualquer comentário. Por decisão do usuário, até o claude-kit esclarecer, diretivas como `@ts-expect-error` contam como comentário proibido. Os critérios de "não compila" (CA-14, CA-25, CA-27, CA-31) usam o `expectTypeOf` do Vitest dentro dos `.test.tsx`, que o `npm run typecheck` confere, por exemplo `expectTypeOf<{ icon: "close" }>().not.toExtend<ComponentProps<typeof IconButton>>()`. O vermelho é provado afrouxando o tipo (por exemplo, rótulo opcional) e vendo o typecheck falhar. Se o `expectTypeOf` da versão instalada não servir, a alternativa é um tipo condicional em arquivo de teste, também sem comentário.

### Movimento reduzido nos testes

O jsdom não avalia `@media` nem roda animação. Por isso o teste do movimento é um `node:test` que lê o `components.css` e confere que existe, para cada classe que anima, uma regra com `animation: none` em cada uma das duas vias. A parada na prática fica com QA.

### Riscos técnicos

- Hoje o pacote só entrega `dist/index.d.ts`. Com componentes, o `tsc` gera um `.d.ts` por arquivo em subpastas, e eles ficariam de fora.
- Os imports internos `#src/...` apareceriam nos `.d.ts` e quebrariam no consumidor, porque `src/` não vai no pacote. O teste da #8 "sem `#src` nos `.d.ts`" passaria a falhar.
- A sugestão adiada da #8 (a entrada do build só vale para o JavaScript, e os tipos seguem fixos na entrada pública) foi adiada pelo usuário "para o primeiro componente". Entra na T1.
- O Vite precisa resolver os apelidos `#src/...` ao empacotar. A T1 prova isso.
- Dois devs na mesma worktree: `git commit -- src/index.ts` leva junto a linha não commitada do outro. Ver o protocolo de arquivo compartilhado no plano.

## Plano de execução

Typecheck: medido em 0,22 s, não é lento. Fica no gate de cada tarefa.
Formatador e linter: o projeto não tem nenhum dos dois, nem CI. O item de formatação e lint fica como "não se aplica".
Linha de base: `npm test` com 101 testes `node:test` e 4 Vitest passando.

### Protocolo de arquivo compartilhado (mesma worktree)

Dev A e Dev B usam a mesma worktree e a mesma branch, e editam `src/styles/components.css` e `src/index.ts`. Um commit com caminho leva o arquivo inteiro, inclusive a parte não commitada do outro dev. Por decisão do usuário (resposta U-06), os dois devs ficam na mesma worktree; o rebase da decisão d é só o da branch depois da mesclagem do PR #11 (T13). Entre os devs vale este protocolo:

1. Antes de editar um arquivo compartilhado, rode `git diff HEAD -- <arquivo>`. Se houver mudança do outro dev, espere ele commitar.
2. Edite o arquivo compartilhado no fim da tarefa, já com o resto pronto, e commite em seguida, no mesmo passo.
3. Antes do commit, `git diff HEAD -- <arquivo>` precisa mostrar só o seu bloco e a sua linha.
4. Se a suíte ou o typecheck quebrar por arquivo do outro dev (teste vermelho dele, arquivo pela metade), isole a falha numa worktree própria, como manda o padrão de git, e nunca use stash, reset ou restore.

### Fases

- **Fase 1 (paralelo):** T1 [P] (Dev A), T2 [P] (Dev B), T3 [P] (o dev que estiver livre; proposta: Dev B). Tudo começa quando a especificação for aprovada.
  - Cada dev faz as próprias tarefas na ordem listada no plano; o campo Dev já define essa sequência, sem dependência artificial entre elas.
  - Gate de fase: `npm run build`, `npm test`, `npm run typecheck` e `npm pack --dry-run`.
- **Fase 2 (paralelo entre devs, depois do commit de tokens da T3):** Dev A: T4 [P], depois T5 [P]. Dev B: T6 [P], T7 [P], depois T8 [P].
  - Gate de fase: `npm run build`, `npm test`, `npm run typecheck` e `npm pack --dry-run`.
- **Fase 3 (paralelo entre devs):** Dev A: T9 [P], depois T10 [P]. Dev B: T11 [P].
  - Gate de fase: `npm run build`, `npm test`, `npm run typecheck` e `npm pack --dry-run`.
- **Fase 4 (sequencial):** T12 (Dev A).
  - Gate de fase: o mesmo, mais o consumidor de teste com os 8 componentes. Depois, revisão.
- **Fase 5 (depois da mesclagem do PR #11):** T13 (Dev A).
  - Gate de fase: o mesmo da fase 4, depois do rebase.
- **Fase 6 (wiki, só depois do aviso da orchestrator):** T14.
  - Gate de fase: releitura das páginas e conferência dos links.

## Tarefas

### T1 [P] Preparar o build para entregar os tipos de vários componentes

- **O quê:** fazer o build entregar todos os `.d.ts` gerados, sem `#src/` nem `.ts` neles, provar que o Vite resolve `#src/...`, e tratar a sugestão adiada da #8 sobre a entrada dos tipos.
- **Onde:** `src/build/` (reescrita das declarações e `buildPackage`), `tsconfig.build.json`, `package.json` (`files`), `scripts/test/build.test.ts`, `scripts/test/packageContents.test.ts`, testes em `src/build/test/`.
- **Dev:** Dev A.
- **Depende de:** nada.
- **Reaproveita:** `rewriteDeclarationExtensions`, `emitDeclarations`, `buildPackage`, o consumidor de teste e o teste de conteúdo do pacote da #8.
- **Atende:** RN-04, CA-04, CA-05.
- **Pronto quando:**
  - Um conjunto de prova em pasta temporária, com um componente em subpasta que importa outro por `#src/...`, gera `index.js` sem `#src` e `.d.ts` sem `#src/` nem `.ts`, com os caminhos relativos certos (proposta: o build troca `#src/x.ts` pelo caminho relativo `.js` equivalente).
  - O build usa a mesma entrada para o JavaScript e para os tipos (sugestão adiada da #8, confirmada pelo usuário na resposta U-07), com teste que gera os tipos a partir de uma entrada diferente da pública.
  - `files` passa a incluir os `.d.ts` das subpastas da saída, sem incluir o catálogo. Mudança de regra do teste de conteúdo do pacote da #4/#8, justificada pela entrega de vários componentes.
  - Um consumidor de teste instalado a partir do `npm pack` importa o componente de prova e passa na checagem de tipos.
  - Não mexe em `src/index.ts` nem em `components.css`.
  - Commit: `Build :rocket: [#9] Entrega os tipos de todos os componentes sem apelidos internos`.
- **Teste:** unitário e integração (`node:test`). Deve falhar primeiro: "não deixa #src nos tipos gerados" com o conjunto de prova.
- **Gate:** `npm run typecheck`, os testes de build, `npm test`, `npm pack --dry-run`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit d4f45b0). Vermelho: `buildPackageProbe.test.ts` falhou com TS6059 ("src/index.ts is not under rootDir"), `rewriteInternalAliases.test.ts` por módulo inexistente e `packageContents` com "faltava dist/components/Chip.d.ts". Mudanças: `rewriteInternalAliases` troca `#src/x.ts` pelo caminho relativo `.js`; `emitDeclarations` gera os tipos da mesma entrada do JavaScript com um tsconfig temporário (sugestão adiada da #8); o `tsconfig.build.json` perdeu o `files` e o `rewriteRelativeImportExtensions` (TS2877); `files` do pacote passa a `dist/**/*.d.ts`, sem o catálogo. Mudança de regra no teste de conteúdo do pacote: a lista passa a incluir todos os `.d.ts` gerados. Depois: 127 testes Node e 37 Vitest passando, typecheck limpo.

### T2 [P] Fixar o contrato dos ícones e o texto só para leitor de tela

- **O quê:** criar a lista dos 23 nomes de ícone, os tipos de nome e de tamanho, e a classe de texto escondido usada por Spinner e Skeleton.
- **Onde:** `src/components/icon/iconNames.ts`, `src/components/icon/IconName.ts`, `src/components/icon/IconSize.ts`, `src/styles/components.css` (bloco `uk-visually-hidden`), teste em `src/components/test/` (Vitest) e verificação de prefixo existente.
- **Dev:** Dev B.
- **Depende de:** nada.
- **Reaproveita:** a lista de nomes e o tipo de tamanho do portfólio; o apoio de texto escondido do portfólio.
- **Atende:** RN-12, RN-14, CA-01, CA-14 (parte de tipos).
- **Pronto quando:**
  - A lista tem exatamente os 23 nomes da RN-12, sem `github` nem `linkedin`, e o teste confere isso.
  - O tipo de nome recusa `github` e um nome inventado, e o tipo de tamanho recusa 11 e 21 (`expectTypeOf`, sem comentário).
  - A classe `uk-visually-hidden` existe no `components.css` e a verificação de prefixo passa.
  - Segue o protocolo de arquivo compartilhado para o `components.css`.
  - Commit: `Feat :sparkles: [#9] Adiciona os nomes de ícone, os tamanhos e o texto só para leitor de tela`.
- **Teste:** unitário (Vitest e typecheck). Deve falhar primeiro: "a lista de ícones tem os 23 nomes do kit".
- **Gate:** `npm run typecheck`, o teste da tarefa, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 12ee7c7). Vermelho: `iconContract.test.tsx` por módulo `../icon/iconNames.ts` inexistente e `visuallyHidden.test.ts` por classe ausente. 23 nomes de ícone em camelCase, sem `github` nem `linkedin`. Depois: 8 Vitest, 13 `node:test` de `src/styles` e typecheck limpo.

### T3 [P] Ajustar o texto fraco do claro e a borda forte do escuro e criar os tokens do Skeleton e do hover

- **O quê:** aplicar os dois tons aprovados, criar os tokens novos do Skeleton (base e brilho) e do hover do botão principal nos dois temas, e corrigir o texto de uso do `neutral-700`, em um commit só de tokens, com teste primeiro.
- **Valores aprovados pelo usuário:**
  - `text-weak` no claro: de `#4a4643` para `#565250` (7,35:1 sobre `bg-page` claro; 6,79:1 sobre `bg-raised` claro, conferido no cálculo).
  - `border-strong` no escuro: de `#3a3a38` para `#69655f` (3,04:1 sobre `bg-page` escuro).
  - O Badge usa os pares `warning-*` e `danger-*` que já existem (superfície e tinta, nos dois temas), sem token novo.
  - Tokens novos (RN-32), nos dois temas, cada um com papel e valor próprios:

    | Token | Claro | Escuro |
    | --- | --- | --- |
    | `skeleton-base` | `#eae6df` | `#242422` |
    | `skeleton-sheen` | `#f3f0ea` | `#302f2c` |
    | `brand-hover-start` | `#f0c000` | `#d1a700` |
    | `brand-hover-end` | `#e38800` | `#c67700` |

  - Contraste do texto `#202020` (`brand-ink`) sobre o hover, conferido no cálculo: claro 9,50:1 no topo e 6,04:1 na base; escuro 7,17:1 no topo e 4,69:1 na base.
- **Onde:** `tokens/tokens.json` (`text-weak` claro, `border-strong` escuro, os quatro tokens novos com texto de uso, o texto de uso dos dois tons alterados e o do `neutral-700`, que diz "texto secundario" e ficou desatualizado), teste em `src/tokens/test/` (sobre o JSON ou o `tokens.css` gerado), com uma função de cálculo de contraste se o teste precisar.
- **Dev:** o dev livre quando a especificação for aprovada (proposta: Dev B).
- **Depende de:** a aprovação da especificação pelo usuário. Não mexe em arquivo compartilhado.
- **Reaproveita:** o arquivo de tokens, a geração do `tokens.css` e o bloco "tokens.json do design system" do teste de tokens.
- **Atende:** RN-09, RN-10, RN-11, RN-32, CA-09, CA-10, CA-11, CA-57.
- **Pronto quando:**
  - O teste confere os valores aprovados: o texto fraco do claro tem 4,5:1 ou mais sobre `bg-page` e `bg-raised` claros e contraste menor que o do `text-body`; a borda forte do escuro tem 3:1 ou mais sobre `bg-page` escuro e é diferente da `border-subtle`.
  - O teste do JSON confere os quatro tokens novos com os valores aprovados, e o teste do `tokens.css` gerado confere que eles aparecem no tema claro, no escuro pelo atributo e no escuro pela preferência do sistema.
  - O teste de contraste confere `brand-ink` com 4,5:1 ou mais sobre `brand-hover-start` e `brand-hover-end`, nos dois temas.
  - O texto de uso do `neutral-700` deixa de dizer que é o tom do texto secundário. O `text-weak` do claro passa a usar `#565250`, que não está na escala neutra. A redação é conferida com o Designer.
  - Catálogo conferido: nenhum teste de `src/catalog` nem de `src/tokens` depende dos valores antigos. O `#4a4643` do teste do catálogo é um dado de exemplo do `text-body`, que não muda, e os testes sobre o arquivo de tokens real não conferem esses dois valores. Nenhum ajuste de teste do catálogo é previsto. Se algum aparecer, ele é relatado na entrega.
  - O commit só tem tokens e o teste, e vem antes de qualquer commit de componente.
  - Commit: `Feat :sparkles: [#9] Ajusta o texto fraco do tema claro e a borda forte do tema escuro`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro, com os valores de hoje: "o texto fraco do claro tem contraste menor que o texto corrido" (hoje os dois são iguais) e "a borda forte do escuro tem 3:1 sobre o fundo da página" (hoje 1,54:1), mais "os tokens do Skeleton e do hover existem nos dois temas com os valores aprovados" (no JSON e no CSS gerado). O vermelho vai na entrega.
- **Gate:** `npm run typecheck`, o teste da tarefa, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 66889d0, só tokens). Vermelho: 15 falhas em `buildTokensCss.test.ts`. Depois: 33 de 33 no arquivo, typecheck limpo. O catálogo não depende dos valores antigos. A nova descrição do `neutral-700` é "Escala neutra. Tom de texto corrido no tema claro.", e o Designer ainda a está conferindo. Depois, o commit 2fd1b5b ajustou a redação das descrições de `neutral-700`, `text-weak` e `border-strong`, como sugerido pelo Designer; nenhum teste afetado.

### T4 [P] Portar o Icon

- **O quê:** criar o Icon com os 23 desenhos, exportado pela entrada pública.
- **Onde:** `src/components/Icon.tsx`, desenhos em `src/components/icon/` (proposta: `iconDrawings.tsx`), `src/components/test/Icon.test.tsx`, `src/styles/components.css` (bloco do Icon), `src/index.ts`.
- **Dev:** Dev A.
- **Depende de:** T1, T2, T3.
- **Reaproveita:** os desenhos do Icon do portfólio (sem os de marca) e o contrato da T2.
- **Atende:** RN-02, RN-03, RN-04, RN-12, RN-13, RN-14, RN-33, CA-58, CA-01, CA-02, CA-03, CA-12, CA-13, CA-14, CA-15.
- **Pronto quando:**
  - Os testes cobrem: atributos de decorativo, sem foco, cor do texto e traço 2; 16 pixels por padrão; 12 e 20 nos limites; cada um dos 23 nomes desenha algo; só a estrela é preenchida; nome e tamanho inválidos recusados pelo tipo; axe sem violação dentro de um botão com nome.
  - Exportado em `src/index.ts`, junto com as linhas `export type` de `IconName` e `IconSize` (RN-33), com teste de tipo que os importa pela entrada pública. Segue o protocolo de arquivo compartilhado.
  - Commit: `Feat :sparkles: [#9] Adiciona o componente Icon`.
- **Teste:** unitário (Vitest). Deve falhar primeiro: "o ícone é escondido do leitor de tela e não recebe foco".
- **Gate:** `npm run typecheck`, o teste do Icon, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 941b34c). Vermelho: `Icon.test.tsx` com mais de 20 falhas, mais o typecheck. Depois: Vitest 70 de 70, Node 127 de 127, typecheck e build ok. Os tipos recusam `github`, `linkedin`, nome inexistente e os tamanhos 11 e 21. O teste do consumidor passou a ligar `react` e `@types/react`, porque os `.d.ts` dos componentes importam o React.

### T5 [P] Portar o Spinner, com parada no movimento reduzido

- **O quê:** criar o Spinner, com giro de 700 milissegundos e as duas vias de movimento reduzido no estilo do kit.
- **Onde:** `src/components/Spinner.tsx`, `src/components/test/Spinner.test.tsx`, `src/styles/components.css` (bloco do Spinner), teste do estilo em `src/styles/test/` (proposta: `spinnerMotion.test.ts`), `src/index.ts`.
- **Dev:** Dev A.
- **Depende de:** T4.
- **Reaproveita:** Icon (`spinner`), `uk-visually-hidden` da T2, o Spinner do portfólio.
- **Atende:** RN-02, RN-03, RN-04, RN-08, RN-23, RN-30, CA-01, CA-03, CA-06, CA-07, CA-08, CA-16, CA-17, CA-18, CA-55.
- **Pronto quando:**
  - Os testes cobrem: sem rótulo escondido e com 14 pixels; com rótulo vira status e o texto é lido; rótulo vazio igual a sem rótulo, sem região de status (RN-34); 12 e 20 nos limites; axe sem violação nos dois casos.
  - O teste de estilo confere `uk-spin` em 700ms linear infinito, e `animation: none` na via do sistema e na via do atributo.
  - Exportado em `src/index.ts`. Segue o protocolo de arquivo compartilhado.
  - Commit: `Feat :sparkles: [#9] Adiciona o componente Spinner`.
- **Teste:** unitário (Vitest) e `node:test` do estilo. Devem falhar primeiro: "com rótulo, o spinner vira região de status" e "o giro para com movimento reduzido do sistema".
- **Gate:** `npm run typecheck`, os testes da tarefa, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 2345637). Vermelho: 6 falhas em `Spinner.test.tsx` e 3 em `spinnerMotion.test.ts`. Depois: Vitest 79 de 79 (incluindo os do Dev B), Node 131 de 131, typecheck e build ok. `uk-spin` em 700ms linear, com `animation: none` pelas duas vias.

### T6 [P] Portar o Chip

- **O quê:** criar o Chip, com fonte mono ou do corpo.
- **Onde:** `src/components/Chip.tsx`, `src/components/test/Chip.test.tsx`, `src/styles/components.css` (bloco do Chip), `src/index.ts`.
- **Dev:** Dev B.
- **Depende de:** T1, T3.
- **Reaproveita:** o Chip e os testes do portfólio.
- **Atende:** RN-02, RN-03, RN-04, RN-21, CA-01, CA-02, CA-03, CA-29.
- **Pronto quando:**
  - Os testes cobrem: conteúdo mostrado; mono por padrão e corpo quando pedido; sem foco e sem papel de controle; conteúdo vazio renderiza sem defesa (RN-35); axe sem violação numa lista de chips.
  - Exportado em `src/index.ts`. Segue o protocolo de arquivo compartilhado.
  - Commit: `Feat :sparkles: [#9] Adiciona o componente Chip`.
- **Teste:** unitário (Vitest). Deve falhar primeiro: "usa fonte do corpo quando pedido".
- **Gate:** `npm run typecheck`, o teste do Chip, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 2562168). Vermelho: `Chip.test.tsx` por import de `../Chip.tsx` inexistente. Depois: 7 testes do Chip passando e typecheck limpo. Sem teste de CSS próprio além da verificação de prefixo.

### T7 [P] Portar o Badge com tons

- **O quê:** criar o Badge, a partir do selo de disponibilidade, com os tons sucesso, aviso e perigo.
- **Onde:** `src/components/Badge.tsx`, `src/components/test/Badge.test.tsx`, `src/styles/components.css` (bloco do Badge, com `success-*`, `warning-*` e `danger-*`), `src/index.ts`.
- **Dev:** Dev B.
- **Depende de:** T1, T3.
- **Reaproveita:** o selo de disponibilidade do portfólio e os tokens de superfície e tinta dos três tons.
- **Atende:** RN-02, RN-03, RN-04, RN-22, CA-01, CA-02, CA-03, CA-30, CA-31.
- **Pronto quando:**
  - Os testes cobrem: sucesso por padrão; aviso e perigo com a classe certa; rótulo visível; ponto escondido; tom inválido e falta de rótulo recusados pelo tipo; rótulo vazio renderiza sem defesa (RN-35); axe sem violação nos três tons.
  - Exportado em `src/index.ts`. Segue o protocolo de arquivo compartilhado.
  - Commit: `Feat :sparkles: [#9] Adiciona o componente Badge com os tons de sucesso, aviso e perigo`.
- **Teste:** unitário (Vitest). Deve falhar primeiro: "usa o tom de aviso quando pedido".
- **Gate:** `npm run typecheck`, o teste do Badge, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit e178f96). Vermelho: `Badge.test.tsx` por import inexistente; prova de tipo: com o rótulo opcional, o typecheck acusa 2 erros. Depois: 8 testes do Badge passando. Sem teste de CSS próprio além da verificação de prefixo.

### T8 [P] Portar o Skeleton, com aviso por propriedade e parada no movimento reduzido

- **O quê:** criar o Skeleton com formas e larguras, o texto de aviso opcional e as duas vias de movimento reduzido.
- **Onde:** `src/components/Skeleton.tsx`, `src/components/test/Skeleton.test.tsx`, `src/styles/components.css` (bloco do Skeleton), teste do estilo em `src/styles/test/` (proposta: `skeletonMotion.test.ts`), `src/index.ts`.
- **Dev:** Dev B.
- **Depende de:** T1, T2, T3.
- **Reaproveita:** `uk-visually-hidden` da T2 e o Skeleton do portfólio, trocando o texto traduzido pelo texto recebido.
- **Atende:** RN-02, RN-03, RN-04, RN-08, RN-24, RN-25, RN-30, RN-32, CA-01, CA-03, CA-06, CA-07, CA-08, CA-32, CA-33, CA-34, CA-55, CA-57.
- **Pronto quando:**
  - Os testes cobrem: linha e largura total por padrão; cada forma e largura; escondido do leitor de tela; sem região de status sem aviso; com aviso, região de status com o texto; aviso vazio sem região (RN-34); axe sem violação com e sem aviso.
  - O teste de estilo confere `uk-shimmer` em ciclos de 1,4s, e `animation: none` nas duas vias.
  - A base e o brilho usam os tokens novos da T3 (RN-32).
  - Exportado em `src/index.ts`. Segue o protocolo de arquivo compartilhado.
  - Commit: `Feat :sparkles: [#9] Adiciona o componente Skeleton`.
- **Teste:** unitário (Vitest) e `node:test` do estilo. Devem falhar primeiro: "anuncia o texto de aviso numa região de status" e "o brilho para com movimento reduzido marcado pela página".
- **Gate:** `npm run typecheck`, os testes da tarefa, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 24d0609). Vermelho: `Skeleton.test.tsx` por import inexistente e `skeletonMotion.test.ts` com 5 de 5 falhas. Depois: 14 Vitest e 5 `node:test` passando e typecheck limpo. Base e brilho usam `skeleton-base` e `skeleton-sheen`.

### T9 [P] Portar o Button

- **O quê:** criar o Button com variações, tamanhos, largura total, ícone, carregando e repasse de atributos.
- **Onde:** `src/components/Button.tsx`, `src/components/test/Button.test.tsx`, `src/styles/components.css` (bloco do Button), `src/index.ts`.
- **Dev:** Dev A.
- **Depende de:** T1, T3, T5.
- **Reaproveita:** Icon, Spinner e o Button do portfólio.
- **Atende:** RN-02, RN-03, RN-04, RN-15, RN-16, RN-17, RN-18, RN-31, RN-32, CA-56, CA-57, CA-01, CA-02, CA-03, CA-19 a CA-25, CA-52, CA-54.
- **Pronto quando:**
  - Os testes cobrem: padrões (principal, médio, tipo "botão"); cada variação, tamanho e largura total; classe extra mantida; ícone no início e no fim e fora do nome; carregando com indicador na posição do ícone, ocupado, indisponível, focável e sem chamar a ação; desabilitado sem chamar a ação; tipo "enviar", referência e atributos repassados; falta de texto recusada pelo tipo; texto vazio acusado pelo axe; axe sem violação em cada variação e carregando.
  - O estilo tem altura mínima de toque e contorno de foco próprio. O hover do principal é o degradê de 180 graus de `--brand-hover-start` para `--brand-hover-end`, sem `filter`, com ícone, indicador e texto em `--brand-ink`. Um teste de estilo (`node:test`) confere isso.
  - Teste de estilo (`node:test`, proposta: `buttonMotion.test.ts`) confere que, nas duas vias de movimento reduzido, o Button fica sem transição e sem encolher ao clicar (RN-31).
  - Exportado em `src/index.ts`. Segue o protocolo de arquivo compartilhado.
  - Commit: `Feat :sparkles: [#9] Adiciona o componente Button`.
- **Teste:** unitário (Vitest). Deve falhar primeiro: "carregando, o clique não chama a ação".
- **Gate:** `npm run typecheck`, o teste do Button, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 8046099). Vermelho: `Button.test.tsx` com o componente nulo deu 20 falhas e `buttonMotion.test.ts` 7 falhas contra o CSS anterior; prova de tipo: com o texto opcional, o typecheck falha. O hover do principal é `linear-gradient(180deg, brand-hover-start, brand-hover-end)`, sem `filter`; transições e encolher zerados pelas duas vias de movimento reduzido. Depois: Node 138, Vitest 101, typecheck e build ok.

### T10 [P] Portar o IconButton

- **O quê:** criar o IconButton com rótulo obrigatório como nome acessível e repasse de atributos.
- **Onde:** `src/components/IconButton.tsx`, `src/components/test/IconButton.test.tsx`, `src/styles/components.css` (bloco do IconButton), `src/index.ts`.
- **Dev:** Dev A.
- **Depende de:** T1, T3, T4.
- **Reaproveita:** Icon e o IconButton do portfólio.
- **Atende:** RN-02, RN-03, RN-04, RN-19, RN-20, RN-31, CA-56, CA-01, CA-02, CA-03, CA-26, CA-27, CA-28, CA-52, CA-54.
- **Pronto quando:**
  - Teste de estilo (`node:test`, proposta: `iconButtonMotion.test.ts`) confere que, nas duas vias de movimento reduzido, o IconButton fica sem transição e sem encolher ao clicar (RN-31).
  - Os testes cobrem: nome acessível igual ao rótulo; tipo "botão"; ícone de 20 pixels escondido; falta de rótulo e conteúdo interno recusados pelo tipo; referência, classe extra, pressionado, expandido, controla, clique e desabilitado repassados; desabilitado sem chamar a ação; rótulo vazio acusado pelo axe; axe sem violação no uso correto.
  - Exportado em `src/index.ts`. Segue o protocolo de arquivo compartilhado.
  - Commit: `Feat :sparkles: [#9] Adiciona o componente IconButton`.
- **Teste:** unitário (Vitest e typecheck). Deve falhar primeiro: "o nome acessível é o rótulo".
- **Gate:** `npm run typecheck`, o teste do IconButton, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 926d7c3). Vermelho: 7 falhas em `IconButton.test.tsx` e 5 em `iconButtonMotion.test.ts`; prova de tipo: com o rótulo opcional, o typecheck falha. O `expectTypeOf` com `toExtend` não pega propriedade extra, então o teste usa `keyof Props` para provar que `children` e `aria-label` não existem. Depois: Node 143, Vitest 110.

### T11 [P] Portar o TextField, com foco opcional no erro

- **O quê:** criar o TextField com rótulo, dica, erro, várias linhas, obrigatório, reserva de espaço, repasse dos atributos de campo e a opção de focar no erro.
- **Onde:** `src/components/TextField.tsx`, o efeito do foco em arquivo próprio (proposta: `src/components/textField/useFocusOnError.ts`), `src/components/test/TextField.test.tsx`, `src/styles/components.css` (bloco do TextField), `src/index.ts`.
- **Dev:** Dev B.
- **Depende de:** T1, T3, T4.
- **Reaproveita:** Icon (`alert`), o TextField e os testes do portfólio. O efeito de foco do portfólio não serve como está: ele foca a cada troca de erro.
- **Atende:** RN-02, RN-03, RN-04, RN-26 a RN-29, RN-34, CA-59, CA-01, CA-02, CA-03, CA-35 a CA-51, CA-52, CA-54.
- **Pronto quando:**
  - Os testes cobrem cada critério de CA-35 a CA-51, incluindo erro vazio, dica vazia (CA-59), mesmo erro em nova renderização e os casos sem foco do CA-51.
  - O nome acessível com obrigatório é só o rótulo (asterisco desenhado pelo estilo, fora do nome).
  - O estilo usa `border-control` na borda, texto de 16 pixels, altura mínima de toque e contorno de foco próprio.
  - axe sem violação com dica, com erro, obrigatório e de várias linhas.
  - Exportado em `src/index.ts`. Segue o protocolo de arquivo compartilhado.
  - Commit: `Feat :sparkles: [#9] Adiciona o componente TextField`.
- **Teste:** unitário (Vitest). Deve falhar primeiro: "com erro, o campo é marcado como inválido e descrito pela mensagem", e na parte de foco, "não volta o foco ao campo quando o mesmo erro é renderizado de novo".
- **Gate:** `npm run typecheck`, o teste do TextField, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 35d073f). Vermelho com o efeito ingênuo do portfólio: 3 testes de foco falharam. O efeito final guarda o erro anterior e só foca na passagem de vazio para preenchido; um teste cobre que erro de texto vazio passando a preenchido também foca. Depois: 24 testes do TextField passando e typecheck limpo; axe limpo com dica, erro, obrigatório e várias linhas. Sem teste de CSS próprio além da verificação de prefixo.

### T12 Provar o pacote com os 8 componentes

- **O quê:** estender o teste do build e o consumidor de teste para conferir que o pacote gerado exporta os 8 componentes com tipos.
- **Onde:** `scripts/test/build.test.ts` e o consumidor de teste.
- **Dev:** Dev A.
- **Depende de:** T5 a T11.
- **Reaproveita:** o consumidor de teste da T1.
- **Atende:** RN-04, CA-04, CA-05.
- **Pronto quando:**
  - A biblioteca gerada exporta exatamente os 8 nomes, e nada do apoio a testes.
  - O consumidor usa os 8 componentes e os tipos `IconName` e `IconSize`, e passa na checagem de tipos.
  - Os `.d.ts` não têm `#src/` nem `.ts`, e o React continua fora da biblioteca.
  - Commit: `Test :test_tube: [#9] Confere os 8 componentes no pacote gerado`.
- **Teste:** integração (`node:test`). Deve falhar primeiro: "a biblioteca exporta os 8 componentes", antes de ajustar a lista esperada.
- **Gate:** `npm run typecheck`, `npm run build`, `npm test`, `npm pack --dry-run`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 3a53c7d). O consumidor em `build.test.ts` instala o pacote via `npm pack`. Testes: não instala `dist/catalog` (vermelho antes); exporta exatamente os 8 nomes; consumidor tipado com os 8 componentes mais `IconName` e `IconSize`; nome e tamanho de ícone inválidos recusados; sem `.ts` nem `#src` nos `.d.ts` instalados. Depois: 15 de 15 em `build.test.ts` e typecheck limpo.

### Correções da revisão parcial

Correções feitas depois da revisão parcial. Algumas tocaram arquivos fora do "Onde" das tarefas originais e ficam registradas aqui como correções de revisão.

- **B1** (bloqueio, commit cbc85ca): helper `cssOutsideMedia`; os quatro testes de movimento (Spinner, Skeleton, Button e IconButton) exigem a regra de `:root[data-motion="reduced"]` fora do `@media`. Vermelho: 8 testes falharam com as regras movidas para dentro do `@media`. Arquivos fora da tarefa original: os testes de movimento.
- **B2** (bloqueio, commit f2d81d6): o teste do conteúdo do pacote cria o próprio `dist/catalog/catalog-probe.html` e o remove ao fim. Vermelho: com `dist/catalog/` em `files`, o teste falhou. Arquivo fora da tarefa original: `packageContents.test.ts`.
- **S3** (sugestão, commit 0403762): `emitDeclarations` apaga os `.d.ts` antigos da pasta de saída antes de gerar. Vermelho: "não deixa tipos antigos que sobraram". Arquivos fora da tarefa original: `emitDeclarations` e o teste dele.
- **S4** (sugestão, commit c843ac0): a configuração temporária dos tipos vai para uma pasta do sistema, com `extends` e `files` absolutos e `typeRoots` apontando para `node_modules/@types` do projeto. Vermelho: EACCES ao gravar `tsconfig.entry.*` em pasta sem escrita. Arquivos fora da tarefa original: `emitDeclarations` e o teste dele.
- **S5** (sugestão): resolvida pela T12, com o consumidor instalado via `npm pack`.
- **S6** (sugestão): o commit 941b34c (T4) tocou `scripts/test/build.test.ts`, fora do "Onde" da T4, para ligar `react` e `@types/react` no consumidor. A justificativa está na mensagem do commit.

Suíte no último commit (c843ac0): 155 `node:test` e 134 Vitest passando, build ok, `npm pack --dry-run` com 29 arquivos.

Observações: Chip, Badge e TextField não têm teste de CSS próprio além da verificação de prefixo. O projeto não tem `jest-dom` nem `user-event`; os testes usam `fireEvent`.

### Correções da revisão final

Bloqueios do reviewer, corrigidos pelo Dev A, só em testes, sem mudança de código de produção:

- **Bloqueio 1** (commit 7c8d0ad): os quatro testes de movimento (Spinner, Skeleton, Button e IconButton) ganharam o teste "a regra sem atributo na página fica só dentro do @media de movimento reduzido", que recusa a regra `:root:not([data-motion]) .uk-<componente>` fora do `@media`. Mutação: tirar as regras de dentro dos `@media` de movimento reduzido no `components.css` derrubou os 4 testes novos e os 6 da via do sistema. Depois: 38 de 38 em `src/styles/test`.
- **Bloqueio 2** (commit b939254): dois casos novos no `TextField.test.tsx`, os dois começando sem erro. (i) Opção ligada: o erro A foca, o foco sai, vem o erro B e o foco não volta. (ii) Opção desligada: o erro aparece, a opção é ligada com o mesmo erro e o foco não muda. Mutações em `useFocusOnError.ts`: sem `previousError.current = error`, os 2 casos falham; atualizando o erro anterior só com a opção ligada, o caso (ii) falha. Depois: 26 de 26 no TextField.
- **S3** (sugestão, commit 0955fcb): removidos os `as SVGElement`, `as HTMLElement` e `as HTMLInputElement` e o `!` do `build.test.ts`, trocados por `assert.isNotNull`, `assert.instanceOf` e `assert.ok`. O comportamento não muda.

Gate depois das correções (0955fcb): typecheck e build ok, 159 `node:test` e 136 Vitest passando.

Sugestões da revisão final:

- **S1:** os Status de T6, T8, T11 e T12 passam a citar o typecheck limpo como evidência do gate, como o Dev A e o Dev B relataram em cada commit. Registrado.
- **S2:** o estilo do Chip, dos tons do Badge e do TextField (texto de 16 pixels, altura mínima de toque, contorno de foco, borda forte e de controle, CA-52 e CA-54) não tem teste de CSS próprio. Fica com o QA e o Designer, na validação visual.
- **S4:** os hovers do IconButton e do botão discreto não excluem o estado desabilitado, e o IconButton não tem estilo de desabilitado. Fica com o Designer. Tratada no commit e152fba (dev-front-2): o hover do IconButton exclui `:disabled` e `[aria-disabled="true"]` dentro do `@media (hover: hover)`; o IconButton desabilitado fica com `opacity: 0.5` e `cursor: not-allowed`; o hover do Button discreto (`ghost`) passa para dentro do `@media (hover: hover)`, com a mesma dupla exclusão. Vermelho antes do CSS, 3 testes: "hover do Button ghost: só se aplica a um botão disponível e só onde há ponteiro", "IconButton: o hover só se aplica a um botão que está disponível, e só onde há ponteiro" e "IconButton: desabilitado fica com metade da opacidade e cursor de não permitido". Helper novo `src/styles/test/extractMediaBlocks.ts`. Gate: typecheck e build ok, 162 `node:test` e 136 Vitest passando.

Sugestões do reviewer sobre a correção da S4:

- **s1** (commit cf002ed, Refactor): novo helper `src/styles/test/findBlockEnd.ts`, usado por `cssOutsideMedia.ts` e `extractMediaBlocks.ts`. O reviewer conferiu saídas idênticas em 6 entradas de borda.
- **s2 e s3** (commit 133d540, Test): novo helper `src/styles/test/findRules.ts`. O teste de desabilitado junta as declarações de toda regra com o seletor, combinada ou separada. Todo hover do IconButton e do ghost dentro do `@media (hover: hover)` exige as duas exclusões (`:not`), e nenhum hover pode ficar fora do media. Divergência: s2 e s3 ficaram num commit só, porque reescrevem o mesmo bloco de testes e usam o mesmo helper novo; o reviewer aceitou.
- Evidência: as mutações do dev e do reviewer (hover sem `:not` no media, opacidade, cursor, ghost fora do `@media` e outras) derrubam teste. Gate: typecheck e build ok, 164 `node:test` e 136 Vitest passando.
- **s4** e **s5**, não tratadas: casos improváveis. Decidido: não entram na #9; viram issues depois da entrega (ver Dúvidas).

### Validação do Designer

- Nenhum bloqueio.
- Contrastes ok: Chip 8,88:1 e 10,14:1; Badge de 5,2:1 a 6,8:1; borda do TextField 4,22:1 e 3,27:1.
- Movimento reduzido ok no Chrome 158, nos 4 casos.
- Não verificado: hover real com mouse, Safari, Firefox e toque.
- Decidido: não entram na #9; viram issues depois da entrega:
  - **N1:** a borda do botão secundário usa `border-strong`, com 1,76:1 no tema claro.
  - **N2:** o Chip fica com 11 pixels.

### Relatório do QA

- Nenhum bloqueio.
- Passou: consumidor fora do repositório instalado pelo pacote gerado; tipos recusando usos errados; verificação de acessibilidade sem violação nos dois temas; teclado e foco; Button carregando; TextField; movimento reduzido; tela de 375 pixels; tokens; wiki.
- Esclarecimento 1: o asterisco de obrigatório, desenhado pelo estilo e fora do nome acessível, está conforme a RN-28 e o CA-02.
- Não verificado: leitor de tela real, celular físico, hover real com mouse, Safari, Firefox, zoom de 200%, contraste calculado e publicação no npm.
- Sugestões S-1 a S-8. Decidido: não entram na #9; viram issues depois da entrega (ver Dúvidas).

### Fechamento

O reviewer-3 aprovou o código e a wiki, e o Designer e o QA validaram, sem bloqueio em aberto. Status geral `implementada`. A T13 (rebase sobre a `main`) foi feita depois da mesclagem do PR #11, e os hashes desta especificação são os da branch refeita.

### T13 Atualizar a branch depois da mesclagem do PR #11

- **O quê:** rebasear a branch sobre a `main` depois que o PR #11 (issue #8) for mesclado, com os dois devs parados e tudo commitado.
- **Onde:** histórico da branch.
- **Dev:** Dev A.
- **Depende de:** T12 e a mesclagem do PR #11.
- **Reaproveita:** o roteiro de reescrita do padrão de git.
- **Atende:** CA-11 (a ordem dos commits de tokens se mantém).
- **Pronto quando:**
  - A branch fica sobre a `main` sem os commits da #8 duplicados.
  - O commit de tokens continua antes dos commits de componente.
  - Gate de fase completo passando depois do rebase.
  - O rebase troca os hashes citados nas linhas de Status. A orchestrator relata os novos hashes e o escritor da especificação os atualiza, como na #8.
- **Teste:** nenhum novo.
- **Gate:** `npm run typecheck`, `npm run build`, `npm test`, `npm pack --dry-run`.
- **Modelo:** padrao.
- **Status:** feita (dev-front-2, sem push). A branch foi refeita sobre a `origin/main` depois da mesclagem do PR #11; os 35 commits da #9 ganharam hashes novos (HEAD c78ad7a antes deste registro), sem os commits da #8 duplicados, e o commit de tokens (66889d0) segue antes dos commits de componente. Os hashes citados nesta especificação foram trocados pelos novos. Gate depois do rebase: typecheck e build ok, 164 `node:test` e 136 Vitest passando, `npm pack --dry-run` com 29 arquivos, sem o catálogo.

### T14 Atualizar a wiki com os componentes do kit

- **O quê:** atualizar as páginas dos 8 componentes e o roadmap com o que foi implementado.
- **Onde:** repositório da wiki: páginas `Componente-*.md` (inclusive `Componente-Skeleton.md` e `Componente-Button.md`) (a do selo de disponibilidade vira a do Badge), `Componentes.md`, `Roadmap-do-pacote-npm.md`, `Pontos-a-revisar.md`, as páginas com tabelas de cor (como `Fundamentos-Cor.md`) e `_Sidebar.md`.
- **Dev:** dev-doc.
- **Depende de:** T12 e o aviso da orchestrator.
- **Reaproveita:** as páginas atuais.
- **Atende:** RN-06, RN-09, RN-10.
- **Pronto quando:**
  - Cada página traz as propriedades, os padrões e as regras de acessibilidade como implementados, com as classes `uk-`.
  - O Button descreve o hover do principal como o degradê dos tokens de hover, e não mais como brilho de 0,94 e 0,82. O Skeleton cita os tokens `skeleton-base` e `skeleton-sheen`.
  - Icon lista os 23 nomes. Badge traz os três tons. Skeleton traz o texto de aviso por propriedade. TextField traz a opção de focar no erro e retira "O que esta versão não tem".
  - As tabelas de cor da wiki trazem os valores novos de `text-weak` (claro) e `border-strong` (escuro), e os itens 1, 2 e 11 de `Pontos-a-revisar.md` são atualizados.
  - O roadmap registra o Badge com tons, o atributo de movimento como contrato do kit (com a preferência do sistema quando não há atributo), os tokens novos do Skeleton e do hover, os tipos públicos de ícone, e marca os componentes como portados. "Movimento nos tokens" segue aberta.
  - Commit local, sem push: `Docs :bulb: [#9] Documenta os 8 componentes do kit`.
- **Teste:** nenhum.
- **Gate:** releitura das páginas e conferência dos links.
- **Modelo:** economico.
- **Status:** feita (commit local d2ba6a3 no clone da wiki, sem push, em cima do eed54d5). A página do selo de disponibilidade virou `Componente-Badge` (tone e label, 3 tons, ponto escondido), com links atualizados em Home, Sidebar, Componentes, Acessibilidade, Conteúdo e Voz e Espaço/Forma. Páginas atualizadas: Button (hover em degradê de `brand-hover-*`, carregando, sem encolher com movimento reduzido), Chip (fonte mono ou do corpo), Icon (23 ícones sem `github` e `linkedin`, `IconName` e `IconSize` de 12 a 20), IconButton, Skeleton (`announceLabel`, forma preencher, vazio conta como ausente), Spinner, TextField (`focusOnError` só na passagem de vazio para preenchido, `announceError`, `describedBy`, `labelAddon`, `inputRef`, `autoComplete`, `inputMode`). Componentes passa a usar o prefixo `uk-` no lugar de `pf-`, com a lista atualizada. Componentes-que-faltam: faltam só `github` e `linkedin`, o Badge saiu da lista e o Banner continua. Fundamentos-Cor: `text-weak` claro `#565250`, `border-strong` escuro `#69655f`, `skeleton-base`, `skeleton-sheen`, `brand-hover-start` e `brand-hover-end`. Movimento-e-Estados: `data-motion` "reduced" manda e, sem atributo, vale o sistema. Pontos-a-revisar: itens 1, 2, 8 e 11 marcados como resolvidos pela #9, em revisão. Roadmap e Desenvolvimento: #9 "em revisão", sem nada dizendo "pronta". Não verificado: sombra e outros tokens.

## Dúvidas

### Para o usuário

Nenhuma em aberto. N1 e N2 (Designer), s4 e s5 (reviewer) e S-1 a S-8 (QA), registradas logo abaixo das respondidas, foram decididas pelo usuário: não entram na #9 e viram issues depois da entrega. O objetivo é um ui-kit 1.0.0 utilizável pelo portfólio.

Respondidas pelo usuário:

- **U-01:** sim. O atributo de movimento é contrato do kit, no modelo do atributo de tema. Ver RN-30.
- **U-02:** sim. Button e IconButton perdem o encolher e as transições com movimento reduzido. Ver RN-31.
- **U-03:** sim. São quatro tokens novos, nos dois temas: `skeleton-base`, `skeleton-sheen`, `brand-hover-start` e `brand-hover-end`, com os valores aprovados na T3. Os demais valores sem token ficam fixos no estilo. Ver RN-32 e T3.
- **U-04:** não se aplica mais. Todos os valores de tokens estão aprovados. A Fase 2 inteira espera só a aprovação da especificação e o commit de tokens (T3).
- **U-08 (levantada nesta revisão):** resolvida com a aprovação de todos os valores. O commit único de tokens vem antes dos componentes, como manda a decisão e.
- **U-05:** sim. A entrada pública exporta os tipos `IconName` e `IconSize`. Ver RN-33.
- **U-06:** mesma worktree para os dois devs, com o protocolo de arquivo compartilhado. O rebase é só o da T13.
- **U-07:** sim. A sugestão adiada da #8 entra na T1.
- **Diretivas de compilador:** até o claude-kit esclarecer, `@ts-expect-error` conta como comentário proibido. Os testes de tipo usam `expectTypeOf`.

Decidido: não entram na #9; viram issues depois da entrega. Levantadas pelo Designer na validação:

- **N1:** a borda do botão secundário usa `border-strong`, com contraste de 1,76:1 no tema claro.
- **N2:** o Chip fica com 11 pixels, o valor dos tokens do kit.

Decidido: não entram na #9; viram issues depois da entrega. Levantadas pelo reviewer na correção da S4 (casos improváveis, não tratados):

- **s4:** o teste das exclusões do hover não confere que a exclusão está no mesmo componente do hover.
- **s5:** uma regra posterior com opacidade total no mesmo seletor do desabilitado não seria pega pelo teste.

Decidido: não entram na #9; viram issues depois da entrega. Sugestões do QA:

- **S-1:** as fontes vão no pacote, mas sem `@font-face` nem exportação da pasta de fontes.
- **S-2:** uma palavra longa sem espaços estoura o Button e o Chip.
- **S-3:** texto só de espaços conta como preenchido no erro do TextField e no rótulo do Spinner.
- **S-4:** pedir 0 linhas no campo de várias linhas resulta em 2 linhas.
- **S-5:** no modo de cores forçadas do sistema, o ponto do Badge e a borda de erro do TextField somem.
- **S-6:** a referência do campo do TextField só aceita objeto, não função.
- **S-7:** o obrigatório só marca o campo para tecnologias assistivas, sem a validação nativa do navegador.
- **S-8:** a página da wiki do Skeleton não avisa que a forma preencher pede que o elemento pai tenha posição relativa.

### Para o product-owner

Nenhuma em aberto. Respondidas:

- **P-01:** o foco vai ao campo só quando o erro passa de vazio para preenchido. Não vai quando o campo nasce com erro nem quando o texto do erro muda. Resposta confirmada pelo usuário. Ver RN-29 e CA-51.
- **P-02:** texto vazio conta como ausente no rótulo do Spinner, no aviso do Skeleton e na dica do TextField. É uma divergência intencional do portfólio, coberta por teste. Ver RN-34.
- **P-03:** Button, IconButton, Badge e Chip não se defendem de texto obrigatório vazio. Ver RN-35.
