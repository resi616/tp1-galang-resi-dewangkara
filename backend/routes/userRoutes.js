import express from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';

const router = express.Router();

// Endpoint untuk registrasi: POST /api/users/register
router.post('/register', registerUser);

// Endpoint untuk login: POST /api/users/login
router.post('/login', loginUser);

export default router;
