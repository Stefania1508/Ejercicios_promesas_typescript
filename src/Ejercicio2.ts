//Segundo ejercicio sobre promesas
//Pedido en linea
// Funcion tomar pedido
function tomarPedido() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("📦 Pedido recibido");
    }, 1000);
  });
}

// Funcion preparar pedido
function prepararPedido() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const fallo = Math.random() < 0.3; 
      if (fallo) {
        reject("Error al preparar el pedido");
      } else {
        resolve("Pedido en preparación");
      }
    }, 2000);
  });
}

// Funcion entregar pedido 
function entregarPedido() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("🚚 Pedido entregado al cliente");
    }, 1500);
  });
}

// Se encadenan las promesas en orden
tomarPedido()
  .then((mensaje) => {
    console.log(mensaje);
    return prepararPedido(); 
  })
  .then((mensaje) => {
    console.log(mensaje);
    return entregarPedido();
  })
  .then((mensaje) => {
    console.log(mensaje);
    console.log("Proceso completado con éxito");
  })
  .catch((error) => {
    console.error(error);
    console.log("El proceso del pedido se detuvo");
  });
