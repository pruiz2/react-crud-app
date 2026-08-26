function AddMovieForm({ onMovieAdded }) {
  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const newMovieData = {
      title: formData.get("title"),
      year: Number(formData.get("year")),
    };

    fetch("http://localhost:3000/movies", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newMovieData),
    })
      .then((res) => res.json())
      .then((createdMovie) => {
        // MUST pass createdMovie back to App.jsx here!
        onMovieAdded(createdMovie); 
        e.target.reset();
      })
      .catch((err) => console.error("Error adding movie:", err));
  }

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="title" placeholder="Title" required />
      <input type="number" name="year" placeholder="Year" required />
      <button type="submit">Add Movie</button>
    </form>
  );
}

export default AddMovieForm;