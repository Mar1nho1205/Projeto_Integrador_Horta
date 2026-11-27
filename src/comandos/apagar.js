const { Canteiro, Colheita, Cultura, Plantio, Tarefa, Usuario, Voluntario } = require('../models');

const apagar = (Model, nome) => async (req, res) => {
    try {
        const item = await Model.findByPk(req.params.id);
        if (!item) return res.status(404).json({ erro: `${nome} não encontrado` });
        await item.destroy();
        return res.status(200).json({ mensagem: `${nome} apagado com sucesso` });
    } catch (err) {
        return res.status(500).json({ erro: err.message });
    }
};

module.exports = {
    apagarCanteiro:   apagar(Canteiro,   'Canteiro'),
    apagarColheita:   apagar(Colheita,   'Colheita'),
    apagarCultura:    apagar(Cultura,    'Cultura'),
    apagarPlantio:    apagar(Plantio,    'Plantio'),
    apagarTarefa:     apagar(Tarefa,     'Tarefa'),
    apagarUsuario:    apagar(Usuario,    'Usuário'),
    apagarVoluntario: apagar(Voluntario, 'Voluntário')
}