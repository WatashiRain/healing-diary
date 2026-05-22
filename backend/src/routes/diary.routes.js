import express from 'express';
import { createEntry, getEntries, deleteEntry } from '../controllers/diary.controller.js';
import { verifyToken } from '../middlewares/auth.middleware.js';

const router = express.Router();
router.use(verifyToken);

router.post('/', createEntry);
router.get('/', getEntries);
router.delete('/:id', deleteEntry);

export default router;