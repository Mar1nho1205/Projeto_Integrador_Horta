const { canteiroDAO, colheitaDAO, culturaDAO, plantioDAO, tarefaDAO, usuarioDAO, voluntarioDAO } = require('../dao');

const corrigir = (dao, nome) => async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ erro: `Nenhum campo enviado para atualizar ${nome}` });
        }

        const item = await dao.atualizar(req.params.id, req.body);

        if (!item) {
            return res.status(404).json({ erro: `${nome} não encontrado` });
        }

        return res.status(200).json({ mensagem: `${nome} foi atualizado com sucesso!`, item });
    } catch (error) {
        return res.status(error.status || 500).json({ erro: `Erro ao atualizar ${nome}`, detalhes: error.message });
    }
};

module.exports = {
    corrigirCanteiro:   corrigir(canteiroDAO,   'Canteiro'),
    corrigirColheita:   corrigir(colheitaDAO,   'Colheita'),
    corrigirCultura:    corrigir(culturaDAO,    'Cultura'),
    corrigirPlantio:    corrigir(plantioDAO,    'Plantio'),
    corrigirTarefa:     corrigir(tarefaDAO,     'Tarefa'),
    corrigirUsuario:    corrigir(usuarioDAO,    'Usuário'),
    corrigirVoluntario: corrigir(voluntarioDAO, 'Voluntário')
};