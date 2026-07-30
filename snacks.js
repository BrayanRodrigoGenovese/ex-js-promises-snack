// snack 1
function getPostTitle(id) {
  return fetch(`https://dummyjson.com/posts/${id}`)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Post non trovato (id: ${id})`);
      }
      return response.json();
    })
    .then((post) => post.title);
}

console.log("--- Snack 1 ---");
getPostTitle(1)
  .then((title) => console.log("Titolo:", title))
  .catch((error) => console.error("Errore:", error.message));

// snack 2
function lanciaDado() {
  return new Promise((resolve, reject) => {
    console.log("Sto lanciando il dado...");

    setTimeout(() => {
      if (Math.random() < 0.2) {
        reject(new Error("Il dado si è incastrato!"));
        return;
      }

      const risultato = Math.floor(Math.random() * 6) + 1;
      resolve(risultato);
    }, 3000);
  });
}

console.log("--- Snack 2 ---");
lanciaDado()
  .then((numero) => console.log("Risultato:", numero))
  .catch((error) => console.error("Errore:", error.message));
