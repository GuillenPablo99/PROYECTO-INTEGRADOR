import express from 'express';
import { alojamientosController } from '../controllers/alojamientos.js';

const router = express.Router();

router.get('/', alojamientosController.getAlojamientos);
router.get('/tipos', alojamientosController.getTiposAlojamiento);
router.get('/:alojamientoId/habitaciones', alojamientosController.getTiposHabitacion);

export default router;