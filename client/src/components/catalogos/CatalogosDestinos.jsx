import React, { useState, useEffect } from 'react';
import { destinosService } from '../../services/api';

const CatalogosDestinos = () => {
  const [destinos, setDestinos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDestinos();
  }, []);

  const loadDestinos = async () => {
    try {
      setLoading(true);
      const response = await destinosService.getDestinos();
      setDestinos(response.data);
    } catch (error) {
      console.error('Error cargando destinos:', error);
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
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Gestión de Destinos</h2>
          <p className="text-gray-600">Administra destinos turísticos y sus características</p>
        </div>
        <button className="btn-primary">
          + Agregar Destino
        </button>
      </div>

      {/* Grid de destinos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {destinos.map(destino => (
          <div key={destino.id} className="border rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
            {/* Header con bandera del continente */}
            <div className={`p-4 text-white ${
              destino.continente === 'América' ? 'bg-green-600' :
              destino.continente === 'Europa' ? 'bg-blue-600' :
              destino.continente === 'Asia' ? 'bg-red-600' :
              destino.continente === 'África' ? 'bg-yellow-600' :
              'bg-purple-600'
            }`}>
              <div className="flex justify-between items-start">
                <h3 className="font-bold text-lg">{destino.nombre}</h3>
                <span className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">
                  {destino.continente}
                </span>
              </div>
              <p className="text-sm opacity-90">{destino.ciudad}, {destino.pais}</p>
            </div>

            {/* Información del destino */}
            <div className="p-4">
              <p className="text-sm text-gray-600 mb-4">{destino.descripcion}</p>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <span className="font-medium w-24">Clima:</span>
                  <span>{destino.clima}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium w-24">Mejor época:</span>
                  <span>{destino.mejor_epoca_visitar || 'Todo el año'}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium w-24">Moneda:</span>
                  <span>{destino.moneda_local}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium w-24">Idioma:</span>
                  <span>{destino.idioma_principal}</span>
                </div>
                {destino.requisitos_visa && (
                  <div className="flex items-start">
                    <span className="font-medium w-24">Requisitos:</span>
                    <span className="text-xs">{destino.requisitos_visa}</span>
                  </div>
                )}
              </div>

              {/* Acciones */}
              <div className="flex space-x-2 mt-4 pt-4 border-t">
                <button className="flex-1 bg-blue-100 text-blue-700 text-sm py-2 rounded hover:bg-blue-200 transition-colors">
                  ✏️ Editar
                </button>
                <button className="flex-1 bg-green-100 text-green-700 text-sm py-2 rounded hover:bg-green-200 transition-colors">
                  🏨 Alojamientos
                </button>
                <button className="flex-1 bg-red-100 text-red-700 text-sm py-2 rounded hover:bg-red-200 transition-colors">
                  🗑️ Desactivar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {destinos.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-6xl mb-4">🌎</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No hay destinos configurados</h3>
          <p className="text-gray-500 mb-4">Comienza agregando tu primer destino turístico</p>
          <button className="btn-primary">
            + Agregar Primer Destino
          </button>
        </div>
      )}
    </div>
  );
};

export default CatalogosDestinos;