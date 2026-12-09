import { useEffect, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import type { Movie } from "./types/movie";
import type { LoadStatus } from "./types/common";
import MovieCard from "./components/MovieCard";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [status, setStatus] = useState<LoadStatus>("loading");
  const [error, setError] = useState("");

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
      <Header />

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
          <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default App;
