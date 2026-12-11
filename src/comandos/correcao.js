const { canteiroDAO, colheitaDAO, culturaDAO, plantioDAO, tarefaDAO, usuarioDAO, voluntarioDAO } = require('../dao');

const atualizarParcial = (dao, nome) => async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({ erro: 'Nenhum campo informado para atualização' });
        }

        const item = await dao.atualizarParcial(id, req.body);

        if (!item) {
            return res.status(404).json({ erro: `${nome} não encontrado` });
        }

        return res.status(200).json({ mensagem: `${nome} atualizado com sucesso`, item });
    } catch (err) {
        return res.status(err.status || 500).json({ erro: err.message });
    }
};

module.exports = {
    corrigirCanteiro:   atualizarParcial(canteiroDAO,   'Canteiro'),
    corrigirColheita:   atualizarParcial(colheitaDAO,   'Colheita'),
    corrigirCultura:    atualizarParcial(culturaDAO,    'Cultura'),
    corrigirPlantio:    atualizarParcial(plantioDAO,    'Plantio'),
    corrigirTarefa:     atualizarParcial(tarefaDAO,     'Tarefa'),
    corrigirUsuario:    atualizarParcial(usuarioDAO,    'Usuário'),
    corrigirVoluntario: atualizarParcial(voluntarioDAO, 'Voluntário')
};