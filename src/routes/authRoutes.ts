import { Router } from 'express';

const router = Router();

// Auth routes (Login, Register, User Management)
router.post('/login', (req, res) => { res.json({ message: 'Login' }); });
router.get('/users', (req, res) => { res.json({ message: 'Get users' }); });

export default router;
