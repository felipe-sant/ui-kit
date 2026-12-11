# Levar para o kit cinco componentes simples e genéricos do portfólio (lote A)

> Status: implementada
> Tipo: funcionalidade
> Tamanho: grande
> Branch: feat/15-componentes-simples-e-genericos-lote-a
> Criada em: 2026-12-05

## Objetivo

O portfólio ainda mantém cópias locais de componentes genéricos que o kit não tem. Esta tarefa leva para o kit o lote A da issue #15: texto só para leitor de tela, link "pular para o conteúdo", link com aparência de botão (interno e externo no mesmo componente), botão que copia um texto e imagem com reserva para quando não carrega. Cada um sai pelo pacote, aparece no catálogo funcionando de verdade e ganha página na wiki.

Quem ganha: o portfólio, que poderá apagar essas cópias locais, e qualquer projeto que use o kit. O lote B da mesma issue fica para outra especificação.

## Regras

Gerais

- **RN-01** Toda classe nova começa com `uk-`. Fonte: issue #8 e usuário.
- **RN-02** Nenhum componente traz texto padrão, em nenhum idioma. Todo texto visível e todo texto lido pelo leitor de tela vem por propriedade. Fonte: usuário (decisão desta issue) e issue #15.
- **RN-03** Todos os componentes passam na verificação automática de acessibilidade sem violações. Fonte: issue #15 e product-owner.
- **RN-04** Todos os componentes funcionam só com o teclado. Fonte: issue #15 e product-owner.
- **RN-05** Cada componente tem testes escritos antes do código, cobrindo o caminho feliz, o vazio e o erro. Fonte: issue #15 e product-owner.
- **RN-06** Cada componente é exportado pela entrada pública do pacote, com uma linha por componente. Fonte: usuário.
- **RN-07** Carregar o pacote não acessa a janela do navegador, para funcionar com renderização no servidor. Fonte: issue #15 e usuário.
- **RN-08** Cada componente aparece no catálogo com a interação de verdade: o botão que copia mostra o sucesso e a falha, e a imagem mostra a reserva. Fonte: issue #15 e usuário (resposta U-06).
- **RN-09** Cada componente é documentado na wiki, com commit local no clone da wiki e sem envio ao GitHub. Fonte: usuário.
- **RN-10** Os estilos ficam no arquivo de estilos dos componentes, um bloco por componente, acrescentados sem reorganizar o que já existe. Fonte: usuário.
- **RN-11** Os componentes existentes (Badge, Button, Chip, Icon, IconButton, Skeleton, Spinner, TextField) não mudam. Quando fizer sentido, os novos os reaproveitam como estão. Fonte: usuário.
- **RN-12** Um texto formado só por espaços em branco vale como vazio. Um texto com conteúdo e espaços ao redor vale como preenchido e aparece como veio. Fonte: product-owner (issues #23 e #28).
- **RN-13** A aparência final de cada componente passa pela designer (Helena) antes da entrega. Fonte: usuário.
- **RN-28** Na imagem com reserva, o texto alternativo é obrigatório como propriedade e não tem valor padrão. Texto alternativo vazio é aceito e marca a imagem como decorativa. Fonte: decisão da #16 (D-15 da Rika), adotada aqui por orientação da orchestrator. Divergência aceita: a verificação automática não acusa a imagem que carrega com texto alternativo vazio.
- **RN-27** A aparência segue a orientação da designer, detalhada no Desenho (D-01, D-04, D-06 e D-09): o resultado do botão que copia nunca é indicado só por cor, e o link de pular, o link com aparência de botão e a reserva da imagem continuam visíveis no modo de cores forçadas do sistema. Fonte: designer (respostas H-01 a H-03).
- **RN-22** Os componentes não se defendem de texto obrigatório vazio ou só de espaços (texto e destino do link de pular, texto do link com aparência de botão, rótulos do botão que copia, texto alternativo da imagem não decorativa). O tipo exige a propriedade, e a verificação de acessibilidade acusa a falta de nome. Fonte: product-owner (resposta P-03), no mesmo sentido da P-03 da #9 e da #28.
- **RN-23** Os nomes dos componentes são VisuallyHidden, SkipLink, ButtonLink, CopyButton e FallbackImage. Fonte: usuário (resposta U-07).

Texto só para leitor de tela (VisuallyHidden)

- **RN-14** Mostra o conteúdo recebido só para o leitor de tela, usando a classe de texto escondido que o kit já tem. Pode ser um trecho em linha ou um bloco, e pode receber um papel, como região de status. Fonte: portfólio, usado como referência por pedido do usuário.

Link "pular para o conteúdo" (SkipLink)

- **RN-15** É um link para o conteúdo principal da página, indicado por quem usa. Fica fora da vista até receber foco pelo teclado e aparece quando recebe. O texto vem por propriedade. Pode ser desligado temporariamente (por exemplo, com um modal aberto). Fonte: portfólio e issue #15.

Link com aparência de botão (ButtonLink)

- **RN-16** É sempre um link de verdade, tanto para destino interno quanto externo, no mesmo componente. Fonte: issue #15.
- **RN-17** Tem as três variações (principal, secundária e discreta) e os três tamanhos do botão do kit, e repassa os atributos comuns de um link. Fonte: portfólio e usuário (resposta U-04).
- **RN-18** O destino é externo só quando quem usa marca isso por uma propriedade explícita. O destino externo abre em outra aba, com a proteção de não dar acesso à página de origem. Fonte: portfólio e usuário (resposta U-02).
- **RN-24** Para destino interno, quem usa pode passar o componente de link do próprio projeto (por exemplo, o do roteador), para navegar sem recarregar a página. Sem isso, o link é uma âncora simples. Fonte: usuário (resposta U-01).
- **RN-25** O aviso de que o link é externo é um texto opcional por propriedade, lido pelo leitor de tela. O kit não ganha ícone novo; um símbolo visível, se quem usa quiser, vai no próprio conteúdo do link. Fonte: usuário (resposta U-03).

Botão que copia (CopyButton)

- **RN-19** Ao ser acionado (clique, Enter ou Espaço), copia para a área de transferência o texto recebido. Copiar um texto vazio copia o vazio, sem defesa. Fonte: portfólio, issue #15 e product-owner (resposta P-04).
- **RN-20** O botão tem três textos, todos por propriedade: o inicial, o de sucesso e o de falha. Depois de acionado, o texto do botão troca para o de sucesso ou o de falha por um tempo fixo de 2,2 segundos e volta ao inicial. O resultado é anunciado numa região de status. Fonte: product-owner (resposta P-01).
- **RN-26** Quando a cópia não é possível (o navegador não oferece a área de transferência ou recusa a cópia), o resultado é o de falha, a página não quebra e o botão continua utilizável. Fonte: issue #15 (caso de erro) e product-owner (resposta P-01).

Imagem com reserva (FallbackImage)

- **RN-21** Mostra a imagem. Quando ela não carrega, mostra no lugar um bloco liso, com o texto alternativo como nome acessível (escondido do leitor de tela quando a imagem é decorativa). Não há nova tentativa automática. Trocar o endereço tenta carregar de novo. Endereço vazio mostra a reserva direto. O bloco tem a proporção de mídia do kit (16:9), sem ícone nem texto visível. Fonte: portfólio, product-owner (resposta P-02) e designer (resposta H-01).

## Critérios de aceite

Gerais

- **CA-01** QUANDO o arquivo de estilos dos componentes é verificado ENTÃO toda classe nova DEVE começar com `uk-`. Cobre RN-01.
- **CA-02** QUANDO cada componente é renderizado só com as propriedades obrigatórias ENTÃO nenhum texto DEVE aparecer na tela ou ser lido pelo leitor de tela além do que foi passado por propriedade. Cobre RN-02.
- **CA-03** QUANDO cada componente é renderizado no uso correto, em cada variação e estado (inclusive o sucesso e a falha da cópia e a reserva da imagem) ENTÃO a verificação de acessibilidade NÃO DEVE acusar violações. Cobre RN-03.
- **CA-04** QUANDO um projeto consumidor importa o pacote gerado ENTÃO os cinco componentes DEVEM estar disponíveis pela entrada pública, com tipos, e a checagem de tipos do consumidor DEVE passar. Cobre RN-06, RN-23.
- **CA-05** QUANDO o pacote é carregado e cada componente é renderizado num ambiente sem janela de navegador ENTÃO nada DEVE quebrar e o HTML DEVE sair com o conteúdo esperado. Cobre RN-07.
- **CA-07** QUANDO a branch é comparada com a principal ENTÃO os oito componentes existentes NÃO DEVEM ter mudado, nem os testes deles, e os blocos de estilo existentes DEVEM continuar iguais e na mesma ordem. Cobre RN-10, RN-11.
- **CA-08** QUANDO um texto opcional é vazio ou só de espaços ENTÃO o componente DEVE se comportar como sem esse texto. QUANDO tem conteúdo com espaços ao redor ENTÃO DEVE aparecer como veio. Cobre RN-12.
- **CA-44** QUANDO um texto obrigatório vem vazio ou só de espaços (texto e destino do link de pular, texto do link com aparência de botão, rótulos do botão que copia) ENTÃO o componente DEVE renderizar sem defesa, e a verificação de acessibilidade DEVE acusar a falta de nome. QUANDO a propriedade obrigatória falta, inclusive o texto alternativo da imagem ENTÃO a checagem de tipos DEVE recusar. Cobre RN-22, RN-28, RN-05.
- **CA-48** QUANDO a imagem recebe texto alternativo vazio ENTÃO ela DEVE ser tratada como decorativa: a imagem que carrega passa na verificação de acessibilidade, e a reserva fica escondida do leitor de tela. O texto alternativo continua obrigatório como propriedade, sem valor padrão. Cobre RN-28, RN-21.

Catálogo

- **CA-06** QUANDO o catálogo é gerado ENTÃO DEVE existir uma seção de componentes com as amostras dos cinco, com os estilos dos componentes carregados. Cobre RN-08.
- **CA-40** QUANDO a pessoa abre o catálogo gerado no navegador e aciona a amostra do botão que copia ENTÃO o texto DEVE ser copiado e o botão DEVE mostrar o sucesso. QUANDO aciona a amostra de falha ENTÃO o botão DEVE mostrar a falha. Os dois voltam ao texto inicial depois do tempo fixo. Cobre RN-08, RN-20.
- **CA-41** QUANDO a pessoa abre o catálogo ENTÃO a amostra de imagem que carrega DEVE mostrar a imagem, e a amostra com endereço que não existe DEVE mostrar a reserva. Cobre RN-08, RN-21.
- **CA-42** QUANDO o pacote é gerado ENTÃO ele NÃO DEVE conter o código que dá vida ao catálogo, e carregar o pacote continua sem acessar a janela do navegador. Cobre RN-07, RN-08.
- **CA-43** QUANDO a página do catálogo é aberta direto do arquivo, sem servidor ENTÃO as amostras DEVEM funcionar do mesmo jeito. Cobre RN-08.

Texto só para leitor de tela

- **CA-09** QUANDO recebe um conteúdo ENTÃO o conteúdo DEVE ser lido pelo leitor de tela e ficar fora da vista, com a classe de texto escondido do kit. Cobre RN-14.
- **CA-10** QUANDO é pedido como bloco ou com um papel (por exemplo, região de status) ENTÃO o elemento DEVE ser um bloco ou ter esse papel. Sem pedido, DEVE ser um trecho em linha e sem papel. Cobre RN-14.
- **CA-11** QUANDO o conteúdo é vazio ENTÃO o elemento DEVE existir vazio, sem texto, para servir de região de anúncio que se preenche depois (proposta técnica D-03). Cobre RN-14.

Link "pular para o conteúdo"

- **CA-12** QUANDO é renderizado com o destino e o texto ENTÃO DEVE ser um link para o elemento do destino, com o texto recebido como nome. Cobre RN-15, RN-02.
- **CA-13** QUANDO a pessoa aperta Tab ao abrir a página e o link é o primeiro item ENTÃO ele DEVE receber foco e ficar visível, e QUANDO aperta Enter ENTÃO DEVE seguir para o destino. Sem foco, ele DEVE ficar fora da vista, escondido como o texto só para leitor de tela. Com foco, DEVE aparecer fixo no canto superior esquerdo, afastado da borda, com o visual do botão principal e o anel de foco, acima do cabeçalho da página. Cobre RN-04, RN-15, RN-27.
- **CA-14** QUANDO é desligado temporariamente ENTÃO NÃO DEVE receber foco nem ser alcançado pelo leitor de tela. Cobre RN-15.

Link com aparência de botão

- **CA-16** QUANDO é renderizado com destino interno ou externo ENTÃO DEVE ser um link de verdade, com o destino recebido, sem papel de botão. Cobre RN-16.
- **CA-17** QUANDO o destino é marcado como externo ENTÃO DEVE abrir em outra aba, com a proteção de origem, mesmo que o endereço pareça interno. QUANDO não é marcado ENTÃO DEVE abrir na mesma aba, sem esses atributos, mesmo que o endereço pareça externo. Cobre RN-16, RN-18.
- **CA-45** QUANDO o destino é externo e o texto de aviso é passado ENTÃO o aviso DEVE ser lido pelo leitor de tela como parte do nome do link, sem aparecer na tela. Sem texto de aviso, ou com aviso vazio ou só de espaços, nada DEVE ser acrescentado. Cobre RN-25, RN-12.
- **CA-46** QUANDO o destino é interno e quem usa passa o componente de link do próprio projeto ENTÃO o link DEVE ser gerado por esse componente, com o destino, as classes de botão e os atributos recebidos, e continuar sendo uma âncora na página. Sem esse componente, DEVE ser uma âncora simples. Cobre RN-24, RN-16.
- **CA-18** QUANDO cada variação (principal, secundária e discreta) e cada tamanho são escolhidos ENTÃO o link DEVE ter a mesma aparência do botão correspondente, mantendo a classe extra recebida. Sem escolha, DEVE ser principal e médio. Cobre RN-17.
- **CA-19** QUANDO o link recebe foco pelo teclado e a pessoa aperta Enter ENTÃO DEVE seguir o destino. O componente NÃO DEVE acrescentar comportamento de botão (o Espaço segue o padrão do navegador para links). Cobre RN-04, RN-16.
- **CA-20** QUANDO recebe atributos comuns de link, referência ou atributos de acessibilidade ENTÃO eles DEVEM chegar ao link. Cobre RN-17.
- **CA-22** QUANDO o texto tem uma palavra longa sem espaços ENTÃO ele DEVE quebrar dentro do link, sem estourar o espaço em volta, como no botão. Cobre RN-17.

Botão que copia

- **CA-23** QUANDO a pessoa aciona o botão por clique, Enter ou Espaço ENTÃO o texto recebido DEVE ser copiado para a área de transferência, exatamente como veio. Cobre RN-04, RN-19.
- **CA-24** QUANDO a cópia dá certo ENTÃO o texto do botão DEVE trocar para o texto de sucesso, na cor de sucesso, com o ícone de confirmação no lugar do ícone de copiar, e o sucesso DEVE ser anunciado na região de status. Depois de 2,2 segundos, o botão DEVE voltar ao texto e ao ícone iniciais e a região DEVE ficar vazia. Cobre RN-20, RN-27.
- **CA-47** QUANDO o texto do botão que copia troca entre o inicial, o de sucesso e o de falha ENTÃO a largura do botão NÃO DEVE mudar, e o leitor de tela DEVE ler só o texto do estado atual. Cobre RN-20, RN-27.
- **CA-25** QUANDO o navegador recusa a cópia ENTÃO o texto do botão DEVE trocar para o texto de falha, na cor de perigo, com o ícone de alerta no lugar do ícone de copiar, e a falha DEVE ser anunciada, sem erro sem tratamento, voltando ao inicial depois de 2,2 segundos. Cobre RN-20, RN-26, RN-27.
- **CA-26** QUANDO o navegador não oferece a área de transferência ENTÃO o resultado DEVE ser o mesmo do CA-25. Cobre RN-26.
- **CA-27** QUANDO a pessoa aciona o botão de novo antes de voltar ao inicial ENTÃO DEVE copiar de novo, mostrar o novo resultado e contar os 2,2 segundos a partir desse acionamento. QUANDO o componente sai da tela antes do fim ENTÃO nada DEVE ser atualizado depois disso (sem aviso no console). Cobre RN-19, RN-20.
- **CA-28** QUANDO o texto a copiar é vazio ENTÃO o botão DEVE copiar o vazio e mostrar o resultado normalmente. Cobre RN-19.

Imagem com reserva

- **CA-30** QUANDO a imagem carrega ENTÃO DEVE aparecer a imagem com o texto alternativo recebido e os atributos comuns de imagem repassados. Cobre RN-21.
- **CA-31** QUANDO a imagem não carrega ENTÃO DEVE aparecer o bloco liso de reserva, na cor de reserva do kit, com cantos arredondados, na largura da imagem e na proporção 16:9, sem ícone nem texto visível, com o texto alternativo como nome acessível, e NÃO DEVE haver nova tentativa automática. Cobre RN-21, RN-27.
- **CA-32** QUANDO a imagem já falhou antes de a página ficar interativa (página renderizada no servidor ou no catálogo) ENTÃO a reserva DEVE aparecer assim que o componente monta (proposta técnica D-05). Cobre RN-07, RN-21.
- **CA-33** QUANDO o endereço muda depois de uma falha ENTÃO o componente DEVE tentar carregar o novo endereço. QUANDO o endereço é vazio ENTÃO DEVE mostrar a reserva direto. Cobre RN-21.
- **CA-34** QUANDO a imagem é decorativa ENTÃO ela e a reserva DEVEM ficar escondidas do leitor de tela. Cobre RN-21.

Tela

- **CA-35** QUANDO o link com aparência de botão, o botão que copia e o link de pular aparecem no celular ENTÃO a área de toque DEVE ter pelo menos a altura mínima de toque do kit (2,75rem). A imagem e a reserva DEVEM ocupar a largura disponível sem rolagem lateral, e a seção de componentes do catálogo NÃO DEVE criar rolagem lateral. Cobre RN-04.
- **CA-36** QUANDO a página está em tamanho de computador ENTÃO os componentes existentes e o restante do catálogo DEVEM continuar como antes. Verificado por QA e designer. Cobre RN-11.
- **CA-37** QUANDO um link ou botão novo recebe foco pelo teclado ENTÃO DEVE aparecer o contorno de foco do kit (2 pixels na cor de foco, afastado 2 pixels), sem depender de estilo global de quem usa. Cobre RN-04.
- **CA-38** QUANDO o sistema está em modo de cores forçadas ENTÃO o link de pular DEVE ter borda de 1 pixel na cor de texto de botão do sistema, o link com aparência de botão na variação principal DEVE ter a mesma borda, e a reserva da imagem DEVE usar o fundo do sistema com borda de 1 pixel na cor de texto do sistema. Cobre RN-13, RN-27.
- **CA-39** QUANDO a designer confere os cinco componentes ENTÃO a aparência final DEVE ter o aval dela antes da entrega. Cobre RN-13.

## Critérios de sucesso

- Os cinco componentes saem da entrada pública do pacote, com tipos, e um consumidor de teste os usa com a checagem de tipos passando.
- A suíte completa, a checagem de tipos e o build passam, e nenhum componente tem violação de acessibilidade.
- O catálogo mostra os cinco componentes funcionando, e a wiki tem uma página para cada um.
- O portfólio consegue trocar as cópias locais desses cinco componentes pelos do kit, inclusive o link interno que navega sem recarregar (a troca em si fica para outra issue).

## Fora do escopo

- Lote B da issue #15 (grupo de filtros, chips exclusivos, esqueleto de lista de chips, aviso de falha com "tentar de novo" e campo de busca): outra especificação.
- Componentes da issue #16 e o Markdown da issue #17: outras issues. A #16 parte da estrutura do catálogo criada na T1 (resposta U-05).
- Alterar os oito componentes existentes: decisão do usuário (RN-11).
- Colocar os oito componentes existentes no catálogo: a issue pede só os novos.
- Ícone novo para link externo: decisão do usuário (RN-25).
- Nova tentativa automática da imagem: decisão do product-owner (RN-21).
- Migrar o portfólio para o pacote: outra issue.
- Testes em navegador real automatizados: o que só a tela mostra (foco visível na prática, link de pular aparecendo, cópia real no catálogo) fica com QA e designer.

## Desenho

### Peças e contratos

| Peça | Papel | Contrato (proposta) |
| --- | --- | --- |
| Componentes | Um arquivo por componente, `export default`, sem comentários | `src/components/VisuallyHidden.tsx`, `SkipLink.tsx`, `ButtonLink.tsx`, `CopyButton.tsx`, `FallbackImage.tsx`. Testes em `src/components/test/<Nome>.test.tsx` |
| Entrada pública | `src/index.ts` | Uma linha `export { default as <Nome> } from "./components/<Nome>.tsx"` por componente, em ordem alfabética entre as existentes. Nada do catálogo é importado aqui |
| Estilos | `src/styles/components.css` | Um bloco por componente acrescentado no fim do arquivo, sem mexer nos blocos existentes |
| Lista de amostras (T1) | Fonte única das amostras, usada no HTML gerado e no navegador | `src/catalog/componentSamples.tsx`: lista de `ComponentSample` com o contrato implementado `{ name, title, legend, render, forceClipboardFailure? }`, em que `render` devolve o elemento React da amostra e `forceClipboardFailure` marca a amostra de falha da cópia (D-07). Cada tarefa de componente acrescentou as próprias amostras |
| HTML do catálogo (T1) | Seção "Componentes" com `id="componentes"` | O `buildCatalog.ts` carrega a lista com o `runnerImport` do Vite, renderiza cada amostra com `renderToString` dentro de `<div class="catalog-component-sample" data-component-sample="<name>">` e passa o resultado ao `buildCatalogHtml`. Lista vazia, seção ausente. Liga `components.css` (copiado para `dist/catalog`) |
| Vida do catálogo (T1) | Interação de verdade na página gerada | Entrada só do catálogo, `src/catalog/hydrateComponentSamples.tsx`: para cada `data-component-sample`, procura a amostra de mesmo nome na lista e chama `hydrateRoot` com o mesmo elemento. O `buildCatalog.ts` empacota essa entrada com o Vite, com o React incluído e o JSX de produção (sem o código de desenvolvimento do React, corrigido no c0c49ba), num script clássico (formato `iife`, não módulo, porque o navegador recusa script de módulo em página aberta do arquivo) em `dist/catalog/components.js`, ligado no fim da página |
| Renderização no servidor (T2) | Prova do CA-05 sem diretiva de ambiente | Apoio `src/testing/renderOnServer.ts`, que carrega um módulo `.tsx` com o `runnerImport` do Vite e chama `renderToString` num processo Node sem `window`. Cada componente tem o próprio `src/components/test/<Nome>.server.test.ts` (`node:test`, com `createElement`, sem JSX), sem arquivo de teste compartilhado |

### Decisões técnicas propostas

- **D-01 Link com aparência de botão:** gera as classes do botão (`uk-button`, `uk-button--<variação>`, `uk-button--<tamanho>`) mais `uk-button-link`, sem renderizar o Button (que é um elemento botão). O componente Button não muda. O bloco `uk-button-link` tira o sublinhado, mantém o cursor de mão e garante a área de toque; foco e toque são os do botão. O link não tem estado desabilitado. Em cores forçadas, a variação principal ganha borda de 1px em `ButtonText` (designer). O `base.css` do kit não tem regra para links, então nada sobrepõe as cores do botão; se isso mudar, a T5 ganha um teste de que o link visitado mantém a cor do botão.
- **D-02 Link interno com o componente de quem usa:** uma propriedade opcional recebe o componente de link (por exemplo, o do roteador), que é chamado com o destino, as classes e os demais atributos. Com o destino marcado como externo, o componente sempre usa a âncora simples, porque o roteador não serve para outro site. O aviso de externo usa um trecho com a classe `uk-visually-hidden` dentro do link.
- **D-03 Texto só para leitor de tela:** conteúdo vazio mantém o elemento vazio, porque uma região de status precisa existir antes de receber o anúncio.
- **D-04 Link de pular:** classe `uk-skip-link`. Fora de foco, sai da vista por recorte, com as mesmas regras do `uk-visually-hidden`, e não por deslocamento, como dizia a proposta inicial (divergência aceita, orientação da designer). Com foco, fixo no canto superior esquerdo com margem `space-4`, visual do botão principal (degradê da marca e texto em `brand-ink`), anel de foco do kit e camada acima do cabeçalho. Em cores forçadas, borda de 1px em `ButtonText`. O "desligar" usa o atributo `inert` (designer).
- **D-05 Imagem com reserva antes da interação:** se a imagem falha antes de o React assumir a página (servidor ou catálogo), o aviso de erro já passou. Ao montar, o componente confere se a imagem terminou de carregar sem largura natural e, nesse caso, mostra a reserva. A reserva vale para o endereço que falhou; trocar o endereço tenta de novo.
- **D-06 Botão que copia:** reaproveita o Button do kit, variação secundária, com o ícone `copy`, sem alterá-lo. O anúncio usa um elemento com a classe `uk-visually-hidden` e papel de status, como o Spinner já faz. A área de transferência só é acessada no acionamento, nunca na importação nem na renderização. O tempo de 2,2 segundos é uma constante com nome. Nos testes, a área de transferência e o relógio são falsificados (fronteiras), nos três casos: aceita, recusa e ausente. Aparência (designer, H-03): normal, botão secundário com ícone `copy` e o rótulo; sucesso, ícone `check` e texto de sucesso em `success-ink`; falha, ícone `alert` e texto de falha em `danger-ink`; os dois por 2,2 segundos, depois volta. Os três textos ficam empilhados no mesmo lugar, para a largura ser fixa pelo maior, e os dois inativos ficam escondidos do leitor de tela. O anúncio vai na região de status escondida. O resultado nunca é indicado só por cor (o ícone e o texto também mudam).
- **D-07 Falha de cópia no catálogo:** num navegador comum a cópia dá certo, então a amostra de falha precisa forçar a recusa sem mudar o componente. Implementado: a amostra marcada com `forceClipboardFailure` tem o script do catálogo, só no contêiner dela, intercepta o acionamento antes do componente e troca a cópia do navegador por uma que recusa, restaurando a original logo depois. Nada disso entra no pacote.
- **D-08 Imagem no catálogo:** a amostra que carrega usa uma imagem embutida na própria página (sem arquivo externo), e a amostra de falha usa um endereço que não existe.
- **D-09 Valores do estilo:** reserva com `bg-placeholder` (existe nos tokens do kit); reserva com `ratio-media` (16:9, H-01), `radius`, largura da imagem, sem ícone nem texto, e em cores forçadas fundo `Canvas` com borda de 1px em `CanvasText` (H-02); área de toque com `hit-min`; foco com `focus-ring`. Valores sem token ficam fixos no estilo, como na #9.

### Nomes das classes (proposta)

`uk-visually-hidden` (existente), `uk-skip-link`, `uk-button-link`, `uk-copy-button`, `uk-fallback-image`, `uk-fallback-image__placeholder`. Nenhuma começa com `uk-badge` nem `uk-text-field`, para não cair nos filtros dos testes de cores forçadas existentes. As classes do catálogo usam o prefixo `catalog-`, como as que já existem.

### Riscos técnicos

- **Ambiente da worktree:** a worktree ainda não tem dependências instaladas. Uma rodada da suíte sem elas deu 12 falhas e 6 cancelamentos só por isso; esse número não é a linha de base.
- **Conflito com a #16:** a outra dev edita `components.css`, `src/index.ts`, o catálogo e a wiki em outra worktree. A T1 é commitada logo e pequena para a #16 partir dela. Mesmo assim, a segunda branch a mesclar vai precisar resolver conflito nesses arquivos, inclusive na lista de amostras.
- **Diferença entre o HTML gerado e o navegador:** a vida do catálogo exige que o elemento de cada amostra seja o mesmo nos dois lados. Por isso a lista é única. Uma amostra que dependa de algo diferente no navegador (hora, acaso) geraria aviso de diferença; o teste da T1 pega isso.
- **Área de transferência em página aberta do arquivo:** alguns navegadores podem recusar a cópia fora de servidor. Nesse caso, a amostra de sucesso mostraria falha; o QA confere no navegador e, se acontecer, a orientação passa a ser abrir o catálogo por um servidor local.
- **Teclado nos testes:** o projeto não tem biblioteca de simulação de teclado. Os testes provam que os elementos são link ou botão nativos, recebem foco e respondem ao acionamento; a navegação real por Tab fica com QA.

## Plano de execução

Preparação, antes da T1: rodar `npm ci` na worktree e registrar a linha de base (quantidade de testes Node e Vitest e o tempo do typecheck) no relatório da primeira tarefa. Se o typecheck passar de um minuto, ele vai para o gate de fase e esta especificação registra `Typecheck lento`.

Formatador, linter e CI: o projeto não tem nenhum dos três. Formatação e lint ficam como "não se aplica".

Arquivos compartilhados (`components.css`, `src/index.ts` e `src/catalog/componentSamples.tsx`): se mais de um dev trabalhar nesta worktree, vale o protocolo da #9. Antes de editar, `git diff HEAD -- <arquivo>`; edite o arquivo compartilhado no fim da tarefa e commite em seguida; antes do commit, o diff só mostra o seu bloco e a sua linha.

- **Fase 1 (paralelo):** T1 [P], T2 [P]. A T1 é commitada assim que estiver pronta, para a #16 partir dela.
  - Gate de fase: `npm run build`, `npm test`, `npx tsc`, `npm run catalog`.
- **Fase 2 (paralelo, depois da Fase 1):** T3 [P], T4 [P], T5 [P], T6 [P], T7 [P].
  - A orientação da designer (H-01 a H-03) foi aplicada depois das tarefas, num commit próprio.
  - Gate de fase: `npm run build`, `npm test`, `npx tsc`, `npm run catalog`, `npm pack --dry-run`.
- **Fase 3 (sequencial):** T8.
  - Gate de fase: o mesmo da Fase 2, agora com o consumidor de teste usando os cinco componentes. Depois, validação da aparência pela designer, conferência do QA no catálogo aberto no navegador e revisão.
- **Fase 4 (wiki, só depois do aviso da orchestrator):** T9.
  - Gate de fase: releitura das páginas e conferência dos links.

## Tarefas

### T1 [P] Criar a seção de componentes do catálogo, com interação de verdade

- **O quê:** dar ao catálogo uma seção "Componentes" alimentada por uma lista única de amostras, renderizadas na geração da página e ativadas no navegador por um script só do catálogo.
- **Onde:** `src/catalog/ComponentSample.ts`, `src/catalog/componentSamples.tsx`, `src/catalog/hydrateComponentSamples.tsx`, `src/catalog/buildCatalogHtml.ts`, `src/catalog/catalog.css` (só o necessário para a seção), `scripts/buildCatalog.ts`, testes em `src/catalog/test/` e `scripts/test/build.test.ts`.
- **Dev:** dev da #15.
- **Depende de:** nada.
- **Reaproveita:** `buildIconSamples`, `IconSample`, a seção de ícones do `buildCatalogHtml`, o `runnerImport` e a cópia de arquivos do `buildCatalog.ts`, e o Vite já instalado para empacotar o script.
- **Atende:** RN-07, RN-08, CA-06, CA-42, CA-43.
- **Pronto quando:**
  - Com uma lista de amostras, o HTML tem a seção `componentes` com a legenda e o HTML de cada amostra no seu contêiner. Com a lista vazia, a seção não aparece. As seções existentes continuam iguais.
  - O catálogo gerado traz `components.css` e `components.js` na pasta, ligados na página, e o script é clássico (não módulo).
  - Um teste (Vitest) com uma amostra de prova que muda ao ser clicada coloca o HTML gerado na página, chama a ativação e mostra que o clique funciona, sem aviso de diferença entre o HTML e o navegador.
  - O teste do conteúdo do pacote confirma que o pacote não leva nada do catálogo nem chama a ativação.
  - Commit pequeno: `Feat :sparkles: [#15] Adiciona a seção de componentes interativa ao catálogo`.
- **Teste:** unitário e integração (`node:test` e Vitest). Devem falhar primeiro: "mostra a seção de componentes com as amostras recebidas", "o catálogo gerado carrega o estilo e o script dos componentes" e "a amostra ativada responde ao clique".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`, `npm run catalog`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit cc6c352). Vermelho: "mostra a seção de componentes com as amostras recebidas", "liga o estilo e o script dos componentes", "o catálogo gerado traz o estilo e o script dos componentes, com o script clássico", e o teste de ativação por módulo ausente ("Failed to resolve import ../hydrateComponentSamples.tsx"). Correção posterior do script do catálogo no c0c49ba (vermelho: "o script gerado não leva o código de desenvolvimento do React", por `jsxDEV` no script, e "o script gerado roda numa página sem erro e a amostra de cópia responde ao clique"). Gate final (HEAD cbeda7b): `npx tsc` sem erros, `npm test` com 377 testes Node e 339 Vitest sem falhas, `npm run build` e `npm run catalog` ok, e o catálogo conferido em Chrome real (Playwright), aberto direto do arquivo e servido.

### T2 [P] Criar o apoio de teste de renderização no servidor

- **O quê:** criar o apoio que carrega um componente e o renderiza num processo Node sem janela, e provar com a entrada pública atual.
- **Onde:** `src/testing/renderOnServer.ts`, teste em `src/testing/test/`.
- **Dev:** dev da #15.
- **Depende de:** nada.
- **Reaproveita:** o `runnerImport` do Vite, como no `buildCatalog.ts`, e o `renderToString` do React.
- **Atende:** RN-07, CA-05.
- **Pronto quando:**
  - Um teste confere que não há janela no processo, carrega a entrada pública e renderiza um componente existente (por exemplo, o Chip) para texto.
  - Um módulo de prova que acessa a janela ao ser importado faz o apoio falhar, mostrando que o teste pega o problema.
  - Não usa diretiva de ambiente em comentário.
  - Commit: `Test :test_tube: [#15] Adiciona o apoio de teste de renderização no servidor`.
- **Teste:** unitário (`node:test`). Deve falhar primeiro: "falha quando o módulo acessa a janela ao ser importado".
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 9f32b4d). Vermelho: `ERR_MODULE_NOT_FOUND` de `renderOnServer.ts`, depois "falha quando o módulo acessa a janela ao ser importado". Conversões de tipo retiradas dos testes e do apoio no f08185d. Gate final (HEAD cbeda7b): `npx tsc` sem erros, `npm test` com 377 testes Node e 339 Vitest sem falhas, `npm run build` e `npm run catalog` ok, e o catálogo conferido em Chrome real (Playwright), aberto direto do arquivo e servido.

### T3 [P] Adicionar o VisuallyHidden

- **O quê:** criar o componente que mostra o conteúdo só para o leitor de tela, com trecho ou bloco e papel opcional.
- **Onde:** `src/components/VisuallyHidden.tsx`, `src/components/test/VisuallyHidden.test.tsx`, `src/components/test/VisuallyHidden.server.test.ts`, `src/index.ts`, `src/catalog/componentSamples.tsx`.
- **Dev:** dev da #15.
- **Depende de:** T1, T2.
- **Reaproveita:** a classe `uk-visually-hidden` (sem bloco de estilo novo) e o VisuallyHidden do portfólio.
- **Atende:** RN-02, RN-03, RN-05, RN-06, RN-07, RN-08, RN-14, RN-23, CA-02, CA-03, CA-05, CA-06, CA-09, CA-10, CA-11.
- **Pronto quando:**
  - Os testes cobrem: conteúdo lido e com a classe do kit; trecho por padrão; bloco e papel quando pedidos; conteúdo vazio deixa o elemento vazio; verificação de acessibilidade sem violação; renderização no servidor.
  - Exportado em `src/index.ts` e com amostra no catálogo (com legenda explicando que o texto só é lido pelo leitor de tela).
  - Commit: `Feat :sparkles: [#15] Adiciona o componente VisuallyHidden`.
- **Teste:** unitário (Vitest) e `node:test`. Deve falhar primeiro: "o conteúdo é lido pelo leitor de tela e fica fora da vista".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit 3ef84d9). Vermelho: "Failed to resolve import ../VisuallyHidden.tsx". Gate final (HEAD cbeda7b): `npx tsc` sem erros, `npm test` com 377 testes Node e 339 Vitest sem falhas, `npm run build` e `npm run catalog` ok, e o catálogo conferido em Chrome real (Playwright), aberto direto do arquivo e servido.

