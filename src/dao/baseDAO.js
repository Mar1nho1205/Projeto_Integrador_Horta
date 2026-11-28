class BaseDAO {
    constructor(model, nome) {
        this.model = model;
        this.nome = nome;
    }

    async criar(dados) {
        return await this.model.create(dados);
    }

    async listar() {
        return await this.model.findAll();
    }

    async buscarPorId(id) {
        return await this.model.findByPk(id);
    }

    async atualizar(id, dados) {
        const item = await this.buscarPorId(id);

        if (!item) {
            throw new Error(this.nome + " com id: " + id + " não foi encontrado")
        }

        return await item.update(dados);
    }

    async apagar(id) {
        const item = await this.buscarPorId(id);

        if (!item) {
            throw new Error(this.nome + " com id: " + id + " não foi encontrado")
        }

        return await item.destroy();
    }
}

module.exports = BaseDAO