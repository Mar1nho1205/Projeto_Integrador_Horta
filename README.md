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

- **Como o sistema sabe que um canteiro está ocupado:** [preencher]
- **Escala de voluntários:** a Escala não tem atributos próprios; o conflito de horário é verificado pela `Data_hora` exata da Tarefa. [complementar com a justificativa]
- **Colheita final:** [explicar como a marcação na Colheita encerra o plantio e libera o canteiro]
- **Tarefa e Canteiro (N:N):** [justificar por que uma tarefa pode abranger vários canteiros]
- **Login:** [explicar quem faz login; Voluntário tem login ou não]
- **Herança ou interface (POO):** [definir e justificar]
