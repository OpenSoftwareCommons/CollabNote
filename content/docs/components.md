---
title: Componentes
description: Visão geral dos componentes UI reutilizáveis disponíveis no projeto.
order: 3
category: Guias
---

## Componentes UI

O projeto utiliza componentes baseados no **shadcn/ui**, que são construídos com **Radix UI** e estilizados com **Tailwind CSS**.

### Badge

Exibe rótulos ou tags visuais.

```tsx
import { Badge } from '#/components/ui/badge'

function Example() {
  return (
    <div>
      <Badge>React</Badge>
      <Badge variant="secondary">TypeScript</Badge>
    </div>
  )
}
```

### Card

Container visual para agrupar informações.

```tsx
import { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'

function Example() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Título do Card</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Conteúdo do card aqui.</p>
      </CardContent>
    </Card>
  )
}
```

### Checkbox

Caixa de seleção acessível.

```tsx
import { Checkbox } from '#/components/ui/checkbox'

function Example() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <label htmlFor="terms">Aceito os termos</label>
    </div>
  )
}
```

### HoverCard

Card que aparece ao passar o mouse sobre um elemento.

```tsx
import { HoverCard, HoverCardContent, HoverCardTrigger } from '#/components/ui/hover-card'

function Example() {
  return (
    <HoverCard>
      <HoverCardTrigger>Passe o mouse aqui</HoverCardTrigger>
      <HoverCardContent>
        <p>Informação adicional!</p>
      </HoverCardContent>
    </HoverCard>
  )
}
```

### Separator

Linha divisória entre seções.

```tsx
import { Separator } from '#/components/ui/separator'

function Example() {
  return (
    <div>
      <p>Seção 1</p>
      <Separator />
      <p>Seção 2</p>
    </div>
  )
}
```

## Criando novos componentes

Para adicionar um novo componente ao projeto:

1. Crie o arquivo em `src/components/ui/`
2. Siga o padrão de exportação existente
3. Use `class-variance-authority` para variantes
4. Mantenha a acessibilidade com Radix UI primitives
