const BaseDAO = require('./baseDAO')
const { Colheita } = require('../models');

class ColheitaDAO extends BaseDAO {
    constructor() {
        super(Colheita, 'Colheita')
    }
}

module.exports = new ColheitaDAO();