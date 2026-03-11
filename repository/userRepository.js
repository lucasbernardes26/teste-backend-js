const db = require('./db')

async function searchUsers(){
    const [linhas] = await db.query('SELECT * FROM usuarios');
    return linhas;
}

module.exports = {searchUsers};