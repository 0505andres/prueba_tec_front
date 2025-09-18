<template>
  <div id="app">
    <!-- Header de la aplicación -->
    <header class="app-header">
      <h1>Prueba Tecnica Frontend Vue</h1>
    </header>
    <!-- Contenido principal -->
    <main class="app-main">
      
      <!-- O directamente el componente si no usas Vue Router -->
      <DataTableComponent 
        v-if="showDataTable"
        :headers="tableHeaders"
        :enable-pagination="true"
        class="main-data-table"
      />
    </main>

    <!-- Footer -->
    <footer class="app-footer">
      <p>&copy; Prueba Tecnica FrontEnd</p>
    </footer>
  </div>
</template>

<script>
// Importar el componente
import DataTableComponent from '@/components/DataTableComponent.vue';
export default {
  name: 'App',
  components: {
    DataTableComponent
  },

  data() {
    return {
      showDataTable: true, // Controlar visibilidad
      tableHeaders: [
        { key: 'title', title: 'Titulo' },
        { key: 'author', title: 'Autor' },
        { key: 'published_year', title: 'Publicacion' },
        { key: 'average_rating', title: 'Calificacion Promedio' }
      ]
    };
  }
};
</script>

<style>
/* Estilos globales */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  line-height: 1.6;
  color: #333;
  background-color: #f5f5f5;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Header styles */
.app-header {
  background-color: #2c3e50;
  color: white;
  padding: 1rem 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.app-header h1 {
  margin-bottom: 1rem;
  font-size: 1.8rem;
}

.app-header nav {
  display: flex;
  gap: 2rem;
}

.app-header nav a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.app-header nav a:hover {
  background-color: #34495e;
}

/* Main content */
.app-main {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.main-data-table {
  margin-top: 2rem;
}

/* Footer */
.app-footer {
  background-color: #34495e;
  color: white;
  text-align: center;
  padding: 1rem;
  margin-top: auto;
}

/* Responsive design */
@media (max-width: 768px) {
  .app-header {
    padding: 1rem;
  }
  
  .app-header nav {
    flex-direction: column;
    gap: 0.5rem;
  }
  
  .app-main {
    padding: 1rem;
  }
}
</style>