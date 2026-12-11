const router = require('express').Router();
const criar = require("../comandos/criar");
const apagar = require("../comandos/apagar");
const atualizar = require("../comandos/atualizar");
const atualizarParcial = require("../comandos/correcao");
const listar = require("../comandos/listar");

router.get   ('/',    listar.listarCanteiro);
router.post  ('/',    criar.criarCanteiro);
router.put   ('/:id', atualizar.atualizarCanteiro);
router.delete('/:id', apagar.apagarCanteiro);
router.patch ('/:id', atualizarParcial.corrrigirCanteiro)

module.exports = router;