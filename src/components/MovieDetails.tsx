import CastList from "./movie/CastList";
import MovieInfo from "./movie/MovieInfo";
import RecommendedMovies from "./movie/RecommendedMovies";
import ReviewList from "./movie/ReviewList";
import Synopsis from "./movie/Synopsis";
import type { Movie } from "../types/movie";

type Props = {
  movies: Movie[];
  selectedId: number;
  selectMovie: (movieId: number) => void;

  favoriteIds: number[];
  toggleFavorite: (movieId: number) => void;
};

const MovieDetails = ({
  movies,
  selectedId,
  selectMovie,

  favoriteIds,
  toggleFavorite,
}: Props) => {
  const mainMovie = movies.find((movie) => movie.id === selectedId);
  const restMovies = movies.filter((movie) => movie.id !== selectedId);

  if (!mainMovie) return <p>해당 영화 정보가 없어요</p>;

  return (
    <main className="p-4 flex flex-col gap-8">
      {/* 영화 정보 */}
      <MovieInfo
        movie={mainMovie}
        favorite={favoriteIds.includes(mainMovie.id)}
        toggleFavorite={toggleFavorite}
      />

      {/* TODO: 줄거리 */}
      <Synopsis />

      {/* TODO: 출연진 */}
      <CastList />

      {/* 관객 리뷰 & 리뷰 등록 */}
      <ReviewList key={mainMovie.id} movieId={mainMovie.id} />

      {/* 추천 영화 */}
      <RecommendedMovies
        movies={restMovies}
        selectMovie={selectMovie}
        favoriteIds={favoriteIds}
        toggleFavorite={toggleFavorite}
      />
    </main>
  );
};

export default MovieDetails;
