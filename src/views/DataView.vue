<template>
  <div class="data-view">
    <h1>Tabla de Datos</h1>
    
    <DataTableComponent
      :headers="tableHeaders"
      :enable-pagination="true"
    />
  </div>
</template>

<script>
import DataTableComponent from '@/components/DataTableComponent.vue';

export default {
  name: 'DataView',
  
  components: {
    DataTableComponent
  },

  data() {
    return {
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

<style scoped>
.data-view {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}
</style>