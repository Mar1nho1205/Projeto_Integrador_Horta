const { Cultura } = require('../models');

class CulturaDAO {
    async criar(dados) {
        return await Cultura.create(dados);
    }

    async listar() {
        return await Cultura.findAll();
    }

    async buscarPorId(id) {
        return await Cultura.findByPk(id);
    }

    async atualizar(id, dados) {
        const cultura = await this.buscarPorId(id);

        if (!cultura) {
            throw new Error("Cultura com id: " + id + " não foi encontrado")
        }

        return await cultura.update(dados);
}

    async apagar(id) {
        const cultura = await this.buscarPorId(id);

        if (!cultura) {
            throw new Error("Cultura com id: " + id + " não foi encontrado")
        }

        return await cultura.destroy();
}
}

module.exports = new CulturaDAO();