const mysql = require('mysql2');
const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '75789901',
    database: 'crud_nodejs_db'
})

conexion.connect((error)=>{
    if(error){
    console.error('El error de conexion es: '+error)
    return
    }
    console.log('conectado uwu')
})

module.exports = conexion;