### T4 [P] Adicionar o SkipLink

- **O quê:** criar o link de pular, fora da vista até receber foco, com destino e texto por propriedade e opção de desligar.
- **Onde:** `src/components/SkipLink.tsx`, `src/components/test/SkipLink.test.tsx`, `src/components/test/SkipLink.server.test.ts`, `src/styles/components.css` (bloco `uk-skip-link`), teste do estilo em `src/styles/test/`, `src/index.ts`, `src/catalog/componentSamples.tsx`.
- **Dev:** dev da #15.
- **Depende de:** T1, T2.
- **Reaproveita:** o SkipLink do portfólio, trocando o texto traduzido pelo recebido, e o contorno de foco do kit.
- **Atende:** RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-08, RN-10, RN-15, RN-22, RN-23, CA-01, CA-02, CA-03, CA-05, CA-06, CA-12, CA-13, CA-14, CA-35, CA-37, CA-38, CA-44, RN-27.
- **Pronto quando:**
  - Os testes cobrem: link para o destino com o texto como nome; recebe foco; desligado não recebe foco; texto vazio ou só de espaços renderiza sem defesa e a verificação acusa link sem nome; falta de texto ou de destino recusada pelo tipo (`expectTypeOf`, sem comentário); verificação de acessibilidade sem violação no uso correto; renderização no servidor.
  - O teste do estilo confere que o link fica fora da vista sem foco, aparece com foco e tem a área de toque mínima, e a borda de 1px em `ButtonText` em cores forçadas.
  - Exportado em `src/index.ts` e com amostra no catálogo (legenda dizendo para apertar Tab).
  - Commit: `Feat :sparkles: [#15] Adiciona o componente SkipLink`.
