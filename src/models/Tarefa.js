const sequelize = require('../configBanco/database')
const { DataTypes } = require('sequelize');

const Tarefa = sequelize.define('Tarefa', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    prioridade: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descricao: {
        type: DataTypes.STRING,
        allowNull: false
    },
    tipo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 'pendente'
    },
    data_hora: {
        type: DataTypes.DATE,
        allowNull: false
    }
});

module.exports = Tarefa;