import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => { res.json({ message: 'Get all books' }); });
router.post('/', (req, res) => { res.json({ message: 'Create book' }); });

export default router;
