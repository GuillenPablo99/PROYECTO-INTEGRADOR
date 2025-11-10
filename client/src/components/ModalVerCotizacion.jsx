import React, { useState, useEffect } from 'react';

const ModalVerCotizacion = ({ cotizacion, onClose }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log('Datos de cotización recibidos:', cotizacion);
  }, [cotizacion]);

  const calcularNoches = (fechaEntrada, fechaSalida) => {
    if (!fechaEntrada || !fechaSalida) return 0;
    try {
      const entrada = new Date(fechaEntrada);
      const salida = new Date(fechaSalida);
      const diferencia = salida - entrada;
      return Math.ceil(diferencia / (1000 * 60 * 60 * 24));
    } catch (error) {
      return 0;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'No especificado';
    try {
      return new Date(dateString).toLocaleDateString('es-MX', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
    } catch (error) {
      return 'Fecha inválida';
    }
  };

  // Función para formatear moneda
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN',
      minimumFractionDigits: 2
    }).format(amount || 0);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
        <div className="relative top-10 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white">
          <div className="flex justify-center items-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-10 mx-auto p-5 border w-full max-w-5xl shadow-lg rounded-md bg-white max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">
              Cotización {cotizacion.codigo_cotizacion || `#${cotizacion.id}`}
            </h3>
            <p className="text-gray-600">Detalles completos del viaje</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-6">
          {/* Información General */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-4">📋 Información General</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Cliente</label>
                <p className="mt-1 text-sm text-gray-900">
                  {cotizacion.cliente_nombre || 'No especificado'}
                </p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Tipo de Viaje</label>
                <p className="mt-1 text-sm text-gray-900 capitalize">{cotizacion.tipo_viaje || 'No especificado'}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Estado</label>
                <span className={`mt-1 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  cotizacion.estado === 'aprobada' ? 'bg-green-100 text-green-800' :
                  cotizacion.estado === 'pendiente' ? 'bg-yellow-100 text-yellow-800' :
                  cotizacion.estado === 'rechazada' ? 'bg-red-100 text-red-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {cotizacion.estado || 'pendiente'}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Fecha de Creación</label>
                <p className="mt-1 text-sm text-gray-900">{formatDate(cotizacion.fecha_creacion)}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Válida hasta</label>
                <p className="mt-1 text-sm text-gray-900">{formatDate(cotizacion.fecha_validez)}</p>
              </div>
            </div>
          </div>

          {/* Información de Transporte */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-green-900 mb-4">✈️ Información de Transporte</h4>
            
            {cotizacion.transporte ? (
              <div className="space-y-4">
                {/* Detalles del viaje */}
                {(cotizacion.transporte.origen || cotizacion.transporte.destino) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cotizacion.transporte.origen && (
                      <div>
                        <label className="block text-sm font-medium text-green-700">Origen</label>
                        <p className="mt-1 text-sm text-green-900">{cotizacion.transporte.origen}</p>
                      </div>
                    )}
                    {cotizacion.transporte.destino && (
                      <div>
                        <label className="block text-sm font-medium text-green-700">Destino</label>
                        <p className="mt-1 text-sm text-green-900">{cotizacion.transporte.destino}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Fechas de transporte */}
                {(cotizacion.transporte.fecha_salida || cotizacion.transporte.fecha_regreso) && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {cotizacion.transporte.fecha_salida && (
                      <div>
                        <label className="block text-sm font-medium text-green-700">Fecha de Salida</label>
                        <p className="mt-1 text-sm text-green-900">{formatDate(cotizacion.transporte.fecha_salida)}</p>
                      </div>
                    )}
                    {cotizacion.transporte.fecha_regreso && (
                      <div>
                        <label className="block text-sm font-medium text-green-700">Fecha de Regreso</label>
                        <p className="mt-1 text-sm text-green-900">{formatDate(cotizacion.transporte.fecha_regreso)}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Pasajeros */}
                <div className="pt-4 border-t border-green-200">
                  <h5 className="font-semibold text-green-800 mb-3">👥 Detalle de Pasajeros</h5>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{cotizacion.transporte.adultos || 0}</div>
                      <div className="text-sm text-green-700">Adultos</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{cotizacion.transporte.ninos || 0}</div>
                      <div className="text-sm text-green-700">Niños</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{cotizacion.transporte.tercera_edad || 0}</div>
                      <div className="text-sm text-green-700">Tercera Edad</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {(cotizacion.transporte.adultos || 0) + (cotizacion.transporte.ninos || 0) + (cotizacion.transporte.tercera_edad || 0)}
                      </div>
                      <div className="text-sm text-green-700">Total Pasajeros</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-green-700 text-center py-4">No hay información de transporte disponible</p>
            )}
          </div>

          {/* Información de Alojamiento */}
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-purple-900 mb-4">🏨 Información de Alojamiento</h4>
            
            {cotizacion.alojamiento ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Información del hotel */}
                <div>
                  <h5 className="font-semibold text-purple-800 mb-3">Información del Hotel</h5>
                  <div className="space-y-2 text-sm text-purple-700">
                    {cotizacion.alojamiento.nombre && (
                      <div><strong>Nombre:</strong> {cotizacion.alojamiento.nombre}</div>
                    )}
                    {cotizacion.alojamiento.direccion && (
                      <div><strong>Dirección:</strong> {cotizacion.alojamiento.direccion}</div>
                    )}
                    {cotizacion.alojamiento.telefono && (
                      <div><strong>Teléfono:</strong> {cotizacion.alojamiento.telefono}</div>
                    )}
                  </div>
                </div>
                
                {/* Detalles de la reserva */}
                <div>
                  <h5 className="font-semibold text-purple-800 mb-3">🛏️ Detalles de la Reserva</h5>
                  <div className="space-y-2 text-sm text-purple-700">
                    {(cotizacion.alojamiento.fecha_entrada || cotizacion.alojamiento.fecha_salida) && (
                      <div className="flex justify-between">
                        <span>Fechas:</span>
                        <span className="font-semibold">
                          {formatDate(cotizacion.alojamiento.fecha_entrada)} → {formatDate(cotizacion.alojamiento.fecha_salida)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span>Noches:</span>
                      <span className="font-semibold">
                        {calcularNoches(cotizacion.alojamiento.fecha_entrada, cotizacion.alojamiento.fecha_salida)} noches
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Habitaciones:</span>
                      <span className="font-semibold">{cotizacion.alojamiento.habitaciones || 1}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Huéspedes:</span>
                      <span className="font-semibold">
                        {cotizacion.alojamiento.adultos || 0} adultos, {cotizacion.alojamiento.ninos || 0} niños
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-purple-700 text-center py-4">No hay información de alojamiento disponible</p>
            )}
          </div>

          {/* Información de Destino */}
          {(cotizacion.destino_nombre || cotizacion.destino_id) && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-blue-900 mb-4">📍 Destino del Viaje</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cotizacion.destino_nombre && (
                  <div>
                    <label className="block text-sm font-medium text-blue-700">Destino</label>
                    <p className="mt-1 text-sm text-blue-900 font-semibold">{cotizacion.destino_nombre}</p>
                  </div>
                )}
                {cotizacion.destino_pais && (
                  <div>
                    <label className="block text-sm font-medium text-blue-700">País</label>
                    <p className="mt-1 text-sm text-blue-900">{cotizacion.destino_pais}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Costos y Pagos */}
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-orange-900 mb-4">💰 Resumen de Costos</h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2">
                <span className="text-orange-700">Subtotal:</span>
                <span className="text-lg font-semibold text-orange-900">
                  {formatCurrency(cotizacion.subtotal)}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-t border-orange-200">
                <span className="text-orange-700">Impuestos (16%):</span>
                <span className="text-lg font-semibold text-orange-900">
                  {formatCurrency(cotizacion.impuestos)}
                </span>
              </div>
              <div className="flex justify-between items-center py-2 border-t-2 border-orange-300">
                <span className="text-xl font-bold text-orange-900">TOTAL:</span>
                <span className="text-2xl font-bold text-orange-900">
                  {formatCurrency(cotizacion.total)}
                </span>
              </div>
            </div>
          </div>

          {/* Notas Adicionales */}
          {cotizacion.notas_cliente && (
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <h4 className="text-lg font-semibold text-gray-900 mb-3">📝 Notas Adicionales</h4>
              <p className="text-gray-700 whitespace-pre-wrap">{cotizacion.notas_cliente}</p>
            </div>
          )}

          {/* Debug: Mostrar todos los datos disponibles */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <h4 className="text-lg font-semibold text-red-900 mb-3">🔍 Datos Recibidos (Debug)</h4>
            <pre className="text-xs text-red-700 overflow-auto max-h-40">
              {JSON.stringify(cotizacion, null, 2)}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 mt-8 pt-6 border-t">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 font-medium"
          >
            Cerrar
          </button>
          <button
            onClick={() => window.print()}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            📄 Imprimir Cotización
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalVerCotizacion;