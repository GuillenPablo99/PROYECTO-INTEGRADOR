import pool from '../config/database.js';

export const EmpleadosModel = {
  create: async (empleado) => {
    const { nombre, apellido_paterno, apellido_materno, email, contrasena, telefono, puesto } = empleado;
    
    const result = await pool.query(`
      INSERT INTO empleados 
      (nombre, apellido_paterno, apellido_materno, email, contrasena, telefono, puesto)
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING id, nombre, apellido_paterno, apellido_materno, email, puesto, fecha_registro
    `, [nombre, apellido_paterno, apellido_materno, email, contrasena, telefono, puesto]);
    
    return result.rows[0];
  }
};