const { Colheita } = require('../models');

class ColheitaDAO {
    async criar(dados) {
        return await Colheita.create(dados);
    }

    async listar() {
        return await Colheita.findAll();
    }

    async buscarPorId(id) {
        return await Colheita.findByPk(id);
    }

    async atualizar(id, dados) {
        const colheita = await this.buscarPorId(id);

        if (!colheita) {
            throw new Error("Colheita com id: " + id + " não foi encontrado")
        }

        return await colheita.update(dados);
}

    async apagar(id) {
        const colheita = await this.buscarPorId(id);

        if (!colheita) {
            throw new Error("Colheita com id: " + id + " não foi encontrado")
        }

        return await colheita.destroy();
}
}

module.exports = new ColheitaDAO();