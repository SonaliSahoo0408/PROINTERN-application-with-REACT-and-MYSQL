// db.js
import mysql from 'mysql2/promise.js';
import  dotenv  from "dotenv";
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

const checkConnection = async()=>{
    try {
        const connection = await pool.getConnection();
        console.log("Database Connection Successful!!!!");
        connection.release();
    } catch (error) {
        console.log("Errror to database connection");
        throw error;
    }
}




export  {pool,checkConnection}; // export promise-based pool