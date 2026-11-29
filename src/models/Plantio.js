const sequelize = require('../configBanco/database')
const { DataTypes } = require('sequelize');

const Plantio = sequelize.define('Plantio', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    data_prevista_colheita: {
        type: DataTypes.DATE,
        allowNull: false
    },
    status: {
        type: DataTypes.STRING,
        defaultValue: 'ativo'
    },
    quantidade: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    metodo_plantio: {
        type: DataTypes.STRING,
        allowNull: false
    },
    data_plantio: {
        type: DataTypes.DATE,
        allowNull: false
    }
});

module.exports = Plantio;