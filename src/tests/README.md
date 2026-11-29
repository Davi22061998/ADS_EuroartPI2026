# Bateria de testes da API

## Objetivo

Validar contratos HTTP, autenticação, autorização por perfil e entradas da API sem alterar regras de negócio ou conectar a suíte a um banco de dados real.

## Execução

```bash
npm install
npm test
```

A suíte utiliza Vitest e Supertest. Os testes montam as rotas Express diretamente, sem iniciar o servidor HTTP de produção e sem executar `sequelize.authenticate()`.

## Cobertura inicial

- Login e registro: validação de campos obrigatórios.
- Rotas protegidas: ausência de token, token malformado e JWT inválido.
- Autorização: conferente não deve acessar endpoints exclusivos de administrador.
- Balança: validação de payload e acesso público existente.
- Entradas numéricas da balança: registra como achado a aceitação atual de valores negativos e de `Infinity`.

## Limites conhecidos desta primeira bateria

- Os testes não validam persistência MySQL, transações, constraints ou concorrência.
- Não executam fluxos de conferência com dados reais nem geram PDF de minuta.
- Não fazem fuzzing de todos os campos nem teste de carga.
- As rotas autenticadas com sucesso exigem mocks/fábrica de dados para os models Sequelize; essa camada deve ser ampliada antes de declarar cobertura funcional integral.
- A rota de registro é pública e recebe `perfil`; a possibilidade de autoatribuição de administrador deve ser validada em ambiente isolado com banco de teste. Não se executa esse cenário contra banco real.

## Achados para o relatório de segurança

1. **JWT_SECRET com fallback previsível**: middleware usa `chave_secreta_padrao` se a variável não estiver definida.
2. **Perfil informado no registro público**: revisar risco de elevação de privilégio. O teste automatizado de integração com banco foi deliberadamente deixado pendente para não criar usuários ou alterar dados.
3. **Balança sem autenticação**: decisão aparentemente intencional para o ESP32. Recomenda-se restringir por rede, gateway ou mecanismo próprio de autenticação do dispositivo.
4. **Peso negativo e Infinity**: o controller verifica apenas `isNaN(Number(...))`; não valida positividade nem finitude.
5. **CORS permissivo**: `cors()` está configurado sem lista de origens. Avaliar conforme arquitetura de implantação.

## Princípios de segurança

- Nunca apontar a suíte para produção.
- Usar banco exclusivo de testes quando forem adicionados testes de integração com Sequelize.
- Não incluir credenciais, tokens reais ou dados pessoais nos fixtures.
- Achados são documentados; correções ficam fora deste escopo.
