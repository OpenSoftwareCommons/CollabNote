---
title: Roteamento
description: Como funciona o sistema de rotas com TanStack Router.
order: 4
category: Guias
---

## TanStack Router

O projeto utiliza o **TanStack Router**, um roteador type-safe para React com roteamento baseado em arquivos.

## Estrutura de rotas

As rotas ficam em `src/routes/` e são geradas automaticamente:

```
src/routes/
├── __root.tsx          # Layout raiz (Header, providers)
├── index.tsx           # Página inicial (/)
├── api.resume-chat.ts  # API route
├── api/
│   └── auth/
│       └── $.ts        # Catch-all para auth
└── demo/
    ├── table.tsx       # /demo/table
    ├── better-auth.tsx # /demo/better-auth
    └── tanstack-query.tsx # /demo/tanstack-query
```

## Criando uma nova rota

### 1. Crie o arquivo da rota

```tsx
// src/routes/minha-pagina.tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/minha-pagina')({
  component: MinhaPagina,
})

function MinhaPagina() {
  return <h1>Minha nova página!</h1>
}
```

### 2. Rotas com parâmetros

```tsx
// src/routes/users/$userId.tsx
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/users/$userId')({
  component: UserPage,
})

function UserPage() {
  const { userId } = Route.useParams()
  return <h1>Usuário: {userId}</h1>
}
```

### 3. Rotas com layout

```tsx
// src/routes/dashboard.tsx (layout)
import { createFileRoute, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/dashboard')({
  component: DashboardLayout,
})

function DashboardLayout() {
  return (
    <div className="flex">
      <aside>Sidebar</aside>
      <main><Outlet /></main>
    </div>
  )
}
```

## Navegação

Use o componente `Link` para navegação type-safe:

```tsx
import { Link } from '@tanstack/react-router'

<Link to="/demo/table">Ir para tabela</Link>
<Link to="/users/$userId" params={{ userId: '123' }}>Ver usuário</Link>
```

## Preloading

O TanStack Router suporta preloading automático:

```tsx
// No router.tsx
defaultPreload: 'intent',       // Preload ao hover/focus
defaultPreloadStaleTime: 0,     // Sempre revalidar
```

Isso melhora a experiência do usuário carregando dados antes da navegação.
