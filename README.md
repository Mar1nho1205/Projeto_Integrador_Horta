# Horta Escolar

Projeto Integrado do 4º Bimestre (2026) – Curso Técnico em Desenvolvimento de Sistemas – IFAL

**Tema 4:** Horta Escolar – sistema para organizar canteiros, plantios, tarefas de cuidado e colheitas.

## Integrantes e divisão dos cadastros principais

| Integrante | Cadastro principal | Responsável por |
|---|---|---|
| Jonatas Nicacio Marinho da Silva | Canteiro | reponsável pordefinir o padrão de classes, DAOs e exceções usado por todos |
| Roberth Batista da Silva | Plantio | responsável por criar o servidor onde todo o código roda juntamente de suas rotas |
| Marcello Otávio Soares dos Santos | Voluntário | responsável pela configuração geral e funcionamento do banco de dados |

## Tecnologias utilizadas

- Node.js
- Express
- SQLite (biblioteca `sqlite3`)

## Como executar

```bash
git clone https://github.com/Mar1nho1205/Projeto_Integrador_Horta.git
cd Projeto_Integrador_Horta
npm install
npx nodemon src/app.js
```

Depois, acesse `http://localhost:3000` no navegador.

## Estrutura do repositório

- `banco/` – DER, modelo lógico e scripts SQL de criação e povoamento
- `USO_DE_IA.md` – Declaração de uso de ferramentas de IA
- `src` - Possui as seguintes pastas: `comandos`, `configBanco`, `dao`, `excecoes`, `models` e `rotas`
- `comandos` - Possui o CRUD separado por operação
- `configBanco` - Possui o database.js, arquivo de configuração do banco de dados
- `dao` - Possui todos os Data Acess Objects, 1 para cada entidade e o index exportando todas
- `excecoes` - Possui o index.js que contém 3 classes para tratar os respectivos erros: 404 not found, 400 bad request e 409 Conflict
- `models` - Possui todos os modelos de todas as entidades do banco utilizando o DataTypes e possui o index.js fazendo todos os relacionamentos
- `rotas` - Possui todas as rotas configuradas com o router

## Rotas da API

Todas as entidades têm as mesmas 4 rotas. Troque `{entidade}` por: `canteiro`, `colheita`, `cultura`, `plantio`, `tarefa`, `usuario` ou `voluntario`.

| Método | URL | O que faz | Resposta de sucesso |
|---|---|---|---|
| `GET` | `/{entidade}` | lista todos os registros | `200` com a lista em JSON |
| `POST` | `/{entidade}` | cria um registro | `201` com `{ mensagem, item }` |
| `PUT` | `/{entidade}/:id` | atualiza os campos enviados | `200` com `{ mensagem }` |
| `DELETE` | `/{entidade}/:id` | apaga o registro | `200` com `{ mensagem }` |

Não existe rota para buscar um registro só pelo id. Para ver um registro, use o `GET /{entidade}` e procure na lista.

### Status das respostas

| Status | Quando acontece |
|---|---|
| `200` / `201` | deu certo |
| `400` | falta um campo obrigatório, ou o `id_...` de outra tabela não existe |
| `404` | o `:id` do `PUT` ou do `DELETE` não existe |
| `409` | valor único repetido (e-mail), ou tentativa de apagar um registro que ainda tem outros ligados a ele |
| `500` | erro inesperado do servidor |

Formato do erro: `{ "erro": "mensagem" }`. No `PUT` e no `GET`, o texto vem em `erro` e o motivo em `detalhes`.

## Como criar as entidades

Corpos de exemplo para o `POST` de cada entidade. Todos os campos listados são **obrigatórios**, exceto os marcados como opcionais. Datas no formato `AAAA-MM-DD` (ou `AAAA-MM-DDTHH:MM:SS`).

**Usuário** – `POST /usuario` (o e-mail não pode se repetir; `tipo` é um texto livre; a senha é gravada com hash)
```json
{
  "nome": "Maria Silva",
  "email": "maria@escola.com",
  "senha": "123456",
  "tipo": "admin"
}
```

