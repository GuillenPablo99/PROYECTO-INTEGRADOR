import { DestinosModel } from '../models/Destinos.js';

export const destinosController = {
  getDestinos: async (req, res) => {
    try {
      const destinos = await DestinosModel.getAll();
      res.json(destinos);
    } catch (error) {
      res.status(500).json({ error: 'Error al obtener destinos' });
    }
  },

  createDestino: async (req, res) => {
    try {
      const destino = await DestinosModel.create(req.body);
      res.status(201).json(destino);
    } catch (error) {
      res.status(500).json({ error: 'Error al crear destino' });
    }
  }
};