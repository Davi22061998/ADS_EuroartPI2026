## 👥 Equipe e divisão de responsabilidades

Este documento registra a divisão planejada do trabalho e os commits efetivamente encontrados no histórico da branch `main` do repositório `ADS_EuroartPI2026`, consultado em **02/12/2026**.

**Importante:** a divisão de arquivos abaixo representa as responsabilidades planejadas. A relação de commits, por outro lado, foi conferida diretamente no histórico do GitHub. Um Pull Request pode conter vários commits; por isso, não se deve presumir que cada integrante fez apenas um commit.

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

### 1️⃣ Davi — Base de autenticação, coordenação e testes

**Responsabilidades planejadas:** autenticação, base de acesso, migrations, configuração do projeto, revisão/merge dos PRs e validação geral.

**Commits próprios identificados (15):**

- [`fb77bc8`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/fb77bc8ae3a57000ef79f87fad83daacff1ca39a) — Inicializa o repositório, instala dependências e configura documentação, package e TypeScript (18/11).
- [`e1ccfc3`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/e1ccfc317a9468bc05d1e9a460099af8946a7262) — Adiciona migrations para criação do banco local (18/11).
- [`8024bbb`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/8024bbb9e4f67a63ab82532e5a72d950becdfd92) — Base de banco e autenticação (18/11).
- [`5826b79`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/5826b790e57fb6ac283a5637f87fed7358136559) — Atualiza interfaces e recursos visuais do front-end (27/11).
- [`7746b28`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/7746b284054260598b3ebb308ee49024d6a4971d) — Ajusta a tela de conferência e parametrização de tema (27/11).
- [`d94d536`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/d94d5366bbcdf8525d72a6fde4b7a0c135477183) — Inicia a suíte de testes de segurança da API (29/11).
- [`7f862ff`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/7f862ffd9590f10d88f0ae3b0cd9d3c820f7e972) — Adiciona suíte inicial de testes de segurança da API (29/11).
- [`f0a6209`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/f0a620956c379fc984ea0b117eb8baa363a0f1f4) — Configura Vitest e Supertest (29/11).
- [`6ba370a`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/6ba370a6ad0536cb9424edc5a204f17da2794e0e) — Amplia cobertura de validação de entradas da API (29/11).
- [`0ead1ed`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/0ead1ed51a0dc4e6a522976e27421c5799192c3b) — Ajusta package-lock para a bateria de testes (29/11).
- [`cef3ce4`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/cef3ce4dfc5a16a79f1c975359f17fd0eb706359) — Corrige contrato de resposta da balança nos testes (29/11).
- [`72718b8`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/72718b8fb71068a6b004c73ca06cba72b972cac8) — Atualiza a estrutura de pastas no README (29/11).
- [`34683b5`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/34683b542d2c5d00c593f8735be84961e5041a1f) — Corrige formatação e estrutura do README (29/11).
- [`5d37749`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/5d37749a37975219aaf6f955d69d0e61313f32e2) — Atualiza o documento de contribuições para avaliação (29/11).
- [`dcbf6db`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/dcbf6dbfe450c7d0772b535969703ac6f0a7fab2) — Adiciona requisitos adicionais à documentação (29/11).

**Observação:** além desses 15 commits próprios, o histórico da `main` contém commits de merge de PRs atribuídos à conta de Davi pelo GitHub. Eles não são contabilizados como commits de autoria dos integrantes que enviaram os PRs.

---

### 2️⃣ Nicolas — Parametrização de caixas, SKUs e ICMS

**Commit identificado (1):**

- [`22c699f`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/22c699f0d126fd069e7d89ff0ead3ef8ceaf6a2a) — `feat(parametrizacao): adiciona models controller rotas e tela` (18/11).

