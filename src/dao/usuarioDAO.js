const bcrypt = require('bcryptjs');
const BaseDAO = require('./baseDAO')
const { Usuario } = require('../models');

class UsuarioDAO extends BaseDAO {
    constructor() {
        super(Usuario, 'Usuário')
    }

    async criar(dados) {
        return await Usuario.create({ ...dados, senha: senhaHash });
    }

    async atualizar(id, dados) {
        let dadosNovos = dados

        if (dados.senha) {
            dadosNovos = { ...dados, senha: await bcrypt.hash(dados.senha, 10) }
        }

        return await usuario.update(dadosNovos);
    }
}

module.exports = new UsuarioDAO();