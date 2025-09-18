import axios from 'axios';

// Configuración base de axios
const api = axios.create({
  baseURL: 'http://pruebatec.lab/api',
  timeout: 10000,
});

// Interceptores para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('Error en la petición:', error);
    return Promise.reject(error);
  }
);

// Servicio para la tabla de datos
export const dataService = {
  // Obtener todos los datos
  async getData() {
    try {
      const response = await api.get('/books');
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener los datos');
    }
  },

  // Obtener dato por ID
  async getDataById(id) {
    try {
      const response = await api.get(`/books/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al obtener el dato');
    }
  },

  // Crear nuevo dato
  async createData(data) {
    try {
      const response = await api.post('/books', data);
      return response.data;
    } catch (error) {
      throw new Error('Error al crear el dato');
    }
  },

  // Actualizar dato
  async updateData(id, data) {
    try {
      const response = await api.put(`/books/${id}`, data);
      return response.data;
    } catch (error) {
      throw new Error('Error al actualizar el dato');
    }
  },

  // Eliminar dato
  async deleteData(id) {
    try {
      const response = await api.delete(`/books/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Error al eliminar el dato');
    }
  }
};

export default api;