import { Link } from "react-router-dom";

import { addFavorite } from "../utils/localStorage";

export default function MovieCard({
  movie,
}) {
  return (
    <div className="card">
      <img
        src={
          movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450"
        }
        alt={movie.Title}
      />

      <h3>{movie.Title}</h3>

      <p>{movie.Year}</p>

      <p>{movie.Type}</p>

      <Link
        to={`/movie/${movie.imdbID}`}
      >
        Detail
      </Link>

      <button
        onClick={() =>
          addFavorite(movie)
        }
      >
        Favorite
      </button>
    </div>
  );
}