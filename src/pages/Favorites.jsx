import {
  getFavorites,
  removeFavorite,
} from "../utils/localStorage";

import {
  useState,
} from "react";

export default function Favorites() {
  const [movies, setMovies] =
    useState(getFavorites());

  const handleDelete = (id) => {
    removeFavorite(id);

    setMovies(getFavorites());
  };

  return (
    <div>
      <h1>Favorites</h1>

      {movies.map((movie) => (
        <div key={movie.imdbID}>
          <p>{movie.Title}</p>

          <button
            onClick={() =>
              handleDelete(
                movie.imdbID
              )
            }
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
}