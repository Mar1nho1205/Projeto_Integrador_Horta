const { canteiroDAO, colheitaDAO, culturaDAO, plantioDAO, tarefaDAO, usuarioDAO, voluntarioDAO } = require('../dao'); 

const correcao = (dao, nome) => async (req, res) => {
    try {
        await dao.atualizar(req.params.id, req.body);
    
        return res.status(200).json({ mensagem: `${nome} foi atualizado com sucesso!`})
    } catch (error) {
        return res.status(error.status || 500).json({ erro: `Erro ao atualizar ${nome}`, detalhes: error.message })
    }
}

module.exports = {
    corrigirCanteiro:   corrigir(canteiroDAO,   'Canteiro'),
    corrigirColheita:   corrigir(colheitaDAO,   'Colheita'),
    corrigirCultura:    corrigir(culturaDAO,    'Cultura'),
    corrigirPlantio:    corrigir(plantioDAO,    'Plantio'),
    corrigirTarefa:     corrigir(tarefaDAO,     'Tarefa'),
    corrigirUsuario:    corrigir(usuarioDAO,    'Usuário'),
    corrigirVoluntario: corrigir(voluntarioDAO, 'Voluntário')
}