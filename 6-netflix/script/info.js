const trailers = [
    {id: "tt4154796",
        url: "https://www.youtube.com/embed/TcMBFSGVi1c"
    }, 
    {id: "tt0499549",
        url: "https://www.youtube.com/embed/CM79GTEm2ps"
    },
    {id: "tt0418279", 
        url: "https://www.youtube.com/embed/CbX_SIz_9fk"
    },
    {id: "tt0145487",
        url: "https://www.youtube.com/embed/t06RUxPbp_c"
    },
    {id: "tt0316654",
        url: "https://www.youtube.com/embed/1s9Yln0YwCw"
    }, 
    {id: "tt0413300",
        url: "https://www.youtube.com/embed/e5wUilOeOmg"
    }
];

const main = document.getElementById("main");
const info = document.getElementById("info");
const foto = document.getElementById("foto");
const trailer = document.getElementById("trailer");
const id = localStorage.getItem("imdbID");
const trailerPeli = trailers.find(peli => peli.id === id);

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
})

trailer.src = trailerPeli.url;
foto.append(img);
info.append(tituloPeli, añoPeli, actores);
