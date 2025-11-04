//Tercer ejercicio sobre promesas
//Cargando usuarios y publicaciones
// Funcion obtener usuarios
function getUsers() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["User1", "User2", "User3"]);
    }, 2000);
  });
}

// Funcion obtener publicaciones 
function getPosts() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Post1", "Post2", "Post3"]);
    }, 3000);
  });
}

//ambas promesas en paralelo
Promise.all([getUsers(), getPosts()])
  .then(([users, posts]) => {
    console.log("Usuarios y publicaciones cargados correctamente");
    console.log("Usuarios:", users);
    console.log("Publicaciones:", posts);
  })
  .catch((error) => {
    console.error("Error al cargar los datos:", error);
  });
