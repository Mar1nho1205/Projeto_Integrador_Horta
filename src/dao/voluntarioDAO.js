const BaseDAO = require('./baseDAO')
const { Voluntario } = require('../models');

class VoluntarioDAO extends BaseDAO {
    constructor() {
        super(Voluntario, 'Voluntário')
    }
}

module.exports = new VoluntarioDAO();