const BaseDAO = require('./baseDAO')
const { Cultura } = require('../models');

class CulturaDAO extends BaseDAO {
    constructor() {
        super(Cultura, 'Cultura')
    }
}

module.exports = new CulturaDAO();