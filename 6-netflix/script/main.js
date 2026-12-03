const movies = [
    "tt4154796", 
    "tt0499549",
    "tt0418279",
    "tt0145487",
    "tt0316654", 
    "tt0413300"
];

const main = document.querySelector("#main");

movies.forEach(movie => {
  fetch(`https://www.omdbapi.com/?apikey=2a5d5718&i=${movie}`)
    .then(response => response.json())
    .then(data => {
      let img = document.createElement("img");
      let info = document.createElement("a");

      info.href = "movie.html";
      img.src = data.Poster;

      info.append(img);
      main.appendChild(info);

      info.addEventListener("click", function (){
        localStorage.setItem("imdbID", data.imdbID);
      })
    })
    .catch(error => console.log(error));
});
