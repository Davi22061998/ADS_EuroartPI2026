## 👥 Equipe e Divisão de Responsabilidades

Este documento classifica a entrega de cada integrante na construção do repositório `ADS_EuroartPI2026`.

O desenvolvimento foi dividido em **7 etapas sequenciais**. Cada etapa segue o mesmo fluxo:

1. O integrante cria uma branch própria a partir da `main` atualizada.
2. Adiciona os arquivos da sua etapa.
3. Faz **um único commit**, com mensagem padronizada.
4. Abre um **Pull Request** para a `main`.
5. O Davi revisa e faz o merge. A etapa seguinte só começa depois disso.

Ao todo foram distribuídos **44 arquivos**: 24 em `src/` (back-end) e 20 em `public/` (front-end).

---

### 📊 Resumo geral

| Etapa | Integrante | Módulo | Back-end | Front-end | Total | Branch |
|:-----:|------------|--------|:--------:|:---------:|:-----:|--------|
| 1 | **Davi** | Base de autenticação e acesso | 6 | 5 | 11 | `feature/davi-autenticacao` |
| 2 | **Nicolas** | Parametrização de caixas, SKUs e ICMS | 6 | 2 | 8 | `feature/nicolas-parametrizacao` |
| 3 | **Pedro** | Gestão de usuários | 2 | 3 | 5 | `feature/pedro-usuarios` |
| 4 | **Raul** | Models e interface da conferência | 4 | 2 | 6 | `feature/raul-modelos-conferencia` |
| 5 | **Filipe** | API da conferência, minuta e histórico | 2 | 3 | 5 | `feature/filipe-api-conferencia` |
| 6 | **João** | Integração da balança e estilos compartilhados | 3 | 2 | 5 | `feature/joao-balanca-estilos` |
| 7 | **Jonathan** | Servidor, dashboard e integração final | 1 | 3 | 4 | `feature/jonathan-integracao-final` |
| | | **Total** | **24** | **20** | **44** | |

### 🔗 Ordem de execução e dependências

```mermaid
flowchart LR
    A[1 · Davi<br/>Autenticação] --> B[2 · Nicolas<br/>Parametrização]
    B --> C[3 · Pedro<br/>Usuários]
    C --> D[4 · Raul<br/>Models da conferência]
    D --> E[5 · Filipe<br/>API da conferência]
    E --> F[6 · João<br/>Balança e estilos]
    F --> G[7 · Jonathan<br/>Servidor e dashboard]
```

A ordem respeita as dependências do código: o model `Usuario` e o middleware de autenticação vêm primeiro porque os demais módulos os utilizam. O `server.ts`, que registra todas as rotas, é o último arquivo adicionado ao projeto.

---

### 1️⃣ Davi — Base de autenticação e acesso

**Commit:** `feat(auth): adiciona base de banco e autenticacao`

| Camada | Arquivo | Função |
|--------|---------|--------|
| Back-end | `src/config/database.ts` | Configuração da conexão com o banco |
| Back-end | `src/models/Usuario.ts` | Model de usuário |
| Back-end | `src/services/AuthService.ts` | Regra de login e geração/validação do token |
| Back-end | `src/controllers/AuthController.ts` | Recebe as requisições de autenticação |
| Back-end | `src/routes/auth.routes.ts` | Rotas de login |
| Back-end | `src/middlewares/auth.ts` | Protege rotas e verifica permissões |
| Front-end | `public/login.html` | Tela de login |
| Front-end | `public/login.js` | Comportamento da tela de login |
| Front-end | `public/auth.js` | Funções de autenticação no navegador |
| Front-end | `public/utils.js` | Funções auxiliares do front-end |
| Front-end | `public/images/euro.png` | Logo usado na interface |

**Responsabilidades de coordenação (fora de `src/` e `public/`):** migrations do banco, configurações do projeto (`.env`, `package.json`, scripts e `tsconfig`), revisão e merge de todos os Pull Requests, e a conferência final do projeto (instalação, build TypeScript e testes funcionais de ponta a ponta).

---

### 2️⃣ Nicolas — Parametrização de caixas, SKUs e ICMS

**Commit:** `feat(parametrizacao): adiciona models controller rotas e tela`

