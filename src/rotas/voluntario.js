const router = require('express').Router();
const criar = require("../comandos/criar");
const apagar = require("../comandos/apagar");
const atualizar = require("../comandos/atualizar");
const atualizarParcial = require("../comandos/correcao");
const listar = require("../comandos/listar");

router.get   ('/',    listar.listarVoluntario);
router.post  ('/',    criar.criarVoluntario);
router.put   ('/:id', atualizar.atualizarVoluntario);
router.delete('/:id', apagar.apagarVoluntario);
router.patch ('/:id', atualizarParcial.corrigirVoluntario);

module.exports = router;