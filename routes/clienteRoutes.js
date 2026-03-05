const express = require('express');
const router = express.Router();
const clienteControler = require('../controllers/clienteController');
//rota para obter todos os clientes
router.get('/', clienteControler.getALLClientes);
//rota para obter cliente por ID
router.get('/:id', clienteControler.getClienteByid);
//rota para criar um novo cliente
router.post('/', clienteControler.createCliente);
//rota para atualizar um cliente existente
router.put('/:id', clienteControler.updateCliente);
//rota para deletar um cliente
router.delete('/:id', clienteControler.deleteCliente);
module.exports = router;