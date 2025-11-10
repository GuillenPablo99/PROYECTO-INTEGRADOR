import React, { useState } from 'react';
import CatalogosTransportes from '../components/catalogos/CatalogosTransportes';
import CatalogosAlojamientos from '../components/catalogos/CatalogosAlojamientos';
import CatalogosDestinos from '../components/catalogos/CatalogosDestinos';

const Catalogos = () => {
  const [catalogoActivo, setCatalogoActivo] = useState('transportes');

  const catalogos = [
    { id: 'transportes', name: 'Transportes', icon: '✈️', description: 'Gestiona aerolíneas, rutas y precios' },
    { id: 'alojamientos', name: 'Alojamientos', icon: '🏨', description: 'Gestiona hoteles y tipos de habitación' },
    { id: 'destinos', name: 'Destinos', icon: '🌎', description: 'Gestiona destinos turísticos' },
  ];

  const renderCatalogo = () => {
    switch (catalogoActivo) {
      case 'transportes':
        return <CatalogosTransportes />;
      case 'alojamientos':
        return <CatalogosAlojamientos />;
      case 'destinos':
        return <CatalogosDestinos />;
      default:
        return <CatalogosTransportes />;
    }
  };

  return (
    <div className="px-4 py-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Catálogos</h1>
        <p className="text-gray-600">Gestiona los datos del sistema</p>
      </div>

      {/* Navegación entre catálogos */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {catalogos.map((catalogo) => (
              <button
                key={catalogo.id}
                onClick={() => setCatalogoActivo(catalogo.id)}
                className={`${
                  catalogoActivo === catalogo.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
              >
                <span className="text-lg">{catalogo.icon}</span>
                <span>{catalogo.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Contenido del catálogo activo */}
      <div className="bg-white rounded-lg shadow">
        {renderCatalogo()}
      </div>
    </div>
  );
};

export default Catalogos;