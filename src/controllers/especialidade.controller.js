const prisma = require("../data/prisma.js");

async function listar(req, res) {

    try {
        const lista = await prisma.especialidade.findMany()

        res.status(200).json(lista).end();

    } catch (error) {
        console.error("Erro ao listar especialidades:", error);

        return res.status(500).json({
            error: "Não foi possível listar especialidades."
        });
    }
}
async function cadastrar(req, res) {

    try {
        const { nome, descricao } = req.body;

        const item = await prisma.especialidade.create({
            data: {
                nome,
                descricao
            }
        })
        res.status(201).json(item).end();

    } catch (error) {
        console.error("Erro ao cadastrar especialidade:", error);

        return res.status(500).json({
            error: "Não foi possível cadastrar especialidade."
        });
    }
}

module.exports = {
    listar,
    cadastrar
};