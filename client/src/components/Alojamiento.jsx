import React, { useState, useEffect } from 'react';
import { alojamientosService, destinosService } from '../services/api';

const PasoAlojamiento = ({ formData, onChange }) => {
  const [destinos, setDestinos] = useState([]);
  const [alojamientos, setAlojamientos] = useState([]);
  const [tiposHabitacion, setTiposHabitacion] = useState([]);
  const [filtros, setFiltros] = useState({
    destino_id: ''
  });

  // Alias seguro con valores por defecto
  const aloj = {
    destino_id: '',
    fecha_entrada: '',
    fecha_salida: '',
    alojamiento_id: '',
    tipo_habitacion_id: '',
    habitaciones: 1,
    adultos: 1,
    ninos: 0,
    ...(formData?.alojamiento || {})
  };

  useEffect(() => {
    loadDestinos();
  }, []);

  useEffect(() => {
    if (filtros.destino_id) {
      loadAlojamientos();
    } else {
      setAlojamientos([]);
    }
  }, [filtros.destino_id]);

  useEffect(() => {
    if (aloj.alojamiento_id) {
      loadTiposHabitacion(aloj.alojamiento_id);
    } else {
      setTiposHabitacion([]);
    }
  }, [aloj.alojamiento_id]);

  const loadDestinos = async () => {
    try {
      const response = await destinosService.getDestinos();
      setDestinos(response.data || []);
    } catch (error) {
      console.error('Error cargando destinos:', error);
    }
  };

  const loadAlojamientos = async () => {
    try {
      const response = await alojamientosService.getAlojamientos();
      const data = response.data || [];
      const alojamientosFiltrados = data.filter(
        (al) => Number(al.destino_id) === Number(filtros.destino_id)
      );
      setAlojamientos(alojamientosFiltrados);
    } catch (error) {
      console.error('Error cargando alojamientos:', error);
    }
  };

  const loadTiposHabitacion = async (alojamientoId) => {
    try {
      const response = await alojamientosService.getTiposHabitacion(alojamientoId);
      setTiposHabitacion(response.data || []);
    } catch (error) {
      console.error('Error cargando tipos de habitación:', error);
    }
  };

  // Cambia select de destino y sincroniza con formData, reseteando selección dependiente
  const handleFiltroChange = (e) => {
    const { name, value } = e.target;

    if (name === 'destino_id') {
      setFiltros((prev) => ({ ...prev, destino_id: value }));
      onChange('alojamiento', {
        ...aloj,
        destino_id: value,
        alojamiento_id: '',
        tipo_habitacion_id: ''
      });
    }
  };

  // Escribe cualquier cambio de inputs de reserva en formData
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    onChange('alojamiento', { ...aloj, [name]: value });
  };

  // Selección de hotel
  const handleSelectAlojamiento = (alojamientoId) => {
    onChange('alojamiento', {
      ...aloj,
      alojamiento_id: alojamientoId,
      tipo_habitacion_id: '' // reset al cambiar de hotel
    });
  };

  // Selección de tipo de habitación
  const handleSelectHabitacion = (habitacionId) => {
    onChange('alojamiento', { ...aloj, tipo_habitacion_id: habitacionId });
  };

  const calcularNoches = () => {
    if (!aloj.fecha_entrada || !aloj.fecha_salida) return 0;
    const entrada = new Date(aloj.fecha_entrada);
    const salida = new Date(aloj.fecha_salida);
    if (isNaN(entrada) || isNaN(salida) || salida <= entrada) return 0;
    const diff = salida - entrada;
    return Math.round(diff / (1000 * 60 * 60 * 24));
  };

  const habitacionSeleccionada = tiposHabitacion.find(
    (h) => Number(h.id) === Number(aloj.tipo_habitacion_id)
  );

  const noches = calcularNoches();
  const precioNoche = habitacionSeleccionada?.precio_noche || 0;
  const habitacionesCant = Number(aloj.habitaciones) || 0;
  const costoTotalAlojamiento = noches * habitacionesCant * precioNoche;

  const todayISO = new Date().toISOString().split('T')[0];

  return (
    <div className="space-y-6">
      <h4 className="text-lg font-semibold text-gray-900">Alojamiento</h4>

      {/* Filtros de búsqueda */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Destino *
          </label>
          <select
            name="destino_id"
            value={filtros.destino_id}
            onChange={handleFiltroChange}
            className="input-field"
            required
          >
            <option value="">Seleccionar destino...</option>
            {destinos.map((destino) => (
              <option key={destino.id} value={destino.id}>
                {destino.nombre}, {destino.pais}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fecha de Entrada *
          </label>
          <input
            type="date"
            name="fecha_entrada"
            value={aloj.fecha_entrada}
            onChange={handleInputChange}
            className="input-field"
            min={todayISO}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Fecha de Salida *
          </label>
          <input
            type="date"
            name="fecha_salida"
            value={aloj.fecha_salida}
            onChange={handleInputChange}
            className="input-field"
            min={aloj.fecha_entrada || todayISO}
            required
          />
        </div>
      </div>

      {/* Selección de alojamiento */}
      {alojamientos.length > 0 && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Seleccionar Alojamiento
          </label>
          <div className="space-y-4">
            {alojamientos.map((alojamiento) => {
              const seleccionado =
                aloj.alojamiento_id &&
                Number(aloj.alojamiento_id) === Number(alojamiento.id);

              return (
                <div
                  key={alojamiento.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    seleccionado
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                  onClick={() => handleSelectAlojamiento(alojamiento.id)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h5 className="font-semibold text-gray-900">
                          {alojamiento.nombre}
                        </h5>
                        {Number(alojamiento.categoria_estrellas) > 0 && (
                          <span className="text-yellow-500 text-sm">
                            {'★'.repeat(Number(alojamiento.categoria_estrellas))}
                          </span>
                        )}
                        {alojamiento.tipo_alojamiento && (
                          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                            {alojamiento.tipo_alojamiento}
                          </span>
                        )}
                      </div>

                      {alojamiento.descripcion && (
                        <p className="text-sm text-gray-600 mb-2">
                          {alojamiento.descripcion}
                        </p>
                      )}

                      <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                        {alojamiento.direccion && (
                          <div>
                            <strong>Ubicación:</strong> {alojamiento.direccion}
                          </div>
                        )}
                        {(alojamiento.check_in || alojamiento.check_out) && (
                          <div>
                            <strong>Check-in:</strong> {alojamiento.check_in || '-'} |{' '}
                            <strong>Check-out:</strong> {alojamiento.check_out || '-'}
                          </div>
                        )}
                      </div>

                      {alojamiento.servicios && (
                        <div className="mt-2">
                          <span className="text-sm text-gray-600">
                            <strong>Servicios:</strong> {alojamiento.servicios}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Selección de tipo de habitación */}
      {tiposHabitacion.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h5 className="font-semibold text-blue-900 mb-3">
            Seleccionar Tipo de Habitación
          </h5>
          <div className="space-y-3">
            {tiposHabitacion.map((habitacion) => {
              const seleccionado =
                aloj.tipo_habitacion_id &&
                Number(aloj.tipo_habitacion_id) === Number(habitacion.id);

              return (
                <div
                  key={habitacion.id}
                  className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                    seleccionado
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-200 hover:border-green-300'
                  }`}
                  onClick={() => handleSelectHabitacion(habitacion.id)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h6 className="font-semibold text-gray-900">{habitacion.nombre}</h6>
                      {habitacion.descripcion && (
                        <p className="text-sm text-gray-600 mt-1">
                          {habitacion.descripcion}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                        <span>
                          👥 Capacidad: {habitacion.capacidad_adultos} adultos,{' '}
                          {habitacion.capacidad_ninos} niños
                        </span>
                        <span>🏨 Disponibles: {habitacion.cantidad_disponible}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-green-600">
                        ${habitacion.precio_noche}
                      </div>
                      <div className="text-sm text-gray-500">por noche</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Configuración de reserva */}
      {habitacionSeleccionada && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h5 className="font-semibold text-green-900 mb-3">Configurar Reserva</h5>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Habitaciones
              </label>
              <input
                type="number"
                name="habitaciones"
                value={aloj.habitaciones}
                onChange={handleInputChange}
                min="1"
                max={habitacionSeleccionada.cantidad_disponible}
                className="input-field"
              />
              <p className="text-xs text-gray-500 mt-1">
                Máximo {habitacionSeleccionada.cantidad_disponible} disponibles
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Huéspedes por Habitación
              </label>
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-xs text-gray-600 mb-1">Adultos</label>
                  <input
                    type="number"
                    name="adultos"
                    value={aloj.adultos}
                    onChange={handleInputChange}
                    min="1"
                    max={habitacionSeleccionada.capacidad_adultos}
                    className="input-field text-sm"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs text-gray-600 mb-1">Niños</label>
                  <input
                    type="number"
                    name="ninos"
                    value={aloj.ninos}
                    onChange={handleInputChange}
                    min="0"
                    max={habitacionSeleccionada.capacidad_ninos}
                    className="input-field text-sm"
                  />
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Capacidad: {habitacionSeleccionada.capacidad_adultos} adultos,{' '}
                {habitacionSeleccionada.capacidad_ninos} niños
              </p>
            </div>
          </div>

          {/* Resumen de costo de alojamiento */}
          {noches > 0 && (
            <div className="mt-4 p-3 bg-white rounded border">
              <h6 className="font-semibold text-gray-900 mb-2">Resumen de Alojamiento</h6>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span>
                    {habitacionSeleccionada.nombre} × {aloj.habitaciones} hab.
                  </span>
                  <span>${precioNoche} × {noches} noches</span>
                </div>
                <div className="flex justify-between font-semibold border-t pt-2">
                  <span>Total Alojamiento:</span>
                  <span>${costoTotalAlojamiento}.00 MXN</span>
                </div>
                <div className="text-xs text-gray-500">
                  Check-in: {aloj.fecha_entrada || '-'} | Check-out: {aloj.fecha_salida || '-'}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Mensaje cuando no hay alojamientos */}
      {filtros.destino_id && alojamientos.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No hay alojamientos disponibles para este destino
        </div>
      )}
    </div>
  );
};

export default PasoAlojamiento;
