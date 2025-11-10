import React, { useState, useEffect } from 'react';
import { transportesService } from '../services/api';

const PasoTranporte = ({ formData, onChange }) => {
  const [tiposTransporte, setTiposTransporte] = useState([]);
  const [lineasTransporte, setLineasTransporte] = useState([]);
  const [viajes, setViajes] = useState([]);
  const [filtros, setFiltros] = useState({
    tipo_transporte: '',
    origen: '',
    destino: ''
  });

  useEffect(() => {
    loadDatosTransporte();
  }, []);

  useEffect(() => {
    if (filtros.origen || filtros.destino || filtros.tipo_transporte) {
      loadViajes();
    }
  }, [filtros]);

  const loadDatosTransporte = async () => {
    try {
      const [tiposRes, lineasRes] = await Promise.all([
        transportesService.getTiposTransporte(),
        transportesService.getLineasTransporte()
      ]);
      setTiposTransporte(tiposRes.data);
      setLineasTransporte(lineasRes.data);
    } catch (error) {
      console.error('Error cargando datos de transporte:', error);
    }
  };

  const loadViajes = async () => {
    try {
      const response = await transportesService.getViajes(filtros);
      setViajes(response.data);
    } catch (error) {
      console.error('Error cargando viajes:', error);
    }
  };

  const handleFiltroChange = (e) => {
    const { name, value } = e.target;
    setFiltros(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTransporteChange = (e) => {
    const { name, value } = e.target;
    onChange('transporte', {
      ...formData.transporte,
      [name]: parseInt(value) || value
    });
  };

  const viajeSeleccionado = viajes.find(v => v.id == formData.transporte.viaje_id);

  return (
    <div className="space-y-6">
      <h4 className="text-lg font-semibold text-gray-900">Transporte</h4>
      
      {/* Filtros de búsqueda */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tipo de Transporte
          </label>
          <select
            name="tipo_transporte"
            value={filtros.tipo_transporte}
            onChange={handleFiltroChange}
            className="input-field"
          >
            <option value="">Todos los tipos</option>
            {tiposTransporte.map(tipo => (
              <option key={tipo.id} value={tipo.nombre}>
                {tipo.nombre}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Origen
          </label>
          <input
            type="text"
            name="origen"
            value={filtros.origen}
            onChange={handleFiltroChange}
            className="input-field"
            placeholder="Ej: Aeropuerto de la Ciudad de México"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Destino
          </label>
          <input
            type="text"
            name="destino"
            value={filtros.destino}
            onChange={handleFiltroChange}
            className="input-field"
            placeholder="Ej: Aeropuerto de Cancún"
          />
        </div>
      </div>

      {/* Resultados de búsqueda */}
      {viajes.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Seleccionar Viaje Disponible
          </label>
          <div className="space-y-3 max-h-60 overflow-y-auto">
            {viajes.map(viaje => (
              <div
                key={viaje.id}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  formData.transporte.viaje_id == viaje.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-blue-300'
                }`}
                onClick={() => handleTransporteChange({
                  target: { name: 'viaje_id', value: viaje.id }
                })}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="font-semibold text-gray-900">{viaje.linea_nombre}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {viaje.tipo_transporte}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                      <div>
                        <strong>Salida:</strong> {new Date(viaje.fecha_salida).toLocaleString('es-MX')}
                      </div>
                      <div>
                        <strong>Llegada:</strong> {new Date(viaje.fecha_llegada).toLocaleString('es-MX')}
                      </div>
                      <div>
                        <strong>Origen:</strong> {viaje.origen}
                      </div>
                      <div>
                        <strong>Destino:</strong> {viaje.destino}
                      </div>
                    </div>

                    <div className="mt-2 text-sm">
                      <span className="text-gray-600">Equipaje: {viaje.equipaje_permitido}</span>
                      {viaje.escalas > 0 && (
                        <span className="ml-3 text-orange-600">• {viaje.escalas} escala(s)</span>
                      )}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-bold text-blue-600">
                      ${viaje.precio_adulto}
                    </div>
                    <div className="text-sm text-gray-500">por adulto</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {viaje.asientos_disponibles} asientos
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Selección de pasajeros */}
      {viajeSeleccionado && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h5 className="font-semibold text-blue-900 mb-3">Configurar Pasajeros</h5>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Adultos
                <span className="text-blue-600 ml-1">(${viajeSeleccionado.precio_adulto})</span>
              </label>
              <input
                type="number"
                name="adultos"
                value={formData.transporte.adultos}
                onChange={handleTransporteChange}
                min="1"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Niños
                <span className="text-green-600 ml-1">(${viajeSeleccionado.precio_nino})</span>
              </label>
              <input
                type="number"
                name="ninos"
                value={formData.transporte.ninos}
                onChange={handleTransporteChange}
                min="0"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                3ra Edad
                <span className="text-purple-600 ml-1">(${viajeSeleccionado.precio_tercera_edad})</span>
              </label>
              <input
                type="number"
                name="tercera_edad"
                value={formData.transporte.tercera_edad}
                onChange={handleTransporteChange}
                min="0"
                className="input-field"
              />
            </div>
          </div>

          {/* Resumen de costo de transporte */}
          <div className="mt-3 p-3 bg-white rounded border">
            <div className="flex justify-between text-sm">
              <span>Total Transporte:</span>
              <span className="font-semibold">
                ${
                  (formData.transporte.adultos * viajeSeleccionado.precio_adulto) +
                  (formData.transporte.ninos * viajeSeleccionado.precio_nino) +
                  (formData.transporte.tercera_edad * viajeSeleccionado.precio_tercera_edad)
                }.00 MXN
              </span>
            </div>
          </div>
        </div>
      )}

      {filtros.origen && filtros.destino && viajes.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No se encontraron viajes para la ruta seleccionada
        </div>
      )}
    </div>
  );
};

export default PasoTranporte;