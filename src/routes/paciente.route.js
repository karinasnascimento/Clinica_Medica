const express = require("express");
const route = express.Router();
const { listar, cadastrar, deletar, listarPorId, atualizar } = require("../controllers/paciente.controller.js");

route.post("/cadastrar", (req, res, next) => {
    /* #swagger.tags = ['Pacientes']
       #swagger.description = 'Rota para cadastrar un novo paciente.'
       #swagger.parameters['body'] = {
            in: 'body',
            description: 'Dados do paciente para cadastro',
            required: true,
            schema: { $ref: '#/definitions/PacienteInput' }
       } 
    */
    cadastrar(req, res, next);
});

route.get("/listar", (req, res, next) => {
    /* #swagger.tags = ['Pacientes']
       #swagger.description = 'Rota que retorna a lista de todos os pacientes.'
    */
    listar(req, res, next);
});

route.get("/listar/:id", (req, res, next) => {
    /* #swagger.tags = ['Pacientes']
       #swagger.description = 'Rota para buscar um paciente específico pelo ID.'
       #swagger.parameters['id'] = { description: 'ID do Paciente' }
    */
    listarPorId(req, res, next);
});

route.put("/atualizar/:id", (req, res, next) => {
    /* #swagger.tags = ['Pacientes']
       #swagger.description = 'Rota para atualizar os dados de um paciente existente.'
       #swagger.parameters['id'] = { description: 'ID do Paciente' }
       #swagger.parameters['body'] = {
            in: 'body',
            description: 'Dados do paciente para atualização',
            required: true,
            schema: { $ref: '#/definitions/PacienteInput' }
       }
    */
    atualizar(req, res, next);
});

route.delete("/deletar/:id", (req, res, next) => {
    /* #swagger.tags = ['Pacientes']
       #swagger.description = 'Rota para remover um paciente do sistema.'
       #swagger.parameters['id'] = { description: 'ID do Paciente' }
    */
    deletar(req, res, next);
});

module.exports = route;