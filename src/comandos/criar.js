const { Canteiro, Colheita, Cultura, Plantio, Tarefa, Usuario, Voluntario } = require('../models');

const criar = (Model, nome) => async (req, res) => {
    try {
        const item = await Model.create(req.body);
        return res.status(201).json({ mensagem: `${nome} criado com sucesso`, item });
    } catch (err) {
        return res.status(500).json({ erro: err.message });
    }
};

module.exports = {
    criarCanteiro:   criar(Canteiro,   'Canteiro'),
    criarColheita:   criar(Colheita,   'Colheita'),
    criarCultura:    criar(Cultura,    'Cultura'),
    criarPlantio:    criar(Plantio,    'Plantio'),
    criarTarefa:     criar(Tarefa,     'Tarefa'),
    criarUsuario:    criar(Usuario,    'Usuário'),
    criarVoluntario: criar(Voluntario, 'Voluntário')
}