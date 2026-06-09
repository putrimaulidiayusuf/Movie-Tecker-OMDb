import { useEffect, useState } from "react";
import { searchMovies } from "../services/movieService";

export default function useMovies(query, page) {
  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    if (!query) return;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);

        const data = await searchMovies(
          query,
          page
        );

        if (data.Response === "True") {
          setMovies(data.Search);

          setTotalResults(
            Number(data.totalResults)
          );

          setError("");
        } else {
          setMovies([]);

          setError("Film tidak ditemukan");
        }
      } catch {
        setError(
          "Terjadi kesalahan saat mengambil data"
        );
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query, page]);

  return {
    movies,
    loading,
    error,
    totalResults,
  };
}