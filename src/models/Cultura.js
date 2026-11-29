const sequelize = require('../configBanco/database')
const { DataTypes } = require('sequelize');

const Cultura = sequelize.define('Cultura', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    espacamento: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    epoca_plantio: {
        type: DataTypes.STRING,
        allowNull: false
    },
    ciclo_dias: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    exigencia_luz: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Cultura;
