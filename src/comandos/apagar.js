const { canteiroDAO, colheitaDAO, culturaDAO, plantioDAO, tarefaDAO, usuarioDAO, voluntarioDAO } = require('../dao'); 

const apagar = (dao, nome) => async (req, res) => {
    try {
        await dao.apagar(req.params.id);
        return res.status(200).json({ mensagem: `${nome} apagado com sucesso` });
    } catch (err) {
        return res.status(err.status || 500).json({ erro: err.message });
    }
};

module.exports = {
    apagarCanteiro:   apagar(canteiroDAO,   'Canteiro'),
    apagarColheita:   apagar(colheitaDAO,   'Colheita'),
    apagarCultura:    apagar(culturaDAO,    'Cultura'),
    apagarPlantio:    apagar(plantioDAO,    'Plantio'),
    apagarTarefa:     apagar(tarefaDAO,     'Tarefa'),
    apagarUsuario:    apagar(usuarioDAO,    'Usuário'),
    apagarVoluntario: apagar(voluntarioDAO, 'Voluntário')
}