**Pull Request:** [#2 — Parametrização](https://github.com/Davi22061998/ADS_EuroartPI2026/pull/2).

| Camada | Arquivos planejados |
|--------|---------------------|
| Back-end | `src/models/CaixaEmbalagem.ts`, `src/models/SkuProduto.ts`, `src/models/RegraCaixaSku.ts`, `src/models/RegraIcms.ts`, `src/controllers/ParametrizacaoController.ts`, `src/routes/parametrizacao.routes.ts` |
| Front-end | `public/parametrizacao.html`, `public/parametrizacao.js` |

---

### 3️⃣ Pedro — Gestão de usuários

**Commit identificado (1):**

- [`acaf13f`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/acaf13f8f73c377c0609c89f3910e401260975d0) — `feat(usuarios): adiciona gestao de usuarios` (19/11).

**Pull Request:** [#3 — Gestão de usuários](https://github.com/Davi22061998/ADS_EuroartPI2026/pull/3). O PR foi incorporado à `main` por merge em 20/11.

| Camada | Arquivos planejados |
|--------|---------------------|
| Back-end | `src/controllers/UsuarioController.ts`, `src/routes/usuario.routes.ts` |
| Front-end | `public/usuarios.html`, `public/menu.js`, `public/frases.js` |

**Correção importante:** Pedro possui, sim, um commit de autoria própria no histórico. O commit de merge do PR aparece atribuído à conta de Davi, mas o commit de implementação é de Pedro.

---

### 4️⃣ Raul — Models e interface da conferência

**Commits identificados (4):**

- [`3ba77f9`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/3ba77f91e6cd9cb52ceec441c54cedea08bd9b71) — Adiciona model da conferência (20/11).
- [`49c6b5a`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/49c6b5a0f061b5cc0a380a83c32f44b33e42ddf1) — Adiciona models da remessa e dos pacotes (20/11).
- [`aa383dd`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/aa383ddb32d14af8a0fee41dbb60fa0d68ae52b9) — Adiciona model dos itens de pacote e tela principal (20/11).
- [`28f53a7`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/28f53a7729e185638a1a8f0cad4f9fb66d404875) — Adiciona lógica da tela de conferência (20/11).

**Pull Request:** [#4 — Models da conferência](https://github.com/Davi22061998/ADS_EuroartPI2026/pull/4).

| Camada | Arquivos planejados |
|--------|---------------------|
| Back-end | `src/models/Conferencia.ts`, `src/models/Remessa.ts`, `src/models/Pacote.ts`, `src/models/ItemPacote.ts` |
| Front-end | `public/conferencia.html`, `public/script.js` |

---

### 5️⃣ Filipe — API da conferência, minuta e histórico

**Commits identificados (3):**

- [`84a7053`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/84a705352a4c5b9e8a60e871f4fc1897f72c201e) — Adiciona controller e rotas da conferência (20/11).
- [`0a7518c`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/0a7518ce3644575cede9b978b0a2b634aa0f36b1) — Adiciona tela de minutas (20/11).
- [`001b4e3`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/001b4e3b50e42a2c976dda4ca458e47349e42277) — Adiciona tela e lógica de histórico (20/11).

**Pull Request:** [#5 — API da conferência](https://github.com/Davi22061998/ADS_EuroartPI2026/pull/5).

| Camada | Arquivos planejados |
|--------|---------------------|
| Back-end | `src/controllers/ConferenciaController.ts`, `src/routes/conferencia.routes.ts` |
| Front-end | `public/minutas.html`, `public/historico.html`, `public/historico.js` |

---

### 6️⃣ João — Integração da balança e estilos compartilhados

**Commits identificados (5):**

- [`2ab2272`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/2ab22726a0971ab9e65d2220a015d20506256b14) — Adiciona serviço da balança (26/11).
- [`97b17e9`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/97b17e9dfbd13ef77eff78f3ce155673d2d56dc5) — Adiciona controller da balança (26/11).
- [`e3becbd`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/e3becbd989a851f0b2839ed669113653068922bb) — Adiciona rotas da balança (26/11).
- [`c4c4592`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/c4c45921607612ac0068bd53335215c7dde4ccad) — Adiciona estilos para a página (26/11).
- [`a591aa9`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/a591aa9e33564aec6b18ebce1c844cc02fec55e5) — Adiciona estilos dos modais (26/11).

**Pull Request:** [#6 — Balança e estilos](https://github.com/Davi22061998/ADS_EuroartPI2026/pull/6).

| Camada | Arquivos planejados |
|--------|---------------------|
| Back-end | `src/services/BalancaService.ts`, `src/controllers/BalancaController.ts`, `src/routes/balanca.routes.ts` |
| Front-end | `public/style.css`, `public/modal.css` |

---

### 7️⃣ Jonathan — Servidor, dashboard e integração final

**Commits identificados (4):**

- [`1b625c0`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/1b625c0a2dbc86bd8b7e35210ebd31a000ba3fb3) — Adiciona página inicial e dashboard (27/11).
- [`c8c4ed6`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/c8c4ed6b5099ab44df5acf16da487d2e51ed4fe3) — Integra rotas ao servidor (27/11).
- [`1953956`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/19539562a9ab878cb75635547fdf87616fd2cf25) — Ajusta models da conferência e da remessa (27/11).
- [`b60da91`](https://github.com/Davi22061998/ADS_EuroartPI2026/commit/b60da91ff2606c86748cc4f45c13759bb2ee88aa) — Atualiza models, controller, rotas e autenticação (27/11).

**Pull Requests:** [#7](https://github.com/Davi22061998/ADS_EuroartPI2026/pull/7) e [#8](https://github.com/Davi22061998/ADS_EuroartPI2026/pull/8), ambos relacionados à integração final.

| Camada | Arquivos planejados |
|--------|---------------------|
| Back-end | `src/server.ts` |
| Front-end | `public/index.html`, `public/dashboard.js`, `public/images/euroo.png` |

---

### 📈 Quantidade de commits no histórico da `main`

Contagem dos commits retornados pelo histórico da branch `main`, agrupados pelo autor/conta identificada pelo GitHub:

| Integrante / autor no GitHub | Commits identificados |
|------------------------------|:---------------------:|
| Davi22061998 (inclui commits de merge atribuídos à conta) | 26 |
| João Victor | 5 |
| Jonathan (`j0nathaann`) | 4 |
| Raul Berti | 4 |
| Filipe Matos Silva (`Sil3lipe`) | 3 |
| Nicolas Vieira (`henriquenicolashenriquevieira-ai`) | 1 |
| Pedro (`Pedro-oliveira034`) | 1 |
| **Total no histórico consultado** | **44** |

A contagem acima considera os registros de commit devolvidos pelo GitHub, inclusive commits de merge. Para avaliar a autoria individual, consulte os commits listados em cada seção: os merges feitos pelo mantenedor não devem ser confundidos com os commits de implementação enviados pelos integrantes.

### 🔍 Como verificar as contribuições

Os commits e autores podem ser conferidos diretamente no GitHub:

- [Histórico completo da branch main](https://github.com/Davi22061998/ADS_EuroartPI2026/commits/main/)
- [Commits de Pedro](https://github.com/Davi22061998/ADS_EuroartPI2026/commits/main/?author=Pedro-oliveira034)
- [Pull Requests do repositório](https://github.com/Davi22061998/ADS_EuroartPI2026/pulls)

Comandos úteis localmente:

```bash
# Quantidade de commits por autor em todas as referências locais
git shortlog -sn --all

# Histórico completo com data, autor e mensagem
git log --all --date=short --format="%ad | %an | %s"

# Commits de um autor específico
git log --all --author="Nome do integrante" --oneline
```

> A quantidade de commits não mede esforço ou qualidade. Um commit pode conter uma única alteração ou uma parte significativa de um módulo. A lista acima registra o que está presente no histórico consultado, não uma avaliação individual de desempenho.
