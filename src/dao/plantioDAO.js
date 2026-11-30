const BaseDAO = require('./baseDAO')
const canteiroDAO = require('./canteiroDAO');
const { Plantio } = require('../models');

class PlantioDAO extends BaseDAO {
    constructor() {
        super(Plantio, 'Plantio')
    }

    async criar(dados) {
        const plantio = await super.criar(dados);

        if (dados.id_canteiro) {
            await canteiroDAO.ocuparCanteiro(dados.id_canteiro);
        }

        return plantio;
    }
}

module.exports = new PlantioDAO();