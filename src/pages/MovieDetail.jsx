import {
  useParams,
} from "react-router-dom";

import {
  useEffect,
  useState,
} from "react";

import {
  getMovieDetail,
} from "../services/movieService";

export default function MovieDetail() {
  const { id } = useParams();

  const [movie, setMovie] =
    useState(null);

  useEffect(() => {
    getMovieDetail(id).then(
      setMovie
    );
  }, [id]);

  if (!movie) return <p>Loading...</p>;

  return (
    <div>
      <h1>{movie.Title}</h1>

      <img
        src={movie.Poster}
        alt=""
      />

      <p>{movie.Plot}</p>

      <p>{movie.Genre}</p>

      <p>{movie.Actors}</p>

      <p>{movie.imdbRating}</p>
    </div>
  );
}