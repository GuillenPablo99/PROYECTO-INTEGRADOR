import { AlojamientosModel } from '../models/Alojamientos.js';

export const alojamientosController = {
  getAlojamientos: async (req, res) => {
    try {
      const alojamientos = await AlojamientosModel.getAll();
      res.json(alojamientos);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener alojamientos' });
    }
  },

  getTiposHabitacion: async (req, res) => {
    try {
      const { alojamientoId } = req.params;
      const habitaciones = await AlojamientosModel.getTiposHabitacion(alojamientoId);
      res.json(habitaciones);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener tipos de habitación' });
    }
  },

  getTiposAlojamiento: async (req, res) => {
    try {
      const tipos = await AlojamientosModel.getTiposAlojamiento();
      res.json(tipos);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener tipos de alojamiento' });
    }
  }
};