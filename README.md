# PRUEBA TECNICA FRONT END VUE

# REQUISITOS.
NODE JS, NPM

## INSTALACION
1- Clonar el repositorio.
2- Abrir la terminal y situarse en el directorio del repositorio
3- Ejecutar npm install
4- Modificar el archivo api.js la linea 5 el valor baseURL: 'URL_O_IP_API_BACKEND/api', importante dejar al final el /api para que el proyecto logre encontrar el endpoint.
5- Ejecutar el comando npm run dev

## Respuestas esperadas
Si todo esta correcto y respectivamente configurado en el backend la información sera servida desde el enpoint mediante un json con la siguiente estructura. 

GET /books 

[
  {
    "title": "Refactoring",
    "author": "Martin Fowler",
    "published_year": 1999,
    "average_rating": "4.0000"
  },
  {
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "published_year": 2008,
    "average_rating": "3.3333"
  },
  {
    "title": "El Arte de Programar",
    "author": "Donald Knuth",
    "published_year": 1968,
    "average_rating": "3.2500"
  }
]

POST /reviews
{
  "success": true,
  "message": "Reseña almacenada con exito bajo el id 10 y con fecha 2025-09-18 00:00:00"
}


si no esta bien configurado el sistema mostrara el mensaje de error de conexión para su validación.
