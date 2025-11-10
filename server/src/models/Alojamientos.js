import pool from '../config/database.js';

export const AlojamientosModel = {
  getAll: async () => {
    const result = await pool.query(`
      SELECT * FROM alojamientos WHERE activo = true ORDER BY nombre
    `);
    return result.rows;
  },

  // Obtener tipos de habitación por alojamiento
getTiposHabitacion: async (alojamientoId) => {
  try {
    const result = await pool.query(`
      SELECT * FROM tipos_habitacion 
      WHERE alojamiento_id = $1 AND activo = true
      ORDER BY precio_noche
    `, [alojamientoId]);
    return result.rows;
  } catch (error) {
    console.error('Error en AlojamientosModel.getTiposHabitacion:', error);
    throw error;
  }
},

// Obtener tipos de alojamiento
getTiposAlojamiento: async () => {
  try {
    const result = await pool.query(`
      SELECT * FROM tipos_alojamiento WHERE activo = true ORDER BY nombre
    `);
    return result.rows;
  } catch (error) {
    console.error('Error en AlojamientosModel.getTiposAlojamiento:', error);
    throw error;
  }
},
};