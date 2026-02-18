---
title: Content Collections
description: Como usar Content Collections para gerenciar conteúdo em Markdown.
order: 6
category: Avançado
---

## O que são Content Collections?

**Content Collections** é uma biblioteca que transforma arquivos Markdown em dados tipados para sua aplicação. No CollabNote, usamos para gerenciar documentação, experiências profissionais e dados educacionais.

## Configuração

A configuração fica no arquivo `content-collections.ts` na raiz do projeto:

```typescript
import { defineCollection, defineConfig } from '@content-collections/core'
import { z } from 'zod'

const docs = defineCollection({
  name: 'docs',
  directory: 'content/docs',
  include: '**/*.md',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    category: z.string(),
    content: z.string(),
  }),
})

export default defineConfig({
  collections: [docs],
})
```

## Criando conteúdo

### 1. Crie um arquivo Markdown

```markdown
---
title: Meu Artigo
description: Descrição do artigo.
order: 1
category: Guias
---

Conteúdo do artigo em Markdown...
```

### 2. Use o frontmatter

O **frontmatter** (entre `---`) define os metadados do documento. O **schema** Zod valida esses dados automaticamente.

### 3. Acesse no código

```tsx
import { allDocs } from 'content-collections'

function DocsList() {
  return (
    <ul>
      {allDocs.map((doc) => (
        <li key={doc._meta.path}>
          <h2>{doc.title}</h2>
          <p>{doc.description}</p>
        </li>
      ))}
    </ul>
  )
}
```

## Estrutura dos arquivos

```
content/
├── docs/          # Documentação
│   ├── introduction.md
│   ├── installation.md
│   └── ...
├── jobs/          # Experiências profissionais
│   ├── freelance.md
│   └── ...
└── education/     # Formação educacional
    └── code-school.md
```

## Metadados automáticos

Cada item da coleção recebe automaticamente um campo `_meta` com:

- `_meta.path` — caminho relativo do arquivo (sem extensão)
- `_meta.fileName` — nome do arquivo
- `_meta.directory` — diretório do arquivo

Esses metadados são úteis para gerar URLs e navegação dinâmica.
