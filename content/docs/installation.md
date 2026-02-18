---
title: Instalação
description: Como configurar o ambiente de desenvolvimento e rodar o projeto localmente.
order: 2
category: Início
---

## Pré-requisitos

Antes de começar, certifique-se de que você tem instalado:

- **Node.js** v18 ou superior
- **npm**, **pnpm** ou **yarn** como gerenciador de pacotes
- **Git** para controle de versão

## Clonando o repositório

```bash
git clone https://github.com/OpenSoftwareCommons/CollabNote.git
cd CollabNote
```

## Instalando dependências

```bash
npm install
```

## Rodando em desenvolvimento

```bash
npm run dev
```

O servidor de desenvolvimento será iniciado em `http://localhost:3000`.

## Scripts disponíveis

| Comando         | Descrição                          |
| --------------- | ---------------------------------- |
| `npm run dev`   | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera a build de produção           |
| `npm run preview` | Visualiza a build de produção    |
| `npm run test`  | Executa os testes                  |
| `npm run lint`  | Verifica problemas de lint         |
| `npm run format`| Formata o código                   |

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com as variáveis necessárias:

```env
# Exemplo de configuração
VITE_APP_TITLE=CollabNote
```

> **Dica:** Consulte o arquivo `.env.example` (se disponível) para ver todas as variáveis suportadas.
