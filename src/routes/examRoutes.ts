import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => { res.json({ message: 'Get all exams' }); });
router.post('/', (req, res) => { res.json({ message: 'Create exam' }); });

export default router;
