//clienteControler
const cliente = require('../models/cliente.js');
//controlador para ter os dados de todos os clientes
exports.getALLClientes = (req, res)=> {
 cliente.getALLClientes((err, clientes)=>{
    if(err){
        res.status(500).send(err);
    }else{
        res.json(clientes);
    }
 });
};
//controlador para obter clientes por ID
exports.getClienteByid = (req, res)=>{
    cliente.getClienteByid(req.params.id, (err, cliente)=>{
        if(err){
            res.status(500).send(err);
        }else if(cliente){
            res.json(cliente);
        }else{
            res.status(404).send({message: 'Cliente não encontrado'});
        };
        
    });
};
//controlador para criar um novo cliente
exports.createCliente = (req, res)=>{
    cliente.createCliente(req.body,(err, result)=>{
        if(err){
            res.status(500).send(err);
        }else{
            res.status(201).json(result);
        }
    });
};
//controlador para atualizar cliente existente
exports.updateCliente = (req, res)=>{
    cliente.updateCliente(req.params.id, req.body, (err, result)=>{
        if(err){
            res.status(500).send(err);
        }else if(result.changes){
            res.status(200).json(result);
        }else{
            res.status(404).send({message: 'Cliente não encontrado'});
        }
    });
};
//controlador deletar cliente
exports.deleteCliente = (req,res)=>{
    cliente.deleteCliente(req.params.id, (err, result)=>{
        if(err){
            res.status(500).send(err);
        }else if(result.changes){
            res.status(200).json({message: 'Cliente deletado com sucesso'});
        }else{
            res.status(404).send({message: ' Cliente não encontrado'});
        }
    });
};