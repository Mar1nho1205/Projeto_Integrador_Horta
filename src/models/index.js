const Canteiro = require('./Canteiro');
const Colheita = require('./Colheita');
const Cultura = require('./Cultura');
const Plantio = require('./Plantio');
const Tarefa = require('./Tarefa');
const Usuario = require('./Usuario');
const Voluntario = require('./Voluntario');

Canteiro.hasMany(Plantio, {
    foreignKey: { name: 'id_canteiro', allowNull: false },
    onDelete: 'RESTRICT'
});
Plantio.belongsTo(Canteiro, {
    foreignKey: { name: 'id_canteiro', allowNull: false },
    onDelete: 'RESTRICT'
});

Cultura.hasMany(Plantio, {
    foreignKey: { name: 'id_cultura', allowNull: false },
    onDelete: 'RESTRICT'
});
Plantio.belongsTo(Cultura, {
    foreignKey: { name: 'id_cultura', allowNull: false },
    onDelete: 'RESTRICT'
});

Plantio.hasMany(Colheita, {
    foreignKey: {name: 'id_plantio', allowNull: false},
    onDelete: 'RESTRICT'
});
Colheita.belongsTo(Plantio, {
    foreignKey: { name: 'id_plantio', allowNull: false },
    onDelete: 'RESTRICT'
});

Usuario.hasMany(Tarefa, {
    foreignKey: { name: 'id_usuario', allowNull: false },
    onDelete: 'RESTRICT'
});
Tarefa.belongsTo(Usuario, {
    foreignKey: { name: 'id_usuario', allowNull: false },
    onDelete: 'RESTRICT'
});

Voluntario.belongsToMany(Tarefa, {
    through: 'Escala',
    foreignKey: 'id_voluntario',
    otherKey: 'id_tarefa'
});
Tarefa.belongsToMany(Voluntario, {
    through: 'Escala',
    foreignKey: 'id_tarefa',
    otherKey: 'id_voluntario'
});

Canteiro.belongsToMany(Tarefa, {
    through: 'CanteiroTarefa',
    foreignKey: 'id_canteiro',
    otherKey: 'id_tarefa'
});
Tarefa.belongsToMany(Canteiro, {
    through: 'CanteiroTarefa',
    foreignKey: 'id_tarefa',
    otherKey: 'id_canteiro'
});

module.exports = {
    Canteiro,
    Colheita,
    Cultura,
    Plantio,
    Tarefa,
    Usuario,
    Voluntario
};