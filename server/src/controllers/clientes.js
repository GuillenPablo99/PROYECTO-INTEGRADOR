import { ClientesModel } from '../models/Clientes.js';

export const clientesController = {
  // Obtener todos los clientes
  getClientes: async (req, res) => {
    try {
      console.log('🔍 Obteniendo lista de clientes...');
      const clientes = await ClientesModel.getAll();
      console.log(`✅ Se encontraron ${clientes.length} clientes`);
      res.json(clientes);
    } catch (error) {
      console.error('❌ Error en getClientes:', error);
      res.status(500).json({ 
        error: 'Error al obtener clientes',
        details: error.message 
      });
    }
  },

  // Buscar clientes
  searchClientes: async (req, res) => {
    try {
      const { q } = req.query;
      
      if (!q) {
        return res.status(400).json({ error: 'Query de búsqueda requerida' });
      }
      
      console.log(`🔍 Buscando clientes con: ${q}`);
      const clientes = await ClientesModel.search(q);
      console.log(`✅ Búsqueda completada, resultados: ${clientes.length}`);
      res.json(clientes);
    } catch (error) {
      console.error('❌ Error en searchClientes:', error);
      res.status(500).json({ 
        error: 'Error al buscar clientes',
        details: error.message 
      });
    }
  },

  // Crear cliente
  createCliente: async (req, res) => {
    try {
      console.log('📝 Creando nuevo cliente...', req.body);
      const cliente = await ClientesModel.create(req.body);
      console.log('✅ Cliente creado exitosamente:', cliente.id);
      res.status(201).json(cliente);
    } catch (error) {
      console.error('❌ Error en createCliente:', error);
      
      if (error.code === '23505') {
        res.status(400).json({ error: 'El email ya está registrado' });
      } else {
        res.status(500).json({ 
          error: 'Error al crear cliente',
          details: error.message 
        });
      }
    }
  },

  // Obtener cliente por ID
  getCliente: async (req, res) => {
    try {
      const { id } = req.params;
      console.log(`🔍 Obteniendo cliente con ID: ${id}`);
      
      const cliente = await ClientesModel.getById(id);
      
      if (!cliente) {
        console.log('❌ Cliente no encontrado');
        return res.status(404).json({ error: 'Cliente no encontrado' });
      }
      
      console.log('✅ Cliente encontrado');
      res.json(cliente);
    } catch (error) {
      console.error('❌ Error en getCliente:', error);
      res.status(500).json({ 
        error: 'Error al obtener cliente',
        details: error.message 
      });
    }
  }
};