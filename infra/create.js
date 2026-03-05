// importa o pacote "aqlite3" e habilita o modo verbose para mensagens detalhadas de log
const sqlite3 = require('sqlite3').verbose()
//criar uma conexão com o banco de dados, que será criado no arquivo 'database.db' se não existir
const db = new sqlite3.Database('./database.db',sqlite3.OPEN_READWRITE | 
sqlite3.OPEN_CREATE, (err) => {
    if (err) {
        return console.error('erro ao abrir o banco de dados:', err.message);
    }
    console.log('conectado ao sqlite3');
});

