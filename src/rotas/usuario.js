const router = require('express').Router();
const criar = require("../comandos/criar");
const apagar = require("../comandos/apagar");
const atualizar = require("../comandos/atualizar");
const atualizarParcial = require("../comandos/correcao");
const listar = require("../comandos/listar");

router.get   ('/',    listar.listarUsuario);
router.post  ('/',    criar.criarUsuario);
router.put   ('/:id', atualizar.atualizarUsuario);
router.delete('/:id', apagar.apagarUsuario);
router.patch ('/:id', atualizarParcial.corrigirUsuario);

module.exports = router;