export default function GenreList({ genres, currentGenre, setCurrentGenre }) {
  return (
    <div>
      <h2>Genres</h2>
      <ul>
        {genres.map((g) => (
          <li key={g}>
            <button
              onClick={() => setCurrentGenre(g)}
              style={{ fontWeight: g === currentGenre ? "700" : "400" }}
            >
              {g}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}