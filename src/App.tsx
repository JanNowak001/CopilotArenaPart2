import { useEffect, useState } from "react";
import "./App.css";

type Movie = {
  id: number;
  title: string;
  release_date: string;
  overview: string;
  poster_path: string | null;
};

const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p/w300";

function App() {
  const [query, setQuery] = useState("Inception");
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiKey = import.meta.env.VITE_TMDB_API_KEY as string | undefined;

  useEffect(() => {
    if (!apiKey) {
      setError("Brak VITE_TMDB_API_KEY w pliku .env.local");
      return;
    }
    void searchMovies("Inception");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const searchMovies = async (q: string) => {
    if (!apiKey) return;
    if (!q.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        api_key: apiKey,
        query: q,
        language: "en-US",
      });

      const res = await fetch(
        `https://api.themoviedb.org/3/search/movie?${params.toString()}`,
      );

      if (!res.ok) {
        throw new Error(`TMDB error: ${res.status}`);
      }

      const data = await res.json();
      setMovies(data.results ?? []);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Nie udało się pobrać danych",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void searchMovies(query);
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="logo-dot" />
        <div>
          <h1 className="app-title">Minimal Movies</h1>
          <p className="app-subtitle">
            React + Vite + TMDB + GitHub Actions
          </p>
        </div>
      </header>

      {!apiKey && (
        <div className="banner banner-warning">
          Skonfiguruj <code>VITE_TMDB_API_KEY</code> w pliku <code>.env.local</code>.
        </div>
      )}

      <main>
        <section className="search-card">
          <form onSubmit={handleSubmit} className="search-form">
            <input
              className="search-input"
              type="text"
              value={query}
              placeholder="Szukaj filmu..."
              onChange={(e) => setQuery(e.target.value)}
            />
            <button className="search-button" type="submit" disabled={loading}>
              {loading ? "Szukam..." : "Szukaj"}
            </button>
          </form>
          <p className="hint">
            Używamy zmiennej środowiskowej, żeby nie commitować klucza API.
          </p>
        </section>

        {error && <div className="banner banner-error">{error}</div>}

        <section className="grid">
          {movies.map((movie) => (
            <article key={movie.id} className="card">
              {movie.poster_path && (
                <img
                  src={`${TMDB_IMAGE_BASE}${movie.poster_path}`}
                  alt={movie.title}
                  className="card-image"
                />
              )}
              <div className="card-body">
                <h2 className="card-title">{movie.title}</h2>
                <p className="card-meta">
                  {movie.release_date ? movie.release_date.slice(0, 4) : "—"}
                </p>
                <p className="card-text">
                  {movie.overview || "Brak opisu."}
                </p>
              </div>
            </article>
          ))}

          {!loading && !error && movies.length === 0 && apiKey && (
            <p className="empty-state">
              Wpisz tytuł, aby rozpocząć wyszukiwanie filmów.
            </p>
          )}
        </section>
      </main>

      <footer className="app-footer">
        <span>Przykład: Codespaces + Copilot + GitHub Actions</span>
      </footer>
    </div>
  );
}

export default App;
