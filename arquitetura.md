# Arquitetura do MusiCount

## 1. Visão geral

O MusiCount é uma aplicação web para organizar e registrar informações de ensaios musicais da Congregação Cristã no Brasil (CCB). A aplicação utiliza Next.js, React e TypeScript, com interface construída com Tailwind CSS e componentes shadcn/ui.

Atualmente, o fluxo principal permite preencher os dados gerais do ensaio, registrar a quantidade de músicos por instrumento, informar o comparecimento, adicionar complementos e visualizar/exportar o documento em PDF.

A arquitetura proposta organiza o código por funcionalidade (*feature-based architecture*), separando interface, estado, persistência, validação e geração de PDF. O objetivo é facilitar a manutenção e a evolução do projeto sem introduzir complexidade desnecessária.

## 2. Princípios adotados

- **Organização por funcionalidade:** os arquivos relacionados ao fluxo de ensaio ficam agrupados em `features/ensaio`.
- **Separação de responsabilidades:** componentes cuidam da interface; hooks coordenam estado e comportamento; serviços cuidam de operações externas, como armazenamento e PDF.
- **Reutilização:** elementos genéricos da interface ficam em `components/`.
- **Tipagem explícita:** tipos e schemas descrevem os dados do formulário e ajudam a evitar estados inválidos.
- **Evolução incremental:** a estrutura permite adicionar futuramente uma API ou banco de dados sem exigir uma reescrita completa.
- **Simplicidade:** não adotar padrões como DDD ou Clean Architecture de forma excessiva para o tamanho atual da aplicação.

## 3. Estrutura de diretórios proposta

```text
musicount/
├── public/
│   ├── icons/
│   ├── images/
│   ├── instruments/
│   └── manifest.json
│
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── loading.tsx
│   │   ├── error.tsx
│   │   └── not-found.tsx
│   │
│   ├── features/
│   │   └── ensaio/
│   │       ├── components/
│   │       │   ├── forms/
│   │       │   │   ├── complements/
│   │       │   │   │   ├── complements-form.tsx
│   │       │   │   │   └── fields/
│   │       │   │   │       ├── hymns-field.tsx
│   │       │   │   │       ├── choruses-field.tsx
│   │       │   │   │       └── visits-field.tsx
│   │       │   │   │
│   │       │   │   ├── attendance/
│   │       │   │   │   ├── attendance-form.tsx
│   │       │   │   │   └── fields/
│   │       │   │   │       ├── sisters-field.tsx
│   │       │   │   │       └── brothers-field.tsx
│   │       │   │   │
│   │       │   │   ├── general/
│   │       │   │   │   ├── general-form.tsx
│   │       │   │   │   └── fields/
│   │       │   │   │       ├── location-field.tsx
│   │       │   │   │       ├── event-date-field.tsx
│   │       │   │   │       ├── event-time-field.tsx
│   │       │   │   │       └── event-type-field.tsx
│   │       │   │   │
│   │       │   │   └── musicians/
│   │       │   │       ├── musicians-form.tsx
│   │       │   │       └── components/
│   │       │   │           ├── instrument-card.tsx
│   │       │   │           ├── instrument-counter.tsx
│   │       │   │           └── instrument-selector.tsx
│   │       │   │
│   │       │   │
│   │       │   ├── preview/
│   │       │   │   ├── preview-container.tsx
│   │       │   │   ├── preview-document.tsx
│   │       │   │   └── pdf-viewer.tsx
│   │       │   │
│   │       │   ├── navigation/
│   │       │   │   └── step-navigation.tsx
│   │       │   │
│   │       │   └── ensaio-wizard.tsx
│   │       │
│   │       ├── hooks/
│   │       │   ├── use-ensaio-form.ts
│   │       │   ├── use-ensaio-wizard.ts
│   │       │   └── use-ensaio-persistence.ts
│   │       │
│   │       ├── context/
│   │       │   └── ensaio-context.tsx
│   │       │
│   │       ├── services/
│   │       │   ├── ensaio-storage.service.ts
│   │       │   └── ensaio-pdf.service.ts
│   │       │
│   │       ├── schemas/
│   │       │   └── ensaio.schema.ts
│   │       │
│   │       ├── types/
│   │       │   └── ensaio.types.ts
│   │       │
│   │       ├── constants/
│   │       │   ├── ensaio-steps.ts
│   │       │   └── instruments.ts
│   │       │
│   │       ├── utils/
│   │       │   └── ensaio.utils.ts
│   │       │
│   │       └── index.ts
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   └── feedback/
│   │
│   ├── hooks/
│   │   └── use-online-status.ts
│   │
│   ├── lib/
│   │   ├── utils.ts
│   │   └── pdf/
│   │       └── pdf-config.ts
│   │
│   ├── providers/
│   │   └── theme-provider.tsx
│   │
│   ├── types/
│   │   └── global.types.ts
│   │
│   └── config/
│       └── app.config.ts
│
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

> A estrutura é uma referência. Pastas vazias não precisam ser criadas antecipadamente. Por exemplo, `context/` só deve existir se o estado realmente precisar ser compartilhado por vários componentes distantes.

## 4. Responsabilidade de cada área

### `src/app/` — camada de rotas do Next.js

Contém os arquivos especiais do App Router: layouts, páginas, estados de carregamento, tratamento de erros e estilos globais.

O arquivo `page.tsx` deve permanecer simples, delegando o fluxo principal ao recurso de ensaio:

```tsx
import { EnsaioWizard } from "@/features/ensaio";

