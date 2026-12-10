import { useEffect, useState } from "react";
import { type Genre, type Movie } from "./types/movie";
import type { LoadStatus } from "./types/common";

import Header from "./components/Header";
import Footer from "./components/Footer";
import MovieList from "./components/MovieList";
import MovieDetails from "./components/MovieDetails";

function App() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [error, setError] = useState("");

  const [keyword, setKeyword] = useState("");
  const [genre, setGenre] = useState<Genre | "전체">("전체");

  async function load() {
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
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <Header selected={!!selectedId} clearSelect={() => setSelectedId(null)} />

      {selectedId ? (
        <MovieDetails movies={movies} />
      ) : (
        <MovieList
          movies={movies}
          status={status}
          load={load}
          selectMovie={(movieId) => setSelectedId(movieId)}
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
