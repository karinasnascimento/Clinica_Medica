const express = require("express");
const route = express.Router();

const { listar, cadastrar, deletar, listarPorId, atualizar, realizar, cancelar } = require("../controllers/consulta.controller.js");

route.post("/cadastrar", (req, res, next) => {
    /* #swagger.tags = ['Consultas']
       #swagger.description = 'Rota para agendar uma nova consulta vinculando Paciente, Médico e Usuário.'
       #swagger.parameters['body'] = {
            in: 'body',
            description: 'Dados da consulta para agendamento',
            required: true,
            schema: { $ref: '#/definitions/ConsultaInput' }
       } 
    */
    cadastrar(req, res, next);
});

route.get("/listar", (req, res, next) => {
    /* #swagger.tags = ['Consultas']
       #swagger.description = 'Rota que lista todas as consultas do sistema trazendo os dados completos das relações.'
    */
    listar(req, res, next);
});

route.get("/listar/:id", (req, res, next) => {
    /* #swagger.tags = ['Consultas']
       #swagger.description = 'Rota para buscar os detalhes de uma consulta específica pelo ID.'
       #swagger.parameters['id'] = { description: 'ID da Consulta' }
    */
    listarPorId(req, res, next);
});

route.put("/atualizar/:id", (req, res, next) => {
    /* #swagger.tags = ['Consultas']
       #swagger.description = 'Rota para atualizar informações gerais de uma consulta (data, valor, etc).'
       #swagger.parameters['id'] = { description: 'ID da Consulta' }
       #swagger.parameters['body'] = {
            in: 'body',
            description: 'Dados da consulta para alteração',
            required: true,
            schema: { $ref: '#/definitions/ConsultaInput' }
       }
    */
    atualizar(req, res, next);
});

route.delete("/deletar/:id", (req, res, next) => {
    /* #swagger.tags = ['Consultas']
       #swagger.description = 'Rota para remover uma consulta do sistema.'
       #swagger.parameters['id'] = { description: 'ID da Consulta' }
    */
    deletar(req, res, next);
});

route.patch("/:id/realizar", (req, res, next) => {
    /* #swagger.tags = ['Consultas']
       #swagger.description = 'Muda o status da consulta informada para REALIZADA.'
       #swagger.parameters['id'] = { description: 'ID da Consulta' }
    */
    realizar(req, res, next);
});

route.patch("/:id/cancelar", (req, res, next) => {
    /* #swagger.tags = ['Consultas']
       #swagger.description = 'Muda o status da consulta informada para CANCELADA.'
       #swagger.parameters['id'] = { description: 'ID da Consulta' }
    */
    cancelar(req, res, next);
});

module.exports = route;