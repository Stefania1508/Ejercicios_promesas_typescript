//Quinto ejercicio sobre promesas
//Múltiples pedidos al mismo tiempo
//Funciones reutilizadas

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
      const fallo = Math.random() < 0.2;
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

// ejecutar el  pedido completo
async function procesarPedido(nombrePedido: string): Promise<string> {
  console.log(`[Inicio del proceso: ${nombrePedido}]`);

  try {
    const paso1 = await tomarPedido();
    console.log(`${nombrePedido}: ${paso1}`);

    const paso2 = await prepararPedido();
    console.log(`${nombrePedido}: ${paso2}`);

    const paso3 = await entregarPedido();
    console.log(`${nombrePedido}: ${paso3}`);

    console.log(`[Fin del proceso: ${nombrePedido}]`);
    return `${nombrePedido} completado `;
  } catch (error) {
    console.error(`${nombrePedido} falló: ${error}`);
    throw error; // relanza el error para manejarlo globalmente
  }
}

// Ejecutar varios pedidos
Promise.all([
  procesarPedido("Pedido 1"),
  procesarPedido("Pedido 2"),
  procesarPedido("Pedido 3"),
])
  .then((resultados) => {
    console.log("Todos los pedidos han sido completados");
    console.log("Resultados:", resultados);
  })
  .catch(() => {
    console.log("Al menos un pedido falló");
  });
