const BaseDAO = require('./baseDAO')
const { Canteiro } = require('../models');

class CanteiroDAO extends BaseDAO {
    constructor() {
        super(Canteiro, 'Canteiro')
    }
}

module.exports = new CanteiroDAO();