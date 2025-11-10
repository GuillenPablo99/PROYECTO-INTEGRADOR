import express from 'express';
import { transportesController } from '../controllers/transportes.js';

const router = express.Router();

router.get('/tipos', transportesController.getTiposTransporte);
router.get('/lineas', transportesController.getLineasTransporte);
router.get('/viajes', transportesController.getViajes);

export default router;