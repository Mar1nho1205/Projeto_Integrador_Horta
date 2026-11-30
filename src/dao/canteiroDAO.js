const BaseDAO = require('./baseDAO')
const { Canteiro, Plantio } = require('../models');

class CanteiroDAO extends BaseDAO {
    constructor() {
        super(Canteiro, 'Canteiro')
    }

    async estaOcupado(idCanteiro) {
        const plnatioAtivo = await Plantio.findOne ({
            where: {
                id_canteiro: idCanteiro,
                status: 'ativo'
            }
        });
        return !!plnatioAtivo;
    }
}

module.exports = new CanteiroDAO();