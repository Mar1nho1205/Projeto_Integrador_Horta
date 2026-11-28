const { Tarefa } = require('../models');

class TarefaDAO {
    async criar(dados) {
        return await Tarefa.create(dados);
    }

    async listar() {
        return await Tarefa.findAll();
    }

    async buscarPorId(id) {
        return await Tarefa.findByPk(id);
    }

    async atualizar(id, dados) {
        const tarefa = await this.buscarPorId(id);

        if (!tarefa) {
            throw new Error("Tarefa com id: " + id + " não foi encontrado")
        }

        return await tarefa.update(dados);
}

    async apagar(id) {
        const tarefa = await this.buscarPorId(id);

        if (!tarefa) {
            throw new Error("Tarefa com id: " + id + " não foi encontrado")
        }

        return await tarefa.destroy();
}
}

module.exports = new TarefaDAO();