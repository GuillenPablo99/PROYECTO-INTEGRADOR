import React, { useState, useEffect } from 'react';
import { transportesService } from '../../services/api';

const CatalogosTransportes = () => {
  const [tiposTransporte, setTiposTransporte] = useState([]);
  const [lineasTransporte, setLineasTransporte] = useState([]);
  const [viajes, setViajes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vistaActiva, setVistaActiva] = useState('viajes');

  useEffect(() => {
    loadDatos();
  }, []);

  const loadDatos = async () => {
    try {
      setLoading(true);
      const [tiposRes, lineasRes, viajesRes] = await Promise.all([
        transportesService.getTiposTransporte(),
        transportesService.getLineasTransporte(),
        transportesService.getViajes()
      ]);
      setTiposTransporte(tiposRes.data);
      setLineasTransporte(lineasRes.data);
      setViajes(viajesRes.data);
    } catch (error) {
      console.error('Error cargando datos de transporte:', error);
      alert('Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('es-MX');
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
          <h2 className="text-xl font-semibold text-gray-900">Gestión de Transportes</h2>
          <p className="text-gray-600">Administra tipos, líneas y rutas de transporte</p>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => setVistaActiva('tipos')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              vistaActiva === 'tipos' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Tipos
          </button>
          <button
            onClick={() => setVistaActiva('lineas')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              vistaActiva === 'lineas' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Líneas
          </button>
          <button
            onClick={() => setVistaActiva('viajes')}
            className={`px-4 py-2 rounded-lg text-sm font-medium ${
              vistaActiva === 'viajes' 
                ? 'bg-blue-600 text-white' 
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            Rutas
          </button>
        </div>
      </div>

      {/* Tipos de Transporte */}
      {vistaActiva === 'tipos' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">Tipos de Transporte</h3>
            <button className="btn-primary text-sm">
              + Agregar Tipo
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tiposTransporte.map(tipo => (
              <div key={tipo.id} className="border rounded-lg p-4 bg-white">
                <h4 className="font-semibold text-gray-900">{tipo.nombre}</h4>
                <p className="text-sm text-gray-600 mt-1">{tipo.descripcion}</p>
                <div className="mt-3 flex space-x-2">
                  <button className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200">
                    Editar
                  </button>
                  <button className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded hover:bg-red-200">
                    Desactivar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Líneas de Transporte */}
      {vistaActiva === 'lineas' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">Líneas de Transporte</h3>
            <button className="btn-primary text-sm">
              + Agregar Línea
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nombre</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tipo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">País Origen</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Clase</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {lineasTransporte.map(linea => (
                  <tr key={linea.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {linea.nombre}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {linea.tipo_transporte}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {linea.pais_origen}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {linea.clase}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">
                        Editar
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

      {/* Rutas/Viajes */}
      {vistaActiva === 'viajes' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-medium text-gray-900">Rutas de Transporte</h3>
            <button className="btn-primary text-sm">
              + Agregar Ruta
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Línea</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Origen → Destino</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Salida - Llegada</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Precios</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Disponibilidad</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {viajes.map(viaje => (
                  <tr key={viaje.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{viaje.linea_nombre}</div>
                      <div className="text-sm text-gray-500">{viaje.tipo_transporte}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {viaje.origen} → {viaje.destino}
                      </div>
                      <div className="text-xs text-gray-500">
                        {viaje.equipaje_permitido}
                        {viaje.escalas > 0 && ` • ${viaje.escalas} escala(s)`}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div>Salida: {formatDate(viaje.fecha_salida)}</div>
                      <div>Llegada: {formatDate(viaje.fecha_llegada)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div>Adulto: ${viaje.precio_adulto}</div>
                      <div>Niño: ${viaje.precio_nino}</div>
                      <div>3ra Edad: ${viaje.precio_tercera_edad}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{viaje.asientos_disponibles} / {viaje.asientos_totales}</div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full" 
                          style={{ 
                            width: `${(viaje.asientos_disponibles / viaje.asientos_totales) * 100}%` 
                          }}
                        ></div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 mr-3">
                        Editar
                      </button>
                      <button className="text-green-600 hover:text-green-900 mr-3">
                        Precios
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

export default CatalogosTransportes;