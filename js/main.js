/* ==========================================================
   main.js · Carga datos.json y crea una tarjeta por elemento
   ========================================================== */

// 1. SELECCIONAR los elementos del HTML que vamos a usar
const estado = document.querySelector("#estado");
const lista = document.querySelector("#lista");

// 2. PEDIR los datos. Es async porque usa await
async function cargarDatos() {
  // TODO: escribe "Cargando…" en #estado (estado.textContent)
estado.textContent = "Cargando...";
  // TODO: dentro de un try:
  try{
    //   - pide "datos.json" con await fetch(...)
    const response = await fetch("datos.json");
    //   - si !respuesta.ok, lanza un error con throw
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    //   - convierte la respuesta con await respuesta.json()
    const datos = await response.json();
    //   - llama a pintarTarjetas(datos)
    pintarTarjetas(datos);
    //   - escribe en #estado cuántos hay (datos.length)
    estado.textContent = datos.length;
  } catch (error){
    // TODO: en el catch, escribe un mensaje de error en #estado
    estado.textContent = "Error al cargar los datos";
    console.error(error);
  }
}

// 3. PINTAR una tarjeta por cada elemento del array
function pintarTarjetas(datos) {
  // TODO: recorre los datos con for (const item of datos)
  for(const item of datos) {
    //   - crea un <article> con la clase "tarjeta"
    const articulo = document.createElement("article");
    articulo.className = "tarjeta";
    //   - crea un <h2> con el título y varios <p> con otras propiedades
    const h2 = document.createElement("h2");
    const año = document.createElement("p");
    const genero =  document.createElement("p");
    const nota = document.createElement("p");
    const plataforma = document.createElement("p");
    //     (usa textContent y los nombres de las propiedades de TU JSON)
    h2.textContent = `Titulo: ${item.titulo}`;
    año.textContent = `Año: ${item.año}`;
    genero.textContent = `Género: ${item.genero}`;
    nota.textContent = `Nota: ${item.nota}`;
    //   - para la propiedad que es un array, usa .join(", ")
    plataforma.textContent = `Plataforma: ${item.plataformas.join(", ")}`;
    //   - añade los elementos a la tarjeta y la tarjeta a #lista con append
    articulo.append(h2, año, genero, nota, plataforma);
    lista.append(articulo);
  }
}

// 4. ARRANCAR: al cargar la página se piden los datos
cargarDatos();