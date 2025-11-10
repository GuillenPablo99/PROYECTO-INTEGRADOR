import { CotizacionesModel } from '../models/Cotizaciones.js';

export const cotizacionesController = {
  getCotizaciones: async (req, res) => {
    try {
      const cotizaciones = await CotizacionesModel.getAll();
      res.json(cotizaciones);
    } catch (error) {
      console.error('Error al obtener cotizaciones:', error);
      res.status(500).json({ error: 'Error al obtener cotizaciones' });
    }
  },

  getCotizacion: async (req, res) => {
    try {
      const { id } = req.params;
      const cotizacion = await CotizacionesModel.getById(id);
      
      if (!cotizacion) {
        return res.status(404).json({ error: 'Cotización no encontrada' });
      }
      
      res.json(cotizacion);
    } catch (error) {
      console.error('Error al obtener cotización:', error);
      res.status(500).json({ error: 'Error al obtener cotización' });
    }
  },

  createCotizacion: async (req, res) => {
    try {
      const cotizacion = await CotizacionesModel.create(req.body);
      res.status(201).json(cotizacion);
    } catch (error) {
      console.error('Error al crear cotización:', error);
      res.status(500).json({ error: 'Error al crear cotización' });
    }
  }
};