**Cultura** – `POST /cultura`
```json
{
  "nome": "Alface",
  "espacamento": 0.25,
  "epoca_plantio": "Outono",
  "ciclo_dias": 45,
  "exigencia_luz": "Sol pleno"
}
```

**Canteiro** – `POST /canteiro` (`localizacao` e `status` são opcionais; o `status` começa como `ativo`)
```json
{
  "identificacao": "Canteiro A1",
  "localizacao": "Fundos da escola",
  "area_m2": 12.5,
  "tipo_solo": "Argiloso"
}
```

**Plantio** – `POST /plantio` (precisa de um canteiro e uma cultura que já existam; o `status` do plantio começa como `ativo` e o canteiro passa a `ocupado` automaticamente)
```json
{
  "id_canteiro": 1,
  "id_cultura": 1,
  "quantidade": 30,
  "metodo_plantio": "Muda",
  "data_plantio": "2026-11-20",
  "data_prevista_colheita": "2027-01-05"
}
```

**Colheita** – `POST /colheita` (precisa de um plantio que já exista; `destino`, `observacoes`, `qualidade` e `ultima_colheita_check` são opcionais)
```json
{
  "id_plantio": 1,
  "data_colheita": "2026-12-20",
  "quantidade_kg": 4.5,
  "destino": "Merenda escolar",
  "qualidade": "Boa",
  "observacoes": "Primeira colheita",
  "ultima_colheita_check": false
}
```

Para registrar a **colheita final**, envie `"ultima_colheita_check": true`. Nesse caso o plantio passa a `concluido` e o canteiro volta a `ativo` automaticamente.

**Tarefa** – `POST /tarefa` (precisa de um usuário que já exista; o `status` começa como `pendente`)
```json
{
  "id_usuario": 1,
  "prioridade": "Alta",
  "descricao": "Regar os canteiros da frente",
  "tipo": "Rega",
  "data_hora": "2026-12-01T08:00:00"
}
```

**Voluntário** – `POST /voluntario` (o e-mail não pode se repetir)
```json
{
  "nome": "João Souza",
  "email": "joao@email.com",
  "telefone": "82999990000",
  "disponibilidade": "Manhãs",
  "funcao_preferida": "Regar"
}
```

## Como testar no Insomnia

Para cada requisição: clique em **New Request**, escolha o método, digite a URL (`http://localhost:3000/...`), abra a aba **Body**, escolha **JSON**, cole o corpo e clique em **Send**. O status aparece em destaque no topo da resposta.

Os `id` dos exemplos (`1`) valem para um banco recém-criado. Se o seu for diferente, use o `id` que o `POST` devolveu em `item.id`.

### 1. Criar os registros (ordem importa)

Algumas entidades dependem de outras, então crie nesta ordem. Todas devem responder **201**.

| # | Requisição | Observação |
|---|---|---|
| 1 | `POST /usuario` | corpo do Usuário acima |
| 2 | `POST /cultura` | corpo da Cultura acima |
| 3 | `POST /canteiro` | corpo do Canteiro acima |
| 4 | `POST /plantio` | usa o `id` do canteiro (passo 3) em `id_canteiro` e o `id` da cultura (passo 2) em `id_cultura` (num banco novo, ambos são `1`) |
| 5 | `POST /colheita` | usa o `id` do plantio (passo 4) em `id_plantio`, com `ultima_colheita_check` `false` |
| 6 | `POST /tarefa` | usa o `id` do usuário (passo 1) em `id_usuario` |
| 7 | `POST /voluntario` | corpo do Voluntário acima |

### 2. Listar e atualizar

| Requisição | Corpo | Esperado |
|---|---|---|
| `GET /canteiro` | – | `200` e o canteiro criado na lista |
| `PUT /canteiro/1` | `{ "localizacao": "Pátio central" }` | `200` com `{ "mensagem": "Canteiro foi atualizado com sucesso!" }` |
| `GET /canteiro` | – | `200` e `localizacao` já alterada |

