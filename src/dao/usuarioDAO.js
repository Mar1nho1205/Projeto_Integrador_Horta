const { Usuario } = require('../models');
const bcrypt = require('bcryptjs');

class UsuarioDAO {
    async criar(dados) {
        const senhaHash = await bcrypt.hash(dados.senha, 10);

        return await Usuario.create({...dados, senha: senhaHash});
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

        let dadosNovos = dados

        if (dados.senha) {
            dadosNovos = {...dados, senha: await bcrypt.hash(dados.senha, 10)}
        }

        return await usuario.update(dadosNovos);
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