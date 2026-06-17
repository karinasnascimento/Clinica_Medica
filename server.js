require('dotenv').config();
const express = require('express');
const cors = require("cors");

const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');

const consultaRoutes = require("./src/routes/consulta.route.js");
const especialidadeRoutes = require("./src/routes/especialidade.route.js");
const medicoRoutes = require("./src/routes/medico.route.js");
const pacienteRoutes = require("./src/routes/paciente.route.js");
const usuarioRoutes = require("./src/routes/usuario.route.js");

const app = express();
app.use(express.json());
app.use(cors());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/consultas", consultaRoutes);
app.use("/especialidade", especialidadeRoutes);
app.use("/medicos", medicoRoutes);
app.use("/pacientes", pacienteRoutes);
app.use("/usuarios", usuarioRoutes);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
  console.log(`Documentação disponível em http://localhost:${PORT}/api-docs`);
});