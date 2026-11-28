const router = require('express').Router();
const criar = require("../comandos/criar");
const apagar = require("../comandos/apagar");
const atualizar = require("../comandos/atualizar");
const listar = require("../comandos/listar");

router.get   ('/',    listar.listarCanteiro);
router.post  ('/',    criar.criarCanteiro);
router.put   ('/:id', atualizar.atualizarCanteiro);
router.delete('/:id', apagar.apagarCanteiro);

module.exports = router;