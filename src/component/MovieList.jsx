import React from "react";
import MovieCard from "./MovieCard.jsx";

function MovieList({ movies }) {
  return (
    <div className="d-flex flex-wrap justify-content-center">
      {movies.map((movie, index) => (
        <MovieCard key={movie.title} movie={movie} />
      ))}
    </div>
  );
}

export default MovieList;