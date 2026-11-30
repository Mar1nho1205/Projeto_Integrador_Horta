class NaoEncontradoError extends Error {
    constructor(entidade, id) {
        super(entidade + " com id " + id + " não foi encontrado")
        this.name = 'NaoEncontradoError';
        this.status = 404;
    }
}

class ValidacaoError extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = 'ValidacaoError'
        this.status = 400;
    }
}

class ConflitoError extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = 'ConflitoError';
        this.status = 409;
    }
}

module.exports = { NaoEncontradoError, ValidacaoError, ConflitoError };