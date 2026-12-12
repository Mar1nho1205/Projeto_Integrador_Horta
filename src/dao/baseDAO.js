const { NaoEncontradoError, ValidacaoError, ConflitoError } = require('../excecoes');

class BaseDAO {
    constructor(model, nome) {
        this.model = model;
        this.nome = nome;
    }

    async criar(dados) {
        return this._executar('criar', () => this.model.create(dados))
    }

    async listar() {
        return this._executar('listar', () => this.model.findAll());
    }

    async buscarPorId(id) {
        return this._executar('buscarPorId', () => this.model.findByPk(id));
    }

    async atualizar(id, dados) {
        return this._executar('atualizar', async () => {
            const item = await this.buscarPorId(id);

            if (!item) {
                throw new NaoEncontradoError(this.nome, id)
            }
            return await item.update(dados)
        });
    }

    async atualizarParcial(id, dados) {
    return this._executar('atualizarParcial', async () => {
        const item = await this.buscarPorId(id);

        if (!item) {
            throw new NaoEncontradoError(this.nome, id);
        }

        // Só aceita campos que existem no model e nunca deixa mudar o id
        const campos = Object.keys(dados).filter(
            (campo) => campo !== 'id' && this.model.rawAttributes[campo] && dados[campo] !== undefined
        );

        if (campos.length === 0) {
            throw new ValidacaoError("Nenhum campo válido informado para atualizar " + this.nome);
        }

        return await item.update(dados, { fields: campos });
    });
}

    async apagar(id) {
        return this._executar('apagar', async () => {
            const item = await this.buscarPorId(id);

            if (!item) {
                throw new NaoEncontradoError(this.nome, id)
            }

            return await item.destroy();
        })
    }

    traduzirErro(err, operacao) {
        if (err.status) return err;

        switch (err.name) {
            case 'SequelizeValidationError':
                return new ValidacaoError("Dados inválidos para " + this.nome);

            case 'SequelizeUniqueConstraintError':
                return new ConflitoError("Já existe " + this.nome + " com esse valor");

            case 'SequelizeForeignKeyConstraintError':
                if (operacao === 'apagar') {
                    return new ConflitoError("Não é possível apagar " + this.nome + ": existem registros ligados a ele");
                }
                return new ValidacaoError("Referência inválida em " + this.nome + ": o registro relacionado não existe");

            default:
                return err;
        }
    }

    async _executar(operacao, fn) {
        try {
            return await fn();
        } catch (err) {
            throw this.traduzirErro(err, operacao);
        }
    }
}

module.exports = BaseDAO