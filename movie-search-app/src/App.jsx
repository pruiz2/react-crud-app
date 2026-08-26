import { useState, useEffect } from "react";
import MovieCard from "./MovieCard"
import SearchBar from "./SearchBar"
import AddMovieForm from "./AddMovieForm";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  function handleMovieAdded(newMovie) {
    setMovies((prevMovies) => [...prevMovies, newMovie])
  }

  useEffect(() => {
    fetch('http://localhost:3000/movies')
    .then((res) => res.json())
    .then((data) => {
      setMovies(data);
      setIsLoading(false);
    })
    .catch((err) => {console.error("Error fetching movies:", err);
        setIsLoading(false);
    });
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie?.title?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  function handleDeleteMovie(deletedId) {
    setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== deletedId));
  }

  return (
    <div>
      <h1>Movie Search</h1>
      <SearchBar onSearch={(query) => setSearchQuery(query)} />
      <AddMovieForm onMovieAdded={handleMovieAdded}/>

      {isLoading ? (
        <p>Loading movies...</p>
      ) : (
        filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onDeleteMovie={handleDeleteMovie} />
        ))
      )}
    </div>
  );
}

export default App;