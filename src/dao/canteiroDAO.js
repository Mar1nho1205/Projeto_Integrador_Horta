const BaseDAO = require('./baseDAO')
const { Canteiro, Plantio } = require('../models');

class CanteiroDAO extends BaseDAO {
    constructor() {
        super(Canteiro, 'Canteiro')
    }

    async ocuparCanteiro(idCanteiro) {
        return await this.atualizar(idCanteiro, { status: 'ocupado' });
    }

    async liberarCanteiro(idCanteiro) {
        return await this.atualizar(idCanteiro, { status: 'ativo' });
    }
}

module.exports = new CanteiroDAO();