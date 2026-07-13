# TecBoard

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=fff)
![JavaScript](https://img.shields.io/badge/JavaScript-ESM-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111)
![Oxlint](https://img.shields.io/badge/Oxlint-enabled-1E293B?style=for-the-badge)

![Banner do TecBoard](public/banner.png)

TecBoard é uma aplicação React para organizar, cadastrar e visualizar eventos de tecnologia por área de conhecimento. O projeto nasceu como um estudo prático de componentização, estado e formulários em React, mas foi estruturado com cuidado de produto: interface clara, dados organizados por tema e uma experiência simples para adicionar novos eventos ao board.

> Um projeto de portfólio focado em demonstrar fundamentos sólidos de React, organização de componentes e atenção à experiência de usuário.

## Para Recrutadores

Este projeto mostra minha capacidade de transformar uma proposta de interface em uma aplicação React funcional, organizada e fácil de evoluir. Nele eu trabalho com fluxo de dados, composição de componentes, renderização condicional, formulários e atualização de estado, que são fundamentos essenciais para atuar em times front-end.

O TecBoard não é apenas uma tela estática: o usuário consegue cadastrar eventos, escolher categorias, informar imagem e data, e ver a interface ser atualizada dinamicamente. Isso demonstra raciocínio de produto, domínio dos blocos centrais do React e preocupação com clareza de código.

## Funcionalidades

- Listagem inicial de eventos tech.
- Organização automática por temas: Front-end, Back-end, DevOps, Inteligência Artificial, Data Science e Cloud.
- Cadastro de novos eventos com nome, imagem de capa, data e tema.
- Atualização imediata da interface com `useState`.
- Renderização condicional para esconder seções sem eventos.
- Cards com imagem, categoria, data formatada em `pt-BR` e título.
- Componentes reutilizáveis para formulário, campos, botões, labels, lista suspensa, banner, tema e cards.
- Estilos separados por componente para facilitar manutenção.

## Preview

O app apresenta uma identidade visual voltada para tecnologia, com banner, logo, cards de eventos e formulário de cadastro.

![Logo do TecBoard](public/logo.png)

## Tecnologias

- [React](https://react.dev/) 19
- [Vite](https://vite.dev/) 8
- JavaScript moderno com ES Modules
- CSS modularizado por componente
- [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) para análise estática

## O Que Este Projeto Demonstra

- **Componentização:** a interface foi dividida em partes pequenas, reutilizáveis e com responsabilidades claras.
- **Estado e interação:** novos eventos são inseridos no estado da aplicação e aparecem na tela sem recarregar a página.
- **Props e composição:** componentes recebem dados e funções por propriedades, mantendo o fluxo previsível.
- **Formulários:** o cadastro usa `FormData` para transformar entradas do usuário em objetos consumidos pela UI.
- **Renderização de listas:** uso de `map`, `filter` e `some` para exibir dados agrupados por tema.
- **Renderização condicional:** seções vazias não são exibidas, melhorando a experiência visual.
- **Qualidade:** o projeto passa em build de produção e análise estática.

## Decisões de Implementação

### Componentização

A estrutura do projeto privilegia componentes pequenos e fáceis de localizar:

```text
src/
  componentes/
    Banner/
    Botao/
    CampoDeEntrada/
    CampoDeFormulario/
    CardEvento/
    FormularioDeEventos/
    Label/
    ListaSuspensa/
    Tema/
    TituloFormulario/
```

Essa organização reduz acoplamento e permite evoluir partes da interface sem comprometer o restante da aplicação.

### Estado Centralizado

Os temas e eventos ficam no componente principal, enquanto o formulário recebe uma função para adicionar novos itens. O fluxo fica simples de entender:

```text
Usuário preenche o formulário
        ↓
FormularioDeEventos cria o objeto do evento
        ↓
App atualiza o estado
        ↓
Lista de eventos é renderizada novamente por tema
```

### Experiência de Uso

A aplicação evita renderizar categorias vazias. Antes de exibir uma seção, ela verifica se existe pelo menos um evento associado àquele tema, mantendo a tela mais limpa e relevante.

## Como Rodar Localmente

Clone o repositório e instale as dependências:

```bash
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Gere uma build de produção:

```bash
npm run build
```

Rode a análise estática:

```bash
npm run lint
```

## Scripts Disponíveis

| Script | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor local com Vite |
| `npm run build` | Gera a versão de produção |
| `npm run preview` | Abre uma prévia local da build |
| `npm run lint` | Executa o Oxlint no projeto |

## Qualidade

Estado atual verificado:

- `npm run build` executado com sucesso.
- `npm run lint` executado sem erros.

## Próximas Evoluções

Algumas melhorias planejadas para aproximar o projeto de um produto real:

- persistir eventos em `localStorage` ou em uma API;
- adicionar validação visual nos campos obrigatórios;
- criar busca por nome do evento;
- adicionar filtros por tema;
- permitir edição e remoção de eventos;
- melhorar a responsividade da lista de cards em telas pequenas;
- adicionar testes para os principais fluxos de interação.

## Sobre Mim

Este projeto representa minha evolução como desenvolvedora front-end: saindo da simples reprodução visual e entrando em organização de estado, composição de componentes e pensamento de produto.

Busco oportunidades onde eu possa continuar crescendo, contribuir com código limpo e aprender com times que valorizam qualidade, colaboração e entrega consistente.
