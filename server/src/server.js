import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Importar rutas
import clientesRoutes from './routes/clientes.js';
import empleadosRoutes from './routes/empleados.js';
import destinosRoutes from './routes/destinos.js';
import cotizacionesRoutes from './routes/cotizaciones.js';
import transportesRoutes from './routes/transportes.js';
import alojamientosRoutes from './routes/alojamientos.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use('/api/clientes', clientesRoutes);
app.use('/api/empleados', empleadosRoutes);
app.use('/api/destinos', destinosRoutes);
app.use('/api/cotizaciones', cotizacionesRoutes);
app.use('/api/transportes', transportesRoutes);
app.use('/api/alojamientos', alojamientosRoutes);

// Ruta de prueba
app.get('/api', (req, res) => {
  res.json({ 
    message: 'API Agencia de Viajes funcionando',
    version: '1.0.0'
  });
});

// Ruta de diagnóstico para base de datos
app.get('/api/debug', async (req, res) => {
  try {
    const pool = await import('./config/database.js');
    const result = await pool.default.query('SELECT NOW() as time');
    res.json({ 
      message: 'Conexión a DB exitosa',
      time: result.rows[0].time,
      environment: process.env.NODE_ENV || 'development'
    });
  } catch (error) {
    res.status(500).json({ 
      error: 'Error de conexión a DB',
      details: error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});