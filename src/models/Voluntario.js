const sequelize = require('../configBanco/database')
const { DataTypes } = require('sequelize');

const Voluntario = sequelize.define('Voluntario', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    telefone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    disponibilidade: {
        type: DataTypes.STRING,
        allowNull: false
    },
    funcao_preferida: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Voluntario;