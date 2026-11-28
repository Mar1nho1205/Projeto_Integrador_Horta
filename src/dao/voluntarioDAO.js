const { Voluntario } = require('../models');

class VoluntarioDAO {
    async criar(dados) {
        return await Voluntario.create(dados);
    }

    async listar() {
        return await Voluntario.findAll();
    }

    async buscarPorId(id) {
        return await Voluntario.findByPk(id);
    }

    async atualizar(id, dados) {
        const voluntario = await this.buscarPorId(id);

        if (!voluntario) {
            throw new Error("Tarefa com id: " + id + " não foi encontrado")
        }

        return await voluntario.update(dados);
}

    async apagar(id) {
        const voluntario = await this.buscarPorId(id);

        if (!voluntario) {
            throw new Error("Voluntário com id: " + id + " não foi encontrado")
        }

        return await voluntario.destroy();
}
}

module.exports = new VoluntarioDAO();