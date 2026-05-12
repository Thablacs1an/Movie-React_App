import React from "react";
import MovieList from "../MovieList";
import movies from "../data";

const Home = () => {
  return (
    <div>
      <h1>Movie App</h1>
      <MovieList movies={movies} />
    </div>
  );
};

export default Home;


  