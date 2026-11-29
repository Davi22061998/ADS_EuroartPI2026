##  Alinhamentos e Decisões de Projeto

Este documento registra dois alinhamentos que moldaram o comportamento do sistema, com a origem de cada um, a validação feita pela Euroart e a situação atual.

| # | Alinhamento | Origem | Validação | Situação |
|:-:|-------------|--------|-----------|----------|
| 1 | Liberação de divergência pelo administrador e fluxo de conferência sem travamento | Prof. Michel (coordenador do curso e docente de Projeto Integrador) | Felipe Campelo (Euroart) | Implementado em 23/11/2026 |
| 2 | Frases motivacionais e versículos diários no rodapé | Direção da Euroart | Alinhado previamente com a direção | Implementado |

---

### 1️⃣ Liberação de divergência pelo administrador e fluxo sem travamento

#### 💡 Proposta

O Prof. Michel, coordenador do curso e docente da disciplina de Projeto Integrador, propôs dois pontos:

- **Travamento de pedidos com liberação divergente:** quando uma caixa apresenta peso divergente, o pedido fica bloqueado e é segregado, não podendo ser enviado com o status peso divergente, que é o status que vai para a minuta de transporte pós liberação do administrador.
- **Modal que não trava a tela:** o modal de divergência não deve bloquear a tela nem impedir que novas conferências sejam feitas.

#### ✅ Validação pela Euroart

As propostas foram apresentadas a Felipe Campelo (Euroart), que as avaliou do ponto de vista do processo da empresa:

- **Segurança da liberação pelo administrador.** Para o processo da Euroart, liberar uma caixa com peso divergente por meio do administrador é **suficiente em segurança**, porque a senha de administrador será gerida por pessoas de confiança e alinhadas ao processo.
- **Fluxo sem travamento.** Ele aprovou a ideia de **não travar o processo**: uma caixa com peso divergente, ou com outra divergência, pode ser **segregada para conferência posterior**, e o fluxo segue normalmente com as demais caixas.

#### 🛠️ Implementação

Os dois pontos foram implementados em **23/11/2026**.

#### 📌 Resumo do comportamento

| Situação | Tratamento |
|----------|------------|
| Caixa com peso divergente | Pedido travado; liberação somente pelo administrador, após a conferência dele |
| Caixa com peso ou outra divergência | Pode ser segregada para conferência posterior |
| Modal de divergência | Não trava a tela e não impede novas conferências |
| Continuidade do trabalho | O fluxo segue com as demais caixas enquanto a divergência aguarda tratamento |

---

### 2️⃣ Frases motivacionais e versículos no rodapé

#### 💡 Alinhamento

Foi alinhado anteriormente com a direção da Euroart que o rodapé do sistema exibiria, no dia a dia, **frases motivacionais** com o objetivo de **criar uma experiência** para o usuário.

#### 🛠️ Implementação

Atendendo a esse desejo da direção, foram adicionadas aos rodapés das telas **frases motivacionais e versículos que se alteram diariamente**. As frases ficam reunidas em `public/frases.js`.
