# @felipe-sant/ui-kit

Kit de interface em React e CSS puro: tokens de design, fontes, componentes acessíveis e um módulo opcional de Markdown. Todas as classes têm o prefixo `uk-`, tema claro e escuro e respeito à preferência de movimento reduzido.

Esta é uma pré-versão: a versão estável ainda não saiu. Por isso a instalação usa a etiqueta `next`.

## Instalação

```bash
npm install @felipe-sant/ui-kit@next
```

## Requisitos

- React 19 e React DOM 19 (`react` e `react-dom` na versão `^19`).
- Node `^22.22.2 || >=24.15.0`.
- Projeto com módulos modernos (`import`). O pacote não tem suporte a `require`.
- Um empacotador que entenda CSS importado de pacotes, como o Vite.

## Estilos e ordem de importação

Importe os cinco arquivos de estilo uma vez, na raiz da aplicação, nesta ordem:

```ts
import "@felipe-sant/ui-kit/tokens.css"
import "@felipe-sant/ui-kit/fonts.css"
import "@felipe-sant/ui-kit/base.css"
import "@felipe-sant/ui-kit/components.css"
import "@felipe-sant/ui-kit/markdown.css"
```

A ordem importa: os tokens definem as variáveis que todos os outros usam, as fontes declaram as famílias, a base aplica os estilos globais, os componentes usam tudo isso e o de Markdown só é preciso para o módulo opcional.

## Tokens

Os tokens são variáveis CSS (como `--space-...`, `--font-...`, `--text-...` e `--border-...`) com os valores de cor, espaço, forma, elevação, tipografia e movimento. Estilize sempre pelo papel do token, nunca por valor solto.

O tema claro é o padrão. Para o escuro, coloque `data-theme="dark"` no elemento raiz; sem o atributo, o escuro vale quando o sistema prefere escuro, e `data-theme="light"` vence a preferência do sistema. Para movimento reduzido, use `data-motion="reduced"` na raiz.

## Fontes

O arquivo `fonts.css` declara as três famílias do kit (Bricolage Grotesque, IBM Plex Sans e IBM Plex Mono) apontando para os arquivos de fonte que vão dentro do pacote. Nenhuma fonte é buscada na internet.

## Componentes

```tsx
import { Button, TextField, Modal } from "@felipe-sant/ui-kit"
```

Há componentes como `Button`, `ButtonLink`, `Chip`, `IconButton`, `TextField`, `SearchInput`, `Modal`, `Lightbox`, `DropdownMenu`, `Skeleton`, `Spinner`, `ThemeToggle` e `MotionToggle`, entre outros. Os tipos vêm junto com o pacote.

Os componentes podem ser renderizados no servidor: importar o pacote não usa nenhum recurso do navegador.

## Markdown opcional

O módulo de Markdown fica em uma entrada separada, para quem não usa Markdown não instalar nada a mais. Quem quer usá-lo instala estes cinco pacotes:

```bash
npm install react-markdown remark-gfm rehype-slug rehype-autolink-headings rehype-highlight
```

```tsx
import { Markdown } from "@felipe-sant/ui-kit/markdown"
```

Sem esses pacotes, o resto do kit funciona normalmente.

## Licenças

O kit usa a licença MIT (arquivo `LICENSE`). As fontes têm a licença SIL Open Font License, e o texto de cada uma está na pasta `fonts/licenses/`.
