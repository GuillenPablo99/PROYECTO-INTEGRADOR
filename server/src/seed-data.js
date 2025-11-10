import pool from './config/database.js';

async function seedDatabase() {
  try {
    console.log('🌱 Iniciando población de datos...');

    // 1. Tipos de transporte
    await pool.query(`
      INSERT INTO tipos_transporte (nombre, descripcion) VALUES
      ('Avión', 'Transporte aéreo comercial'),
      ('Autobús', 'Transporte terrestre de lujo'),
      ('Tren', 'Transporte ferroviario')
      ON CONFLICT DO NOTHING;
    `);

    // 2. Aerolíneas/Líneas de transporte
    await pool.query(`
      INSERT INTO lineas_transporte (nombre, tipo_transporte_id, pais_origen, clase) VALUES
      ('Aeroméxico', 1, 'México', 'ejecutiva'),
      ('Volaris', 1, 'México', 'economica'),
      ('American Airlines', 1, 'Estados Unidos', 'ejecutiva'),
      ('ETN', 2, 'México', 'luxury'),
      ('Primera Plus', 2, 'México', 'ejecutiva'),
      ('Amtrak', 3, 'Estados Unidos', 'ejecutiva')
      ON CONFLICT DO NOTHING;
    `);

    // 3. Vuelos/Transportes realistas
    await pool.query(`
      INSERT INTO viajes_transporte (
        linea_transporte_id, tipo_viaje, origen, destino, fecha_salida, fecha_llegada,
        duracion_minutos, asientos_totales, asientos_disponibles, precio_adulto, precio_nino, precio_tercera_edad,
        equipaje_permitido, escalas
      ) VALUES
      -- Vuelos México → Cancún
      (1, 'sencillo', 'Aeropuerto Internacional de la Ciudad de México (MEX)', 'Aeropuerto Internacional de Cancún (CUN)', 
       '2024-01-15 08:00:00', '2024-01-15 10:30:00', 150, 180, 45, 2500, 1800, 2000, '1 maleta 25kg + equipaje de mano', 0),
      
      (2, 'sencillo', 'Aeropuerto Internacional de la Ciudad de México (MEX)', 'Aeropuerto Internacional de Cancún (CUN)',
       '2024-01-15 14:20:00', '2024-01-15 16:50:00', 150, 162, 28, 1800, 1300, 1500, '1 maleta 20kg + equipaje de mano', 0),
      
      -- Vuelos México → París
      (3, 'sencillo', 'Aeropuerto Internacional de la Ciudad de México (MEX)', 'Aeropuerto Charles de Gaulle (CDG)',
       '2024-01-20 22:15:00', '2024-01-21 16:30:00', 735, 240, 12, 15000, 11000, 13000, '2 maletas 23kg + equipaje de mano', 1),
      
      -- Autobuses CDMX → Guadalajara
      (4, 'sencillo', 'Terminal de Autobuses del Norte', 'Central Camionera de Guadalajara',
       '2024-01-16 21:00:00', '2024-01-17 06:30:00', 570, 40, 15, 800, 600, 700, '1 maleta 25kg + equipaje personal', 0),
      
      (5, 'sencillo', 'Terminal de Autobuses del Poniente', 'Central Camionera de Guadalajara',
       '2024-01-16 23:30:00', '2024-01-17 08:00:00', 510, 36, 8, 650, 500, 580, '1 maleta 20kg + equipaje personal', 0)
      ON CONFLICT DO NOTHING;
    `);

    // 4. Destinos
    await pool.query(`
      INSERT INTO destinos (nombre, pais, ciudad, continente, descripcion, clima, moneda_local, idioma_principal) VALUES
      ('Cancún', 'México', 'Cancún', 'América', 'Paraíso tropical con playas de arena blanca y aguas turquesas', 'Tropical', 'Peso Mexicano', 'Español'),
      ('París', 'Francia', 'París', 'Europa', 'La ciudad del amor, famosa por la Torre Eiffel y su rica cultura', 'Templado', 'Euro', 'Francés'),
      ('Nueva York', 'Estados Unidos', 'Nueva York', 'América', 'La ciudad que nunca duerme, llena de rascacielos y cultura', 'Continental', 'Dólar USD', 'Inglés'),
      ('Tokio', 'Japón', 'Tokio', 'Asia', 'Metrópolis futurista que combina tradición y tecnología', 'Subtropical', 'Yen Japonés', 'Japonés'),
      ('Los Cabos', 'México', 'Cabo San Lucas', 'América', 'Destino de lujo con playas espectaculares y golf mundial', 'Desértico', 'Peso Mexicano', 'Español')
      ON CONFLICT DO NOTHING;
    `);

    // 5. Tipos de alojamiento
    await pool.query(`
      INSERT INTO tipos_alojamiento (nombre, descripcion) VALUES
      ('Hotel', 'Establecimiento hotelero con servicios completos'),
      ('Resort', 'Complejo turístico todo incluido'),
      ('Departamento', 'Apartamento completo con cocina'),
      ('Villa', 'Casa privada con alberca y amenities'),
      ('Hostal', 'Alojamiento económico compartido')
      ON CONFLICT DO NOTHING;
    `);

    // 6. Alojamientos reales
    await pool.query(`
      INSERT INTO alojamientos (destino_id, tipo_alojamiento_id, nombre, direccion, categoria_estrellas, descripcion, servicios, check_in, check_out) VALUES
      -- Cancún
      (1, 2, 'Grand Fiesta Americana Coral Beach', 'Blvd. Kukulcan Km. 9.5, Zona Hotelera, 77500 Cancún', 5, 
       'Resort todo incluido frente al mar con acceso directo a playa', 'Alberca, Spa, 4 restaurantes, Bar, Wi-Fi, Estacionamiento',
       '15:00', '12:00'),
      
      (1, 1, 'Hyatt Ziva Cancún', 'Blvd. Kukulcan Km. 8.5, Zona Hotelera, 77500 Cancún', 5,
       'Resort todo incluido familiar con vistas espectaculares', '5 restaurantes, 3 albercas, Kids club, Spa, Gimnasio',
       '15:00', '11:00'),
      
      -- París
      (2, 1, 'Hôtel Plaza Athénée', '25 Avenue Montaigne, 75008 Paris', 5,
       'Hotel de lujo con vistas a la Torre Eiffel', 'Restaurante gastronómico, Spa Dior, Concierge, Valet parking',
       '14:00', '12:00'),
      
      (2, 3, 'Paris Perfect Apartments', 'Various locations in Paris', 0,
       'Departamentos de lujo en los mejores barrios de París', 'Cocina completa, Wi-Fi, Lavadora, TV por cable',
       '16:00', '10:00')
      ON CONFLICT DO NOTHING;
    `);

    // 7. Tipos de habitación
    await pool.query(`
      INSERT INTO tipos_habitacion (alojamiento_id, nombre, descripcion, capacidad_adultos, capacidad_ninos, precio_noche, cantidad_total, cantidad_disponible) VALUES
      -- Grand Fiesta Americana
      (1, 'Habitación Deluxe Vista Mar', 'Amplia habitación con vista al mar, cama king size o dos queens', 2, 2, 4500, 20, 8),
      (1, 'Suite Junior con Jacuzzi', 'Suite con jacuzzi privado y terraza con vista al mar', 2, 2, 6800, 10, 3),
      (1, 'Suite Master Ocean Front', 'Suite de lujo con vista frontal al mar y sala independiente', 3, 2, 9200, 5, 1),
      
      -- Hyatt Ziva
      (2, 'Habitación con Vista al Mar', 'Habitación estándar con balcón y vista al mar Caribe', 2, 2, 5200, 30, 12),
      (2, 'Suite Club con Terraza', 'Suite con acceso al lounge Club y terraza privada', 2, 2, 7500, 15, 5),
      
      -- Hôtel Plaza Athénée
      (3, 'Habitación Deluxe', 'Elegante habitación con decoración clásica francesa', 2, 1, 12000, 12, 4),
      (3, 'Suite Eiffel', 'Suite con vista directa a la Torre Eiffel y balcón privado', 2, 1, 25000, 3, 1),
      
      -- Paris Apartments
      (4, 'Departamento 2 Recámaras', 'Amplio departamento con 2 recámaras y cocina completa', 4, 2, 8000, 8, 3),
      (4, 'Estudio Saint-Germain', 'Acogedor estudio en el barrio latino de París', 2, 0, 4500, 5, 2)
      ON CONFLICT DO NOTHING;
    `);

    console.log('✅ Datos poblados exitosamente!');
    
  } catch (error) {
    console.error('❌ Error poblando datos:', error);
  } finally {
    await pool.end();
  }
}

seedDatabase();