- **Teste:** unitário (Vitest) e `node:test` do estilo. Deve falhar primeiro: "é um link para o destino com o texto recebido".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita (commit dd2b9f6). Vermelho: módulo SkipLink ausente e, no estilo, "regra .uk-skip-link não encontrada". Orientação da designer aplicada no cdc408f (11 testes falharam antes). Ajuste posterior no c5d530a (Style): sem sublinhado no link de pular, vermelho "não tem sublinhado" do teste de estilo. Gate final (HEAD cbeda7b): `npx tsc` sem erros, `npm test` com 377 testes Node e 339 Vitest sem falhas, `npm run build` e `npm run catalog` ok, e o catálogo conferido em Chrome real (Playwright), aberto direto do arquivo e servido.

### T5 [P] Adicionar o ButtonLink

- **O quê:** criar o link de verdade com aparência de botão, para destino interno (âncora simples ou componente de link de quem usa) e externo (marcado por propriedade) no mesmo componente.
- **Onde:** `src/components/ButtonLink.tsx`, `src/components/test/ButtonLink.test.tsx`, `src/components/test/ButtonLink.server.test.ts`, `src/styles/components.css` (bloco `uk-button-link`), teste do estilo em `src/styles/test/`, `src/index.ts`, `src/catalog/componentSamples.tsx`.
- **Dev:** dev da #15.
- **Depende de:** T1, T2.
- **Reaproveita:** as classes do Button sem alterá-lo (D-01), a classe `uk-visually-hidden`, o ButtonLink e o ExternalButtonLink do portfólio, fundidos.
- **Atende:** RN-01, RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-08, RN-10, RN-11, RN-12, RN-16, RN-17, RN-18, RN-22, RN-23, RN-24, RN-25, CA-01, CA-02, CA-03, CA-05, CA-06, CA-07, CA-08, CA-16, CA-17, CA-18, CA-19, CA-20, CA-22, CA-35, CA-37, CA-44, CA-45, CA-46, RN-27, CA-38.
- **Pronto quando:**
  - Os testes cobrem: link de verdade nos dois destinos, sem papel de botão; marcado como externo, nova aba e proteção de origem, mesmo com endereço que parece interno; sem a marca, mesma aba, mesmo com endereço que parece externo; aviso de externo lido e fora da vista, ausente quando vazio ou só de espaços, e com espaços ao redor mostrado como veio; componente de link de quem usa recebe destino, classes e atributos, e não é usado no externo; principal e médio por padrão; as três variações e os três tamanhos com as classes do botão; repasse de atributos e referência; texto vazio sem defesa, com a verificação acusando link sem nome; falta de texto ou destino recusada pelo tipo; verificação de acessibilidade sem violação nos dois destinos; renderização no servidor.
  - O teste do estilo confere que o link não tem sublinhado e tem a área de toque mínima, e que a palavra longa quebra (herdado do botão).
  - Exportado em `src/index.ts` e com amostras no catálogo (uma interna e uma externa, nas três variações).
  - Commit: `Feat :sparkles: [#15] Adiciona o componente ButtonLink`.
