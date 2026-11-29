const BaseDAO = require('./baseDAO')
const { Plantio } = require('../models');

class PlantioDAO extends BaseDAO {
    constructor() {
        super(Plantio, 'Plantio')
    }
}

module.exports = new PlantioDAO();