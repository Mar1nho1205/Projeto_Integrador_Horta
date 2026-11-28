const { Canteiro } = require('../models');

class CanteiroDAO {
    async criar(dados) {
        return await Canteiro.create(dados);
    }

    async listar() {
        return await Canteiro.findAll();
    }

    async buscarPorId(id) {
        return await Canteiro.findByPk(id);
    }

    async atualizar(id, dados) {
        const canteiro = await this.buscarPorId(id);

        if (!canteiro) {
            throw new Error("Canteiro com id: " + id + " não foi encontrado")
        }

        return await canteiro.update(dados);
}

    async apagar(id) {
        const canteiro = await this.buscarPorId(id);

        if (!canteiro) {
            throw new Error("Canteiro com id: " + id + " não foi encontrado")
        }

        return await canteiro.destroy();
}
}

module.exports = new CanteiroDAO();