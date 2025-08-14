import express from 'express';
import multer from 'multer';
import { getComponents, saveComponents } from '../controllers/componentController.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', getComponents);
router.post('/', upload.single('headerImage'), saveComponents);

export default router;
