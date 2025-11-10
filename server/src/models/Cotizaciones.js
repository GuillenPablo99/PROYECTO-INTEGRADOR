import pool from '../config/database.js';

export const CotizacionesModel = {
  // Obtener todas las cotizaciones
  getAll: async () => {
    try {
      const result = await pool.query(`
        SELECT 
          c.*,
          cl.nombre as cliente_nombre,
          cl.apellido_paterno as cliente_apellido_paterno,
          e.nombre as empleado_nombre,
          e.apellido_paterno as empleado_apellido_paterno
        FROM cotizaciones c
        LEFT JOIN clientes cl ON c.cliente_id = cl.id
        LEFT JOIN empleados e ON c.empleado_id = e.id
        ORDER BY c.fecha_creacion DESC
      `);
      return result.rows;
    } catch (error) {
      console.error('Error en CotizacionesModel.getAll:', error);
      throw error;
    }
  },

  // Obtener cotización por ID
  getById: async (id) => {
    try {
      const result = await pool.query(`
        SELECT 
          c.*,
          cl.nombre as cliente_nombre,
          cl.apellido_paterno as cliente_apellido_paterno,
          cl.apellido_materno as cliente_apellido_materno,
          cl.email as cliente_email,
          cl.telefono as cliente_telefono
        FROM cotizaciones c
        LEFT JOIN clientes cl ON c.cliente_id = cl.id
        WHERE c.id = $1
      `, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error en CotizacionesModel.getById:', error);
      throw error;
    }
  },

  // Crear cotización
  create: async (cotizacion) => {
    try {
      const { 
        cliente_id, empleado_id, fecha_validez, 
        subtotal, impuestos, total, tipo_viaje, notas_cliente
      } = cotizacion;
      
      const codigo_cotizacion = await CotizacionesModel.generarCodigoCotizacion();
      
      const result = await pool.query(`
        INSERT INTO cotizaciones 
        (cliente_id, empleado_id, codigo_cotizacion, fecha_validez, estado, subtotal, impuestos, total, tipo_viaje, notas_cliente)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
        RETURNING *
      `, [cliente_id, empleado_id, codigo_cotizacion, fecha_validez, 'pendiente', subtotal, impuestos, total, tipo_viaje, notas_cliente]);
      
      return result.rows[0];
    } catch (error) {
      console.error('Error en CotizacionesModel.create:', error);
      throw error;
    }
  },

  // Generar código único de cotización
  generarCodigoCotizacion: async () => {
    const prefix = 'COT';
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.random().toString(36).substring(2, 5).toUpperCase();
    return `${prefix}${timestamp}${random}`;
  }
};