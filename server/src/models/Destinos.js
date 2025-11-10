import pool from '../config/database.js';

export const DestinosModel = {
  getAll: async () => {
    try {
      const result = await pool.query(`
        SELECT * FROM destinos WHERE activo = true ORDER BY nombre
      `);
      return result.rows;
    } catch (error) {
      console.error('Error en DestinosModel.getAll:', error);
      throw error;
    }
  },

  create: async (destino) => {
    try {
      const { nombre, pais, ciudad, continente, descripcion, clima, mejor_epoca_visitar, moneda_local, idioma_principal } = destino;
      
      const result = await pool.query(`
        INSERT INTO destinos 
        (nombre, pais, ciudad, continente, descripcion, clima, mejor_epoca_visitar, moneda_local, idioma_principal)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
        RETURNING *
      `, [nombre, pais, ciudad, continente, descripcion, clima, mejor_epoca_visitar, moneda_local, idioma_principal]);
      
      return result.rows[0];
    } catch (error) {
      console.error('Error en DestinosModel.create:', error);
      throw error;
    }
  }
};