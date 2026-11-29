const BaseDAO = require('./baseDAO')
const { Tarefa } = require('../models');

class TarefaDAO extends BaseDAO {
    constructor() {
        super(Tarefa, 'Tarefa')
    }
}

module.exports = new TarefaDAO();