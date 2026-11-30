const BaseDAO = require('./baseDAO')
const canteiroDAO = require('./canteiroDAO');
const { Colheita, Plantio } = require('../models');

class ColheitaDAO extends BaseDAO {
    constructor() {
        super(Colheita, 'Colheita')
    }

    async criar(dados) {
        const colheita = await super.criar(dados);

        if (dados.ultima_colheita_check && dados.id_plantio) {
            const plantio = await Plantio.findByPk(dados.id_plantio);

            if (plantio) {
                await plantio.update({ status: 'concluido' });

                await canteiroDAO.liberarCanteiro(plantio.id_canteiro);
            }
        }
        return colheita;
    }
}

module.exports = new ColheitaDAO();