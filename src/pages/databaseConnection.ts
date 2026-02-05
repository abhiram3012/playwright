import mysql from 'mysql2';

let connection = mysql.createConnection({
    host:'localhost',
    user: 'root',
    password: 'Admin@123',
    database: 'company',
    port: 3306
});

connection.connect();

connection.query("SELECT * FROM emp", function(error:any,results:any,fields:any){
    if (error) throw error;
    console.log('Data from Databse:',results);
})
connection.query(" INSERT INTO emp (id, name, age, sal) VALUES (3, 'berry', 25,89898);", function(error:any,results:any,fields:any){
    if (error) throw error;
    console.log('Data from Databse:',results);
})
connection.query("SELECT * FROM emp", function(error:any,results:any,fields:any){
    if (error) throw error;
    console.log('Data from Databse:',results);
})
connection.end();