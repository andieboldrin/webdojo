# 🧪 Automação de Testes --- Webdojo

> Documentação do projeto de testes automatizados da aplicação
> **Webdojo**, desenvolvido com **Cypress**.

------------------------------------------------------------------------

## 🎯 1. Visão geral

Este projeto reúne os testes automatizados da aplicação Webdojo. O
objetivo é validar os principais fluxos e funcionalidades da aplicação
por meio de testes end-to-end (E2E), contribuindo para a qualidade e a
confiabilidade do sistema.

📌 **A aplicação Webdojo está no mesmo repositório** do projeto de
automação. Antes de executar os testes, é necessário iniciar a
aplicação.

## 🧰 2. Tecnologias utilizadas

  Tecnologia          Finalidade
  ------------------- ---------------------------------------------------
  🧪 **Cypress**      Implementação e execução dos testes automatizados
  🟨 **JavaScript**   Linguagem utilizada nos testes
  🟢 **Node.js**      Ambiente de execução JavaScript
  📦 **npm**          Gerenciamento de dependências e scripts

## 🗂️ 3. Estrutura do projeto

``` text
cypress/
├── e2e/
├── fixtures/
│   ├── cep.json
│   ├── consultancy.json
│   ├── document.pdf
│   ├── profile.json
│   └── users.json
└── support/
    ├── actions/
    │   └── consultancy.actions.js
    ├── commands.js
    ├── e2e.js
    └── utils.js
```

### 📁 `e2e/` --- Cenários automatizados

Diretório destinado aos arquivos de especificação dos testes E2E. Os
arquivos de teste Cypress normalmente utilizam a extensão `.cy.js`.

### 🧩 `fixtures/` --- Dados de teste

Armazena dados e documentos utilizados pelos cenários automatizados.

  Arquivo              Descrição
  -------------------- ------------------------------------
  `cep.json`           Dados relacionados a CEPs
  `consultancy.json`   Dados relacionados a consultoria
  `document.pdf`       Documento PDF utilizado nos testes
  `profile.json`       Dados relacionados a perfis
  `users.json`         Dados relacionados a usuários

### 🛠️ `support/` --- Suporte aos testes

Concentra configurações, comandos e funções auxiliares reutilizáveis.

  -----------------------------------------------------------------------
  Arquivo / diretório                 Responsabilidade
  ----------------------------------- -----------------------------------
  `actions/consultancy.actions.js`    Ações relacionadas aos fluxos de
                                      consultoria

  `commands.js`                       Comandos personalizados do Cypress

  `e2e.js`                            Configurações e inicializações
                                      globais dos testes E2E

  `utils.js`                          Funções utilitárias compartilhadas
  -----------------------------------------------------------------------

> ℹ️ As descrições dos arquivos foram inferidas a partir dos nomes e da
> estrutura apresentada. O conteúdo interno dos arquivos não foi
> analisado.

## ⚙️ 4. Preparação do ambiente

### 📥 Passo 1 --- Instalar dependências

Na raiz do repositório, execute:

``` bash
npm install
```

### 🚀 Passo 2 --- Iniciar a aplicação Webdojo

Em um terminal, execute:

``` bash
npm run dev
```

Esse script inicia a aplicação compilada a partir do diretório `dist`,
servindo-a na porta `3000`.

🌐 **Endereço local:** <http://localhost:3000>

⚠️ **Importante:** mantenha esse processo em execução enquanto os testes
estiverem rodando.

## ▶️ 5. Scripts disponíveis

Os scripts configurados no `package.json` são:

``` json
{
  "scripts": {
    "dev": "serve -s dist -p 3000",
    "test": "npx cypress run",
    "test:ui": "npx cypress run --spec cypress/e2e/login.cy.js --config viewportWidth=1440,viewportHeight=900",
    "test:mobile": "npx cypress run --spec cypress/e2e/login.cy.js --config viewportWidth=414,viewportHeight=896"
  }
}
```

### 🧪 Executar todos os testes

``` bash
npm run test
```

Executa todos os testes automatizados encontrados pelo Cypress,
utilizando a configuração padrão.

### 🖥️ Executar o teste em viewport desktop

``` bash
npm run test:ui
```

Executa o arquivo `cypress/e2e/login.cy.js` com as seguintes dimensões:

-   **Largura:** 1440 px
-   **Altura:** 900 px

### 📱 Executar o teste em viewport mobile

``` bash
npm run test:mobile
```

Executa o arquivo `cypress/e2e/login.cy.js` com as seguintes dimensões:

-   **Largura:** 414 px
-   **Altura:** 896 px

> 💡 Os comandos `test:ui` e `test:mobile` executam o mesmo arquivo de
> teste, alterando apenas as dimensões do viewport.

## 🧭 6. Fluxo de execução

Siga esta sequência para executar os testes:

1.  📦 Instale as dependências com `npm install`.
2.  🚀 Inicie a aplicação com `npm run dev`.
3.  🌐 Confirme que a aplicação está acessível em
    `http://localhost:3000`.
4.  🧪 Abra outro terminal na raiz do repositório.
5.  ▶️ Execute o script de teste desejado.
6.  📊 Consulte o resultado apresentado pelo Cypress no terminal.

### 💻 Exemplo de execução

**Terminal 1 --- Aplicação**

``` bash
npm run dev
```

**Terminal 2 --- Testes**

``` bash
npm run test
```

## 📋 7. Resumo rápido dos comandos

  Comando                 Quando utilizar
  ----------------------- -----------------------------------------------
  `npm install`           Instalar as dependências
  `npm run dev`           Iniciar a aplicação Webdojo
  `npm run test`          Executar todos os testes
  `npm run test:ui`       Executar o teste de login em viewport desktop
  `npm run test:mobile`   Executar o teste de login em viewport mobile

## ✅ 8. Boas práticas e observações

-   Execute os comandos a partir da raiz do repositório.
-   Certifique-se de que a aplicação Webdojo está em execução antes de
    iniciar os testes.
-   Mantenha os dados de teste organizados em `fixtures/`, quando
    aplicável.
-   Centralize ações e funções reutilizáveis nos arquivos de suporte.
-   Ao criar novos cenários, organize-os em `cypress/e2e/`.

------------------------------------------------------------------------

## 🏁 9. Considerações finais

Com a aplicação iniciada e as dependências instaladas, o projeto está
pronto para executar os testes automatizados via Cypress.

**Webdojo + Cypress** --- qualidade e confiança a cada execução. 🚀
