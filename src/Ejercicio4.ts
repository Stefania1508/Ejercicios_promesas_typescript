//Cuarto ejercicio sobre promesas
//Consultas con async/await
// Funciones reutilizadas
function tomarPedido() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Pedido recibido");
    }, 1000);
  });
}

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

function entregarPedido() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Pedido entregado al cliente");
    }, 1500);
  });
}

// Funcion asíncrona ejecuta todo completo
async function procesarPedido() {
  console.log("[Inicio del proceso]");

  try {
    const paso1 = await tomarPedido();
    console.log(paso1);

    const paso2 = await prepararPedido();
    console.log(paso2);

    const paso3 = await entregarPedido();
    console.log(paso3);

    console.log("[Fin del proceso]");
  } catch (error) {
    console.error(error);
    console.log("El proceso del pedido se detuvo");
  }
}

procesarPedido();
