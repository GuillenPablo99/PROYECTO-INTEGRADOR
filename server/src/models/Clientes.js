import pool from '../config/database.js';

export const ClientesModel = {
  // Obtener todos los clientes
  getAll: async () => {
    try {
      const result = await pool.query(`
        SELECT 
          id, 
          nombre, 
          apellido_paterno, 
          apellido_materno, 
          email, 
          telefono, 
          fecha_nacimiento,
          fecha_registro
        FROM clientes 
        WHERE activo = true 
        ORDER BY fecha_registro DESC
      `);
      return result.rows;
    } catch (error) {
      console.error('Error en ClientesModel.getAll:', error);
      throw error;
    }
  },

  // Buscar clientes
  search: async (query) => {
    try {
      const result = await pool.query(`
        SELECT 
          id, 
          nombre, 
          apellido_paterno, 
          apellido_materno, 
          email, 
          telefono
        FROM clientes 
        WHERE activo = true 
        AND (
          nombre ILIKE $1 OR 
          apellido_paterno ILIKE $1 OR 
          apellido_materno ILIKE $1 OR 
          email ILIKE $1
        )
        ORDER BY nombre, apellido_paterno
      `, [`%${query}%`]);
      return result.rows;
    } catch (error) {
      console.error('Error en ClientesModel.search:', error);
      throw error;
    }
  },

  // Crear cliente
  create: async (cliente) => {
    try {
      const { 
        nombre, 
        apellido_paterno, 
        apellido_materno, 
        email, 
        telefono, 
        fecha_nacimiento, 
        direccion 
      } = cliente;
      
      const result = await pool.query(`
        INSERT INTO clientes 
        (nombre, apellido_paterno, apellido_materno, email, telefono, fecha_nacimiento, direccion)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *
      `, [nombre, apellido_paterno, apellido_materno, email, telefono, fecha_nacimiento, direccion]);
      
      return result.rows[0];
    } catch (error) {
      console.error('Error en ClientesModel.create:', error);
      throw error;
    }
  },

  // Obtener cliente por ID
  getById: async (id) => {
    try {
      const result = await pool.query(`
        SELECT * FROM clientes WHERE id = $1 AND activo = true
      `, [id]);
      return result.rows[0];
    } catch (error) {
      console.error('Error en ClientesModel.getById:', error);
      throw error;
    }
  }
};