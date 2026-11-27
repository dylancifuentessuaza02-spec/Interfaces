const main = document.getElementById("main");
const info = document.getElementById("info");
const foto = document.getElementById("foto");
const titulo = localStorage.getItem("Title");

let img = document.createElement("img");
let tituloPeli = document.createElement("h1");
let añoPeli = document.createElement("p");
let actores = document.createElement("p");

fetch(`http://www.omdbapi.com/?apikey=2a5d5718&t=${titulo}`)
.then(response => response.json())
.then(data => {
    console.log(data);
    img.src = data.Poster;
    tituloPeli.innerText = data.Title;
    añoPeli.innerText = `Año publicación: ${data.Released}`;
    actores.innerText = `Actores: ${data.Actors}`
})

foto.append(img);
info.append(tituloPeli, añoPeli, actores);
