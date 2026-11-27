const { Canteiro, Colheita, Cultura, Plantio, Tarefa, Usuario, Voluntario } = require('../models');

const atualizar = (Model, nome) => async (req, res) => {
    try {
        const item = await Model.findByPk(req.params.id);
        if(!item){
            return res.status(404).json({erro: `${nome} não foi encontrado`})
        }

        await item.update(req.body);
        return res.status(200).json({mensage: `${nome} foi atualizado com sucesso!`})
    } catch (error) {
        return res.status(500).json({ erro: `Erro ao atualizar ${nome}`, detalhes: error.message })
    }
}

module.exports = {
    atualizarCanteiro:   atualizar(Canteiro,   'Canteiro'),
    atualizarColheita:   atualizar(Colheita,   'Colheita'),
    atualizarCultura:    atualizar(Cultura,    'Cultura'),
    atualizarPlantio:    atualizar(Plantio,    'Plantio'),
    atualizarTarefa:     atualizar(Tarefa,     'Tarefa'),
    atualizarUsuario:    atualizar(Usuario,    'Usuário'),
    atualizarVoluntario: atualizar(Voluntario, 'Voluntário')
}