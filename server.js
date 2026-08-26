const express = require('express')
const app = express()
const cors = require('cors')

app.use(express.json())
app.use(cors());

app.get('/', (req, res) => {
    res.send('API is running')
})

let movies = [
  { id: 1, title: 'Inception', year: 2010 },
  { id: 2, title: 'The Matrix', year: 1999 },
  { id: 3, title: 'Interstellar', year: 2014 },
];

app.get('/movies', (req, res) => {
  res.json(movies);
});

app.post('/movies', (req, res) => {
    const {title, year} = req.body;
    if (!title || !year) {
        return res.status(400).json({error: "Title and year are required."})

    }

    const newMovie = {id: Date.now(), title, year:Number(year)};
    movies.push(newMovie);
    res.status(201).json(newMovie);
});

app.delete('/movies/:id', (req, res) => {
    const movieId = Number(req.params.id)
    movies = movies.filter((m) => m.id !== movieId)
    res.json({message: `Movie ${movieId} deleted successfully`});
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000')
});