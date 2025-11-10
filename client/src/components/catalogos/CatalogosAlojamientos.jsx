import React, { useState, useEffect } from 'react';
import { alojamientosService, destinosService } from '../../services/api';

const CatalogosAlojamientos = () => {
  const [alojamientos, setAlojamientos] = useState([]);
  const [tiposHabitacion, setTiposHabitacion] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vistaActiva, setVistaActiva] = useState('alojamientos');

  useEffect(() => {
    loadDatos();
  }, []);

  const loadDatos = async () => {
    try {
      setLoading(true);
      const [alojamientosRes] = await Promise.all([
        alojamientosService.getAlojamientos()
      ]);
      setAlojamientos(alojamientosRes.data);
      
      // Cargar tipos de habitación para el primer alojamiento (ejemplo)
      if (alojamientosRes.data.length > 0) {
        const habitacionesRes = await alojamientosService.getTiposHabitacion(alojamientosRes.data[0].id);
        setTiposHabitacion(habitacionesRes.data);
      }
    } catch (error) {
      console.error('Error cargando datos de alojamientos:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Header y navegación */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Gestión de Alojamientos</h2>
          <p className="text-gray-600">Administra hoteles, resorts y tipos de habitación</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setVistaActiva('alojamientos')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              vistaActiva === 'alojamientos' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Alojamientos
          </button>
          <button
            onClick={() => setVistaActiva('habitaciones')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              vistaActiva === 'habitaciones' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Tipos de Habitación
          </button>
        </div>
      </div>

      {/* Alojamientos */}
      {vistaActiva === 'alojamientos' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">Alojamientos</h3>
            <button className="btn-primary text-sm">
              + Agregar Alojamiento
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {alojamientos.map(alojamiento => (
              <div key={alojamiento.id} className="border rounded-lg p-4 bg-white shadow-sm">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-lg">{alojamiento.nombre}</h4>
                    <div className="flex items-center space-x-2 mt-1">
                      {alojamiento.categoria_estrellas > 0 && (
                        <span className="text-yellow-500 text-sm">
                          {'★'.repeat(alojamiento.categoria_estrellas)}
                        </span>
                      )}
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {alojamiento.tipo_alojamiento}
                      </span>
                    </div>
                  </div>
                  <span className="text-sm text-blue-600 font-medium">
                    {alojamiento.destino_ciudad}, {alojamiento.destino_pais}
                  </span>
                </div>
                
                <p className="text-sm text-gray-600 mb-3">{alojamiento.descripcion}</p>
                
                <div className="text-sm text-gray-600 space-y-1 mb-3">
                  <div><strong>📍 Dirección:</strong> {alojamiento.direccion}</div>
                  <div><strong>⏰ Horario:</strong> Check-in {alojamiento.check_in} | Check-out {alojamiento.check_out}</div>
                  <div><strong>🛎️ Servicios:</strong> {alojamiento.servicios}</div>
                </div>

                <div className="flex space-x-2">
                  <button className="text-xs bg-blue-100 text-blue-700 px-3 py-2 rounded hover:bg-blue-200">
                    Editar
                  </button>
                  <button className="text-xs bg-green-100 text-green-700 px-3 py-2 rounded hover:bg-green-200">
                    Habitaciones
                  </button>
                  <button className="text-xs bg-red-100 text-red-700 px-3 py-2 rounded hover:bg-red-200">
                    Desactivar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tipos de Habitación */}
      {vistaActiva === 'habitaciones' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">Tipos de Habitación</h3>
            <button className="btn-primary text-sm">
              + Agregar Tipo
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Alojamiento</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo Habitación</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Capacidad</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Precio/Noche</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Disponibilidad</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {tiposHabitacion.map(habitacion => (
                  <tr key={habitacion.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {alojamientos.find(a => a.id === habitacion.alojamiento_id)?.nombre}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{habitacion.nombre}</div>
                      <div className="text-xs text-gray-500">{habitacion.descripcion}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                      👥 {habitacion.capacidad_adultos} adultos, {habitacion.capacidad_ninos} niños
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-green-600">
                      ${habitacion.precio_noche}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{habitacion.cantidad_disponible} / {habitacion.cantidad_total}</div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ 
                            width: `${(habitacion.cantidad_disponible / habitacion.cantidad_total) * 100}%` 
                          }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">
                        Editar
                      </button>
                      <button className="text-green-600 hover:text-green-900 mr-3">
                        Precio
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        Desactivar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default CatalogosAlojamientos;