import { API_KEY, BASE_URL } from "../config/api";

export const searchMovies = async (query, page = 1) => {
  const res = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&s=${query}&page=${page}`
  );

  const data = await res.json();

  return data;
};

export const getMovieDetail = async (id) => {
  const res = await fetch(
    `${BASE_URL}?apikey=${API_KEY}&i=${id}&plot=full`
  );

  return await res.json();
};

export const getTrendingMovies = async () => {
  const keywords = ["Marvel", "Batman", "Avengers"];

  const result = await Promise.all(
    keywords.map(async (keyword) => {
      const res = await fetch(
        `${BASE_URL}?apikey=${API_KEY}&s=${keyword}`
      );

      const data = await res.json();

      return data.Search || [];
    })
  );

  return result.flat();
};