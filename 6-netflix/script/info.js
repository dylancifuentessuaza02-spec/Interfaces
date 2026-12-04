
const main = document.getElementById("main");
const info = document.getElementById("info");
const foto = document.getElementById("foto");
const trailer = document.getElementById("trailer");

const id = localStorage.getItem("imdbID");

let img = document.createElement("img");
let tituloPeli = document.createElement("h1");
let añoPeli = document.createElement("p");
let actores = document.createElement("p");

fetch(`https://www.omdbapi.com/?apikey=2a5d5718&i=${id}`)
.then(response => response.json())
.then(data => {
    img.src = data.Poster;
    tituloPeli.innerText = data.Title;
    añoPeli.innerText = `Año publicación: ${data.Released}`;
    actores.innerText = `Actores: ${data.Actors}`;
});

foto.append(img);
info.append(tituloPeli, añoPeli, actores);

fetch("json/pelis.json")
.then(response => response.json())
.then(trailers => {

    const trailerPeli = trailers.find(peli => peli.id === id);

    if (trailerPeli) {
        trailer.src = trailerPeli.url;
    } else {
        console.log("No se ha encontrado el tráiler");
    }

})
.catch(error => console.log("Error al cargar el JSON:", error));
