import pool from '../config/database.js';

export const TransportesModel = {
  // Obtener viajes con filtros
  getViajes: async (filters = {}) => {
    try {
      let query = `
        SELECT 
          vt.*,
          lt.nombre as linea_nombre,
          tt.nombre as tipo_transporte
        FROM viajes_transporte vt
        LEFT JOIN lineas_transporte lt ON vt.linea_transporte_id = lt.id
        LEFT JOIN tipos_transporte tt ON lt.tipo_transporte_id = tt.id
        WHERE vt.activo = true
      `;
      
      const params = [];
      let paramCount = 1;

      if (filters.origen) {
        query += ` AND vt.origen ILIKE $${paramCount}`;
        params.push(`%${filters.origen}%`);
        paramCount++;
      }

      if (filters.destino) {
        query += ` AND vt.destino ILIKE $${paramCount}`;
        params.push(`%${filters.destino}%`);
        paramCount++;
      }

      query += ` ORDER BY vt.fecha_salida`;
      
      const result = await pool.query(query, params);
      return result.rows;
    } catch (error) {
      console.error('Error en TransportesModel.getViajes:', error);
      throw error;
    }
  },

  // Obtener tipos de transporte
getTiposTransporte: async () => {
  try {
    const result = await pool.query(`
      SELECT * FROM tipos_transporte WHERE activo = true ORDER BY nombre
    `);
    return result.rows;
  } catch (error) {
    console.error('Error en TransportesModel.getTiposTransporte:', error);
    throw error;
  }
},

// Obtener líneas de transporte
getLineasTransporte: async () => {
  try {
    const result = await pool.query(`
      SELECT lt.*, tt.nombre as tipo_transporte
      FROM lineas_transporte lt
      LEFT JOIN tipos_transporte tt ON lt.tipo_transporte_id = tt.id
      WHERE lt.activo = true
      ORDER BY lt.nombre
    `);
    return result.rows;
  } catch (error) {
    console.error('Error en TransportesModel.getLineasTransporte:', error);
    throw error;
  }
},

  
};