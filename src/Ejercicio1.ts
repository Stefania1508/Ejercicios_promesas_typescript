//primer ejercicio sobre promesas
//Cargar datos del servidor
//Se Crea la función y traer la promesa
function fetchData() {
  return new Promise((resolve, reject) => {
        // 2 segundos de espera
    setTimeout(() => {
    
      const success = Math.random() > 0.5; 

      if (success) {
        resolve("Datos cargados correctamente");
      } else {
        reject("Error al cargar los datos");
      }
    }, 2000);
  });
}

// mostrar los resultados
fetchData()
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.error(error);
  });
