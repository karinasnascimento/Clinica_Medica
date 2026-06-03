const prisma = require("../data/prisma.js");

async function listar(req, res) {
    
    try {const lista = await prisma.usuario.findMany()

    res.status(200).json(lista).end();

    } catch (error) {
         console.error("Erro ao listar usuários:", error);

        return res.status(500).json({ 
            error: "Não foi possível listar usuários."
        });
    }
}

async function cadastrar(req, res) {
    
    try {const { nome, email, senha, perfil } = req.body;

    const item = await prisma.usuario.create({
        data: {
            nome,
            email,
            senha,
            perfil
        }
    })
    res.status(201).json(item).end();

    } catch (error) {
         console.error("Erro ao cadastrar usuário:", error);

        return res.status(500).json({ 
            error: "Não foi possível cadastrar usuário."
        });
    }
}

module.exports = {
    listar,
    cadastrar
};