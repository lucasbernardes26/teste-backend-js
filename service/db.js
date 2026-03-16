const mysql = require('mysql2/promise');

const conexao = mysql.createPool({
    host: 'localhost',
    port:'3303',
    user:'root',
    password: 'alunolab',
    database:'sistema_backend'
})

module.exports = conexao;