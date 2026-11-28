const { Usuario } = require('../models');

class UsuarioDAO {
    async criar(dados) {
        return await Usuario.create(dados);
    }

    async listar() {
        return await Usuario.findAll();
    }

    async buscarPorId(id) {
        return await Usuario.findByPk(id);
    }

    async atualizar(id, dados) {
        const usuario = await this.buscarPorId(id);

        if (!usuario) {
            throw new Error("Usuário com id: " + id + " não foi encontrado")
        }

        return await usuario.update(dados);
}

    async apagar(id) {
        const usuario = await this.buscarPorId(id);

        if (!usuario) {
            throw new Error("Usuário com id: " + id + " não foi encontrado")
        }

        return await usuario.destroy();
}
}

module.exports = new UsuarioDAO();