No `PUT` basta enviar os campos que mudaram; os outros continuam como estavam. A senha do usuário, quando enviada no `PUT /usuario/:id`, também é gravada com hash.

### 3. Conferir o status automático de canteiro e plantio

| Requisição | Corpo | Esperado |
|---|---|---|
| `GET /canteiro` | – | depois do passo 4 do roteiro, o canteiro está com `status: "ocupado"` |
| `POST /colheita` | corpo da Colheita acima, com `"ultima_colheita_check": true` | `201` |
| `GET /plantio` | – | o plantio está com `status: "concluido"` |
| `GET /canteiro` | – | o canteiro voltou para `status: "ativo"` |

### 4. Testar os erros

| O que testar | Requisição | Esperado |
|---|---|---|
| Campo obrigatório faltando | `POST /canteiro` com `{ "localizacao": "Fundos" }` | `400`, `Dados inválidos para Canteiro` |
| Chave de outra tabela inexistente | `POST /plantio` com o corpo do Plantio e `"id_canteiro": 9999` | `400`, `Referência inválida em Plantio: o registro relacionado não existe` |
| E-mail repetido | `POST /usuario` com o mesmo corpo do passo 1 | `409`, `Já existe Usuário com esse valor` |
| Id inexistente (atualizar) | `PUT /canteiro/9999` com qualquer corpo | `404`, `detalhes`: `Canteiro com id 9999 não foi encontrado` |
| Id inexistente (apagar) | `DELETE /canteiro/9999` | `404`, `Canteiro com id 9999 não foi encontrado` |
| Apagar quem ainda tem registros ligados | `DELETE /canteiro/1` (com o plantio ainda existindo) | `409`, `Não é possível apagar Canteiro: existem registros ligados a ele` |
| Apagar um plantio que tem colheitas | `DELETE /plantio/1` (com as colheitas ainda existindo) | `409`, `Não é possível apagar Plantio: existem registros ligados a ele` |

### 5. Apagar (do filho para o pai)

Como o banco recusa apagar um registro que ainda tem outros ligados a ele, apague nesta ordem para limpar tudo. Todas devem responder **200**.

1. `DELETE /colheita/1` (e `/colheita/2`, se tiver feito a colheita final)
2. `DELETE /plantio/1`
3. `DELETE /canteiro/1`
4. `DELETE /cultura/1`
5. `DELETE /tarefa/1`
6. `DELETE /usuario/1`
7. `DELETE /voluntario/1`

## Decisões de modelagem

Cada decisão deve ser escrita pela equipe, em uma ou duas frases, com a justificativa.

- **Como o sistema sabe que um canteiro está ocupado:** Através de uma checagem no plantioDAO.js, ao criar um plantio, ele pega o id do canteiro e através de um método no canteiroDAO, ele troca o status de 'ativo' para 'ocupado'.
- **Escala de voluntários:** a Escala não tem atributos próprios; o conflito de horário é verificado pela `Data_hora` exata da Tarefa.
- **Colheita final:** Através de uma checagem no colheitaDAO.js que considera o atributo booleano 'ultima_colheita_check' e o id_plantio, uma vez que ambos são true, o plantio ganha o status de concluído e o canteiro de 'ativo'
- **Tarefa e Canteiro (N:N):** Uma vez que são ambientes parecidos (canteiros de plantação), tarefas como irrigação, plantio, controle de insetos etc podem acontecer em 2 ou mais canteiros simultâneamente
- **Herança ou interface (POO):** O projeto optou pelo uso de Herança (através da classe genérica BaseDAO) em vez de interfaces para centralizar o comportamento comum do CRUD (criar, listar, buscarPorId, atualizar, apagar) e o tratamento unificado de exceções, permitindo o reaproveitamento direto de código em todas as entidades específicas.
