import { EmpleadosModel } from '../models/Empleados.js';

export const empleadosController = {
  createEmpleado: async (req, res) => {
    try {
      // Para pruebas, usa contraseña sin encriptar temporalmente
      const empleadoData = { ...req.body };
      const empleado = await EmpleadosModel.create(empleadoData);
      res.status(201).json(empleado);
    } catch (error) {
      if (error.code === '23505') {
        res.status(400).json({ error: 'El email ya está registrado' });
      } else {
        res.status(500).json({ error: 'Error al crear empleado' });
      }
    }
  }
};