import { pool } from "../../db.js";

const userTableQuery = `CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`;
const postTableQuery =`CREATE TABLE IF NOT EXISTS posts(
id INT AUTO_INCREMENT PRIMARY KEY,
user_id INT NOT NULL,
title VARCHAR(255) NOT NULL,
content TEXT NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`;
const createTable = async(tableName,query)=>{
    try {
        await pool.query(query);
        console.log(`${tableName} table is created or already exist`);

    } catch (error) {
        console.log("Error to create the table ",error);
        throw error;
    }
}
const createAllTable=async()=>{
    try {
        await createTable("Users",userTableQuery);
        await createTable("Posts",postTableQuery);
        console.log("All table created")
    } catch (error) {
        console.log("Error to create all tables",error);
        throw error;
    }
}

export default createAllTable;