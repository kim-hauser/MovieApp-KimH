export default function MovieList({ movies, currentGenre }) {
  const filtered = movies.filter((m) => m.genre === currentGenre);

  if (filtered.length === 0) {
    return (
      <p style={{ color: "crimson" }}>
        No movies found for <strong>{currentGenre}</strong>.
      </p>
    );
  }

  return (
    <div>
      <h2>Movies</h2>
      <ul>
        {filtered.map((m) => (
          <li key={m.id ?? m.title}>{m.title}</li>
        ))}
      </ul>
    </div>
  );
}
