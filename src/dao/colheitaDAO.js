const BaseDAO = require('./baseDAO')
const { Colheita, Plantio } = require('../models');

class ColheitaDAO extends BaseDAO {
    constructor() {
        super(Colheita, 'Colheita')
    }

    async criar(dados) {
        const colheita = await super.criar(dados);

        if (dados.ultima_colheita_check && dados.id_plantio) {
            await Plantio.update ({
                status: 'concluido'
            }, 
            {
                where: {
                    id: dados.id_plantio
                }
            });
        }

        return colheita;
    }
}

module.exports = new ColheitaDAO();