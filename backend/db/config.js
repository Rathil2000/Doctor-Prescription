import  mysql from "mysql2/promise";

export const pool = mysql.createPool({
    host:"localhost",
    user:"root",
    password:"",
    database:"healthcare",
    connectionLimit:10,
    queueLimit:10,
    waitForConnections:true
})

console.log(`Pool is created!.`)
