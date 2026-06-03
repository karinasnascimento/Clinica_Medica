const prisma = require("../data/prisma.js");

async function listar(req, res) {
    try {
        const lista = await prisma.consulta.findMany({
            include: {
                paciente: true,
                medico: true,
                usuario: true
            }
        });

        return res.status(200).json(lista);
    } catch (error) {
        console.error("Erro ao listar consultas:", error);
        return res.status(500).json({ 
            error: "Não foi possível listar consultas."
        });
    }
}

async function listarPorId(req, res) {
    try {
        const { id } = req.params;

        const lista = await prisma.consulta.findUnique({
            where: {
                id: Number(id)
            },
            include: {
                paciente: true,
                medico: true,
                usuario: true
            }
        });

        if (!lista) {
            return res.status(404).json({ error: "Consulta não encontrada." });
        }

        return res.status(200).json(lista);
    } catch (error) {
        console.error("Erro ao listar consulta por ID:", error);
        return res.status(500).json({ 
            error: "Não foi possível listar consulta por ID."
        });
    }
}

async function cadastrar(req, res) {
    try {
        const { dataConsulta, observacao, status, valor, pacienteId, medicoId, usuarioId } = req.body;

        if (!dataConsulta || !pacienteId || !medicoId || !usuarioId) {
            return res.status(400).json({ error: "Data, pacienteId, medicoId e usuarioId são obrigatórios." });
        }

        const pacienteExiste = await prisma.paciente.findUnique({ where: { id: Number(pacienteId) } });
        const medicoExiste = await prisma.medico.findUnique({ where: { id: Number(medicoId) } });
        const usuarioExiste = await prisma.usuario.findUnique({ where: { id: Number(usuarioId) } });

        if (!pacienteExiste) return res.status(404).json({ error: "O paciente informado não existe." });
        if (!medicoExiste) return res.status(404).json({ error: "O médico informado não existe." });
        if (!usuarioExiste) return res.status(404).json({ error: "O usuário informado não existe." });

        const dataFormatada = new Date(dataConsulta);

        const conflitoHorario = await prisma.consulta.findFirst({
            where: {
                medicoId: Number(medicoId),
                dataConsulta: dataFormatada,
                status: { not: "CANCELADA" }
            }
        });

        if (conflitoHorario) {
            return res.status(400).json({ error: "Este médico já possui uma consulta agendada para este dia e horário." });
        }

        const valorFinal = valor ? Number(valor) : Number(medicoExiste.valorConsulta);

        const item = await prisma.consulta.create({
            data: {
                dataConsulta: dataFormatada,
                observacao,
                status: status || "AGENDADA",
                valor: valorFinal,
                pacienteId: Number(pacienteId),
                medicoId: Number(medicoId),
                usuarioId: Number(usuarioId)
            }
        });

        return res.status(201).json(item);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Erro ao cadastrar consulta." });
    }
}

async function deletar(req, res) {
    try {
        const { id } = req.params;

        const consultaExiste = await prisma.consulta.findUnique({ where: { id: Number(id) } });
        if (!consultaExiste) {
            return res.status(404).json({ error: "Consulta não encontrada para exclusão." });
        }

        const excluir = await prisma.consulta.delete({
            where: {
                id: Number(id)
            }
        });

        return res.status(200).json({ message: "Consulta deletada com sucesso!", dados: excluir });

    } catch (error) {
        console.error("Erro ao deletar consulta:", error);
        return res.status(500).json({ 
            error: "Não foi possível deletar consulta."
        });
    }
}

async function atualizar(req, res) {
    try {
        const { id } = req.params;
        const { dataConsulta, observacao, status, valor, pacienteId, medicoId, usuarioId } = req.body;

        const consultaExiste = await prisma.consulta.findUnique({ where: { id: Number(id) } });
        if (!consultaExiste) {
            return res.status(404).json({ error: "Consulta não encontrada." });
        }

        if (pacienteId) {
            const existe = await prisma.paciente.findUnique({ where: { id: Number(pacienteId) } });
            if (!existe) return res.status(404).json({ error: "O paciente informado não existe." });
        }
        if (medicoId) {
            const existe = await prisma.medico.findUnique({ where: { id: Number(medicoId) } });
            if (!existe) return res.status(404).json({ error: "O médico informado não existe." });
        }
        if (usuarioId) {
            const existe = await prisma.usuario.findUnique({ where: { id: Number(usuarioId) } });
            if (!existe) return res.status(404).json({ error: "O usuário informado não existe." });
        }

        const item = await prisma.consulta.update({
            where: {
                id: Number(id)
            },
            data: {
                dataConsulta: dataConsulta ? new Date(dataConsulta) : undefined,
                observacao,
                status,
                valor: valor ? Number(valor) : undefined,
                pacienteId: pacienteId ? Number(pacienteId) : undefined,
                medicoId: medicoId ? Number(medicoId) : undefined,
                usuarioId: usuarioId ? Number(usuarioId) : undefined
            }
        });

        return res.status(200).json(item);

    } catch (error) {
        console.error("Erro ao atualizar consulta:", error);
        return res.status(500).json({ 
            error: "Não foi possível atualizar consulta."
        });
    }
}

async function realizar(req, res) {
    try {
        const { id } = req.params;

        const consulta = await prisma.consulta.findUnique({ where: { id: Number(id) } });
        if (!consulta) return res.status(404).json({ error: "Consulta não encontrada." });

        if (consulta.status === "CANCELADA") {
            return res.status(400).json({ error: "Não é possível realizar uma consulta que já foi cancelada." });
        }

        const atualizada = await prisma.consulta.update({
            where: { id: Number(id) },
            data: { status: "REALIZADA" }
        });

        return res.status(200).json({ message: "Consulta realizada!", dados: atualizada });
    } catch (error) {
        return res.status(500).json({ error: "Erro ao realizar consulta." });
    }
}

async function cancelar(req, res) {
    try {
        const { id } = req.params;

        const consulta = await prisma.consulta.findUnique({ where: { id: Number(id) } });
        if (!consulta) return res.status(404).json({ error: "Consulta não encontrada." });

        if (consulta.status === "REALIZADA") {
            return res.status(400).json({ error: "Não é possível cancelar uma consulta que já foi realizada." });
        }

        const atualizada = await prisma.consulta.update({
            where: { id: Number(id) },
            data: { status: "CANCELADA" }
        });

        return res.status(200).json({ message: "Consulta cancelada!", dados: atualizada });
    } catch (error) {
        return res.status(500).json({ error: "Erro ao cancelar consulta." });
    }
}

module.exports = {
    listar,
    cadastrar,
    deletar,
    listarPorId,
    atualizar,
    realizar,
    cancelar
};