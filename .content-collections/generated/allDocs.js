
export default [
  {
    "title": "Componentes",
    "description": "Visão geral dos componentes UI reutilizáveis disponíveis no projeto.",
    "order": 3,
    "category": "Guias",
    "content": "## Componentes UI\n\nO projeto utiliza componentes baseados no **shadcn/ui**, que são construídos com **Radix UI** e estilizados com **Tailwind CSS**.\n\n### Badge\n\nExibe rótulos ou tags visuais.\n\n```tsx\nimport { Badge } from '#/components/ui/badge'\n\nfunction Example() {\n  return (\n    <div>\n      <Badge>React</Badge>\n      <Badge variant=\"secondary\">TypeScript</Badge>\n    </div>\n  )\n}\n```\n\n### Card\n\nContainer visual para agrupar informações.\n\n```tsx\nimport { Card, CardContent, CardHeader, CardTitle } from '#/components/ui/card'\n\nfunction Example() {\n  return (\n    <Card>\n      <CardHeader>\n        <CardTitle>Título do Card</CardTitle>\n      </CardHeader>\n      <CardContent>\n        <p>Conteúdo do card aqui.</p>\n      </CardContent>\n    </Card>\n  )\n}\n```\n\n### Checkbox\n\nCaixa de seleção acessível.\n\n```tsx\nimport { Checkbox } from '#/components/ui/checkbox'\n\nfunction Example() {\n  return (\n    <div className=\"flex items-center gap-2\">\n      <Checkbox id=\"terms\" />\n      <label htmlFor=\"terms\">Aceito os termos</label>\n    </div>\n  )\n}\n```\n\n### HoverCard\n\nCard que aparece ao passar o mouse sobre um elemento.\n\n```tsx\nimport { HoverCard, HoverCardContent, HoverCardTrigger } from '#/components/ui/hover-card'\n\nfunction Example() {\n  return (\n    <HoverCard>\n      <HoverCardTrigger>Passe o mouse aqui</HoverCardTrigger>\n      <HoverCardContent>\n        <p>Informação adicional!</p>\n      </HoverCardContent>\n    </HoverCard>\n  )\n}\n```\n\n### Separator\n\nLinha divisória entre seções.\n\n```tsx\nimport { Separator } from '#/components/ui/separator'\n\nfunction Example() {\n  return (\n    <div>\n      <p>Seção 1</p>\n      <Separator />\n      <p>Seção 2</p>\n    </div>\n  )\n}\n```\n\n## Criando novos componentes\n\nPara adicionar um novo componente ao projeto:\n\n1. Crie o arquivo em `src/components/ui/`\n2. Siga o padrão de exportação existente\n3. Use `class-variance-authority` para variantes\n4. Mantenha a acessibilidade com Radix UI primitives",
    "_meta": {
      "filePath": "components.md",
      "fileName": "components.md",
      "directory": ".",
      "extension": "md",
      "path": "components"
    }
  },
  {
    "title": "Content Collections",
    "description": "Como usar Content Collections para gerenciar conteúdo em Markdown.",
    "order": 6,
    "category": "Avançado",
    "content": "## O que são Content Collections?\n\n**Content Collections** é uma biblioteca que transforma arquivos Markdown em dados tipados para sua aplicação. No CollabNote, usamos para gerenciar documentação, experiências profissionais e dados educacionais.\n\n## Configuração\n\nA configuração fica no arquivo `content-collections.ts` na raiz do projeto:\n\n```typescript\nimport { defineCollection, defineConfig } from '@content-collections/core'\nimport { z } from 'zod'\n\nconst docs = defineCollection({\n  name: 'docs',\n  directory: 'content/docs',\n  include: '**/*.md',\n  schema: z.object({\n    title: z.string(),\n    description: z.string(),\n    order: z.number(),\n    category: z.string(),\n    content: z.string(),\n  }),\n})\n\nexport default defineConfig({\n  collections: [docs],\n})\n```\n\n## Criando conteúdo\n\n### 1. Crie um arquivo Markdown\n\n```markdown\n---\ntitle: Meu Artigo\ndescription: Descrição do artigo.\norder: 1\ncategory: Guias\n---\n\nConteúdo do artigo em Markdown...\n```\n\n### 2. Use o frontmatter\n\nO **frontmatter** (entre `---`) define os metadados do documento. O **schema** Zod valida esses dados automaticamente.\n\n### 3. Acesse no código\n\n```tsx\nimport { allDocs } from 'content-collections'\n\nfunction DocsList() {\n  return (\n    <ul>\n      {allDocs.map((doc) => (\n        <li key={doc._meta.path}>\n          <h2>{doc.title}</h2>\n          <p>{doc.description}</p>\n        </li>\n      ))}\n    </ul>\n  )\n}\n```\n\n## Estrutura dos arquivos\n\n```\ncontent/\n├── docs/          # Documentação\n│   ├── introduction.md\n│   ├── installation.md\n│   └── ...\n├── jobs/          # Experiências profissionais\n│   ├── freelance.md\n│   └── ...\n└── education/     # Formação educacional\n    └── code-school.md\n```\n\n## Metadados automáticos\n\nCada item da coleção recebe automaticamente um campo `_meta` com:\n\n- `_meta.path` — caminho relativo do arquivo (sem extensão)\n- `_meta.fileName` — nome do arquivo\n- `_meta.directory` — diretório do arquivo\n\nEsses metadados são úteis para gerar URLs e navegação dinâmica.",
    "_meta": {
      "filePath": "content-collections.md",
      "fileName": "content-collections.md",
      "directory": ".",
      "extension": "md",
      "path": "content-collections"
    }
  },
  {
    "title": "Instalação",
    "description": "Como configurar o ambiente de desenvolvimento e rodar o projeto localmente.",
    "order": 2,
    "category": "Início",
    "content": "## Pré-requisitos\n\nAntes de começar, certifique-se de que você tem instalado:\n\n- **Node.js** v18 ou superior\n- **npm**, **pnpm** ou **yarn** como gerenciador de pacotes\n- **Git** para controle de versão\n\n## Clonando o repositório\n\n```bash\ngit clone https://github.com/OpenSoftwareCommons/CollabNote.git\ncd CollabNote\n```\n\n## Instalando dependências\n\n```bash\nnpm install\n```\n\n## Rodando em desenvolvimento\n\n```bash\nnpm run dev\n```\n\nO servidor de desenvolvimento será iniciado em `http://localhost:3000`.\n\n## Scripts disponíveis\n\n| Comando         | Descrição                          |\n| --------------- | ---------------------------------- |\n| `npm run dev`   | Inicia o servidor de desenvolvimento |\n| `npm run build` | Gera a build de produção           |\n| `npm run preview` | Visualiza a build de produção    |\n| `npm run test`  | Executa os testes                  |\n| `npm run lint`  | Verifica problemas de lint         |\n| `npm run format`| Formata o código                   |\n\n## Variáveis de ambiente\n\nCrie um arquivo `.env` na raiz do projeto com as variáveis necessárias:\n\n```env\n# Exemplo de configuração\nVITE_APP_TITLE=CollabNote\n```\n\n> **Dica:** Consulte o arquivo `.env.example` (se disponível) para ver todas as variáveis suportadas.",
    "_meta": {
      "filePath": "installation.md",
      "fileName": "installation.md",
      "directory": ".",
      "extension": "md",
      "path": "installation"
    }
  },
  {
    "title": "Introdução",
    "description": "Bem-vindo à documentação do CollabNote — um editor de documentos educacional.",
    "order": 1,
    "category": "Início",
    "content": "## O que é o CollabNote?\n\nO **CollabNote** é um editor de documentos estilo Word, construído com tecnologias modernas do ecossistema React. Ele serve como referência prática para aprender:\n\n- **TanStack Router** — roteamento type-safe para React\n- **TanStack Query** — gerenciamento de estado assíncrono\n- **TanStack Start** — framework full-stack com SSR\n- **Content Collections** — conteúdo baseado em arquivos Markdown\n- **Tailwind CSS** — estilização utilitária\n\n## Por que usar este projeto?\n\nEste projeto foi projetado para ser um ponto de partida acessível para desenvolvedores que querem:\n\n1. Entender como montar uma aplicação React moderna\n2. Aprender boas práticas de organização de código\n3. Experimentar com ferramentas do ecossistema TanStack\n4. Criar um editor de texto rico com funcionalidades de formatação\n\n## Recursos do Editor\n\n- **Formatação de texto** — negrito, itálico, sublinhado\n- **Alinhamento** — esquerda, centro, direita, justificado\n- **Listas** — com marcadores ou numeradas\n- **Cores** — texto e destaque coloridos\n- **Fontes** — seleção de família e tamanho de fonte\n- **Inserção** — links, imagens e linhas horizontais\n- **Exportação** — salve como HTML ou imprima\n- **Estilos de parágrafo** — títulos, citações, código\n\n## Estrutura do Projeto\n\n```\nsrc/\n├── components/     # Componentes reutilizáveis\n├── routes/         # Rotas baseadas em arquivos\n├── lib/            # Utilitários e configurações\n└── integrations/   # Integrações com serviços\ncontent/\n└── docs/           # Documentação em Markdown\n```\n\n## Próximos passos\n\nExplore as demais páginas da documentação para aprender sobre instalação, componentes, roteamento e estilização.",
    "_meta": {
      "filePath": "introduction.md",
      "fileName": "introduction.md",
      "directory": ".",
      "extension": "md",
      "path": "introduction"
    }
  },
  {
    "title": "Roteamento",
    "description": "Como funciona o sistema de rotas com TanStack Router.",
    "order": 4,
    "category": "Guias",
    "content": "## TanStack Router\n\nO projeto utiliza o **TanStack Router**, um roteador type-safe para React com roteamento baseado em arquivos.\n\n## Estrutura de rotas\n\nAs rotas ficam em `src/routes/` e são geradas automaticamente:\n\n```\nsrc/routes/\n├── __root.tsx          # Layout raiz (Header, providers)\n├── index.tsx           # Página inicial (/)\n├── api.resume-chat.ts  # API route\n├── api/\n│   └── auth/\n│       └── $.ts        # Catch-all para auth\n└── demo/\n    ├── table.tsx       # /demo/table\n    ├── better-auth.tsx # /demo/better-auth\n    └── tanstack-query.tsx # /demo/tanstack-query\n```\n\n## Criando uma nova rota\n\n### 1. Crie o arquivo da rota\n\n```tsx\n// src/routes/minha-pagina.tsx\nimport { createFileRoute } from '@tanstack/react-router'\n\nexport const Route = createFileRoute('/minha-pagina')({\n  component: MinhaPagina,\n})\n\nfunction MinhaPagina() {\n  return <h1>Minha nova página!</h1>\n}\n```\n\n### 2. Rotas com parâmetros\n\n```tsx\n// src/routes/users/$userId.tsx\nimport { createFileRoute } from '@tanstack/react-router'\n\nexport const Route = createFileRoute('/users/$userId')({\n  component: UserPage,\n})\n\nfunction UserPage() {\n  const { userId } = Route.useParams()\n  return <h1>Usuário: {userId}</h1>\n}\n```\n\n### 3. Rotas com layout\n\n```tsx\n// src/routes/dashboard.tsx (layout)\nimport { createFileRoute, Outlet } from '@tanstack/react-router'\n\nexport const Route = createFileRoute('/dashboard')({\n  component: DashboardLayout,\n})\n\nfunction DashboardLayout() {\n  return (\n    <div className=\"flex\">\n      <aside>Sidebar</aside>\n      <main><Outlet /></main>\n    </div>\n  )\n}\n```\n\n## Navegação\n\nUse o componente `Link` para navegação type-safe:\n\n```tsx\nimport { Link } from '@tanstack/react-router'\n\n<Link to=\"/demo/table\">Ir para tabela</Link>\n<Link to=\"/users/$userId\" params={{ userId: '123' }}>Ver usuário</Link>\n```\n\n## Preloading\n\nO TanStack Router suporta preloading automático:\n\n```tsx\n// No router.tsx\ndefaultPreload: 'intent',       // Preload ao hover/focus\ndefaultPreloadStaleTime: 0,     // Sempre revalidar\n```\n\nIsso melhora a experiência do usuário carregando dados antes da navegação.",
    "_meta": {
      "filePath": "routing.md",
      "fileName": "routing.md",
      "directory": ".",
      "extension": "md",
      "path": "routing"
    }
  },
  {
    "title": "Estilização",
    "description": "Como estilizar componentes usando Tailwind CSS e as convenções do projeto.",
    "order": 5,
    "category": "Guias",
    "content": "## Tailwind CSS v4\n\nO projeto usa **Tailwind CSS v4** com a nova sintaxe de configuração via CSS.\n\n### Configuração\n\nA configuração fica em `src/styles.css`:\n\n```css\n@import 'tailwindcss';\n@plugin \"tailwindcss-animate\";\n@custom-variant dark (&:is(.dark *));\n```\n\n### Tema com CSS Variables\n\nO tema é definido com variáveis CSS usando o espaço de cor `oklch`:\n\n```css\n:root {\n  --background: oklch(1 0 0);\n  --foreground: oklch(0.141 0.005 285.823);\n  --primary: oklch(0.21 0.006 285.885);\n  --secondary: oklch(0.967 0.001 286.375);\n  /* ... */\n}\n```\n\n## Utilitários comuns\n\n### Layout\n\n```html\n<div className=\"flex items-center gap-4\">...</div>\n<div className=\"grid grid-cols-3 gap-6\">...</div>\n<div className=\"max-w-4xl mx-auto p-8\">...</div>\n```\n\n### Tipografia\n\n```html\n<h1 className=\"text-3xl font-bold text-gray-900\">Título</h1>\n<p className=\"text-sm text-muted-foreground\">Texto secundário</p>\n```\n\n### Cores do tema\n\n```html\n<div className=\"bg-background text-foreground\">...</div>\n<div className=\"bg-primary text-primary-foreground\">...</div>\n<div className=\"border-border\">...</div>\n```\n\n## Class Variance Authority (CVA)\n\nPara componentes com variantes, usamos `cva`:\n\n```tsx\nimport { cva } from 'class-variance-authority'\n\nconst buttonVariants = cva(\n  'inline-flex items-center rounded-md font-medium transition-colors',\n  {\n    variants: {\n      variant: {\n        default: 'bg-primary text-primary-foreground hover:bg-primary/90',\n        secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',\n        outline: 'border border-input bg-background hover:bg-accent',\n      },\n      size: {\n        sm: 'h-8 px-3 text-xs',\n        md: 'h-10 px-4 text-sm',\n        lg: 'h-12 px-6 text-base',\n      },\n    },\n    defaultVariants: {\n      variant: 'default',\n      size: 'md',\n    },\n  }\n)\n```\n\n## Função utilitária `cn`\n\nO projeto utiliza a função `cn` para combinar classes condicionalmente:\n\n```tsx\nimport { cn } from '#/lib/utils'\n\n<div className={cn(\n  'base-class',\n  isActive && 'active-class',\n  variant === 'large' && 'text-lg'\n)}>\n```\n\nEssa função combina `clsx` com `tailwind-merge` para evitar conflitos de classes.\n\n## Dark Mode\n\nO projeto suporta dark mode via a classe `.dark`:\n\n```css\n@custom-variant dark (&:is(.dark *));\n```\n\n```html\n<div className=\"bg-white dark:bg-gray-900\">...</div>\n```",
    "_meta": {
      "filePath": "styling.md",
      "fileName": "styling.md",
      "directory": ".",
      "extension": "md",
      "path": "styling"
    }
  }
]