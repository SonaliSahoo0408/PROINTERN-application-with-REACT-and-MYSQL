import express from 'express';
import dotenv from 'dotenv';
// import userRoutes from './src/routes/userRoutes.js';
import authRoutes from './src/routes/authRoutes.js';
import { checkConnection } from './db.js';
import createAllTable from './src/utils/dbUtils.js';
import cors from 'cors';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
// app.use('/api/users',userRoutes);
app.use('/api/auth',authRoutes);

app.listen(port,async()=>{
    console.log("Server running on port no 3000");
    try {
        await checkConnection();
        await createAllTable();
    } catch (error) {
        console.log("Failed to initialize the database",error);
    }
})