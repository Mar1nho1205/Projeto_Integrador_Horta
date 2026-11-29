const sequelize = require('./configBanco/database')
const { DataTypes } = require('sequelize');
const Plantio = require('./Plantio');

const Colheita = sequelize.define('Colheita', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    destino: {
        type: DataTypes.STRING,
    },
    observacoes: {
        type: DataTypes.STRING,
    },
    qualidade: {
        type: DataTypes.STRING,
    },
    data_colheita: {
        type: DataTypes.DATE,
        allowNull: false
    },
    quantidade_kg: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    ultima_colheita_check: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
});

Colheita.belongsTo(Plantio, {
    foreignKey: 'id_plantio',
    allowNull: false
});

module.exports = Colheita;