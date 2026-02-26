import './App.css';

import { useState } from "react";
import { movies as mockMovies } from "./mock-data/movies";

import MovieList from "./components/MovieList";
import GenreList from "./components/GenreList";

export default function App() {
  const [movies] = useState(mockMovies);
  const genres = Array.from(new Set(movies.map((m) => m.genre)));
  const [currentGenre, setCurrentGenre] = useState(genres[0] ?? "");

  return (
    <div>
      <h1>Movie App</h1>

      <GenreList
  		genres={genres}
        currentGenre={currentGenre}
        setCurrentGenre={setCurrentGenre}
      />

      <MovieList movies={movies} currentGenre={currentGenre} />
    </div>
  );
}  

