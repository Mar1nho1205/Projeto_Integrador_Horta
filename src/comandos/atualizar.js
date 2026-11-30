const { canteiroDAO, colheitaDAO, culturaDAO, plantioDAO, tarefaDAO, usuarioDAO, voluntarioDAO } = require('../dao'); 

const atualizar = (dao, nome) => async (req, res) => {
    try {
        await dao.atualizar(req.params.id, req.body);
    
        return res.status(200).json({ mensagem: `${nome} foi atualizado com sucesso!`})
    } catch (error) {
        return res.status(error.status || 500).json({ erro: `Erro ao atualizar ${nome}`, detalhes: error.message })
    }
}

module.exports = {
    atualizarCanteiro:   atualizar(canteiroDAO,   'Canteiro'),
    atualizarColheita:   atualizar(colheitaDAO,   'Colheita'),
    atualizarCultura:    atualizar(culturaDAO,    'Cultura'),
    atualizarPlantio:    atualizar(plantioDAO,    'Plantio'),
    atualizarTarefa:     atualizar(tarefaDAO,     'Tarefa'),
    atualizarUsuario:    atualizar(usuarioDAO,    'Usuário'),
    atualizarVoluntario: atualizar(voluntarioDAO, 'Voluntário')
}