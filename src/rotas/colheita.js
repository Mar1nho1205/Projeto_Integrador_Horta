const router = require('express').Router();
const criar = require("../comandos/criar");
const apagar = require("../comandos/apagar");
const atualizar = require("../comandos/atualizar");
const atualizarParcial = require("../comandos/correcao");
const listar = require("../comandos/listar");

router.get   ('/',    listar.listarColheita);
router.post  ('/',    criar.criarColheita);
router.put   ('/:id', atualizar.atualizarColheita);
router.delete('/:id', apagar.apagarColheita);
router.patch ('/:id', atualizarParcial.corrigirColheita);
   
module.exports = router;