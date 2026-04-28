import express from 'express';
import { getAllImages, deleteImage } from '../controllers/imageController.js';

const router = express.Router();

router.get('/', getAllImages);
router.delete('/:id', deleteImage);

export default router;