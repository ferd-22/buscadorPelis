
document.getElementById('searchButton').addEventListener('click', searchMovies)

let api_key = '9987db772bcaa6fa49a7c76b861df7a9'
let url = 'https://api.themoviedb.org/3/search/movie'
let urlImg = 'http://image.tmdb.org/t/p/w200'


const input = document.getElementById('searchInput');
const boton = document.getElementById('searchButton'); // <-- ID del botón "Buscar"

// Detectar tecla Enter en el input
input.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // evita que recargue la página
        searchMovies(); // llama directamente a la función
    }
});


function searchMovies() {
    let searchInput = document.getElementById('searchInput').value





    fetch(`${url}?api_key=${api_key}&query=${searchInput}&language=es-MX`)
        .then(response => response.json())
        .then(response => {
            // Ordena las películas por mejor valoración (de mayor a menor)
            const ordenadas = response.results.sort((a, b) => b.vote_average - a.vote_average);
            displayMovies(ordenadas);
        })
        // .then(response => displayMovies(response.results))
}



function displayMovies(movies) {

    let resultContenedor = document.getElementById('results')
    resultContenedor.innerHTML = ''
    if (movies.length === 0) {
        resultContenedor.innerHTML = '<p> No se encontraron resultados para tu busqueda</p>'
        return
    }

    movies.forEach(movie => {
        let movieDiv = document.createElement('div')
        movieDiv.classList.add('movie')

        let title = document.createElement('h2')
        title.textContent = movie.title

        let releaseDate = document.createElement('p')
        releaseDate.classList.add('releaseDate')
        releaseDate.textContent = 'La fecha de lanzamiento fue: ' + movie.release_date

        let overview = document.createElement('p')
        overview.classList.add('description')
        overview.textContent = movie.overview

        let posterPath = urlImg + movie.poster_path
        let poster = document.createElement('img')
        poster.src = posterPath

        // let rating = document.createElement('p')
        // rating.classList.add('rating')
        // rating.textContent = '⭐ Valoración: ' + movie.vote_average.toFixed(1) + '/10'

        function estrellas(puntaje) {
            const llenas = Math.round(puntaje / 2); // convierte de 0–10 a 0–5
            return '⭐'.repeat(llenas) + '☆'.repeat(5 - llenas);
        }

        let rating = document.createElement('p')
        rating.classList.add('rating')
        rating.innerHTML = `${estrellas(movie.vote_average)} (${movie.vote_average.toFixed(1)}/10)`

        movieDiv.appendChild(title)
        movieDiv.appendChild(poster)
        movieDiv.appendChild(releaseDate)
        movieDiv.appendChild(overview)
        movieDiv.appendChild(rating)

        resultContenedor.appendChild(movieDiv)
    })
}