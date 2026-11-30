const { canteiroDAO, colheitaDAO, culturaDAO, plantioDAO, tarefaDAO, usuarioDAO, voluntarioDAO } = require('../dao'); 

const listar = (dao, nome) => async (req, res) =>{
    try{
        const itens = await dao.listar();
        return res.status(200).json(itens)
    } catch (error) {
        return res.status(error.status || 500).json({ erro: `Erro ao listar ${nome}`, detalhes: error.message });
    }
}

module.exports = {
    listarCanteiro:   listar(canteiroDAO,   'Canteiro'),
    listarColheita:   listar(colheitaDAO,   'Colheita'),
    listarCultura:    listar(culturaDAO,    'Cultura'),
    listarPlantio:    listar(plantioDAO,    'Plantio'),
    listarTarefa:     listar(tarefaDAO,     'Tarefa'),
    listarUsuario:    listar(usuarioDAO,    'Usuário'),
    listarVoluntario: listar(voluntarioDAO, 'Voluntário')
}