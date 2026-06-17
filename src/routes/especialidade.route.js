const express = require("express");
const route = express.Router();
const { listar, cadastrar } = require("../controllers/especialidade.controller.js");

route.post("/cadastrar", (req, res, next) => {
    /* #swagger.tags = ['Especialidades']
       #swagger.description = 'Rota para cadastrar uma nova especialidade médica (ex: Cardiologia, Pediatria).'
       #swagger.parameters['body'] = {
            in: 'body',
            description: 'Nome da especialidade',
            required: true,
            schema: { $ref: '#/definitions/EspecialidadeInput' }
       } 
    */
    cadastrar(req, res, next);
});

route.get("/listar", (req, res, next) => {
    /* #swagger.tags = ['Especialidades']
       #swagger.description = 'Rota que lista todas as especialidades médicas cadastradas.'
    */
    listar(req, res, next);
});

module.exports = route;