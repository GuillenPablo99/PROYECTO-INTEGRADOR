import React, { useState, useEffect } from 'react';
import { 
  cotizacionesService, 
  clientesService, 
  destinosService, 
  transportesService,
  alojamientosService 
} from '../services/api';
import PasoTranporte from './Transporte';
import PasoAlojamiento from './Alojamiento';

const ModalCotizacion = ({ onClose, onCotizacionCreada }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [clientes, setClientes] = useState([]);
  const [destinos, setDestinos] = useState([]);
  const [viajes, setViajes] = useState([]);
  const [alojamientos, setAlojamientos] = useState([]);
  const [tiposHabitacion, setTiposHabitacion] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [cotizacionCreada, setCotizacionCreada] = useState(false);
  const [cotizacionId, setCotizacionId] = useState(null);

  const [formData, setFormData] = useState({
    cliente_id: '',
    tipo_viaje: 'vacaciones',
    fecha_validez: '',
    notas_cliente: '',
    
    transporte: {
      viaje_id: '',
      adultos: 1,
      ninos: 0,
      tercera_edad: 0
    },
    
    alojamiento: {
      alojamiento_id: '',
      tipo_habitacion_id: '',
      fecha_entrada: '',
      fecha_salida: '',
      habitaciones: 1,
      adultos: 1,
      ninos: 0
    },
    
    tours: []
  });

  const [calculos, setCalculos] = useState({
    subtotal: 0,
    impuestos: 0,
    total: 0
  });

  useEffect(() => {
    loadDatosIniciales();
  }, []);

  useEffect(() => {
    calcularTotales();
  }, [formData, viajes, tiposHabitacion]);

  const loadDatosIniciales = async () => {
    try {
      const [clientesRes, destinosRes, alojamientosRes] = await Promise.all([
        clientesService.getClientes(),
        destinosService.getDestinos(),
        alojamientosService.getAlojamientos()
      ]);
      
      setClientes(clientesRes.data);
      setDestinos(destinosRes.data);
      setAlojamientos(alojamientosRes.data);
    } catch (error) {
      console.error('Error cargando datos:', error);
      alert('Error al cargar datos iniciales');
    }
  };

  const loadViajes = async (filters = {}) => {
    try {
      const response = await transportesService.getViajes(filters);
      setViajes(response.data);
    } catch (error) {
      console.error('Error cargando viajes:', error);
    }
  };

  const loadTiposHabitacion = async (alojamientoId) => {
    try {
      const response = await alojamientosService.getTiposHabitacion(alojamientoId);
      setTiposHabitacion(response.data);
    } catch (error) {
      console.error('Error cargando tipos de habitación:', error);
      setTiposHabitacion([]);
    }
  };

  useEffect(() => {
    if (formData.alojamiento.alojamiento_id) {
      loadTiposHabitacion(formData.alojamiento.alojamiento_id);
    } else {
      setTiposHabitacion([]);
    }
  }, [formData.alojamiento.alojamiento_id]);

  const calcularTotales = () => {
    try {
      let subtotal = 0;

      const viajeSeleccionado = viajes.find(v => v.id == formData.transporte.viaje_id);
      if (viajeSeleccionado) {
        const costoTransporte = 
          (formData.transporte.adultos * viajeSeleccionado.precio_adulto) +
          (formData.transporte.ninos * viajeSeleccionado.precio_nino) +
          (formData.transporte.tercera_edad * viajeSeleccionado.precio_tercera_edad);
        subtotal += costoTransporte;
      }

      if (formData.alojamiento.tipo_habitacion_id && tiposHabitacion.length > 0) {
        const habitacionSeleccionada = tiposHabitacion.find(
          h => h.id == formData.alojamiento.tipo_habitacion_id
        );
        
        if (habitacionSeleccionada && formData.alojamiento.fecha_entrada && formData.alojamiento.fecha_salida) {
          const entrada = new Date(formData.alojamiento.fecha_entrada);
          const salida = new Date(formData.alojamiento.fecha_salida);
          const noches = Math.ceil((salida - entrada) / (1000 * 60 * 60 * 24));
          
          if (noches > 0) {
            const costoAlojamiento = noches * formData.alojamiento.habitaciones * habitacionSeleccionada.precio_noche;
            subtotal += costoAlojamiento;
          }
        }
      }

      const impuestos = subtotal * 0.16;
      const total = subtotal + impuestos;

      setCalculos({
        subtotal: Math.max(0, subtotal),
        impuestos: Math.max(0, impuestos),
        total: Math.max(0, total)
      });
    } catch (error) {
      console.error('Error en calcularTotales:', error);
      setCalculos({
        subtotal: 0,
        impuestos: 0,
        total: 0
      });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTransporteChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      transporte: {
        ...prev.transporte,
        [name]: parseInt(value) || value
      }
    }));
  };

  const handleAlojamientoChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      alojamiento: {
        ...prev.alojamiento,
        [name]: value
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (step === 4 && !showConfirmation) {
      setShowConfirmation(true);
      return;
    }

    setLoading(true);
    try {
      const cotizacionData = {
        cliente_id: parseInt(formData.cliente_id),
        empleado_id: 1,
        fecha_validez: formData.fecha_validez,
        tipo_viaje: formData.tipo_viaje,
        notas_cliente: formData.notas_cliente,
        subtotal: calculos.subtotal,
        impuestos: calculos.impuestos,
        total: calculos.total,
        transporte: formData.transporte,
        alojamiento: formData.alojamiento
      };

      const response = await cotizacionesService.createCotizacion(cotizacionData);
      setCotizacionId(response.data.id);
      setCotizacionCreada(true);
      
      if (onCotizacionCreada) {
        onCotizacionCreada(response.data);
      }
      
    } catch (error) {
      console.error('Error creando cotización:', error);
      alert('Error al crear cotización: ' + (error.response?.data?.error || 'Error del servidor'));
    } finally {
      setLoading(false);
      setShowConfirmation(false);
    }
  };

  const handleCerrar = () => {
    if (onCotizacionCreada) {
      onCotizacionCreada();
    } else {
      onClose();
    }
  };

  const resetForm = () => {
    setStep(1);
    setCotizacionCreada(false);
    setCotizacionId(null);
    setFormData({
      cliente_id: '',
      tipo_viaje: 'vacaciones',
      fecha_validez: '',
      notas_cliente: '',
      transporte: {
        viaje_id: '',
        adultos: 1,
        ninos: 0,
        tercera_edad: 0
      },
      alojamiento: {
        alojamiento_id: '',
        tipo_habitacion_id: '',
        fecha_entrada: '',
        fecha_salida: '',
        habitaciones: 1,
        adultos: 1,
        ninos: 0
      },
      tours: []
    });
  };

  const crearOtraCotizacion = () => {
    resetForm();
  };

  const nextStep = () => {
    if (step === 1 && (!formData.cliente_id || !formData.fecha_validez)) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }
    
    if (step === 2 && !formData.transporte.viaje_id) {
      alert('Por favor selecciona un transporte');
      return;
    }
    
    if (step === 3 && (!formData.alojamiento.alojamiento_id || !formData.alojamiento.tipo_habitacion_id)) {
      alert('Por favor completa la información de alojamiento');
      return;
    }
    
    setStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStep(prev => prev - 1);
    setShowConfirmation(false);
  };

  const confirmarCreacion = () => {
    setShowConfirmation(false);
    handleSubmit({ preventDefault: () => {} });
  };

  const cancelarCreacion = () => {
    setShowConfirmation(false);
  };

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-10 mx-auto p-5 border w-full max-w-4xl shadow-lg rounded-md bg-white max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex justify-between items-center mb-6 sticky top-0 bg-white py-2 border-b">
          <h3 className="text-xl font-bold text-gray-900">
            {cotizacionCreada ? '✅ Cotización Creada' : 
             showConfirmation ? 'Confirmar Cotización' : 'Nueva Cotización'}
          </h3>
          <button 
            onClick={handleCerrar} 
            className="text-gray-400 hover:text-gray-600"
            disabled={loading}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Pantalla de éxito después de crear */}
        {cotizacionCreada && (
          <div className="text-center py-8">
            <div className="text-green-500 text-6xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">¡Cotización Creada Exitosamente!</h3>
            <p className="text-gray-600 mb-6">
              La cotización #{cotizacionId} ha sido guardada en el sistema.
            </p>
            <div className="flex justify-center space-x-4">
              <button
                onClick={crearOtraCotizacion}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Crear Otra Cotización
              </button>
              <button
                onClick={handleCerrar}
                className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                Cerrar
              </button>
            </div>
          </div>
        )}

        {/* Modal de Confirmación */}
        {!cotizacionCreada && showConfirmation && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-bold mb-4">¿Crear Cotización?</h3>
              <p className="text-gray-600 mb-6">
                ¿Estás seguro de que quieres crear esta cotización?
              </p>
              <div className="flex justify-end space-x-3">
                <button
                  onClick={cancelarCreacion}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  onClick={confirmarCreacion}
                  className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
                  disabled={loading}
                >
                  {loading ? 'Creando...' : 'Sí, Crear'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Steps y Contenido Principal - Solo mostrar si no se ha creado la cotización */}
        {!cotizacionCreada && !showConfirmation && (
          <>
            <div className="mb-6">
              <div className="flex items-center justify-between">
                {[1, 2, 3, 4].map((stepNumber) => (
                  <div key={stepNumber} className="flex items-center">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                      step >= stepNumber ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                    }`}>
                      {stepNumber}
                    </div>
                    {stepNumber < 4 && (
                      <div className={`w-24 h-1 mx-2 ${
                        step > stepNumber ? 'bg-blue-600' : 'bg-gray-300'
                      }`} />
                    )}
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>Información</span>
                <span>Transporte</span>
                <span>Alojamiento</span>
                <span>Resumen</span>
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Paso 1: Información básica */}
              {step === 1 && (
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">Información de la Cotización</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Cliente *
                      </label>
                      <select
                        name="cliente_id"
                        value={formData.cliente_id}
                        onChange={handleInputChange}
                        className="input-field"
                        required
                      >
                        <option value="">Seleccionar cliente...</option>
                        {clientes.map(cliente => (
                          <option key={cliente.id} value={cliente.id}>
                            {cliente.nombre} {cliente.apellido_paterno} {cliente.apellido_materno}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tipo de Viaje
                      </label>
                      <select
                        name="tipo_viaje"
                        value={formData.tipo_viaje}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="vacaciones">Vacaciones</option>
                        <option value="negocios">Negocios</option>
                        <option value="luna_miel">Luna de Miel</option>
                        <option value="familiar">Familiar</option>
                        <option value="aventura">Aventura</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fecha de Validez *
                    </label>
                    <input
                      type="date"
                      name="fecha_validez"
                      value={formData.fecha_validez}
                      onChange={handleInputChange}
                      className="input-field"
                      required
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Notas Adicionales
                    </label>
                    <textarea
                      name="notas_cliente"
                      value={formData.notas_cliente}
                      onChange={handleInputChange}
                      rows="3"
                      className="input-field"
                      placeholder="Requisitos especiales, preferencias, etc."
                    />
                  </div>
                </div>
              )}

              {/* Paso 2: Transporte */}
              {step === 2 && (
                <PasoTranporte 
                  formData={formData}
                  onChange={(seccion, datos) => setFormData(prev => ({
                    ...prev,
                    [seccion]: datos
                  }))}
                />
              )}

              {/* Paso 3: Alojamiento */}
              {step === 3 && (
                <PasoAlojamiento 
                  formData={formData}
                  onChange={(seccion, datos) => setFormData(prev => ({
                    ...prev,
                    [seccion]: datos
                  }))}
                />
              )}

              {/* Paso 4: Resumen */}
              {step === 4 && (
                <div className="space-y-6">
                  <h4 className="text-lg font-semibold text-gray-900">Resumen de Cotización</h4>
                  
                  {/* Información del Cliente */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <h5 className="font-semibold mb-3">Información del Cliente</h5>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div><strong>Cliente:</strong> {clientes.find(c => c.id == formData.cliente_id)?.nombre || 'No seleccionado'}</div>
                      <div><strong>Tipo de Viaje:</strong> {formData.tipo_viaje}</div>
                      <div><strong>Fecha Validez:</strong> {formData.fecha_validez}</div>
                    </div>
                  </div>

                  {/* Transporte */}
                  {formData.transporte.viaje_id && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h5 className="font-semibold mb-3">Transporte</h5>
                      <div className="text-sm">
                        <div><strong>Pasajeros:</strong> {formData.transporte.adultos} adultos, {formData.transporte.ninos} niños, {formData.transporte.tercera_edad} tercera edad</div>
                      </div>
                    </div>
                  )}

                  {/* Alojamiento */}
                  {formData.alojamiento.alojamiento_id && (
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h5 className="font-semibold mb-3">Alojamiento</h5>
                      <div className="text-sm space-y-1">
                        <div><strong>Fechas:</strong> {formData.alojamiento.fecha_entrada} a {formData.alojamiento.fecha_salida}</div>
                        <div><strong>Habitaciones:</strong> {formData.alojamiento.habitaciones}</div>
                        <div><strong>Huéspedes:</strong> {formData.alojamiento.adultos} adultos, {formData.alojamiento.ninos} niños</div>
                      </div>
                    </div>
                  )}

                  {/* Costos */}
                  <div className="bg-yellow-50 p-4 rounded-lg">
                    <h5 className="font-semibold mb-3">Detalles del Costo</h5>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>${calculos.subtotal.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Impuestos (16%):</span>
                        <span>${calculos.impuestos.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-bold border-t pt-2">
                        <span>Total:</span>
                        <span>${calculos.total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {formData.notas_cliente && (
                    <div className="bg-purple-50 p-4 rounded-lg">
                      <h5 className="font-semibold mb-2">Notas Adicionales</h5>
                      <p className="text-sm">{formData.notas_cliente}</p>
                    </div>
                  )}
                </div>
              )}

              {/* Botones de navegación */}
              <div className="flex justify-between pt-6 border-t mt-6">
                <div>
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                      disabled={loading}
                    >
                      Anterior
                    </button>
                  )}
                </div>

                <div className="flex space-x-3">
                  <button
                    type="button"
                    onClick={handleCerrar}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                    disabled={loading}
                  >
                    Cancelar
                  </button>

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="btn-primary"
                      disabled={loading}
                    >
                      Siguiente
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="btn-primary"
                      disabled={loading}
                    >
                      {loading ? 'Creando...' : 'Crear Cotización'}
                    </button>
                  )}
                </div>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ModalCotizacion;