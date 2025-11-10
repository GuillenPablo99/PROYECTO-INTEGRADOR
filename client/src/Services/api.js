import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const clientesService = {
  // Obtener todos los clientes
  getClientes: () => api.get('/clientes'),
  
  // Buscar clientes
  searchClientes: (query) => api.get(`/clientes/search?q=${query}`),
  
  // Crear cliente
  createCliente: (cliente) => api.post('/clientes', cliente),
  
  // Obtener cliente por ID
  getCliente: (id) => api.get(`/clientes/${id}`),
};

export const cotizacionesService = {
  // Obtener todas las cotizaciones
  getCotizaciones: () => api.get('/cotizaciones'),
  
  // Obtener cotización por ID
  getCotizacion: (id) => api.get(`/cotizaciones/${id}`),
  
  // Crear cotización
  createCotizacion: (cotizacion) => api.post('/cotizaciones', cotizacion),
};

export const destinosService = {
  // Obtener todos los destinos
  getDestinos: () => api.get('/destinos'),
  
  // Crear destino
  createDestino: (destino) => api.post('/destinos', destino),
};

export const transportesService = {
  // Obtener viajes
  getViajes: (filters) => api.get('/transportes/viajes', { params: filters }),
  getTiposTransporte: () => api.get('/transportes/tipos'),
  getLineasTransporte: () => api.get('/transportes/lineas'),
};

export const alojamientosService = {
  // Obtener alojamientos
  getAlojamientos: () => api.get('/alojamientos'),
  getTiposAlojamiento: () => api.get('/alojamientos/tipos'),
  getTiposHabitacion: (alojamientoId) => api.get(`/alojamientos/${alojamientoId}/habitaciones`),
};

export default api;