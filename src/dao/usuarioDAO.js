const bcrypt = require('bcryptjs');
const BaseDAO = require('./baseDAO')
const { Usuario } = require('../models');

class UsuarioDAO extends BaseDAO {
    constructor() {
        super(Usuario, 'Usuário')
    }

    async criar(dados) {
        const senhaHash = await bcrypt.hash(dados.senha, 10);
        return await super.criar({ ...dados, senha: senhaHash });
    }

    async atualizar(id, dados) {
        let dadosNovos = dados

        if (dados.senha) {
            dadosNovos = { ...dados, senha: await bcrypt.hash(dados.senha, 10) }
        }

        return await super.atualizar(id, dadosNovos);
    }
    
    async atualizarParcial(id, dados) {
    let dadosNovos = dados;

    if (dados.senha) {
        dadosNovos = { ...dados, senha: await bcrypt.hash(dados.senha, 10) };
    }

    return await super.atualizarParcial(id, dadosNovos);
}
}

module.exports = new UsuarioDAO();