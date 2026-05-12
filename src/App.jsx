import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./component/pages/Home";
import MovieDescription from "./component/pages/MovieDescription";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDescription />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


















// function App() {
//   const [movies, setMovies] = useState([
//    {
//     title: "Breaking Bad",
//     discription: "A chemistry teacher becomes a drug kingpin.",
//     poster: "https://image.tmdb.org/t/p/original/ztkUQFLlC19CCMYHW9o1zWhJRNq.jpg",
//     rating: 5,
//    },
//    {
//     title: "Money Heist",
//     description: "A group plans the biggest robbery in history.",
//     poster: "https://image.tmdb.org/t/p/original/bp2MEZT8dsl33ULA8RA1IK6ZbZ.jpg",
//     rating: 5,
//    },
//    {
//     title: "Stranger Things",
//     description: "When a young boy disappears, his mother, a police chief, and his friends must confront terrifying forces in order to get him back",
//     poster: "https://media.themoviedb.org/t/p/w440_and_h660_face/uKYUR8GPkKRCksczYDJb3pwZauo.jpg",
//     rating: "4.5",
//    },
  
//   ]);


//   const [titleFilter, setTitleFilter] = useState('');
//   const [ratingFilter, setRatingFilter] = useState('');

// const [newMovie, setNewMovie] = useState({
//   title: '',
//   description: '',
//   poster: '',
//   rating: '',
// });


// const addMovie = () => {
//   setMovies([...movies, newMovie]);
//   setNewMovie({
//     title: '',
//     description: '',
//     poster: '',
//     rating: '',
//   });
// };
// const filterMovies = movies.filter(
//   (movie) =>
//     movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
//     movie.rating >= ratingFilter,
// );

// return (
//   <div className= "container mt-4">
//     <h1 className= "text-center mb-4">Movies</h1>
    
//     <Filter
//       setTitleFilter={setTitleFilter}
//       setRatingFilter={setRatingFilter}
//     />
// <div className= "row mb-4">
//   <input
//   type= "text"
//   placeholder= "Title"
//   value= {newMovie.title}
//   className= "form-control mb-2"
//  onChange= {(e) => setNewMovie({ ...newMovie, title: e.target.value })}
//   />
// <input 
// type= "text"
// placeholder= "Description"
// value= {newMovie.description}
// className= "form-control mb-2"
// onChange= {(e) => setNewMovie({ ...newMovie, description: e.target.value })}
// />
// <input 
// type= "text"
// placeholder= "Poster"
// value= {newMovie.poster}
// className= "form-control mb-2"
// onChange= {(e) => setNewMovie({ ...newMovie, poster: e.target.value })}
// />
// <input 
// type= "number"
// placeholder= "Rating"
// value= {newMovie.rating}
// className= "form-control mb-2"
// onChange= {(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
// />
// <button className= "btn btn-primary" onClick={addMovie}>
//   Add Movie
// </button>
// </div>
// <MovieList movies={filterMovies} />
// </div>
// );
// }
// export default App;


