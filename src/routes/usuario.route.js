const express = require("express");
const route = express.Router();
const { listar, cadastrar } = require("../controllers/usuario.controller.js");

route.post("/cadastrar", (req, res, next) => {
    /* #swagger.tags = ['Usuários']
       #swagger.description = 'Rota para cadastrar um novo usuário no sistema.'
       #swagger.parameters['body'] = {
            in: 'body',
            description: 'Dados do usuário',
            required: true,
            schema: { $ref: '#/definitions/UsuarioInput' }
       } 
    */
    cadastrar(req, res, next);
});

route.get("/listar", (req, res, next) => {
    /* #swagger.tags = ['Usuários']
       #swagger.description = 'Rota que lista todos os usuários cadastrados.'
    */
    listar(req, res, next);
});

module.exports = route;