import express from 'express';
import { clientesController } from '../controllers/clientes.js';

const router = express.Router();

router.get('/', clientesController.getClientes);
router.get('/search', clientesController.searchClientes);
router.post('/', clientesController.createCliente);
router.get('/:id', clientesController.getCliente);

export default router;