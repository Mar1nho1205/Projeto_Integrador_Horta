const router = require('express').Router();
const criar = require("../comandos/criar");
const apagar = require("../comandos/apagar");
const atualizar = require("../comandos/atualizar");
const atualizarParcial = require("../comandos/correcao");
const listar = require("../comandos/listar");

router.get   ('/',    listar.listarPlantio);
router.post  ('/',    criar.criarPlantio);
router.put   ('/:id', atualizar.atualizarPlantio);
router.delete('/:id', apagar.apagarPlantio);
router.patch ('/:id', atualizarParcial.corrigirPlantio);

module.exports = router;