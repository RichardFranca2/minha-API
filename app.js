const  express = require('express');
const app = express();
const port = 3000;

//middlewarwe - analisar requisitos
app.use(express.json());
//importando as rotas do cliente
const clienteRoutes = require('./routes/clienteRoutes.js');
//usando a rota do cliente com prefixo '/clientes
app.use('/clientes', clienteRoutes);
//iniciando o servidor
app.listen(port, ()=> {
    console.log(`servidor rodando em http://localhost:${port}/clientes`);
});

