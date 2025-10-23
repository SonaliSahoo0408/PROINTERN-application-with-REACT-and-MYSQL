import express from 'express';
import { forgotPassword, getUserFromGivenToken, login, register, resetPassword } from './../controllers/authController.js';


const router = express.Router();
router.post('/register-user', register);
router.post('/login-user', login);
router.get('/getUserData',getUserFromGivenToken);
router.post('/forgot-password',forgotPassword);
router.post('/reset-password',resetPassword);


export default router;