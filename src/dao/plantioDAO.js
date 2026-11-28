const { Plantio } = require('../models');

class PlantioDAO {
    async criar(dados) {
        return await Plantio.create(dados);
    }

    async listar() {
        return await Plantio.findAll();
    }

    async buscarPorId(id) {
        return await Plantio.findByPk(id);
    }

    async atualizar(id, dados) {
        const plantio = await this.buscarPorId(id);

        if (!plantio) {
            throw new Error("Plantio com id: " + id + " não foi encontrado")
        }

        return await plantio.update(dados);
}

    async apagar(id) {
        const plantio = await this.buscarPorId(id);

        if (!plantio) {
            throw new Error("Plantio com id: " + id + " não foi encontrado")
        }

        return await plantio.destroy();
}
}

module.exports = new PlantioDAO();