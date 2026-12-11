const router = require('express').Router();
const criar = require("../comandos/criar");
const apagar = require("../comandos/apagar");
const atualizar = require("../comandos/atualizar");
const atualizarParcial = require("../comandos/correcao");
const listar = require("../comandos/listar");

router.get   ('/',    listar.listarCultura);
router.post  ('/',    criar.criarCultura);
router.put   ('/:id', atualizar.atualizarCultura);
router.delete('/:id', apagar.apagarCultura);
router.patch ('/:id', atualizarParcial.corrigirCultura);

module.exports = router;