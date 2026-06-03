const prisma = require("../data/prisma.js");

async function listar(req, res) {
    try {
        const lista = await prisma.medico.findMany({
            include: {
                especialidade: true
            }
        });

        return res.status(200).json(lista);
    } catch (error) {
        console.error("Erro ao listar médicos:", error);
        return res.status(500).json({
            error: "Não foi possível listar médicos."
        });
    }
}

async function listarPorId(req, res) {
    try {
        const { id } = req.params;

        const medico = await prisma.medico.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                especialidade: true
            }
        });

        if (!medico) {
            return res.status(404).json({ error: "Médico não encontrado." });
        }

        return res.status(200).json(medico);
    } catch (error) {
        console.error("Erro ao listar médico por ID:", error);
        return res.status(500).json({
            error: "Não foi possível listar médico por ID."
        });
    }
}

async function cadastrar(req, res) {
    try {
        const { nome, crm, telefone, email, valorConsulta, especialidadeId } = req.body;

        if (!especialidadeId) {
            return res.status(400).json({ 
                error: "O campo especialidadeId é obrigatório." 
            });
        }

        const especialidadeExiste = await prisma.especialidade.findUnique({
            where: { id: Number(especialidadeId) }
        });

        if (!especialidadeExiste) {
            return res.status(404).json({ 
                error: "A especialidade informada não existe." 
            });
        }

        const item = await prisma.medico.create({
            data: {
                nome,
                crm,
                telefone,
                email,
                valorConsulta: valorConsulta, 
                especialidadeId: Number(especialidadeId)
            }
        });

        return res.status(201).json(item);

    } catch (error) {
        console.error("Erro ao cadastrar médico:", error);

        return res.status(500).json({
            error: "Não foi possível cadastrar médico."
        });
    }
}

async function atualizar(req, res) {
    try {
        const { id } = req.params;
        const { nome, crm, telefone, email, valorConsulta, especialidadeId } = req.body;

        const medicoExiste = await prisma.medico.findUnique({
            where: { id: Number(id) }
        });

        if (!medicoExiste) {
            return res.status(404).json({ error: "Médico não encontrado." });
        }

        if (especialidadeId) {
            const especialidadeExiste = await prisma.especialidade.findUnique({
                where: { id: Number(especialidadeId) }
            });

            if (!especialidadeExiste) {
                return res.status(404).json({ error: "A especialidade informada não existe." });
            }
        }

        const itemAtualizado = await prisma.medico.update({
            where: {
                id: Number(id)
            },
            data: {
                nome,
                crm,
                telefone,
                email,
                valorConsulta,
                especialidadeId:especialidadeId ? Number(especialidadeId) : undefined 
            }
        });

        return res.status(200).json(itemAtualizado);
    } catch (error) {
        console.error("Erro ao atualizar médico:", error);
        return res.status(500).json({
            error: "Não foi possível atualizar médico."
        });
    }
}

async function deletar(req, res) {
    try {
        const { id } = req.params;

        const medicoExiste = await prisma.medico.findUnique({
            where: { id: Number(id) }
        });

        if (!medicoExiste) {
            return res.status(404).json({ error: "Médico não encontrado para exclusão." });
        }

        const excluir = await prisma.medico.delete({
            where: {
                id: Number(id)
            }
        });

        return res.status(200).json({ message: "Médico deletado com sucesso!", dados: excluir });
    } catch (error) {
        console.error("Erro ao deletar médico:", error);
        return res.status(500).json({
            error: "Não foi possível deletar médico."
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