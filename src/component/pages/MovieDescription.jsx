import React from "react";
import {useParams,Link} from "react-router-dom";
import movies from "../data";

const MovieDescription = () => {
    const {id} = useParams();
    const movie = movies.find((m) => m.id === Number(id));

    return (
        <div>
            <h1>{movie.title}</h1>
            <p>{movie.description}</p>
           <iframe
           width="560"
           height="315"
           src={movie.trailer}
           title={movie.title}
           frameborder="0"
           allowFullScreen
           ></iframe>
           
           <br/>
           <Link to="/">
           <button>Go Back Home</button>
           </Link>
        </div>
   
    );

};

export default MovieDescription;