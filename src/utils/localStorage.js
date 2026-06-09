const KEY = "favorites";

export const getFavorites = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const addFavorite = (movie) => {
  const favorites = getFavorites();

  const exists = favorites.find(
    (item) => item.imdbID === movie.imdbID
  );

  if (!exists) {
    favorites.push(movie);

    localStorage.setItem(
      KEY,
      JSON.stringify(favorites)
    );
  }
};

export const removeFavorite = (id) => {
  const favorites = getFavorites().filter(
    (item) => item.imdbID !== id
  );

  localStorage.setItem(
    KEY,
    JSON.stringify(favorites)
  );
};

export const isFavorite = (id) => {
  return getFavorites().some(
    (item) => item.imdbID === id
  );
};