- **Teste:** unitário (Vitest) e `node:test` do estilo. Deve falhar primeiro: "marcado como externo, abre em outra aba com proteção de origem".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 20e9a68). Vermelho: módulo ButtonLink ausente e "regra .uk-button-link não encontrada". Orientação da designer aplicada no cdc408f. Gate final (HEAD cbeda7b): `npx tsc` sem erros, `npm test` com 377 testes Node e 339 Vitest sem falhas, `npm run build` e `npm run catalog` ok, e o catálogo conferido em Chrome real (Playwright), aberto direto do arquivo e servido.

### T6 [P] Adicionar o CopyButton

- **O quê:** criar o botão que copia o texto recebido e troca o próprio texto para o de sucesso ou de falha por 2,2 segundos, anunciando o resultado, e as amostras de sucesso e de falha do catálogo.
- **Onde:** `src/components/CopyButton.tsx`, `src/components/test/CopyButton.test.tsx`, `src/components/test/CopyButton.server.test.ts`, `src/styles/components.css` (bloco `uk-copy-button`, se precisar), `src/index.ts`, `src/catalog/componentSamples.tsx`, `src/catalog/hydrateComponentSamples.tsx` (só a recusa forçada da amostra de falha, D-07).
- **Dev:** dev da #15.
- **Depende de:** T1, T2.
- **Reaproveita:** o Button e os ícones `copy`, `check` e `alert` do kit sem alterá-los (D-06, com o ícone `check` e a cor `success-ink` no sucesso, pela H-03, e o ícone `alert` com `danger-ink` na falha: divergência aceita em relação à proposta de manter o ícone de copiar), a classe `uk-visually-hidden`, o CopyEmailButton e o hook de cópia do portfólio.
- **Atende:** RN-02, RN-03, RN-04, RN-05, RN-06, RN-07, RN-08, RN-10, RN-11, RN-12, RN-19, RN-20, RN-22, RN-23, RN-26, CA-02, CA-03, CA-05, CA-06, CA-07, CA-08, CA-23, CA-24, CA-25, CA-26, CA-27, CA-28, CA-35, CA-37, CA-40, CA-44, RN-27, CA-47.
- **Pronto quando:**
  - Os testes, com a área de transferência e o relógio falsificados, cobrem: copia o texto exato ao acionar; sucesso troca o texto e anuncia; recusa e ausência da área de transferência trocam para a falha e anunciam, sem erro sem tratamento; volta ao inicial e esvazia o anúncio depois de 2,2 segundos; novo acionamento reinicia a contagem; sair da tela antes do fim não gera atualização; texto a copiar vazio copia o vazio; rótulo vazio ou só de espaços sem defesa, com a verificação acusando botão sem nome; falta de algum dos três textos ou do texto a copiar recusada pelo tipo; verificação de acessibilidade sem violação no estado inicial, no sucesso e na falha; renderização no servidor sem tocar na área de transferência.
  - Um teste da ativação do catálogo mostra que a amostra de falha mostra a falha e que a amostra de sucesso não é afetada.
  - O tempo de 2,2 segundos é uma constante com nome.
  - Exportado em `src/index.ts` e com amostras de sucesso e de falha no catálogo.
  - Commit: `Feat :sparkles: [#15] Adiciona o componente CopyButton`.
