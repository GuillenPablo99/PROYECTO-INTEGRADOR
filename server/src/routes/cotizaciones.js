import express from 'express';
import { cotizacionesController } from '../controllers/cotizaciones.js';

const router = express.Router();

router.get('/', cotizacionesController.getCotizaciones);
router.get('/:id', cotizacionesController.getCotizacion);
router.post('/', cotizacionesController.createCotizacion);

export default router;