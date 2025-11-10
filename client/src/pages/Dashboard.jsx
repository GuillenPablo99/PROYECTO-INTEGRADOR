import React, { useState, useEffect } from 'react';
import { clientesService, cotizacionesService } from '../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [estadisticas, setEstadisticas] = useState({
    totalClientes: 0,
    totalCotizaciones: 0,
    cotizacionesPendientes: 0,
    cotizacionesAprobadas: 0,
    ingresosTotales: 0
  });
  const [cotizacionesRecientes, setCotizacionesRecientes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [clientesRes, cotizacionesRes] = await Promise.all([
        clientesService.getClientes(),
        cotizacionesService.getCotizaciones()
      ]);

      const clientes = clientesRes.data;
      const cotizaciones = cotizacionesRes.data;

      // Calcular estadísticas
      const cotizacionesPendientes = cotizaciones.filter(c => c.estado === 'pendiente').length;
      const cotizacionesAprobadas = cotizaciones.filter(c => c.estado === 'aprobada').length;
      const ingresosTotales = cotizaciones.reduce((sum, c) => sum + (c.total || 0), 0);

      setEstadisticas({
        totalClientes: clientes.length,
        totalCotizaciones: cotizaciones.length,
        cotizacionesPendientes,
        cotizacionesAprobadas,
        ingresosTotales
      });

      // Últimas 5 cotizaciones
      setCotizacionesRecientes(cotizaciones.slice(0, 5));
    } catch (error) {
      console.error('Error cargando dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getEstadoBadge = (estado) => {
    const estados = {
      pendiente: 'bg-yellow-100 text-yellow-800',
      aprobada: 'bg-green-100 text-green-800',
      rechazada: 'bg-red-100 text-red-800',
      expirada: 'bg-gray-100 text-gray-800'
    };
    return estados[estado] || 'bg-gray-100 text-gray-800';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-MX');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Resumen general de la agencia de viajes</p>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {/* Total Clientes */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">👥</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Clientes</dt>
                  <dd className="text-lg font-semibold text-gray-900">{estadisticas.totalClientes}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/clientes" className="font-medium text-blue-600 hover:text-blue-900">
                Ver todos los clientes
              </Link>
            </div>
          </div>
        </div>

        {/* Total Cotizaciones */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">📊</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Total Cotizaciones</dt>
                  <dd className="text-lg font-semibold text-gray-900">{estadisticas.totalCotizaciones}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-gray-50 px-5 py-3">
            <div className="text-sm">
              <Link to="/cotizaciones" className="font-medium text-blue-600 hover:text-blue-900">
                Ver todas las cotizaciones
              </Link>
            </div>
          </div>
        </div>

        {/* Cotizaciones Pendientes */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">⏳</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Pendientes</dt>
                  <dd className="text-lg font-semibold text-gray-900">{estadisticas.cotizacionesPendientes}</dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-yellow-50 px-5 py-3">
            <div className="text-sm">
              <span className="font-medium text-yellow-700">
                {estadisticas.cotizacionesPendientes > 0 ? 'Requieren atención' : 'Al día'}
              </span>
            </div>
          </div>
        </div>

        {/* Ingresos Totales */}
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">💰</span>
                </div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Ingresos Totales</dt>
                  <dd className="text-lg font-semibold text-gray-900">
                    {formatCurrency(estadisticas.ingresosTotales)}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
          <div className="bg-purple-50 px-5 py-3">
            <div className="text-sm">
              <span className="font-medium text-purple-700">
                {estadisticas.cotizacionesAprobadas} cotizaciones aprobadas
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cotizaciones Recientes */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Cotizaciones Recientes</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {cotizacionesRecientes.length === 0 ? (
              <div className="px-6 py-8 text-center">
                <div className="text-gray-400 text-4xl mb-2">📋</div>
                <p className="text-gray-500">No hay cotizaciones recientes</p>
              </div>
            ) : (
              cotizacionesRecientes.map(cotizacion => (
                <div key={cotizacion.id} className="px-6 py-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="text-sm font-medium text-blue-600">
                          {cotizacion.codigo_cotizacion}
                        </h4>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getEstadoBadge(cotizacion.estado)}`}>
                          {cotizacion.estado}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {cotizacion.cliente_nombre} {cotizacion.cliente_apellido_paterno}
                      </p>
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <span>{formatDate(cotizacion.fecha_creacion)}</span>
                        <span className="mx-2">•</span>
                        <span className="font-semibold text-gray-700">
                          {formatCurrency(cotizacion.total)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
            <Link 
              to="/cotizaciones" 
              className="text-sm font-medium text-blue-600 hover:text-blue-900"
            >
              Ver todas las cotizaciones →
            </Link>
          </div>
        </div>

        {/* Acciones Rápidas y Resumen */}
        <div className="space-y-6">
          {/* Acciones Rápidas */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Acciones Rápidas</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 gap-4">
                <Link 
                  to="/cotizaciones" 
                  className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <span className="text-blue-600 text-lg">✈️</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-sm font-medium text-gray-900">Nueva Cotización</h4>
                    <p className="text-sm text-gray-500">Crear una nueva cotización de viaje</p>
                  </div>
                </Link>

                <Link 
                  to="/clientes" 
                  className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 text-lg">👥</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-sm font-medium text-gray-900">Agregar Cliente</h4>
                    <p className="text-sm text-gray-500">Registrar un nuevo cliente</p>
                  </div>
                </Link>

                <Link 
                  to="/catalogos" 
                  className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                    <span className="text-purple-600 text-lg">📁</span>
                  </div>
                  <div className="ml-4">
                    <h4 className="text-sm font-medium text-gray-900">Gestionar Catálogos</h4>
                    <p className="text-sm text-gray-500">Administrar transportes y alojamientos</p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Resumen de Estado */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Resumen del Sistema</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Cotizaciones Pendientes</span>
                    <span>{estadisticas.cotizacionesPendientes}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-yellow-500 h-2 rounded-full" 
                      style={{ 
                        width: `${(estadisticas.cotizacionesPendientes / Math.max(estadisticas.totalCotizaciones, 1)) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>Cotizaciones Aprobadas</span>
                    <span>{estadisticas.cotizacionesAprobadas}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full" 
                      style={{ 
                        width: `${(estadisticas.cotizacionesAprobadas / Math.max(estadisticas.totalCotizaciones, 1)) * 100}%` 
                      }}
                    ></div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <div className="text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Total de Clientes:</span>
                      <span className="font-semibold">{estadisticas.totalClientes}</span>
                    </div>
                    <div className="flex justify-between mt-1">
                      <span>Ingresos Totales:</span>
                      <span className="font-semibold text-green-600">
                        {formatCurrency(estadisticas.ingresosTotales)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;