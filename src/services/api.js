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

  
};

export default api;