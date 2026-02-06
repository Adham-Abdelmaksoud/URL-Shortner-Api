const mysql = require('mysql2');

class Database{
    constructor(){
        if(!Database.INSTANCE){
            this.connection = mysql.createConnection({
                host: process.env.DB_HOST,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME
            });
            this.connection.connect((err) => {
                if(err){
                    console.log(err);
                }
            })
            Database.INSTANCE = this;
        }
        return Database.INSTANCE;
    }
}

module.exports = Database;