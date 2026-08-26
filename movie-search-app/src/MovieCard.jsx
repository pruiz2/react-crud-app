function MovieCard({ movie, onDeleteMovie }) {
    function handleDelete() {
        fetch(`http://localhost:3000/movies/${movie.id}`, {
            method: "DELETE",
        })
        .then((res) => {
            if (res.ok) {
                onDeleteMovie(movie.id);
            } else {
                console.error("Failed to delete movie from server");
            }
        })
        .catch((err) => console.error("Error deleting movie:", err));
    }

    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', marginBottom: '8px'}}>
            <h3>{movie.title}</h3>
            <p>{movie.year}</p>
            <button onClick={handleDelete}>Delete Movie</button>
        </div>
    );
}

export default MovieCard;