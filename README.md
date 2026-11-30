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

## Decisões de modelagem

Cada decisão deve ser escrita pela equipe, em uma ou duas frases, com a justificativa.

- **Como o sistema sabe que um canteiro está ocupado:** Através de uma checagem no plantioDAO.js, ao criar um plantio, ele pega o id do canteiro e através de um método no canteiroDAO, ele troca o status de 'ativo' para 'ocupado'.
- **Escala de voluntários:** a Escala não tem atributos próprios; o conflito de horário é verificado pela `Data_hora` exata da Tarefa.
- **Colheita final:** Através de uma checagem no colheitaDAO.js que considera o atributo booleano 'ultima_colheita_check' e o id_plantio, uma vez que ambos são true, o plantio ganha o status de concluído e o canteiro de 'ativo'
- **Tarefa e Canteiro (N:N):** Uma vez que são ambientes parecidos (canteiros de plantação), tarefas como irrigação, plantio, controle de insetos etc podem acontecer em 2 ou mais canteiros simultâneamente
- **Herança ou interface (POO):** O projeto optou pelo uso de Herança (através da classe genérica BaseDAO) em vez de interfaces para centralizar o comportamento comum do CRUD (criar, listar, buscarPorId, atualizar, apagar) e o tratamento unificado de exceções, permitindo o reaproveitamento direto de código em todas as entidades específicas.
