import React from "react";

function MovieCard({ movie }) {
  return (
    <div className="card m-2" style={{ width: "18rem" }}>
        <img src={movie.poster} className="card-img-top" alt={movie.title} style={{ height: "300px", objectfit: "cover"}}/>
        <div className="card-body">
            <h5 className="card-title">{movie.title}</h5>
            <p className="card-text">{movie.description}</p>
            <p className="card-text">Rating: {movie.rating}</p>
        </div>
    </div>
  );
}

export default MovieCard;