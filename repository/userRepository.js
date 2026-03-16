const db = require('../service/db')

async function searchUsers(){
    const [linhas] = await db.query('SELECT * FROM usuarios');
    return linhas;
}

async function createUser(userName, userAge, userCity){
    const sql = 'INSERT INTO usuarios (nome, idade, cidade) VALUES (?, ?, ?)';
    const result = await db.query(sql, [userName,userAge,userCity])
    return result.insertId;
} 

async function updateUser(userId,userName,userAge,userCity){
    const sql = 'UPDATE usuarios set nome = (?), idade = (?), cidade = (?) WHERE id = (?)';

    const [resultado] = await db.query(sql, [userName, userAge, userCity, userId]);

    return resultado.affectedRows;
}
module.exports = {searchUsers, createUser, updateUser};