import express from 'express';
import { empleadosController } from '../controllers/empleados.js';

const router = express.Router();

router.post('/', empleadosController.createEmpleado);

export default router;