import { GENRES, type Genre, type Movie } from "../types/movie";
import Chip from "./Chip";
import MovieCard from "./movie/MovieCard";
import type { LoadStatus } from "../types/common";

type Props = {
  movies: Movie[];
  status: LoadStatus;
  keyword: string;
  genre: Genre;

  favoriteIds: number[];
  toggleFavorite: (targetId: number) => void;

  reload: () => void;
  selectMovie: (movieId: number) => void;
  onChangeKeyword: (keyword: string) => void;
  onChangeGenre: (genre: Genre | "전체") => void;
};

const MovieList = ({
  movies,
  status,
  reload,
  selectMovie,

  favoriteIds,
  toggleFavorite,

  keyword,
  onChangeKeyword,
  genre,
  onChangeGenre,
}: Props) => {
  const visibleMovies = movies.filter(
    (movie) =>
      movie.name.toLowerCase().includes(keyword.trim().toLowerCase()) &&
      (movie.genre.includes(genre) || genre === "전체"),
  );

  return (
    <>
      {/* 검색과 장르 필터 */}
      <section className="flex flex-col my-5 gap-2">
        <input
          placeholder="🔍 영화 제목 검색"
          className="bg-[#222939] p-4 rounded-2xl text-white w-full md:w-2/4 transition duration-250 focus:brightness-150"
          value={keyword}
          onChange={(e) => onChangeKeyword(e.target.value)}
        />

        <ul className="flex gap-2 text-gray-200">
          {GENRES.map((name) => (
            <Chip
              key={name}
              selected={name === genre}
              onClick={() => onChangeGenre(name)}
            >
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
              onClick={reload}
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
                  favorite={favoriteIds.includes(movie.id)}
                  toggleFavorite={() => toggleFavorite(movie.id)}
                  onClick={() => selectMovie(movie.id)}
                />
              ))}
            </section>
          </>
        )}
      </main>
    </>
  );
};

export default MovieList;
