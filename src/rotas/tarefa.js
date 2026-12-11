const router = require('express').Router();
const criar = require("../comandos/criar");
const apagar = require("../comandos/apagar");
const atualizar = require("../comandos/atualizar");
const atualizarParcial = require("../comandos/correcao");
const listar = require("../comandos/listar");

router.get   ('/',    listar.listarTarefa);
router.post  ('/',    criar.criarTarefa);
router.put   ('/:id', atualizar.atualizarTarefa);
router.delete('/:id', apagar.apagarTarefa);
router.patch ('/:id', atualizarParcial.corrigirTarefa);

module.exports = router;