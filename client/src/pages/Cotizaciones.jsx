import React, { useState, useEffect } from 'react';
import { cotizacionesService } from '../services/api';
import ModalCotizacion from '../components/ModalCotizacion';
import ModalVerCotizacion from '../components/ModalVerCotizacion'; // Necesitarás crear este componente

const Cotizaciones = () => {
  const [cotizaciones, setCotizaciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showVerCotizacion, setShowVerCotizacion] = useState(false);
  const [cotizacionSeleccionada, setCotizacionSeleccionada] = useState(null);

  useEffect(() => {
    loadCotizaciones();
  }, []);

  // En el useEffect que carga las cotizaciones, asegúrate de incluir todos los datos relacionados
const loadCotizaciones = async () => {
  try {
    setLoading(true);
    const response = await cotizacionesService.getCotizaciones();
    // Asegúrate de que el endpoint devuelva los datos relacionados
    setCotizaciones(response.data);
  } catch (error) {
    console.error('Error cargando cotizaciones:', error);
    alert('Error al cargar cotizaciones');
  } finally {
    setLoading(false);
  }
};

  const handleNewCotizacion = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    loadCotizaciones(); // Recargar la lista después de crear una cotización
  };

  const handleCotizacionCreada = (nuevaCotizacion) => {
    setShowModal(false);
    loadCotizaciones(); // Recargar la lista
  };

  const handleVerCotizacion = (cotizacion) => {
    setCotizacionSeleccionada(cotizacion);
    setShowVerCotizacion(true);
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
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Cotizaciones</h1>
          <p className="text-gray-600">Gestiona las cotizaciones de viajes</p>
        </div>
        <button 
          onClick={handleNewCotizacion}
          className="btn-primary"
        >
          + Nueva Cotización
        </button>
      </div>

      {/* Lista de cotizaciones */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        {cotizaciones.length === 0 ? (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No hay cotizaciones</h3>
            <p className="mt-1 text-sm text-gray-500">
              Comienza creando tu primera cotización.
            </p>
            <div className="mt-6">
              <button
                onClick={handleNewCotizacion}
                className="btn-primary"
              >
                + Nueva Cotización
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Código
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Cliente
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Fecha
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estado
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Válida hasta
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Acciones
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {cotizaciones.map((cotizacion) => (
                  <tr key={cotizacion.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-blue-600">
                        {cotizacion.codigo_cotizacion}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {cotizacion.cliente_nombre} {cotizacion.cliente_apellido_paterno}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(cotizacion.fecha_creacion)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      ${cotizacion.total?.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getEstadoBadge(cotizacion.estado)}`}>
                        {cotizacion.estado}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatDate(cotizacion.fecha_validez)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleVerCotizacion(cotizacion)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        Ver Cotización
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal para nueva cotización */}
      {showModal && (
        <ModalCotizacion 
          onClose={handleCloseModal}
          onCotizacionCreada={handleCotizacionCreada}
        />
      )}

      {/* Modal para ver cotización */}
      {showVerCotizacion && cotizacionSeleccionada && (
        <ModalVerCotizacion
          cotizacion={cotizacionSeleccionada}
          onClose={() => setShowVerCotizacion(false)}
        />
      )}
    </div>
  );
};

export default Cotizaciones;