import { TransportesModel } from '../models/Transportes.js';

export const transportesController = {
  getTiposTransporte: async (req, res) => {
    try {
      const tipos = await TransportesModel.getTiposTransporte();
      res.json(tipos);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener tipos de transporte' });
    }
  },

  getLineasTransporte: async (req, res) => {
    try {
      const lineas = await TransportesModel.getLineasTransporte();
      res.json(lineas);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener líneas de transporte' });
    }
  },

  getViajes: async (req, res) => {
    try {
      const filters = req.query;
      const viajes = await TransportesModel.getViajes(filters);
      res.json(viajes);
    } catch (error) {
      console.error('Error al obtener viajes:', error);
      res.status(500).json({ error: 'Error al obtener viajes' });
    }
  }
};