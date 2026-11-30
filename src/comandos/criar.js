const { canteiroDAO, colheitaDAO, culturaDAO, plantioDAO, tarefaDAO, usuarioDAO, voluntarioDAO } = require('../dao'); 

const criar = (dao, nome) => async (req, res) => {
    try {
        const item = await dao.criar(req.body);
        return res.status(201).json({ mensagem: `${nome} criado com sucesso`, item });
    } catch (err) {
        return res.status(err.status || 500).json({ erro: err.message });
    }
};

module.exports = {
    criarCanteiro:   criar(canteiroDAO,   'Canteiro'),
    criarColheita:   criar(colheitaDAO,   'Colheita'),
    criarCultura:    criar(culturaDAO,    'Cultura'),
    criarPlantio:    criar(plantioDAO,    'Plantio'),
    criarTarefa:     criar(tarefaDAO,     'Tarefa'),
    criarUsuario:    criar(usuarioDAO,    'Usuário'),
    criarVoluntario: criar(voluntarioDAO, 'Voluntário')
}