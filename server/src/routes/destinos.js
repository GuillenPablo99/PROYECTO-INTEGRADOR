import express from 'express';
import { destinosController } from '../controllers/destinos.js';

const router = express.Router();

router.get('/', destinosController.getDestinos);
router.post('/', destinosController.createDestino);

export default router;