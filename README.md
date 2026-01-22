# Responsive Layouts with React, TypeScript, CSS Modules, and Tailwind CSS

Este repositório demonstra várias técnicas para criar layouts responsivos que se adaptam a diferentes tamanhos de tela (computador, tablet e celular) usando React, TypeScript, CSS Modules e Tailwind CSS.

## Conteúdo

1. [Introdução](#introdução)
2. [Técnicas](#técnicas)
   - [CSS Modules com Media Queries](#css-modules-com-media-queries)
   - [Tailwind CSS](#tailwind-css)
   - [Abordagem Híbrida (CSS Modules + Tailwind)](#abordagem-híbrida-css-modules--tailwind)
   - [Hook para Responsividade](#hook-para-responsividade)
3. [Exemplos de Código](#exemplos-de-código)
4. [Como Usar](#como-usar)
5. [Breakpoints Recomendados](#breakpoints-recomendados)
6. [Componentes Úteis](#componentes-úteis)
7. [Contribuindo](#contribuindo)

## Introdução

Criar layouts responsivos é essencial para fornecer uma boa experiência do usuário em todos os dispositivos. Neste projeto, exploramos diferentes abordagens para alcançar a responsividade em uma aplicação React com TypeScript, utilizando tanto CSS Modules quanto Tailwind CSS.

## Técnicas

### CSS Modules com Media Queries

Usamos CSS Modules para estilizar componentes com escopo local e media queries para ajustar o layout em diferentes breakpoints.

Exemplo de CSS Module:

```css
/* Mobile First */
.container {
  width: 100%;
  padding: 1rem;
}

@media (min-width: 768px) {
  .container {
    padding: 2rem;
    max-width: 90%;
    margin: 0 auto;
  }
}

@media (min-width: 1024px) {
  .container {
    max-width: 1200px;
    padding: 3rem;
  }
}
```

### Tailwind CSS

Tailwind CSS é uma abordagem utility-first que permite criar designs responsivos diretamente no JSX usando classes utilitárias.

```tsx
<div className="w-full p-4 md:p-8 lg:p-12">
  <h1 className="text-2xl md:text-3xl lg:text-4xl">
    Título Responsivo
  </h1>
</div>
```

### Abordagem Híbrida (CSS Modules + Tailwind)

Combine o melhor dos dois mundos usando CSS Modules para estilos complexos e Tailwind para utilitários responsivos.

```tsx
import styles from './Component.module.css';
import clsx from 'clsx';

const Component = () => (
  <div className={clsx(styles.container, 'md:p-8 lg:p-12')}>
    <h1 className={clsx(styles.title, 'md:text-3xl lg:text-4xl')}>
      Título Híbrido
    </h1>
  </div>
);
```



## Exemplos de Código

### 1. Grid Responsivo com Tailwind

```tsx
const ResponsiveGrid = () => (
  <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    <div className="p-4 bg-gray-100">Item 1</div>
    <div className="p-4 bg-gray-100">Item 2</div>
    <div className="p-4 bg-gray-100">Item 3</div>
    <div className="p-4 bg-gray-100">Item 4</div>
  </div>
);
```

### 2. Navegação Responsiva

```tsx
const ResponsiveNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="flex flex-col md:flex-row items-start md:items-center p-4 bg-gray-800 text-white">
      <div className="flex justify-between w-full md:w-auto">
        <div className="font-bold text-xl">Logo</div>
        <button 
          className="md:hidden"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          ☰
        </button>
      </div>
      
      <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row md:space-x-4 mt-4 md:mt-0`}>
        <a href="/" className="py-2 md:py-0">Home</a>
        <a href="/about" className="py-2 md:py-0">Sobre</a>
        <a href="/contact" className="py-2 md:py-0">Contato</a>
      </div>
    </nav>
  );
};
```

### 3. Imagens Responsivas

```tsx
const ResponsiveImage = () => (
  <img
    src="/image.jpg"
    alt="Descrição"
    className="w-full h-auto max-w-full object-cover"
    srcSet="/image-320.jpg 320w, /image-768.jpg 768w, /image-1024.jpg 1024w"
    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 80vw, 60vw"
  />
);
```

## Como Usar

### Instalação

```bash
# Criar projeto React com TypeScript
npx create-react-app meu-projeto --template typescript

# Instalar Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Instalar clsx para combinar classes
npm install clsx
```

### Configuração do Tailwind

Atualize `tailwind.config.js`:

```javascript
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    screens: {
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
  },
  plugins: [],
}
```

### Configuração do CSS Modules

O CSS Modules já vem configurado no Create React App. Basta criar arquivos com extensão `.module.css`.

## Breakpoints Recomendados

| Dispositivo | Tamanho | Prefixo Tailwind |
|-------------|---------|------------------|
| Mobile (pequeno) | < 640px | `sm:` |
| Mobile (grande) | ≥ 640px | `sm:` |
| Tablet | ≥ 768px | `md:` |
| Laptop | ≥ 1024px | `lg:` |
| Desktop | ≥ 1280px | `xl:` |
| Tela Grande | ≥ 1536px | `2xl:` |

## Componentes Úteis

### Container Responsivo

```tsx
// components/ResponsiveContainer.tsx
import React, { ReactNode } from 'react';

interface ResponsiveContainerProps {
  children: ReactNode;
  className?: string;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  className = ''
}) => (
  <div className={`w-full px-4 mx-auto 
    sm:px-6 
    md:px-8 md:max-w-2xl 
    lg:max-w-4xl lg:px-12 
    xl:max-w-6xl 
    2xl:max-w-7xl ${className}`}>
    {children}
  </div>
);
```





### Diretrizes de Contribuição

- Siga a metodologia Mobile First
- Use componentes funcionais com TypeScript
- Mantenha os estilos responsivos
- Teste em diferentes tamanhos de tela
- Documente novas funcionalidades

### Testando Responsividade

```bash
# Desenvolvimento
npm start

# Build para produção
npm run build

# Testar em diferentes dispositivos
# Use as ferramentas de desenvolvedor do navegador (F12)
# Ative o Device Toolbar (Ctrl+Shift+M)
```

### Estrutura de Arquivos Recomendada

```
src/
├── components/
│   ├── common/
│   │   ├── ResponsiveContainer.tsx
│   │   └── ResponsiveImage.tsx
│   └── layout/
│       ├── Header.tsx
│       └── Footer.tsx
├── 
├── styles/
│   ├── responsive.css
│   └── breakpoints.ts
└── utils/
    └── responsiveHelpers.ts
```

## Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## Recursos Adicionais

- [Documentação do Tailwind CSS](https://tailwindcss.com/docs/responsive-design)
- [CSS-Tricks: Media Queries](https://css-tricks.com/a-complete-guide-to-css-media-queries/)
- [MDN: Responsive Design](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Responsive_Design)
- [React Responsive](https://www.npmjs.com/package/react-responsive) - Biblioteca útil para responsividade
