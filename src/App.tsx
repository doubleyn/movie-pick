import { useEffect, useState } from "react";
import { GENRES, type Genre, type Movie } from "./types/movie";
import type { LoadStatus } from "./types/common";

import Header from "./components/Header";
import Footer from "./components/Footer";
import Chip from "./components/Chip";
import MovieCard from "./components/MovieCard";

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

  const visibleMovies = movies.filter(
    (movie) =>
      movie.name.toLowerCase().includes(keyword.trim().toLowerCase()) &&
      (movie.genre.includes(genre) || genre === "전체"),
  );

  return (
    <>
      <Header
        selected={!!selectedId}
        clearSelectedId={() => setSelectedId(null)}
      />

      {/* 검색과 장르 필터 */}
      <section className="flex flex-col my-5 gap-2">
        <input
          placeholder="🔍 영화 제목 검색"
          className="bg-[#222939] p-4 rounded-2xl text-white w-full md:w-2/4"
          onChange={(e) => setKeyword(e.target.value)}
        />

        <ul className="flex gap-2 text-gray-200">
          {GENRES.map((name) => (
            <Chip selected={name === genre} onClick={() => setGenre(name)}>
              {name}
            </Chip>
          ))}
        </ul>
      </section>

      {/* 영화 목록 */}
      <main className="text-white">
        {status === "loading" && <p>"불러오는 중..."</p>}
        {status === "error" && (
          <>
            <p>"영화를 불러오지 못했습니다"</p>
            <button
              type="button"
              onClick={load}
              className="bg-amber-600 p-4 rounded-2xl font-semibold cursor-pointer hover:bg-amber-400"
            >
              다시 시도
            </button>
          </>
        )}

        {status === "success" && (
          <>
            {visibleMovies.length === 0 && <p>검색 결과가 없습니다</p>}

            <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {visibleMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                  onClick={() => setSelectedId(movie.id)}
                />
              ))}
            </section>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