export default function Home() {
  return <EnsaioWizard />;
}
```

Se a página apenas renderizar o componente principal, não precisa ser marcada como Client Component. A diretiva `"use client"` deve ficar nos componentes que realmente utilizam estado, efeitos ou APIs do navegador.

### `src/features/ensaio/` — funcionalidade principal

Agrupa tudo o que pertence ao processo de criação e preenchimento de um ensaio. Isso evita espalhar regras específicas do MusiCount por diretórios genéricos.

- **`components/forms/`:** formulários das etapas de dados gerais, músicos, comparecimento e complementos.
- **`components/musicians/`:** componentes reutilizáveis para selecionar instrumentos e ajustar quantidades.
- **`components/preview/`:** visualização do documento e interface de prévia do PDF.
- **`components/navigation/`:** navegação entre as etapas.
- **`ensaio-wizard.tsx`:** componente que coordena a experiência completa, exibindo a etapa atual e conectando os formulários.
- **`hooks/`:** lógica reutilizável de estado, navegação e persistência do formulário.
- **`services/`:** operações independentes da interface, como salvar/recuperar dados e gerar o PDF.
- **`schemas/`:** validação dos dados, preferencialmente com Zod.
- **`types/`:** tipos TypeScript específicos do domínio de ensaio.
- **`constants/`:** etapas, instrumentos e valores fixos.
- **`utils/`:** funções auxiliares específicas do ensaio.
- **`index.ts`:** ponto de exportação público da funcionalidade.

### `src/components/` — componentes compartilhados

Contém componentes usados por diferentes funcionalidades:

- `ui/`: componentes do shadcn/ui e componentes visuais genéricos.
- `layout/`: cabeçalho, rodapé e estruturas comuns de página.
- `feedback/`: mensagens, indicadores de carregamento, alertas e estados vazios.

Um componente que só faz sentido no formulário de músicos deve permanecer em `features/ensaio`, não em `components/`.

### `src/hooks/` — hooks globais

Reservado a hooks que podem ser usados por várias funcionalidades, como detecção de conexão com a internet. Hooks específicos do ensaio permanecem em `features/ensaio/hooks/`.

### `src/lib/` — bibliotecas e configurações técnicas

Reúne utilitários técnicos compartilhados, como funções auxiliares, configuração de PDF e integrações que não pertencem exclusivamente ao domínio de ensaio.

### `src/providers/` — provedores React

Contém provedores globais, por exemplo, tema ou configurações compartilhadas por toda a aplicação. Não criar providers sem uma necessidade concreta.

### `src/types/` e `src/config/`

- `types/`: declarações globais ou compartilhadas entre funcionalidades.
- `config/`: configurações centrais da aplicação, sem misturar configurações específicas de uma funcionalidade.

### `public/` — arquivos estáticos

Armazena ícones, imagens, ilustrações dos instrumentos e outros arquivos servidos diretamente pelo Next.js. O manifesto PWA também pode ficar nessa área, conforme a configuração adotada.

## 5. Fluxo de funcionamento

O fluxo principal deve ser coordenado pelo `EnsaioWizard`:

1. **Dados gerais:** coleta localidade, data, horário, tipo de evento e informações de presidência/regência.
2. **Músicos:** registra as quantidades por instrumento e organistas.
3. **Comparecimento:** registra os dados de presença.
4. **Complementos:** adiciona hinos, coros, visitas e demais informações.
5. **Pré-visualização:** apresenta os dados consolidados e permite gerar ou visualizar o PDF.

Os formulários devem receber os dados e callbacks necessários por props ou por um mecanismo de estado compartilhado, conforme a complexidade. A navegação entre etapas não deve ficar duplicada dentro de cada formulário.

## 6. Estado e persistência

O estado do formulário deve ter uma fonte principal de verdade. O hook `useEnsaioForm` pode coordenar os dados preenchidos, enquanto `useEnsaioWizard` controla a etapa atual.

A persistência deve ficar isolada em `ensaio-storage.service.ts`, com o hook `useEnsaioPersistence` conectando o serviço ao ciclo de vida da interface.

Como a aplicação utiliza localStorage e pode funcionar offline, alguns cuidados são importantes:

- Acessar `localStorage` somente no navegador.
- Evitar diferenças de renderização entre servidor e navegador (*hydration mismatch*).
- Não gravar os valores iniciais antes de concluir a leitura dos dados salvos.
- Manter uma versão para os dados persistidos e prever migração quando a estrutura mudar.
- Implementar uma ação explícita de limpeza/reset, evitando apagar dados por engano.

Se futuramente houver sincronização entre dispositivos ou contas de usuários, a persistência poderá ser substituída ou complementada por uma API e um banco de dados. A interface não deve precisar conhecer os detalhes internos do armazenamento.

## 7. Geração de PDF

A geração do documento deve ficar separada dos componentes de formulário.

- `ensaio-pdf.service.ts`: recebe os dados do ensaio e monta o PDF com jsPDF.
- `pdf-config.ts`: centraliza configurações técnicas compartilhadas, como fontes, margens e dimensões.
- `preview/`: contém os componentes responsáveis por apresentar a prévia ao usuário.

O serviço deve receber os dados como argumento, sem depender diretamente de estados React ou de elementos visuais da página. Isso facilita testar e ajustar o PDF sem alterar os formulários.

## 8. Convenções de nomenclatura

| Elemento | Convenção | Exemplo |
|---|---|---|
| Componentes React | PascalCase | `MusiciansForm` |
| Tipos e interfaces | PascalCase | `EnsaioData` |
| Variáveis e funções | camelCase | `currentStep`, `goToNextStep` |
| Hooks | camelCase com `use` | `useEnsaioWizard` |
| Arquivos e pastas | kebab-case | `musicians-form.tsx` |
| Constantes globais imutáveis | UPPER_SNAKE_CASE | `STORAGE_VERSION` |
| Props de callback | prefixo `on` | `onNextStep` |
| Handlers internos | prefixo `handle` | `handleNextStep` |
| Booleanos | prefixos semânticos | `isLoading`, `hasError`, `canContinue` |

Não é necessário usar UPPER_SNAKE_CASE em toda variável declarada com `const`. Essa convenção é mais útil para constantes compartilhadas e valores fixos relevantes.

## 9. Diretrizes de implementação

1. Manter os componentes de interface focados em renderização e interação.
2. Mover regras de negócio para hooks ou funções de domínio quando deixarem de ser triviais.
3. Manter operações de armazenamento e geração de PDF em serviços próprios.
4. Evitar componentes excessivamente genéricos que recebem muitas props condicionais.
5. Evitar duplicar tipos, validações ou regras entre formulários e PDF.
6. Usar Server Components por padrão e Client Components apenas onde houver necessidade de interatividade.
7. Manter os imports organizados e utilizar o alias `@/` de forma consistente.
8. Criar abstrações somente quando reduzirem duplicação ou complexidade real.

## 10. Plano de refatoração recomendado

A migração deve ser feita em etapas pequenas, mantendo a aplicação funcionando após cada mudança.

- [ ] Centralizar tipos, constantes e schemas do ensaio.
- [ ] Separar a lógica de navegação em `useEnsaioWizard`.
- [ ] Revisar a persistência do localStorage e o controle de hidratação.
- [ ] Isolar a geração de PDF em `ensaio-pdf.service.ts`.
- [ ] Revisar os componentes compartilhados e remover duplicações.
- [ ] Testar o fluxo completo, incluindo recarregamento, modo offline e geração de PDF.
- [ ] Atualizar o README com instalação, comandos e visão geral da arquitetura.

## 11. Resultado esperado

Com essa organização, o MusiCount passa a ter uma estrutura mais previsível: a camada de rotas cuida da entrada da aplicação, a funcionalidade `ensaio` concentra o fluxo de negócio, os componentes compartilhados oferecem elementos reutilizáveis e os serviços isolam operações como persistência e geração de PDF.

A arquitetura atende às necessidades atuais de uma aplicação Next.js client-side com funcionamento offline, mas deixa espaço para adicionar novas funcionalidades, testes, sincronização e backend no futuro, sem impor complexidade antes da hora.