| Camada | Arquivo | Função |
|--------|---------|--------|
| Back-end | `src/models/CaixaEmbalagem.ts` | Model de caixas de embalagem |
| Back-end | `src/models/SkuProduto.ts` | Model de SKU/produto |
| Back-end | `src/models/RegraCaixaSku.ts` | Relaciona regras de caixa e SKU |
| Back-end | `src/models/RegraIcms.ts` | Model das regras de ICMS |
| Back-end | `src/controllers/ParametrizacaoController.ts` | Operações de cadastro e consulta |
| Back-end | `src/routes/parametrizacao.routes.ts` | Rotas da parametrização |
| Front-end | `public/parametrizacao.html` | Tela de parametrização |
| Front-end | `public/parametrizacao.js` | Lógica da tela de parametrização |

---

### 3️⃣ Pedro — Gestão de usuários

**Commit:** `feat(usuarios): adiciona gestao de usuarios`

| Camada | Arquivo | Função |
|--------|---------|--------|
| Back-end | `src/controllers/UsuarioController.ts` | Lógica de gestão dos usuários (listar, criar, editar, excluir) |
| Back-end | `src/routes/usuario.routes.ts` | Rotas administrativas de usuários |
| Front-end | `public/usuarios.html` | Tela de gestão de usuários |
| Front-end | `public/menu.js` | Menu lateral compartilhado pela interface |
| Front-end | `public/frases.js` | Textos/frases usados nas telas |

---

### 4️⃣ Raul — Models e interface da conferência

**Commit:** `feat(conferencia): adiciona models e interface de conferencia`

| Camada | Arquivo | Função |
|--------|---------|--------|
| Back-end | `src/models/Conferencia.ts` | Model da conferência |
| Back-end | `src/models/Remessa.ts` | Model da remessa importada |
| Back-end | `src/models/Pacote.ts` | Model dos pacotes |
| Back-end | `src/models/ItemPacote.ts` | Model dos itens de cada pacote |
| Front-end | `public/conferencia.html` | Tela principal de conferência |
| Front-end | `public/script.js` | Lógica da tela: leitura, tabela, modais e ações |

---

### 5️⃣ Filipe — API da conferência, minuta e histórico

**Commit:** `feat(conferencia): adiciona controller rotas minuta e historico`

| Camada | Arquivo | Função |
|--------|---------|--------|
| Back-end | `src/controllers/ConferenciaController.ts` | Controller principal: conferência, minuta, dashboard e histórico |
| Back-end | `src/routes/conferencia.routes.ts` | Rotas da conferência |
| Front-end | `public/minutas.html` | Tela de minutas |
| Front-end | `public/historico.html` | Tela de histórico |
| Front-end | `public/historico.js` | Lógica da tela de histórico |

---

### 6️⃣ João — Integração da balança e estilos compartilhados

**Commit:** `feat(balanca): adiciona integracao da balanca e estilos`

| Camada | Arquivo | Função |
|--------|---------|--------|
| Back-end | `src/services/BalancaService.ts` | Serviço de comunicação com a balança |
| Back-end | `src/controllers/BalancaController.ts` | Controller dos endpoints da balança |
| Back-end | `src/routes/balanca.routes.ts` | Rotas da balança |
| Front-end | `public/style.css` | Estilo principal compartilhado pelas telas |
| Front-end | `public/modal.css` | Estilos dos modais |

---

### 7️⃣ Jonathan — Servidor, dashboard e integração final

**Commit:** `feat(server): integra rotas e adiciona dashboard`

| Camada | Arquivo | Função |
|--------|---------|--------|
| Back-end | `src/server.ts` | Servidor Express e registro das rotas de todos os módulos |
| Front-end | `public/index.html` | Página inicial / dashboard |
| Front-end | `public/dashboard.js` | Lógica do dashboard |
| Front-end | `public/images/euroo.png` | Logo adicional usado na interface |

---

### 🔍 Como verificar as contribuições

Os commits de cada integrante podem ser consultados no histórico do repositório:

```bash
# Quantidade de commits por autor
git shortlog -sn --all

# Histórico completo com data, autor e mensagem
git log --all --date=short --format="%ad | %an | %s"

# Commits de um autor específico
git log --all --author="Nome do integrante" --oneline
```

Os Pull Requests de cada etapa também ficam registrados na aba **Pull requests** do GitHub, com revisão e merge feitos pelo Davi.

### 📈 Commits por autor neste repositório

| Autor (nome no Git) | Commits |
|---------------------|:-------:|
| Davi Santos Françozo / Davi S. Francozo | 21 |
| Joao Victor | 5 |
| Jonathan | 4 |
| Raul Berti | 4 |
| Filipe Matos Silva | 3 |
| Nicolas Vieira | 1 |
| Pedro | — |

> A quantidade de commits não mede esforço: um commit pode conter um único arquivo ou um módulo inteiro. Os números acima foram obtidos com `git shortlog -sn --all`.