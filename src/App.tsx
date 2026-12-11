import { useCallback, useEffect, useState } from "react";
import { type Genre, type Movie } from "./types/movie";
import type { LoadStatus } from "./types/common";

import Header from "./components/Header";
import Footer from "./components/Footer";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";
import { FAVORITE_IDS_KEY } from "./constants/localStorage";

function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [error, setError] = useState("");

  const [keyword, setKeyword] = useState("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");

  const loadMovies = async () => {
    try {
      const res = await fetch("/api/movies.json", { cache: "no-store" });
      if (!res.ok) throw new Error(`영화 요청 실패 (${res.status})`);

      const data: Movie[] = await res.json();
      setMovies(data);
      setStatus("success");
    } catch (e) {
      setError(e instanceof Error ? e.message : "알 수 없는 오류");
      console.log(e);
      setStatus("error");
    }
  };

  const loadfavoriteIds = () => {
    const favoriteIds = localStorage.getItem(FAVORITE_IDS_KEY);
    return favoriteIds ? JSON.parse(favoriteIds) : [];
  };

  const [favoriteIds, setFavoriteIds] = useState<number[]>(loadfavoriteIds);
  // const { on: favorite, toggle: toggleFavorite } = useToggle();

  useEffect(() => {
    loadMovies();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITE_IDS_KEY, JSON.stringify(favoriteIds));
    } catch (e) {
      console.warn(e);
    }
  }, [favoriteIds]);

  const toggleFavorite = useCallback(
    (targetMovieId: number) => {
      if (favoriteIds.includes(targetMovieId)) {
        setFavoriteIds((prev) => prev.filter((id) => id !== targetMovieId));
      } else {
        setFavoriteIds((prev) => [...prev, targetMovieId]);
      }
    },
    [favoriteIds],
  );

  return (
    <>
      <Header selected={!!selectedId} clearSelect={() => setSelectedId(null)} />
      {status === "error" && <p role="alert" className="text-red-400">{error}</p>}

      {selectedId ? (
        <MovieDetails
          movies={movies}
          selectedId={selectedId}
          selectMovie={(movieId) => setSelectedId(movieId)}
          favoriteIds={favoriteIds}
          toggleFavorite={toggleFavorite}
        />
      ) : (
        <MovieList
          movies={movies}
          status={status}
          reload={loadMovies}
          selectMovie={(movieId) => setSelectedId(movieId)}
          favoriteIds={favoriteIds}
          toggleFavorite={toggleFavorite}
          keyword={keyword}
          onChangeKeyword={setKeyword}
          genre={genre}
          onChangeGenre={setGenre}
        />
      )}

      <Footer />
    </>
  );
}

export default App;
