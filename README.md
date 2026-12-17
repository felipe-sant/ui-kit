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
- Com o TypeScript 7, `import "x.css"` só por efeito, com `tsc` em `nodenext` ou `bundler`, sem os tipos do Vite, dá o erro TS2882. Projetos criados pelo modelo do Vite não são afetados.
- Os tipos do pacote só são encontrados com `moduleResolution` em `bundler` ou `nodenext`.
- A saída é declarar o módulo de CSS num arquivo de declaração: `declare module "*.css"`.

## Estilos e ordem de importação

Os estilos essenciais são `tokens.css`, `fonts.css` e `components.css`. Além deles, `base.css` é opcional e aplica estilos globais, e `markdown.css` só é preciso com o módulo de Markdown. Sem o `base.css`, a página não usa a fonte e as cores do kit fora dos componentes: o texto próprio fica na fonte padrão do navegador e o fundo não segue o tema.

Importe os arquivos de estilo uma vez, na raiz da aplicação, nesta ordem (tire o `base.css` e o `markdown.css` se não usar):

```ts
import "@felipe-sant/ui-kit/tokens.css"
import "@felipe-sant/ui-kit/fonts.css"
import "@felipe-sant/ui-kit/base.css"
import "@felipe-sant/ui-kit/components.css"
import "@felipe-sant/ui-kit/markdown.css"
```

A ordem importa: os tokens definem as variáveis que todos os outros usam, as fontes declaram as famílias, a base aplica os estilos globais e os componentes usam tudo isso. O de Markdown vem por último.

## Tokens

Os tokens são variáveis CSS (como `--space-...`, `--font-...`, `--text-...` e `--border-...`) com os valores de cor, espaço, forma, elevação, tipografia e movimento. Estilize sempre pelo papel do token, nunca por valor solto.

O tema claro é o padrão. Para o escuro, coloque `data-theme="dark"` no elemento raiz; sem o atributo, o escuro vale quando o sistema prefere escuro, e `data-theme="light"` vence a preferência do sistema. Para o movimento, use `data-motion="reduced"` na raiz para reduzir e `data-motion="full"` para manter o movimento normal mesmo quando o sistema pede menos. Sem o atributo, vale a preferência do sistema.

## Fontes

O arquivo `fonts.css` declara as três famílias do kit (Bricolage Grotesque, IBM Plex Sans e IBM Plex Mono) apontando para os arquivos de fonte que vão dentro do pacote. Nenhuma fonte é buscada na internet.

## Componentes

```tsx
import { useState } from "react"
import { Button, ThemeToggle, type ThemeValue } from "@felipe-sant/ui-kit"

export function Header() {
    const [theme, setTheme] = useState<ThemeValue>("system")

    return (
        <header>
            <Button>Salvar</Button>
            <ThemeToggle
                value={theme}
                onChange={setTheme}
                label="Tema"
                lightLabel="Claro"
                darkLabel="Escuro"
                systemLabel="Sistema"
            />
        </header>
    )
}
```

Quase todos os componentes têm rótulos obrigatórios, como `label` e `closeLabel`, para ficarem acessíveis. As propriedades de cada um estão nos tipos que vêm no pacote e na wiki do repositório: https://github.com/felipe-sant/ui-kit/wiki. O script de tema sem piscar tem um exemplo em https://github.com/felipe-sant/ui-kit/wiki/Componente-ThemeToggle.

Há componentes como `Button`, `ButtonLink`, `Chip`, `IconButton`, `TextField`, `SearchInput`, `Modal`, `Lightbox`, `DropdownMenu`, `Skeleton`, `Spinner`, `ThemeToggle` e `MotionToggle`, entre outros. Os tipos vêm junto com o pacote.

O `ThemeToggle` e o `MotionToggle` não guardam a escolha: o valor vem de quem usa o kit, por propriedade. Para o tema valer sem piscar na página inicial, é preciso um script próprio que aplique `data-theme` antes da primeira pintura.

Os componentes podem ser renderizados no servidor: importar o pacote não usa nenhum recurso do navegador.

## Markdown opcional

O módulo de Markdown fica em uma entrada separada, para quem não usa Markdown não instalar nada a mais. Quem quer usá-lo instala estes cinco pacotes:

```bash
npm install react-markdown remark-gfm rehype-slug rehype-autolink-headings rehype-highlight
```

```tsx
import { Markdown } from "@felipe-sant/ui-kit/markdown"
```

Sem esses pacotes, o resto do kit funciona normalmente. Mas importar `@felipe-sant/ui-kit/markdown` sem instalá-los quebra em silêncio no Vite: a geração termina bem e a página abre em branco, com o erro só no console (`Could not resolve "react-markdown"`).

## Licenças

O kit usa a licença MIT (arquivo `LICENSE`). As fontes têm a licença SIL Open Font License, e o texto de cada uma está na pasta `fonts/licenses/`.
