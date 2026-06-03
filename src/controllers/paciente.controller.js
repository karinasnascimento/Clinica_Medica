const prisma = require("../data/prisma.js");

async function listar(req, res) {
    
    try {const lista = await prisma.paciente.findMany()

    res.status(200).json(lista).end();

    } catch (error) {
         console.error("Erro ao listar pacientes:", error);

        return res.status(500).json({ 
            error: "Não foi possível listar pacientes."
        });
    }
}

async function listarPorId(req, res) {
    
    try {const { id } = req.params;

    const lista = await prisma.paciente.findUnique({
        where: {
            id: Number(id)
        }
    })

    if (!lista) {
            return res.status(404).json({ error: "Paciente não encontrado." });
        }

        res.status(200).json(lista);

    } catch (error) {
         console.error("Erro ao listar paciente por ID:", error);

        return res.status(500).json({ 
            error: "Não foi possível listar paciente por ID."
        });
    }
}

async function cadastrar(req, res) {
    
    try {const { nome, cpf, dataNascimento, telefone, email, endereco } = req.body;

    const item = await prisma.paciente.create({
        data: {
            nome,
            cpf,
            dataNascimento,
            telefone,
            email,
            endereco
        }
    })
    res.status(201).json(item).end();

    } catch (error) {
         console.error("Erro ao cadastrar paciente:", error);

        return res.status(500).json({ 
            error: "Não foi possível cadastrar paciente."
        });
    }
}

async function atualizar(req, res) {

    try {const { id } = req.params;

    const { nome, cpf, dataNascimento, telefone, email, endereco } = req.body;

    const item = await prisma.paciente.update({
        where: {
            id: Number(id)
        },
        data: {
            nome,
            cpf,
            dataNascimento,
            telefone,
            email,
            endereco
        }
    })
    res.status(200).json(item);

    } catch (error) {
         console.error("Erro ao atualizar paciente:", error);

        return res.status(500).json({ 
            error: "Não foi possível atualizar paciente."
        });
    }
}

async function deletar(req, res) {
    
    try {const { id } = req.params;

    const excluir = await prisma.paciente.delete({
        where: {
            id: Number(id)
        }
    });
    res.status(200).json(excluir);

    } catch (error) {
         console.error("Erro ao deletar paciente:", error);

        return res.status(500).json({ 
            error: "Não foi possível deletar paciente."
        });
    }
}

module.exports = {
    listar,
    cadastrar,
    deletar,
    listarPorId,
    atualizar
};