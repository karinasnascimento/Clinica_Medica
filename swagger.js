const swaggerAutogen = require('swagger-autogen')();

const doc = {
  info: {
    title: 'API Clínica Médica',
    description: 'Documentação do sistema de agendamento de consultas da Clínica Médica.',
    version: '1.0.0',
  },
  host: 'localhost:3000',
  schemes: ['http'],
  definitions: {
    UsuarioInput: {
      nome: "Karina Souza",
      email: "karina.souza@email.com",
      senha: "senha",
      perfil: "RECEPCIONISTA"
    },
    PacienteInput: {
      nome: "Sandra Mendes",
      cpf: "123.456.789-00",
      telefone: "11988888888",
      email: "sandra.mendes@email.com",
      dataNascimento: "1995-03-20"
    },
    EspecialidadeInput: {
      nome: "Cardiologia"
    },
    MedicoInput: {
      nome: "Dr. Pedro Henrique",
      crm: "123456-SP",
      telefone: "11999999999",
      email: "pedro.medico@clinica.com",
      valorConsulta: 250.00,
      especialidadeId: 1
    },
    ConsultaInput: {
      dataConsulta: "2026-06-15T14:30:00.000Z",
      observacao: "Paciente necessita de retorno em 15 dias.",
      status: "AGENDADA",
      valor: 250.00,
      pacienteId: 1,
      medicoId: 1,
      usuarioId: 1
    }
  }
};

const outputFile = './swagger-output.json';
const endpointsFiles = ['./server.js']; 

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
    console.log("Documentação Swagger gerada com sucesso!");
});