const { Canteiro, Colheita, Cultura, Plantio, Tarefa, Usuario, Voluntario } = require('../models');

const listar = (Models, nome, include = []) => async (req, res) =>{
    try{
        const item = await Models.findAll({ include });

        return res.status(200).json(item)
    } catch (error) {
        return res.status(500).json({ erro: `Erro ao listar ${nome}`, detalhes: error.message });
    }
}

module.exports = {
    listarCanteiro:   listar(Canteiro,   'Canteiro'),
    listarColheita:   listar(Colheita,   'Colheita'),
    listarCultura:    listar(Cultura,    'Cultura'),
    listarPlantio:    listar(Plantio,    'Plantio'),
    listarTarefa:     listar(Tarefa,     'Tarefa'),
    listarUsuario:    listar(Usuario,    'Usuário'),
    listarVoluntario: listar(Voluntario, 'Voluntário')
}