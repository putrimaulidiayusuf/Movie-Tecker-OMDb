import { useState } from "react";

import Hero from "../components/Hero";

import SearchBar from "../components/SearchBar";

import MovieGrid from "../components/MovieGrid";

import Loading from "../components/Loading";

import ErrorMessage from "../components/ErrorMessage";

import Pagination from "../components/Pagination";

import useMovies from "../hooks/useMovies";

export default function Home() {
  const [query, setQuery] =
    useState("Marvel");

  const [page, setPage] =
    useState(1);

  const {
    movies,
    loading,
    error,
  } = useMovies(query, page);

  return (
    <>
      <Hero />

      <SearchBar
        query={query}
        setQuery={setQuery}
      />

      {loading && <Loading />}

      {error && (
        <ErrorMessage
          message={error}
        />
      )}

      <MovieGrid movies={movies} />

      <Pagination
        page={page}
        setPage={setPage}
      />
    </>
  );
}