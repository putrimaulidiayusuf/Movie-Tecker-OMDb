export default function SearchBar({
  query,
  setQuery,
}) {
  return (
    <input
      type="text"
      placeholder="Search movie..."
      value={query}
      onChange={(e) =>
        setQuery(e.target.value)
      }
    />
  );
}