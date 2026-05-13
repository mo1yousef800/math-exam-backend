import { Router } from 'express';
import multer from 'multer';
import { extractQuestions } from '../controllers/questionController';

const router = Router();
const upload = multer({ storage: multer.memoryStorage() });

router.get('/', (req, res) => { res.json({ message: 'Get all questions' }); });
router.post('/extract', upload.single('pdf'), extractQuestions);

export default router;