- **Teste:** unitário (Vitest) e `node:test`. Devem falhar primeiro: "copia o texto recebido e mostra o texto de sucesso" e "mostra o texto de falha quando o navegador recusa a cópia".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`, `npm run catalog`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit ea4a64a). Vermelho: módulo CopyButton ausente e, no catálogo, "expected [] to deeply equal [ 'copy-button-success', ... ]". Orientação da designer aplicada no cdc408f. Ajuste posterior no c5d530a (Style): textos alinhados ao início, vermelho da falta de `justify-items: start` em `.uk-copy-button__labels`. O teste do ícone da falha comparado com o desenho do `alert` está no 111eaea. Gate final (HEAD cbeda7b): `npx tsc` sem erros, `npm test` com 377 testes Node e 339 Vitest sem falhas, `npm run build` e `npm run catalog` ok, e o catálogo conferido em Chrome real (Playwright), aberto direto do arquivo e servido.

### T7 [P] Adicionar o FallbackImage

- **O quê:** criar a imagem que mostra um bloco liso de reserva quando não carrega, inclusive quando a falha acontece antes de a página ficar interativa, e as amostras do catálogo.
- **Onde:** `src/components/FallbackImage.tsx`, `src/components/test/FallbackImage.test.tsx`, `src/components/test/FallbackImage.server.test.ts`, `src/styles/components.css` (blocos `uk-fallback-image` e `uk-fallback-image__placeholder`), teste do estilo em `src/styles/test/`, `src/index.ts`, `src/catalog/componentSamples.tsx`.
- **Dev:** dev da #15.
- **Depende de:** T1, T2.
- **Reaproveita:** o FallbackImage do portfólio e o token `bg-placeholder`.
- **Atende:** RN-01, RN-03, RN-05, RN-06, RN-07, RN-08, RN-10, RN-21, RN-22, RN-23, CA-01, CA-02, CA-03, CA-05, CA-06, CA-30, CA-31, CA-32, CA-33, CA-34, CA-35, CA-38, CA-41, CA-44, RN-27.
- **Pronto quando:**
  - Os testes cobrem: imagem com texto alternativo e atributos repassados; reserva ao falhar, com o texto alternativo como nome; nenhuma nova tentativa depois da falha; falha anterior à montagem (D-05); troca de endereço tenta de novo; endereço vazio mostra a reserva direto; decorativa escondida do leitor de tela nos dois estados; texto alternativo vazio tratado como decorativa (RN-28); falta do texto alternativo recusada pelo tipo; verificação de acessibilidade sem violação com imagem e com reserva; renderização no servidor.
  - O teste do estilo confere a cor, os cantos e a proporção 16:9 da reserva, a largura total, e o fundo `Canvas` com borda `CanvasText` em cores forçadas.
  - Exportado em `src/index.ts` e com amostras no catálogo: uma imagem embutida que carrega e um endereço que não existe (D-08).
  - Commit: `Feat :sparkles: [#15] Adiciona o componente FallbackImage`.
- **Teste:** unitário (Vitest) e `node:test`. Deve falhar primeiro: "mostra a reserva quando a imagem não carrega".
- **Gate:** `npx tsc`, os testes da tarefa, `npm test`, `npm run build`, `npm run catalog`. Formatação e lint não se aplicam.
- **Modelo:** padrao.
- **Status:** feita (commit 1cc3a6f). Vermelho: módulo FallbackImage ausente e regra de estilo ausente. Orientação da designer aplicada no cdc408f. Gate final (HEAD cbeda7b): `npx tsc` sem erros, `npm test` com 377 testes Node e 339 Vitest sem falhas, `npm run build` e `npm run catalog` ok, e o catálogo conferido em Chrome real (Playwright), aberto direto do arquivo e servido.

### T8 Fechar o lote com o consumidor de teste e a validação da aparência

- **O quê:** fazer o consumidor de teste, instalado a partir do pacote, usar os cinco componentes, e registrar a validação da designer e do QA.
- **Onde:** `scripts/test/build.test.ts` (bloco "pacote visto por um consumidor").
- **Dev:** dev da #15.
- **Depende de:** T3, T4, T5, T6, T7.
- **Reaproveita:** o consumidor de teste da #8 e da #9.
- **Atende:** RN-06, RN-11, RN-13, RN-23, CA-04, CA-36, CA-39.
- **Pronto quando:**
  - O consumidor importa os cinco componentes pela entrada pública e passa na checagem de tipos.
  - A designer (Helena) deu o aval da aparência dos cinco, inclusive no celular e em cores forçadas, e o QA conferiu, com o catálogo aberto no navegador, a cópia, a falha, a reserva e que o restante do catálogo e os componentes existentes continuam como antes no computador. Os ajustes pedidos viram correções nas tarefas de cada componente.
  - Commit: `Test :test_tube: [#15] Usa os componentes do lote A no consumidor de teste`.
- **Teste:** integração (`node:test`). Deve falhar primeiro: "o consumidor importa os cinco componentes novos", antes de acrescentá-los à lista.
- **Gate:** `npx tsc`, o teste da tarefa, `npm test`, `npm run build`, `npm pack --dry-run`. Formatação e lint não se aplicam.
- **Modelo:** economico.
- **Status:** feita. O consumidor de teste usa os cinco componentes, acrescentados junto com cada um (3ef84d9, dd2b9f6, 20e9a68, ea4a64a e 1cc3a6f). Aval da designer (Helena) na validação visual e QA (Gabi) aprovado no commit ea9cead.

### T9 Documentar os cinco componentes na wiki

- **O quê:** criar uma página por componente e atualizar as páginas de índice da wiki.
- **Onde:** clone `/home/felipe/pessoal/ui-kit.wiki-clone`, branch `master`: `Componente-VisuallyHidden.md`, `Componente-SkipLink.md`, `Componente-ButtonLink.md`, `Componente-CopyButton.md`, `Componente-FallbackImage.md`, `Componentes.md` (tabela e contagem), `_Sidebar.md` e `Componentes-que-faltam.md` (tirar os cinco da lista, inclusive a nota sobre fundir os dois links).
- **Dev:** dev da #15.
- **Depende de:** T8, revisão aprovada e aviso da orchestrator.
- **Reaproveita:** o roteiro das páginas existentes (Aparência, Propriedades, Exemplo, Quando não usar, Acessibilidade).
- **Atende:** RN-09.
- **Pronto quando:**
  - Cada página traz as propriedades, os padrões e as regras de acessibilidade como implementados, com as classes `uk-`, e diz que todo texto vem por propriedade. A do ButtonLink explica como passar o componente de link do roteador; a do CopyButton, os três textos e o tempo de 2,2 segundos.
  - A página do ButtonLink explica que o componente de link passado precisa aceitar `href`; o do React Router (que usa `to`) precisa de um adaptador, com exemplo.
  - Commit local, sem envio: `Docs :bulb: [#15] Documenta os componentes do lote A`.
- **Teste:** nenhum.
- **Gate:** releitura das páginas e conferência dos links.
- **Modelo:** economico.
- **Status:** pendente.

## Dúvidas

### Para a designer (Helena)

Nenhuma em aberto. Respondidas:

- **H-01:** a reserva da imagem usa a proporção de mídia do kit (16:9), com cantos arredondados, na largura da imagem, sem ícone nem texto. Ver RN-21, CA-31 e D-09.
- **H-02:** em cores forçadas, a reserva usa o fundo do sistema com borda de 1px na cor de texto do sistema; o link de pular e o link principal com aparência de botão ganham borda de 1px na cor de texto de botão do sistema. Ver CA-38, D-01, D-04 e D-09.
- **H-03:** botão que copia: ícone de copiar no normal, de confirmação com texto em cor de sucesso no sucesso, de alerta com texto em cor de perigo na falha; largura fixa pelos três textos; nunca só cor. Ver CA-24, CA-25, CA-47 e D-06.

### Para o product-owner

Nenhuma em aberto. Respondidas:

- **P-01:** o texto do botão troca para o de sucesso ou o de falha, ambos por propriedade, por um tempo fixo de 2,2 segundos (constante com nome), e volta ao inicial; o resultado é anunciado numa região de status. Ver RN-20.
- **P-02:** a reserva é um bloco liso, o texto alternativo é o nome acessível, não há nova tentativa automática, trocar o endereço tenta de novo e endereço vazio mostra a reserva. A proporção é 16:9 (H-01). Ver RN-21.
- **P-03:** sem defesa: o tipo exige e a verificação de acessibilidade acusa. Ver RN-22.
- **P-04:** copiar vazio copia o vazio. Ver RN-19.

### Para o usuário

Nenhuma em aberto. Respondidas:

- **U-01:** o link interno aceita o componente de link de quem usa o kit, com âncora simples por padrão. Ver RN-24.
- **U-02:** o destino externo é marcado por propriedade explícita. Ver RN-18.
- **U-03:** o aviso de externo é um texto opcional por propriedade, sem ícone novo. Ver RN-25.
- **U-04:** o link aceita as três variações do botão. Ver RN-17.
- **U-05:** a #15 cria a estrutura da seção de componentes do catálogo num commit pequeno e logo (T1); a #16 parte dela depois.
- **U-06:** o catálogo mostra os componentes com interação de verdade (o botão que copia mostra sucesso e falha, a imagem mostra a reserva). Ver RN-08, CA-40 a CA-43 e T1.
- **U-07:** nomes VisuallyHidden, SkipLink, ButtonLink, CopyButton e FallbackImage. Ver RN-23.
- **U-08:** a regra de cores forçadas ficou com a designer e foi respondida na H-02.
