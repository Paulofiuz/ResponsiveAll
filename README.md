# Responsive Layouts with React, TypeScript, CSS Modules, and Tailwind CSS

Este repositório demonstra várias técnicas para criar layouts responsivos que se adaptam a diferentes tamanhos de tela (computador, tablet e celular) usando React, TypeScript, CSS Modules e Tailwind CSS.

## Conteúdo

1. [Introdução](#introdução)
2. [Técnicas](#técnicas)
   - [CSS Modules com Media Queries](#css-modules-com-media-queries)
   - [Tailwind CSS](#tailwind-css)
   - [Abordagem Híbrida (CSS Modules + Tailwind)](#abordagem-híbrida-css-modules--tailwind)
3. [Exemplos de Código](#exemplos-de-código)
4. [Como Usar](#como-usar)
5. [Contribuindo](#contribuindo)

## Introdução

Criar layouts responsivos é essencial para fornecer uma boa experiência do usuário em todos os dispositivos. Neste projeto, exploramos diferentes abordagens para alcançar a responsividade em uma aplicação React com TypeScript.

## Técnicas

### CSS Modules com Media Queries

Usamos CSS Modules para estilizar componentes com escopo local e media queries para ajustar o layout em diferentes breakpoints.

Exemplo de CSS Module:

```css
.container {
  width: 100%;
  padding: 1rem;
}

@media (min-width: 768px) {
  .container {
    padding: 2rem;
  }
}
