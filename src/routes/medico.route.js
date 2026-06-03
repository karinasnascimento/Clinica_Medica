const express = require("express");
const route = express.Router();
const { listar, cadastrar, deletar, listarPorId, atualizar } = require("../controllers/medico.controller.js");

route.post("/cadastrar", (req, res, next) => {
    /* #swagger.tags = ['Médicos']
       #swagger.description = 'Rota para cadastrar um novo médico vinculando a uma especialidade existente.'
       #swagger.parameters['body'] = {
            in: 'body',
            description: 'Dados do médico para cadastro',
            required: true,
            schema: { $ref: '#/definitions/MedicoInput' }
       } 
    */
    cadastrar(req, res, next);
});

route.get("/listar", (req, res, next) => {
    /* #swagger.tags = ['Médicos']
       #swagger.description = 'Rota que retorna a lista de todos os médicos junto com suas respectivas especialidades.'
    */
    listar(req, res, next);
});

route.get("/listar/:id", (req, res, next) => {
    /* #swagger.tags = ['Médicos']
       #swagger.description = 'Rota para buscar os detalhes de um médico específico pelo ID.'
       #swagger.parameters['id'] = { description: 'ID do Médico' }
    */
    listarPorId(req, res, next);
});

route.put("/atualizar/:id", (req, res, next) => {
    /* #swagger.tags = ['Médicos']
       #swagger.description = 'Rota para atualizar as informações de um médico.'
       #swagger.parameters['id'] = { description: 'ID do Médico' }
       #swagger.parameters['body'] = {
            in: 'body',
            description: 'Dados do médico para atualização',
            required: true,
            schema: { $ref: '#/definitions/MedicoInput' }
       }
    */
    atualizar(req, res, next);
});

route.delete("/deletar/:id", (req, res, next) => {
    /* #swagger.tags = ['Médicos']
       #swagger.description = 'Rota para remover um médico do sistema.'
       #swagger.parameters['id'] = { description: 'ID do Médico' }
    */
    deletar(req, res, next);
});

module.exports = route;