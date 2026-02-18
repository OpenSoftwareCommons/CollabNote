---
title: Estilização
description: Como estilizar componentes usando Tailwind CSS e as convenções do projeto.
order: 5
category: Guias
---

## Tailwind CSS v4

O projeto usa **Tailwind CSS v4** com a nova sintaxe de configuração via CSS.

### Configuração

A configuração fica em `src/styles.css`:

```css
@import 'tailwindcss';
@plugin "tailwindcss-animate";
@custom-variant dark (&:is(.dark *));
```

### Tema com CSS Variables

O tema é definido com variáveis CSS usando o espaço de cor `oklch`:

```css
:root {
  --background: oklch(1 0 0);
  --foreground: oklch(0.141 0.005 285.823);
  --primary: oklch(0.21 0.006 285.885);
  --secondary: oklch(0.967 0.001 286.375);
  /* ... */
}
```

## Utilitários comuns

### Layout

```html
<div className="flex items-center gap-4">...</div>
<div className="grid grid-cols-3 gap-6">...</div>
<div className="max-w-4xl mx-auto p-8">...</div>
```

### Tipografia

```html
<h1 className="text-3xl font-bold text-gray-900">Título</h1>
<p className="text-sm text-muted-foreground">Texto secundário</p>
```

### Cores do tema

```html
<div className="bg-background text-foreground">...</div>
<div className="bg-primary text-primary-foreground">...</div>
<div className="border-border">...</div>
```

## Class Variance Authority (CVA)

Para componentes com variantes, usamos `cva`:

```tsx
import { cva } from 'class-variance-authority'

const buttonVariants = cva(
  'inline-flex items-center rounded-md font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
        outline: 'border border-input bg-background hover:bg-accent',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-10 px-4 text-sm',
        lg: 'h-12 px-6 text-base',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)
```

## Função utilitária `cn`

O projeto utiliza a função `cn` para combinar classes condicionalmente:

```tsx
import { cn } from '#/lib/utils'

<div className={cn(
  'base-class',
  isActive && 'active-class',
  variant === 'large' && 'text-lg'
)}>
```

Essa função combina `clsx` com `tailwind-merge` para evitar conflitos de classes.

## Dark Mode

O projeto suporta dark mode via a classe `.dark`:

```css
@custom-variant dark (&:is(.dark *));
```

```html
<div className="bg-white dark:bg-gray-900">...</div>
```
