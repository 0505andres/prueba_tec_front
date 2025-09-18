<template>
  <div class="data-table-container">
    <!-- Controles de refresh y loading -->
    <div class="table-controls">
      <button 
        @click="refreshData" 
        :disabled="loading"
        class="refresh-btn"
      >
        <span v-if="!loading">🔄 Refrescar</span>
        <span v-else>⏳ Cargando...</span>
      </button>
      
      <div v-if="error" class="error-message">
        {{ error }}
        <button @click="refreshData" class="retry-btn">Reintentar</button>
      </div>
    </div>

    <!-- Tabla de datos -->
    <div class="table-wrapper">
      <table v-if="data.length > 0" class="data-table">
        <thead>
          <tr>
            <th v-for="header in headers" :key="header.key">
              {{ header.title }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in data" :key="item.id">
            <td v-for="header in headers" :key="header.key">
              {{ item[header.key] }}
            </td>
          </tr>
        </tbody>
      </table>

      <!-- Estado vacio -->
      <div v-else-if="!loading" class="empty-state">
        <p>No hay datos disponibles</p>
      </div>

      <!-- Loading state -->
      <div v-if="loading" class="loading-state">
        <p>Cargando datos...</p>
      </div>
    </div>

    <!-- Paginacion -->
    <div v-if="pagination && data.length > 0" class="pagination">
      <button 
        :disabled="pagination.currentPage === 1"
        @click="changePage(pagination.currentPage - 1)"
      >
        Anterior
      </button>
      
      <span>Página {{ pagination.currentPage }} de {{ pagination.totalPages }}</span>
      
      <button 
        :disabled="pagination.currentPage === pagination.totalPages"
        @click="changePage(pagination.currentPage + 1)"
      >
        Siguiente
      </button>
    </div>
  </div>
</template>

<script>
import { dataService } from '@/services/api';

export default {
  name: 'DataTableComponent',
  
  props: {
    // Configuración de columnas
    headers: {
      type: Array,
      default: () => [
        { key: 'title', title: 'Titulo' },
        { key: 'author', title: 'Autor' },
        { key: 'published_year', title: 'Publicacion' },
        { key: 'average_rating', title: 'Calificacion Promedio' }
      ]
    },
    // Si quieres paginación
    enablePagination: {
      type: Boolean,
      default: false
    }
  },

  data() {
    return {
      data: [],
      loading: false,
      error: null,
      pagination: this.enablePagination ? {
        currentPage: 1,
        pageSize: 10,
        totalPages: 1
      } : null
    };
  },

  mounted() {
    this.fetchData();
  },

  methods: {
    async fetchData() {
      this.loading = true;
      this.error = null;
      
      try {
        const response = await dataService.getData();
        this.data = response;
        
        // Si hay paginación, procesar la respuesta
        if (this.enablePagination && response.pagination) {
          this.pagination = {
            ...this.pagination,
            ...response.pagination
          };
        }
      } catch (err) {
        this.error = err.message || 'Error al cargar los datos';
        console.error('Error fetching data:', err);
      } finally {
        this.loading = false;
      }
    },

    async refreshData() {
      await this.fetchData();
    },

    changePage(page) {
      if (this.enablePagination) {
        this.pagination.currentPage = page;
        this.fetchData();
      }
    }
  }
};
</script>

<style scoped>
.data-table-container {
  padding: 20px;
}

.table-controls {
  margin-bottom: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.refresh-btn {
  padding: 8px 16px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.refresh-btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.error-message {
  color: #dc3545;
  background-color: #f8d7da;
  padding: 8px 12px;
  border-radius: 4px;
}

.retry-btn {
  margin-left: 10px;
  padding: 4px 8px;
  background-color: #dc3545;
  color: white;
  border: none;
  border-radius: 2px;
  cursor: pointer;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  margin-bottom: 20px;
}

.data-table th,
.data-table td {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.data-table th {
  background-color: #f8f9fa;
  font-weight: bold;
}

.action-btn {
  padding: 4px 8px;
  margin-right: 5px;
  border: none;
  border-radius: 3px;
  cursor: pointer;
}

.action-btn.edit {
  background-color: #ffc107;
  color: black;
}

.action-btn.delete {
  background-color: #dc3545;
  color: white;
}

.empty-state,
.loading-state {
  text-align: center;
  padding: 40px;
  color: #6c757d;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 20px;
}

.pagination button {
  padding: 8px 16px;
  border: 1px solid #ddd;
  background-color: white;
  cursor: pointer;
  border-radius: 4px;
}

.pagination button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>