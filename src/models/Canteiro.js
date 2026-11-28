const sequelize = require('../database');
const { DataTypes } = require('sequelize');

const Canteiro = sequelize.define('Canteiro', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    identificacao: {
    type: DataTypes.STRING,
    allowNull: false
  },
  localizacao: {
    type: DataTypes.STRING
  },
  area_m2: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  tipo_solo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  status: {
    type: DataTypes.STRING,
    defaultValue: 'ativo'
   }
}); 

module.exports = Canteiro;