import bcrypt from 'bcryptjs'
import { pool } from '../../db.js';
import jwt from 'jsonwebtoken';
import nodemailer from "nodemailer";

const JWT_SECRET = "fxghcik3zjscfjz5nkxsncfjfn7j";
const RESET_TOKEN ="vejehck2an4ndj3nhu2";


export const registerUser=async(user)=>{
    console.log(user);
    
    try {
        const hashedPassword =await bcrypt.hash(user.password,10)
        const query = `INSERT INTO users (name,email,password) VALUES (?,?,?)`;
        const values = [user.name,user.email,hashedPassword];

        await pool.query(query,values);
        return {success:true,message:"User Registered Successfully"}
    } catch (error) {
        return {success:false,message:"Registration failed. Please try again later",error:error}
    }
}

export const loginUser = async(email,password)=>{
    try {
        const [rows] = await pool.query(`SELECT * FROM users WHERE email= ?`,[email]);
        if(rows.length===0) return {success:false,message:"User Not Found"};

        const user = rows[0];
        const passwordMatch = await bcrypt.compare(password,user.password);
        // console.log(passwordMatch);
        
        if(!passwordMatch)
            return {success:false,message:"Invalid password"};
        const token = jwt.sign(
            {id:user.id,email:user.email},
            JWT_SECRET,
            {expiresIn:'1h'}
        ) //sign() will create a token
        return {
            success:true,
            message:'Login Successful',
            token:token
        }

    } catch (error) {
        return {success:false,message:"Login failed. Please try again later",error:error};
    }
}

export const getUserFromToken=async(token)=>{
    try {
        const trimmedToken = token.trim();
        const decodedToken = jwt.verify(trimmedToken,JWT_SECRET);//verify() will verify the token

        const [rows] = await pool.query(`SELECT id,name,email FROM users WHERE email= ?`,[decodedToken.email]);
        if(rows.length===0) return {success:false,message:"User Not Found"}
        return {success:true,data:rows[0]};
    } catch (error) {
        return {success:false,message:"Invalid Token", error:error}
    }
}

export const sendResetPasswordLink = async(email)=>{
    try {
        const [rows] = await pool.query(`SELECT * FROM users WHERE email= ?`,[email]);
        if(rows.length===0) return {success:false,message:"User Not Found"};

        const user = rows[0];
        const resetToken = jwt.sign({id:user.id,email:user.email},RESET_TOKEN,{expiresIn:"10m"});



        const transporter = nodemailer.createTransport({
            service: "Gmail",
            auth:{
                user: "sonalisahoonpr91@gmail.com",
                pass:"ixwdxveacbcwadza",
            },
        });

        const resetLink =`http://localhost:3001/reset-password?token=${resetToken}`;
        const mailOptions={
            from: "Prointern portal sonalisahoonpr91@gmail.com",
            to: user.email,
            subject:  "Reset password",
            text: `Click the link  to reset your password: ${resetLink}`,
        }
        await transporter.sendMail(mailOptions);
        // console.log(resetLink);
        return {success:true,message:"Reset Password email sent successfully",resetLink};
    } catch (error) {
        console.log("Login error: ",error);
        
        return {success:false,message:"Reset link sending failed. Please try again later",error:error};
    }
}
export const resetPasswordService = async(token,password)=>{
    try {        
        const decoded = jwt.verify(token,RESET_TOKEN);

        // console.log("Decoded: ",decoded.id);
        const hashedPassword = await bcrypt.hash(password,10);
        const query = `Update users SET password=? WHERE id=?`;
        const values =[hashedPassword,decoded.id];
        await pool.query(query,values);
        
        return {success:true,message:"Password Reset Successfilly "};
    } catch (error) {
        return {success:false,message:"Password Reset failed. Please try again later",error:error};
    }
}