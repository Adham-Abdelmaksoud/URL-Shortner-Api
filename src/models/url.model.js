const Database = require('../config/db');

class UrlModel{
    constructor(){
        this.db = new Database();
    }

    add(url, short_code){
        const sql = `insert into urls(url, short_code) values(?, ?)`;
        const params = [url, short_code];
        return new Promise((resolve, reject) => {
            this.db.connection.query(sql, params, (err, result) => {
                if(err){
                    reject(err);
                }
                else{
                    resolve(result);
                }
            })
        })
    }

    get(short_code){
        const sql = `select * from urls where short_code=?`;
        const params = [short_code];
        return new Promise((resolve, reject) => {
            this.db.connection.query(sql, params, (err, result) => {
                if(err){
                    reject(err);
                }
                else{
                    resolve(result);
                }
            })
        })
    }

    getAll(){
        const sql = `select * from urls`;
        return new Promise((resolve, reject) => {
            this.db.connection.query(sql, (err, result) => {
                if(err){
                    reject(err);
                }
                else{
                    resolve(result);
                }
            })
        })
    }

    increment_access(short_code, access_cnt){
        const sql = `update urls set access_cnt=? where short_code=?`;
        const params = [access_cnt, short_code];
        return new Promise((resolve, reject) => {
            this.db.connection.query(sql, params, (err, result) => {
                if(err){
                    reject(err);
                }
                else{
                    resolve(result);
                }
            })
        })
    }

    update(url, short_code){
        const sql = `update urls set url=? where short_code=?`;
        const params = [url, short_code];
        return new Promise((resolve, reject) => {
            this.db.connection.query(sql, params, (err, result) => {
                if(err){
                    reject(err);
                }
                else{
                    resolve(result);
                }
            })
        })
    }

    delete(short_code){
        const sql = `delete from urls where short_code=?`;
        const params = [short_code];
        return new Promise((resolve, reject) => {
            this.db.connection.query(sql, params, (err, result) => {
                if(err){
                    reject(err);
                }
                else{
                    resolve(result);
                }
            })
        })
    }
}

module.exports = UrlModel;